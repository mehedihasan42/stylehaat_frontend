import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import CartPage from './components/CartPage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import PaymentMessage from './pages/PaymentMessage'
import Orders from './pages/Orders'
import CheckoutPage from './components/CheckoutPage'
import MyOrders from './pages/MyOrders'
import PaymentCalcel from './pages/PaymentCalcel'
import PaymentFail from './pages/PaymentFail'

function App() {

  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-list" element={<MyOrders />} />
        <Route path="/payment-message" element={<PaymentMessage />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payment-failed" element={<PaymentFail />} />
        <Route path="/payment-cancelled" element={<PaymentCalcel />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
