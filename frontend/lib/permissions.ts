export type PermissionActionKey =
    | 'canCreate'
    | 'canRead'
    | 'canUpdate'
    | 'canDelete'
    | 'canApprove';

export interface ModulePermission {
    canCreate: boolean;
    canRead: boolean;
    canUpdate: boolean;
    canDelete: boolean;
    canApprove: boolean;
    scopeType: string;
}

export type PermissionsMap = Record<string, ModulePermission>;

export interface AdminUserLike {
    roles?: string[];
    permissions?: PermissionsMap;
}

export function hasModulePermission(
    user: AdminUserLike | null | undefined,
    moduleKey: string,
    actions: PermissionActionKey | PermissionActionKey[] = 'canRead',
): boolean {
    if (!user?.roles?.length) return false;
    if (user.roles.includes('ADMIN')) return true;

    const perm = user.permissions?.[moduleKey];
    if (!perm) return false;

    const list = Array.isArray(actions) ? actions : [actions];
    return list.some((act) => Boolean(perm[act]));
}
