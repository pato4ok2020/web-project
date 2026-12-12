import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'uuid-категории' })
  categoryId: string;

  @ApiProperty({ example: 'Пицца Пепперони' })
  name: string;

  @ApiProperty({ example: 650 })
  cost: number;

  @ApiPropertyOptional({ example: 15 })
  amount?: number;

  @ApiPropertyOptional({ example: 'https://example.com/pepperoni.png' })
  imageUrl?: string;

  @ApiPropertyOptional({ example: true })
  isAvailable?: boolean;
}

export class UpdateProductDto {
  @ApiPropertyOptional({ example: 'uuid-категории' })
  categoryId?: string;

  @ApiPropertyOptional({ example: 'Пицца Пепперони XL' })
  name?: string;

  @ApiPropertyOptional({ example: 790 })
  cost?: number;

  @ApiPropertyOptional({ example: 10 })
  amount?: number;

  @ApiPropertyOptional({ example: 'https://example.com/pepperoni.png' })
  imageUrl?: string;

  @ApiPropertyOptional({ example: true })
  isAvailable?: boolean;
}
