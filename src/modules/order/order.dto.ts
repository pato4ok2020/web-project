import { ApiProperty } from '@nestjs/swagger';

export class AddCartPositionDto {
  @ApiProperty({ example: 'uuid-товара' })
  productId: string;

  @ApiProperty({ example: 2 })
  amount: number;
}

export class UpdateCartPositionDto {
  @ApiProperty({ example: 3 })
  amount: number;
}

export class CheckoutOrderDto {
  @ApiProperty({ example: 'г. Москва, ул. Тверская, д. 1, кв. 10' })
  address: string;
}

export class UpdateOrderStatusDto {
  @ApiProperty({
    enum: ['COOKING', 'DELIVERING', 'DELIVERED', 'CANCELED'],
    example: 'COOKING',
  })
  status: 'COOKING' | 'DELIVERING' | 'DELIVERED' | 'CANCELED';
}
