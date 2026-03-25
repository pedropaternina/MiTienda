import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/DefaultLayout.vue'),
      children: [
        { path: '', name: 'Home', component: () => import('@/pages/Home.vue') },
        { path: 'about', name: 'About', component: () => import('@/pages/About.vue') },
        { path: 'pricing', name: 'Pricing', component: () => import('@/pages/Pricing.vue') },
      ],
    },
    {
      path: '/auth',
      component: () => import('@/layouts/AuthLayout.vue'),
      children: [
        {
          path: 'login',
          name: 'Login',
          component: () => import('@/pages/Auth/Login.vue'),
          meta: {
            title: 'Inicia sesión',
            subtitle: 'Accede a tu cuenta y retoma el control de tus finanzas.',
          },
        },
        {
          path: 'register',
          name: 'Register',
          component: () => import('@/pages/Auth/Register.vue'),
          meta: {
            title: 'Crea tu cuenta',
            subtitle: 'Regístrate en menos de un minuto y empieza a organizar tus gastos.',
          },
        },
      ],
    },
    {
      path: '/dashboard',
      component: () => import('@/layouts/DashboardLayout.vue'),
      meta: { requiresAuth: true }, // ← esto faltaba
      children: [
        { path: '', name: 'Dashboard', component: () => import('@/pages/App/Dashboard.vue') },
        {
          path: 'products',
          name: 'Products',
          component: () => import('@/pages/App/DashboardProducts.vue'),
        },
        {
          path: 'orders',
          name: 'Orders',
          component: () => import('@/pages/App/DashboardOrders.vue'),
        },
        {
          path: 'clients',
          name: 'Clients',
          component: () => import('@/pages/App/DashboardClients.vue'),
        },
        {
          path: 'analytics',
          name: 'Analytics',
          component: () => import('@/pages/App/DashboardAnalytics.vue'),
        },
      ],
    },
    {
      path: '/tienda/:slug',
      name: 'Tienda',
      component: () => import('@/pages/TiendaPage.vue'),
    },
  ],
})

router.beforeEach((to) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'

  if (to.meta.requiresAuth && !isLoggedIn) {
    return { name: 'Login' }
  }

  if ((to.name === 'Login' || to.name === 'Register') && isLoggedIn) {
    return { name: 'Dashboard' }
  }
})

export default router
