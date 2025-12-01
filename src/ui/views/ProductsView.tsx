import React, { useEffect } from 'react';
import { ProductsViewModel } from '../../viewmodels/ProductsViewModel';
import { Cart } from '../../domain/models/Cart';

type Props = {
  viewModel: ProductsViewModel;
  cart: Cart;
};

export default function ProductsView({ viewModel, cart }: Props): JSX.Element {
  useEffect(() => {
    void viewModel.load();
  }, [viewModel]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Products</h2>
      {viewModel.isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {viewModel.products.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-medium">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="font-semibold">${p.price.toFixed(2)}</div>
                <button
                  onClick={() => viewModel.addToCart(cart, p)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
