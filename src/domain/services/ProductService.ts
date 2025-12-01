import { Product } from '../models/Product';
import { IProductDao } from '../dao/IProductDao';

export class ProductService {
  private dao: IProductDao;

  constructor(dao: IProductDao) {
    this.dao = dao;
  }

  async list(): Promise<Product[]> {
    const dtos = await this.dao.list();
    return dtos.map((d) => new Product(d.id, d.name, d.price, d.description));
  }
}
