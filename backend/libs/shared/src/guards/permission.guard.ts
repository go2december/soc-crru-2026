import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { DatabaseService, schema } from 'db/database';
import { eq, and, inArray } from 'drizzle-orm';
import {
  PERMISSION_CHECK_KEY,
  PermissionAction,
  RequiredPermission,
} from '../decorators/permission.decorator';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly databaseService: DatabaseService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredPermission =
      this.reflector.getAllAndOverride<RequiredPermission>(
        PERMISSION_CHECK_KEY,
        [context.getHandler(), context.getClass()],
      );

    if (!requiredPermission) {
      return true; // No specific dynamic permission required
    }

    const request = context.switchToHttp().getRequest();
    const { user } = request;
    if (!user || !user.roles || user.roles.length === 0) {
      throw new ForbiddenException('ไม่มีสิทธิ์เข้าถึงโมดูลนี้');
    }

    // Super Admin always has full access with GLOBAL scope
    if (user.roles.includes('ADMIN')) {
      user.permissionScope = {
        scopeType: 'GLOBAL',
        departmentId: user.departmentId ?? null,
      };
      return true;
    }

    const { moduleKey, action } = requiredPermission;
    const requiredActions = Array.isArray(action) ? action : [action];

    const hasAction = (
      permission: {
        canCreate: boolean;
        canRead: boolean;
        canUpdate: boolean;
        canDelete: boolean;
        canApprove: boolean;
      },
      act: PermissionAction,
    ) => {
      switch (act) {
        case 'CREATE':
          return permission.canCreate;
        case 'READ':
          return permission.canRead;
        case 'UPDATE':
          return permission.canUpdate;
        case 'DELETE':
          return permission.canDelete;
        case 'APPROVE':
          return permission.canApprove;
      }
    };

    // 1. Check individual user-level permission override first
    if (user.id) {
      const userOverride = await this.databaseService.db
        .select()
        .from(schema.userPermissions)
        .where(
          and(
            eq(schema.userPermissions.userId, user.id),
            eq(schema.userPermissions.moduleKey, moduleKey),
          ),
        )
        .then((r) => r[0]);

      if (userOverride) {
        if (requiredActions.some((act) => hasAction(userOverride, act))) {
          user.permissionScope = {
            scopeType:
              userOverride.scopeType === 'DEPARTMENT' ? 'DEPARTMENT' : 'GLOBAL',
            departmentId: user.departmentId ?? null,
          };
          return true;
        }
        throw new ForbiddenException(
          `คุณไม่มีสิทธิ์ในการ ${requiredActions.join('/')} สำหรับโมดูล '${moduleKey}'`,
        );
      }
    }

    // 2. Fall back to role-based permissions
    const permissions = await this.databaseService.db
      .select()
      .from(schema.rolePermissions)
      .where(
        and(
          inArray(schema.rolePermissions.role, user.roles),
          eq(schema.rolePermissions.moduleKey, moduleKey),
        ),
      );

    const matchingPermissions = permissions.filter((permission) =>
      requiredActions.some((act) => hasAction(permission, act)),
    );

    if (matchingPermissions.length > 0) {
      const hasGlobal = matchingPermissions.some(
        (p) => p.scopeType !== 'DEPARTMENT',
      );
      user.permissionScope = {
        scopeType: hasGlobal ? 'GLOBAL' : 'DEPARTMENT',
        departmentId: user.departmentId ?? null,
      };
      return true;
    }

    throw new ForbiddenException(
      `คุณไม่มีสิทธิ์ในการ ${requiredActions.join('/')} สำหรับโมดูล '${moduleKey}'`,
    );
  }
}
