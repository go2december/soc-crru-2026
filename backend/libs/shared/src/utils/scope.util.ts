import { ForbiddenException } from '@nestjs/common';

export interface PermissionScope {
  scopeType: 'GLOBAL' | 'DEPARTMENT';
  departmentId: number | null;
}

/**
 * Return the enforced departmentId when the user's permission scope is DEPARTMENT,
 * or null when the user has GLOBAL scope.
 */
export function getScopedDepartmentId(user?: any): number | null {
  if (!user) return null;
  const roles: string[] = user.roles || [];
  if (roles.includes('ADMIN')) return null;

  const scope: PermissionScope | undefined = user.permissionScope;
  if (scope?.scopeType === 'DEPARTMENT') {
    const deptId = scope.departmentId ?? user.departmentId ?? null;
    if (!deptId) {
      throw new ForbiddenException(
        'บัญชีของคุณยังไม่ได้กำหนดสังกัด/สาขาวิชา กรุณาติดต่อผู้ดูแลระบบ',
      );
    }
    return deptId;
  }

  return null;
}

/**
 * Assert that a non-global user can access/mutate a record belonging to targetDepartmentId.
 */
export function assertDepartmentScope(
  user: any,
  targetDepartmentId?: number | null,
  resourceLabel = 'ข้อมูล',
): void {
  const scopedDeptId = getScopedDepartmentId(user);
  if (scopedDeptId === null) return;

  if (!targetDepartmentId || targetDepartmentId !== scopedDeptId) {
    throw new ForbiddenException(
      `คุณไม่มีสิทธิ์จัดการ${resourceLabel}นอกสังกัด/สาขาวิชาของคุณ`,
    );
  }
}
