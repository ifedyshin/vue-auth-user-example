import { defineStore } from 'pinia';
import { User } from '@/entities/user/model/user';
import { userRepository } from '@/entities/user/api/user.repository';
import { ApiError } from '@/shared/api/error-handler';

interface UserState {
  user: User | null;
  error: string | null;
  loading: boolean;
}

const useUserStore = defineStore('user', {
  state: (): UserState => ({
    user: null,
    error: null,
    loading: false
  }),

  getters: {
    isAuth: (state) => !!state.user
  },

  actions: {
    async login(login: string, password: string): Promise<void> {
      this.error = null;
      this.loading = true;

      try {
        this.user = await userRepository.login(login, password);
      } catch (error: unknown) {
        if (error instanceof ApiError) {
          this.error = error.message;
        } else {
          this.error = 'Unexpected error';
        }
      } finally {
        this.loading = false;
      }
    },

    async updateProfile(scenario: number): Promise<void> {
      if (!this.user) {
        return;
      }

      this.error = null;
      this.loading = true;

      try {
        this.user = await userRepository.updateProfile(this.user, scenario);
      } catch (error: unknown) {
        if (error instanceof ApiError) {
          this.error = error.message;
        } else {
          this.error = 'Unexpected error';
        }
      } finally {
        this.loading = false;
      }
    },

    logout(): void {
      this.user = null;
    }
  }
});

export { useUserStore };
