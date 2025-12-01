import { Cart } from '../domain/models/Cart';

export class CartViewModel {
  private cart: Cart;

  constructor(cart: Cart) {
    this.cart = cart;
  }

  list() {
    return this.cart.list();
  }

  total() {
    return this.cart.total();
  }

  //   add(productId: string, qty = 1) {
  //     // We expect higher-level code to pass Product object; this method
  //     // would be adapted if the app stores a product map.
  //   }

  remove(productId: string) {
    this.cart.remove(productId);
  }

  update(productId: string, qty: number) {
    this.cart.update(productId, qty);
  }
}
