<template>
  <div>
    <input
      v-model="login"
      placeholder="Login"
    />
    <input
      v-model="password"
      type="password"
      placeholder="Password"
    />

    <button @click="submit">Login</button>

    <p
      v-if="store.error"
      style="color: red"
    >
      {{ store.error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useUserStore } from '@/entities/user/model/user.store';

const store = useUserStore();

const login = ref('');
const password = ref('');

const submit = async (): Promise<void> => {
  await store.login(login.value, password.value);
};
</script>
