import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { QueryProvider } from '@/app/providers/QueryProvider'
import { CartProvider } from '@/features/cart/model/cart.context'

import CatalogPage from '@/pages/catalog'
import NotFoundPage from '@/pages/not-found'

import '@/app/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </QueryProvider>
  </React.StrictMode>,
)
