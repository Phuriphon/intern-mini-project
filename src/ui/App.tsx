import React, { useState } from 'react';
import LoginView from './views/LoginView';
import { AuthService } from '../domain/services/AuthService';
import { ProductService } from '../domain/services/ProductService';
import { InMemoryAuthDao } from '../domain/dao/InMemoryAuthDao';
import { InMemoryProductDao } from '../domain/dao/InMemoryProductDao';
import { LoginViewModel } from '../viewmodels/LoginViewModel';
import { ProductsViewModel } from '../viewmodels/ProductsViewModel';
import { Cart } from '../domain/models/Cart';
import ProductsView from './views/ProductsView';
import CartView from './views/CartView';

export default function App(): JSX.Element {
  const [token, setToken] = useState<string | null>(null);
  const [cart] = useState(() => new Cart());

  const authDao = new InMemoryAuthDao();
  const productDao = new InMemoryProductDao();

  const authService = new AuthService(authDao);
  const productService = new ProductService(productDao);

  const loginVM = new LoginViewModel(authService);
  const productsVM = new ProductsViewModel(productService);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="app-container py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Intern Shopping</h1>
          <div>
            {token ? (
              <span className="text-sm">Logged in</span>
            ) : (
              <span className="text-sm">Not logged in</span>
            )}
          </div>
        </div>
      </header>

      <main className="app-container py-6">
        {!token ? (
          <LoginView viewModel={loginVM} onSuccess={(t) => setToken(t)} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ProductsView viewModel={productsVM} cart={cart} />
            </div>
            <div>
              <CartView cart={cart} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
