import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { db } from './prisma/db.js';

async function bootstrap() {
  await db.orm.public.User.first();
  console.log('Соединение с БД работает');

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();