import { Product } from './Product'

export class CartItem {
  product: Product
  quantity: number

  constructor(product: Product, quantity = 1) {
    this.product = product
    this.quantity = quantity
  }
}

export class Cart {
  private items: Map<string, CartItem>

  constructor() {
    this.items = new Map()
  }

  add(product: Product, qty = 1) {
    const existing = this.items.get(product.id)
    if (existing) {
      existing.quantity += qty
    } else {
      this.items.set(product.id, new CartItem(product, qty))
    }
  }

  remove(productId: string) {
    this.items.delete(productId)
  }

  update(productId: string, qty: number) {
    const existing = this.items.get(productId)
    if (existing) {
      existing.quantity = qty
      if (existing.quantity <= 0) this.items.delete(productId)
    }
  }

  clear() {
    this.items.clear()
  }

  list() {
    return Array.from(this.items.values())
  }

  total(): number {
    let sum = 0
    for (const item of this.items.values()) {
      sum += item.product.price * item.quantity
    }
    return sum
  }
}
