import { createRouter, createWebHistory } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { useAuth } from '@/composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
    },
    {
      path: '/',
      component: DashboardLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/DashboardView.vue'),
        },
        {
          path: 'tesoreria',
          name: 'tesoreria',
          component: () => import('@/views/TesoreriaView.vue'),
        },
        {
          path: 'secretaria',
          name: 'secretaria',
          component: () => import('@/views/SecretariaView.vue'),
        },
        {
          path: 'voluntario',
          name: 'voluntario',
          component: () => import('@/views/VoluntarioView.vue'),
        },
        {
          path: 'citaciones',
          redirect: { name: 'voluntario' },
        },
      ],
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuth()

  // Allow login route always
  if (to.name === 'login') {
    return next()
  }

  // Not authenticated → redirect to login
  if (!auth.isAuthenticated.value) {
    return next({ name: 'login' })
  }

  // Authenticated but no access to this route → redirect to default
  if (!auth.canAccess(to.name)) {
    const config = {
      director: { name: 'dashboard' },
      tesorero: { name: 'tesoreria' },
      secretario: { name: 'secretaria' },
      voluntario: { name: 'voluntario' },
    }
    const fallback = config[auth.role.value] || { name: 'login' }
    return next(fallback)
  }

  next()
})

export default router
