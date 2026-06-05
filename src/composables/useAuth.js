import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

// Persistent state across components
const user = ref(JSON.parse(localStorage.getItem('auth_user') || 'null'))

const rolesConfig = {
  director: {
    label: 'Director',
    fullLabel: 'Director',
    defaultRoute: '/',
    userName: 'Capitán Juan Pérez',
  },
  tesorero: {
    label: 'Tesorero',
    fullLabel: 'Tesorero',
    defaultRoute: '/tesoreria',
    userName: 'Tesorero Carlos Muñoz',
  },
  secretario: {
    label: 'Secretario',
    fullLabel: 'Secretario',
    defaultRoute: '/secretaria',
    userName: 'Secretario Andrés Soto',
  },
  voluntario: {
    label: 'Bombero',
    fullLabel: 'Bombero Voluntario',
    defaultRoute: '/voluntario',
    userName: 'Voluntario Pedro González',
  },
}

// Route access rules: which roles can access which route names
const routeAccess = {
  dashboard: ['director'],
  tesoreria: ['director', 'tesorero'],
  secretaria: ['director', 'secretario'],
  voluntario: ['voluntario'],
  repositorio: ['voluntario'],
  login: ['*'], // public
}

export function useAuth() {
  const router = useRouter()

  const isAuthenticated = computed(() => user.value !== null)
  const role = computed(() => user.value?.role ?? null)
  const userName = computed(() => user.value?.userName ?? '')
  const roleLabel = computed(() => user.value?.fullLabel ?? '')

  function login(roleKey) {
    const config = rolesConfig[roleKey]
    if (!config) return

    const userData = {
      role: roleKey,
      ...config,
    }

    user.value = userData
    localStorage.setItem('auth_user', JSON.stringify(userData))
    router.push(config.defaultRoute)
  }

  function logout() {
    user.value = null
    localStorage.removeItem('auth_user')
    router.push('/login')
  }

  function canAccess(routeName) {
    if (!routeName || routeName === 'login') return true
    const allowed = routeAccess[routeName]
    if (!allowed) return true // allow if not in rules
    if (allowed.includes('*')) return true
    return allowed.includes(role.value)
  }

  function canEdit() {
    return role.value === 'tesorero'
  }

  return {
    user,
    isAuthenticated,
    role,
    userName,
    roleLabel,
    login,
    logout,
    canAccess,
    canEdit,
  }
}
