import { UserItem, UserRole } from './user-management.types';

export class UserManagementPresenter {
  static sortUsers(users: UserItem[], currentUserId?: string): UserItem[] {
    const roleOrder: Record<UserRole, number> = { superadmin: 1, manager: 2, employee: 3 };
    return [...users].sort((a, b) => {
      if (currentUserId) {
        if (a._id === currentUserId) return -1;
        if (b._id === currentUserId) return 1;
      }
      return roleOrder[a.role] - roleOrder[b.role];
    });
  }
}
