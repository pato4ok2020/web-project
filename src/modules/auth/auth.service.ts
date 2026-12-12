import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { db } from '../../prisma/db.js';
import { LoginDto, RegisterDto } from './auth.dto.js';

@Injectable()
export class AuthService {
  async register(dto: RegisterDto) {
    const existingUser = await db.orm.public.User.where({
      email: dto.email,
    }).first();
    if (existingUser) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    return db.transaction(async (tx) => {
      const user = await tx.orm.public.User.create({
        email: dto.email,
        password: dto.password,
        role: dto.role,
      });

      if (dto.role === 'CLIENT') {
        const client = await tx.orm.public.Client.create({
          userId: user.id,
          name: dto.name,
        });
        return { user, client };
      }

      const company = await tx.orm.public.Company.create({
        userId: user.id,
        name: dto.name,
        description: dto.description ?? null,
        imageUrl: dto.imageUrl ?? null,
      });
      return { user, company };
    });
  }

  async login(dto: LoginDto) {
    const user = await db.orm.public.User.where({ email: dto.email }).first();
    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    return {
      userId: user.id,
      email: user.email,
      role: user.role,
    };
  }
}
