import { ForbiddenException } from '@nestjs/common';
import { assertDepartmentScope, getScopedDepartmentId } from './scope.util';

describe('scope.util', () => {
  it('returns null for ADMIN even if permissionScope is DEPARTMENT', () => {
    const user = {
      roles: ['ADMIN', 'EDITOR'],
      departmentId: 1,
      permissionScope: { scopeType: 'DEPARTMENT', departmentId: 1 },
    };
    expect(getScopedDepartmentId(user)).toBeNull();
    expect(() => assertDepartmentScope(user, 99, 'ข่าวสาร')).not.toThrow();
  });

  it('returns null when scopeType is GLOBAL', () => {
    const user = {
      roles: ['EDITOR'],
      departmentId: 1,
      permissionScope: { scopeType: 'GLOBAL', departmentId: 1 },
    };
    expect(getScopedDepartmentId(user)).toBeNull();
    expect(() => assertDepartmentScope(user, 99, 'ข่าวสาร')).not.toThrow();
  });

  it('enforces matching departmentId when scopeType is DEPARTMENT', () => {
    const user = {
      roles: ['EDITOR'],
      departmentId: 2,
      permissionScope: { scopeType: 'DEPARTMENT', departmentId: 2 },
    };
    expect(getScopedDepartmentId(user)).toBe(2);
    expect(() => assertDepartmentScope(user, 2, 'ข่าวสาร')).not.toThrow();
    expect(() => assertDepartmentScope(user, 5, 'ข่าวสาร')).toThrow(
      ForbiddenException,
    );
  });

  it('throws ForbiddenException when DEPARTMENT-scoped user has no departmentId', () => {
    const user = {
      roles: ['STAFF'],
      departmentId: null,
      permissionScope: { scopeType: 'DEPARTMENT', departmentId: null },
    };
    expect(() => getScopedDepartmentId(user)).toThrow(ForbiddenException);
  });
});
