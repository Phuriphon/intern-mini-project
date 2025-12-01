import React, { useState } from 'react'
import { Cart } from '../../domain/models/Cart'

type Props = {
  cart: Cart
}

export default function CartView({ cart }: Props): JSX.Element {
  const [, setTick] = useState(0)

  function refresh() {
    setTick((t) => t + 1)
  }

  const items = cart.list()

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Cart</h2>
      {items.length === 0 ? (
        <div className="text-sm text-gray-600">Cart is empty</div>
      ) : (
        <div>
          {items.map((it) => (
            <div key={it.product.id} className="flex items-center justify-between py-2 border-b">
              <div>
                <div className="font-medium">{it.product.name}</div>
                <div className="text-sm text-gray-600">${it.product.price.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="w-16 border px-2 py-1 rounded"
                  value={it.quantity}
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    cart.update(it.product.id, v)
                    refresh()
                  }}
                />
                <button
                  className="text-red-600"
                  onClick={() => {
                    cart.remove(it.product.id)
                    refresh()
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="text-right mt-3 font-semibold">Total: ${cart.total().toFixed(2)}</div>
        </div>
      )}
    </div>
  )
}
