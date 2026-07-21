import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import CartPage from './components/CartPage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import PaymentMessage from './pages/PaymentMessage'
import CheckoutPage from './components/CheckoutPage'
import MyOrders from './pages/MyOrders'
import PaymentCalcel from './pages/PaymentCalcel'
import PaymentFail from './pages/PaymentFail'
import PrivateRoute from './common/PrivateRoute'
import Profile from './pages/Profile'

function App() {

  return (
    <BrowserRouter>
      <div className='max-w-11/12 mx-auto'>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
          <Route path="/order-list" element={<PrivateRoute><MyOrders /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/payment-message" element={<PaymentMessage />} />
          <Route path="/payment-failed" element={<PaymentFail />} />
          <Route path="/payment-cancelled" element={<PaymentCalcel />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App