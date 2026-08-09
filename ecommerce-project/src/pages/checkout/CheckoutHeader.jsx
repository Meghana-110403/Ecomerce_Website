import { Link } from 'react-router';
import './CheckoutHeader.css';
export function CheckoutHeader({cart=[]}){
    let totalQuantity=0;
    cart.forEach((cartItem)=>{
        totalQuantity += cartItem.quantity;
    })
    return(
        <div className="checkout-header">
            <div className="header-content">
                <div className="checkout-header-left-section">
                    <Link to="/" className="logo-link">
                        <svg className="logo-mark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Home">
                            <path d="M6.5 8H17.5L18.3 20.5C18.35 21.33 17.68 22 16.85 22H7.15C6.32 22 5.65 21.33 5.7 20.5L6.5 8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
                            <path d="M9 8V6.5C9 4.57 10.57 3 12.5 3C14.43 3 16 4.57 16 6.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
                        </svg>
                    </Link>
                </div>

                <div className="checkout-header-middle-section">
                Checkout (<Link className="return-to-home-link"
                    to="/">{totalQuantity} items</Link>)
                </div>

                <div className="checkout-header-right-section">
                    <img src="images/icons/checkout-lock-icon.png" />
                </div>
            </div>
        </div>
    );
}