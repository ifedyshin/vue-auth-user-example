import { AxiosError } from 'axios';
import { User, type IUserDTO } from '@/entities/user/model/user';
import { ErrorHandler } from '@/shared/api/error-handler';

export class UserRepository {
  async login(login: string, password: string): Promise<User> {
    await this.simulateDelay();

    if (login !== 'admin') {
      this.throwMockError(401);
    }

    if (password !== '1234') {
      this.throwMockError(400);
    }

    const dto: IUserDTO = {
      login,
      password,
      currency: 'USD',
      role: 'admin'
    };

    return new User(dto);
  }

  async updateProfile(user: User, scenario: number): Promise<User> {
    await this.simulateDelay();

    if (scenario === 1 || scenario === 2) {
      const status = scenario === 1 ? 403 : 500;
      const statusText = scenario === 1 ? 'Forbidden' : 'Server error';

      const mockError = {
        name: 'AxiosError',
        message: 'Mock error',
        config: {},
        isAxiosError: true,
        toJSON: () => ({}),
        response: {
          status,
          statusText,
          headers: {},
          config: {},
          data: null
        }
      } as AxiosError;

      ErrorHandler.handle(mockError);
    }

    return user;
  }

  private simulateDelay(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }

  private throwMockError(status: number): never {
    const statusText =
      status === 400 ? 'Bad request' : status === 401 ? 'Unauthorized' : 'Unknown error';

    const mockError = {
      name: 'AxiosError',
      message: 'Mock error',
      config: {},
      isAxiosError: true,
      toJSON: () => ({}),
      response: {
        status,
        statusText,
        headers: {},
        config: {},
        data: null
      }
    } as AxiosError;

    ErrorHandler.handle(mockError);
  }
}

export const userRepository = new UserRepository();
