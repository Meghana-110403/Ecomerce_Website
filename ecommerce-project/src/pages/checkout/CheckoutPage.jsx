import axios from 'axios';
import { useState,useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import cartFavIcon from '../../assets/images/cart-favicon.png'
import './CheckoutPage.css';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
export function CheckoutPage({cart, loadCart}){
    const[deliveryOptions, setDeliveryOptions] = useState([]);
    useEffect(()=>{
        const fetchCheckOutPage = async()=>{
        const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data)
        }
        fetchCheckOutPage();
    },[]);
    return(
        <>
            <link rel="icon" type="image/svg+xml" href={cartFavIcon} />
            <title>Checkout</title>
            <CheckoutHeader cart={cart} />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>
                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                    <PaymentSummary cart={cart} loadCart={loadCart}/>
                </div>
            </div>
        </>
    );
}