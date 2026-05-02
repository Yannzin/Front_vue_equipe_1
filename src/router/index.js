import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const routes = [
  {
    path: '/',
    redirect: '/vitrine'
  },

  {
    path: '/vitrine',
    name: 'VitrineCarros',
    component: () => import('@/views/VitrineCarros.vue'),
    meta: { requiresAuth: false }
  },

  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { requiresAuth: false, hideNavbar: true }
  },

  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { requiresAuth: false }
  },

  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },

  // 🔽 ROTAS ADMIN CARROS 🔽
  {
    path: '/carros',
    name: 'Carros',
    component: () => import('@/views/Carros.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/carros/novo',
    name: 'CarroNovo',
    component: () => import('@/views/CarroNovo.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/carros/:id/editar',
    name: 'CarroEdit',
    component: () => import('@/views/CarroEdit.vue'),
    meta: { requiresAuth: true }
  },

  // 🔥 ROTA DO DETALHE (ESSENCIAL PRA FUNCIONAR)
  {
    path: '/carro/:id',
    name: 'CarroDetalhe',
    component: () => import('@/views/CarroDetalhe.vue'), // ⚠️ CONFERE ESSE NOME
    meta: { requiresAuth: false }
  },

  {
    path: '/perfil',
    name: 'Perfil',
    component: () => import('@/views/Perfil.vue'),
    meta: { requiresAuth: true }
  },

  {
    path: '/:pathMatch(.*)*',
    redirect: '/vitrine'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,

  // 🔥 SCROLL CORRIGIDO
  scrollBehavior(to, from, savedPosition) {
    // mantém posição ao voltar
    if (savedPosition) {
      return savedPosition
    }

    // se for detalhe, sobe pro topo
    if (to.name === 'CarroDetalhe') {
      return { top: 0 }
    }

    // padrão
    return { top: 0 }
  }
})


// 🔐 GUARD LIMPO (sem delay desnecessário)
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !authStore.isAutenticado) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  if (to.name === 'Login' && authStore.isAutenticado) {
    return next({ name: 'Dashboard' })
  }

  next()
})

export default router