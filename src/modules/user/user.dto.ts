import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiPropertyOptional({ example: 'new-email@mail.ru' })
  email?: string;

  @ApiPropertyOptional({ example: 'new_password' })
  password?: string;

  @ApiPropertyOptional({ example: 'Новое имя' })
  name?: string;
}
