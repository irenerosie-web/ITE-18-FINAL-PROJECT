// Who is signed in. The login page asks the server, which remembers the user in a cookie.
export type Permission =
  | 'addEquipment' | 'assign' | 'schedule' | 'recordMaintenance' | 'inspect' | 'manageSites' | 'manageUsers' | 'viewActivity'

const ALLOWED: Record<string, Permission[]> = {
  Admin: ['addEquipment', 'assign', 'schedule', 'recordMaintenance', 'inspect', 'manageSites', 'manageUsers', 'viewActivity'],
  'Equipment Manager': ['addEquipment', 'assign', 'manageSites'],
  'Maintenance Staff': ['schedule', 'recordMaintenance', 'inspect']
}

export function useCurrentUser() {
  const store = useMiningStore()
  const { notify } = useDialog()
  const apiBase = useRuntimeConfig().public.apiBase
  const userId = useCookie<number | null>('minex_user', { maxAge: 60 * 60 * 8, sameSite: 'lax' })

  // only an existing, active account counts as signed in
  const user = computed(() => {
    const found = userId.value ? store.user(Number(userId.value)) : undefined
    return found?.is_active ? found : undefined
  })
  const isSignedIn = computed(() => !!user.value)
  const roleName = computed(() => (user.value ? store.roleName(user.value.role_id) : ''))
  const can = (p: Permission) => !!ALLOWED[roleName.value]?.includes(p)

  async function signOut() {
    try { await $fetch(`${apiBase}/auth/logout`, { method: 'POST' }) } catch { /* the cookie is cleared below anyway */ }
    userId.value = null
    await navigateTo('/login')
    notify('You have been signed out')
  }

  return { userId, user, isSignedIn, roleName, can, signOut }
}
