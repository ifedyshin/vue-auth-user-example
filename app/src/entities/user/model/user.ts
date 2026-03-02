type UserRole = 'user' | 'admin';
type Currency = 'USD' | 'EUR' | 'RUB';

interface IUserDTO {
  login: string;
  password: string;
  currency: Currency;
  role: UserRole;
}

class User {
  public login: string;
  public password: string;
  public currency: Currency;
  public role: UserRole;

  constructor(dto: IUserDTO) {
    this.login = dto.login;
    this.password = dto.password;
    this.currency = dto.currency;
    this.role = dto.role;
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }

  changeCurrency(newCurrency: Currency): void {
    this.currency = newCurrency;
  }
}

export type { UserRole, Currency, IUserDTO };

export { User };
