import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'client@mail.ru' })
  email: string;

  @ApiProperty({ example: 'secret123' })
  password: string;

  @ApiProperty({ enum: ['CLIENT', 'COMPANY'], example: 'CLIENT' })
  role: 'CLIENT' | 'COMPANY';

  @ApiProperty({ example: 'Иван Петров' })
  name: string;

  @ApiPropertyOptional({ example: 'Доставка еды' })
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  imageUrl?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'ivan@mail.ru' })
  email: string;

  @ApiProperty({ example: 'hash_ivan' })
  password: string;
}
