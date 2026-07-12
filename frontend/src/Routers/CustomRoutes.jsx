import React from "react";
import { Route, Routes } from "react-router-dom";
import Navigation from "../components/navbar/Navigation.jsx";
import HomePage from "../pages/HomePage.jsx";
import Footer from "../components/footer/Footer";
import ProductPage from "../pages/ProductPage.jsx";
import ProductDetailsPage from "../pages/ProductDetailsPage.jsx";
import CartPage from "../pages/CartPage.jsx";
import CheckoutPage from "../pages/CheckoutPage.jsx";
import OrderPage from "../pages/OrderPage.jsx";
import OrderDetails from "../components/CheckoutPageComponents/OrderDetails.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import PaymentSuccess from "../pages/PaymentSuccess.jsx";

const CustomRoutes = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div>
        <Navigation />
      </div>
      <main className="flex-grow">
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/:levelOne/:levelTwo/:levelThree"
          element={<ProductPage />}
        />

        <Route path="/product/:productId" element={<ProductDetailsPage />} />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/account/order" element={<OrderPage/>}/>
        <Route path="/account/profile" element={<ProfilePage/>}/>
        <Route path="/account/order/:orderId" element={<OrderDetails />} />
        
        <Route path="/payment/:orderId" element={<PaymentSuccess />} />

        <Route path="/products/search" element={<ProductPage />} />
      </Routes>
      </main>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default CustomRoutes;
