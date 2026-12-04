// DEMO sign-in: the user is picked from a list. Later this comes from the backend's login.
export type Permission = 'addEquipment' | 'assign' | 'schedule' | 'inspect' | 'manageUsers' | 'viewActivity'

const ALLOWED: Record<string, Permission[]> = {
  Admin: ['addEquipment', 'assign', 'schedule', 'inspect', 'manageUsers', 'viewActivity'],
  'Equipment Manager': ['addEquipment', 'assign'],
  'Maintenance Staff': ['schedule', 'inspect']
}

export function useCurrentUser() {
  const store = useMiningStore()
  const userId = useCookie<number>('minex_user', { default: () => 1 })
  const user = computed(() => store.user(userId.value) ?? store.db.users[0])
  const roleName = computed(() => (user.value ? store.roleName(user.value.role_id) : ''))
  const can = (p: Permission) => !!ALLOWED[roleName.value]?.includes(p)
  return { userId, user, roleName, can }
}