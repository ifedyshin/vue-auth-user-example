<template>
  <div v-if="store.user">
    <h2>Profile</h2>

    <p>Login: {{ store.user.login }}</p>
    <p>Currency: {{ store.user.currency }}</p>
    <p>Role: {{ store.user.role }}</p>

    <button @click="store.updateProfile(1)">Simulate 403</button>

    <button @click="store.updateProfile(2)">Simulate 500</button>

    <p
      v-if="store.error"
      style="color: red"
    >
      {{ store.error }}
    </p>
  </div>
  <div v-else>Not Auth</div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/entities/user/model/user.store';

const store = useUserStore();
</script>
