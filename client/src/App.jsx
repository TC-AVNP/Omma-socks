import { Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { JourneyProvider } from "./context/JourneyContext";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";

import Layout from "./components/layout/Layout";
import HomePage from "./components/pages/HomePage";
import SizeSelector from "./components/shop/SizeSelector";
import ArticleGrid from "./components/shop/ArticleGrid";
import ArticleDetail from "./components/shop/ArticleDetail";
import CartPage from "./components/cart/CartPage";
import CheckoutForm from "./components/checkout/CheckoutForm";
import OrderConfirmation from "./components/checkout/OrderConfirmation";
import ShippingInfoPage from "./components/pages/ShippingInfoPage";
import QAPage from "./components/pages/QAPage";
import ContactPage from "./components/pages/ContactPage";
import ImprintPage from "./components/pages/ImprintPage";
import DatenschutzPage from "./components/pages/DatenschutzPage";
import AGBPage from "./components/pages/AGBPage";
import WiderrufPage from "./components/pages/WiderrufPage";

import AdminLayout from "./components/admin/AdminLayout";
import AdminArticles from "./components/admin/AdminArticles";
import AdminOrders from "./components/admin/AdminOrders";
import AdminContacts from "./components/admin/AdminContacts";
import AdminReviews from "./components/admin/AdminReviews";
import AdminContent from "./components/admin/AdminContent";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <LanguageProvider>
          <JourneyProvider>
            <Routes>
              <Route element={<Layout />}>
                {/* Public */}
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<SizeSelector />} />
                <Route path="/shop/:size" element={<ArticleGrid />} />
                <Route path="/shop/article/:id" element={<ArticleDetail />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutForm />} />
                <Route path="/checkout/success" element={<OrderConfirmation />} />
                <Route path="/shipping-info" element={<ShippingInfoPage />} />
                <Route path="/qa" element={<QAPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/imprint" element={<ImprintPage />} />
                <Route path="/datenschutz" element={<DatenschutzPage />} />
                <Route path="/agb" element={<AGBPage />} />
                <Route path="/widerruf" element={<WiderrufPage />} />

                {/* Admin */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/articles" replace />} />
                  <Route path="articles" element={<AdminArticles />} />
                  <Route path="orders" element={<AdminOrders />} />
                  <Route path="contacts" element={<AdminContacts />} />
                  <Route path="reviews" element={<AdminReviews />} />
                  <Route path="content" element={<AdminContent />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </JourneyProvider>
        </LanguageProvider>
      </CartProvider>
    </AuthProvider>
  );
}
