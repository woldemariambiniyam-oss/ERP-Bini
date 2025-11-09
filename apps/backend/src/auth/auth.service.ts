import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export interface User {
  id: number;
  username: string;
}

@Injectable()
export class AuthService {
  private users = [
    {
      id: 1,
      username: 'admin',
      password: 'password',
    },
  ];

  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = this.users.find(
      (u) => u.username === username && u.password === password,
    );
    if (user) {
      return { id: user.id, username: user.username };
    }
    return null;
  }

  async login(user: User) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
