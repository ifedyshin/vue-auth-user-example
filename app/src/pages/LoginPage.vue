<template>
  <div>
    <h1>Login Page</h1>
    <LoginForm />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { watch } from 'vue';
import { useUserStore } from '@/entities/user/model/user.store';
import LoginForm from '@/features/auth/ui/LoginForm.vue';

const store = useUserStore();
const router = useRouter();

watch(
  () => store.isAuth,
  (isAuth) => {
    if (isAuth) {
      router.push({ name: 'profile' });
    }
  }
);
</script>
