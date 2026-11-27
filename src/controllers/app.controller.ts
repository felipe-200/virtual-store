import { Controller, Get } from '@nestjs/common';
import { AppService } from '../services/app.service.js';
import { Product } from '../types/products.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('products')
  getProducts(): Promise<{ products: Product[] }> {
    return this.appService.getProducts();
  }
}
