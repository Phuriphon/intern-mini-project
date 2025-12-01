import { Product } from '../domain/models/Product'
import { ProductService } from '../domain/services/ProductService'
import { Cart } from '../domain/models/Cart'

export class ProductsViewModel {
  private service: ProductService
  products: Product[] = []
  isLoading = false

  constructor(service: ProductService) {
    this.service = service
  }

  async load() {
    this.isLoading = true
    try {
      this.products = await this.service.list()
    } finally {
      this.isLoading = false
    }
  }

  addToCart(cart: Cart, product: Product) {
    cart.add(product, 1)
  }
}
