import { createRouter, createWebHistory, type RouteLocationNormalized } from 'vue-router';
import { useUserStore } from '@/entities/user/model/user.store';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/LoginPage.vue'),
      meta: { public: true }
    },
    {
      path: '/',
      name: 'profile',
      component: () => import('@/pages/ProfilePage.vue')
    }
  ]
});

router.beforeEach((to: RouteLocationNormalized) => {
  const userStore = useUserStore();

  const isPublic = to.meta.public === true;
  const isAuthenticated = userStore.isAuth;

  if (!isPublic && !isAuthenticated) {
    return { name: 'login' };
  }

  if (to.name === 'login' && isAuthenticated) {
    return { name: 'profile' };
  }

  return true;
});

export default router;
