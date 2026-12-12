import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty({ example: 5 })
  rate: number;

  @ApiPropertyOptional({ example: 'Очень вкусная пицца!' })
  text?: string;
}

export class UpdateReviewDto {
  @ApiPropertyOptional({ example: 4 })
  rate?: number;

  @ApiPropertyOptional({ example: 'Доставка чуть задержалась' })
  text?: string;
}