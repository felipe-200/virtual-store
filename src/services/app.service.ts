import { Injectable } from '@nestjs/common';
import { Product } from '../types/products.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  async getProducts(): Promise<{ products: Product[] }> {
    const request = await fetch('https://dummyjson.com/products/search?q=phone&limit=10');
    const data = await request.json();
    return { products: data.products };
  }
}
