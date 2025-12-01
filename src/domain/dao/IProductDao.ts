import { ProductDTO } from '../dto/ProductDTO';

export interface IProductDao {
  list(): Promise<ProductDTO[]>;
}
