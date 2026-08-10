import {Routes, Route} from 'react-router'
import {HomePage} from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage }  from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/tracking/TrackingPage'
import { LoginPage } from './pages/login/LoginPage'
import './App.css'
import { NotFoundPage } from './pages/notfound/NotFoundPage'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { AuthProvider } from './context/AuthContext'
import { SidebarProvider, useSidebar } from './context/SidebarContext'
import { Sidebar } from './components/Sidebar'

function AppRoutes({cart, loadCart}) {
  const { isOpen, closeSidebar, filters, toggleCategory, setPriceRange, clearFilters } = useSidebar();

  return (
    <>
      <Sidebar
        isOpen={isOpen}
        onClose={closeSidebar}
        filters={filters}
        onToggleCategory={toggleCategory}
        onPriceChange={setPriceRange}
        onClearFilters={clearFilters}
      />
      <div className={`app-content ${isOpen ? 'app-content-shifted' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage cart={cart} loadCart={loadCart}/>}></Route>
          <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart}/>}></Route>
          <Route path="orders" element={<OrdersPage cart={cart} loadCart={loadCart}/>}></Route>
          <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart}/>}></Route>
          <Route path="login" element={<LoginPage/>}></Route>
          <Route path="*" element={<NotFoundPage cart={cart}/>}></Route>
        </Routes>
      </div>
    </>
  );
}

function App() {
  const[cart, setCart]=useState([])
  const loadCart = async()=>{
    const response = await axios.get('/api/cart-items?expand=product')
    setCart(response.data);
  };
  useEffect(()=>{
    
    loadCart();
  },[]);

  return (
    <AuthProvider>
      <SidebarProvider>
        <AppRoutes cart={cart} loadCart={loadCart} />
      </SidebarProvider>
    </AuthProvider>
  )
}

export default App