import { IProductDao } from './IProductDao';
import { ProductDTO } from '../dto/ProductDTO';

export class InMemoryProductDao implements IProductDao {
  async list(): Promise<ProductDTO[]> {
    return [
      { id: '1', name: 'Red Shirt', price: 29.99, description: 'Comfortable cotton shirt' },
      { id: '2', name: 'Blue Jeans', price: 59.99, description: 'Slim fit denim' },
      { id: '3', name: 'Sneakers', price: 89.99, description: 'Lightweight running shoes' },
    ];
  }
}
