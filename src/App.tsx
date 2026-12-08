import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ArtisticBackground from './components/ArtisticBackground'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Toast from './components/Toast'
import { LanguageProvider } from './context/LanguageContext'
import { StoreProvider } from './context/StoreContext'
import AuthPage from './pages/AuthPage'
import CartPage from './pages/CartPage'
import CatalogPage from './pages/CatalogPage'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import OrderPaymentPage from './pages/OrderPaymentPage'
import ProductDetailPage from './pages/ProductDetailPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter basename="/marketplace">
      <LanguageProvider>
        <StoreProvider>
          <ScrollToTop />
          <div className="relative flex min-h-screen flex-col bg-[#F7FAFB] text-slate-900">
            <ArtisticBackground />
            <Navbar />
            <div className="relative z-10 flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/katalog" element={<CatalogPage />} />
                <Route path="/produk/:slug" element={<ProductDetailPage />} />
                <Route path="/keranjang" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/pesanan/:orderId" element={<OrderPaymentPage />} />
                <Route path="/profil" element={<ProfilePage />} />
                <Route path="/masuk" element={<AuthPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <CartDrawer />
            <Toast />
          </div>
        </StoreProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}
