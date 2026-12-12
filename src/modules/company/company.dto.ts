import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCompanyDto {
  @ApiPropertyOptional({ example: 'Пицца Рим' })
  name?: string;

  @ApiPropertyOptional({ example: 'Итальянская пицца на дровах' })
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/pizza.png' })
  imageUrl?: string;
}
