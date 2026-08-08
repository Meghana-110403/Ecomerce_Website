import axios from 'axios';
import { useState,useEffect } from 'react';
import {Link} from 'react-router';
import { CheckoutHeader } from './CheckoutHeader';
import cartFavIcon from '../../assets/images/cart-favicon.png'
import './CheckoutPage.css';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
export function CheckoutPage({cart}){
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
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <Link to="/">
                            <img className="logo" src="images/logo.png" />
                            <img className="mobile-logo" src="images/mobile-logo.png" />
                        </Link>
                    </div>

                    <div className="checkout-header-middle-section">
                    Checkout (<Link className="return-to-home-link"
                        to="index.html">3 items</Link>)
                    </div>

                    <div className="checkout-header-right-section">
                    <img src="images/icons/checkout-lock-icon.png" />
                    </div>
                </div>
            </div>
            <div className="checkout-page">
                <div className="page-title">Review your order</div>
                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />
                    <PaymentSummary />
                </div>
            </div>
        </>
    );
}