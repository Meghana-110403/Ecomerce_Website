import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import './Header.css';
export function Header({ cart=[] }){
    let totalQuantity=0;
    cart.forEach((cartItem)=>{
        totalQuantity += cartItem.quantity;
    })

    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const navigate = useNavigate();

    const searchChanged = (event)=>{
        setSearch(event.target.value);
    }

    const searchClicked = ()=>{
        navigate(`/?search=${search}`);
    }

    return(
        <>
            <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link logo-link">
                <svg className="logo-mark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Home">
                    <path d="M6.5 8H17.5L18.3 20.5C18.35 21.33 17.68 22 16.85 22H7.15C6.32 22 5.65 21.33 5.7 20.5L6.5 8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
                    <path d="M9 8V6.5C9 4.57 10.57 3 12.5 3C14.43 3 16 4.57 16 6.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
                </NavLink>
            </div>

            <div className="middle-section">
                <input className="search-bar" type="text" placeholder="Search"
                value={search}
                onChange={searchChanged} />

                <button className="search-button" onClick={searchClicked}>
                <img className="search-icon" src="images/icons/search-icon.png" />
                </button>
            </div>

            <div className="right-section">
                <NavLink className={({isActive}) => `orders-link header-link ${isActive ? 'active' : ''}`} to="/orders">
                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className="cart-link header-link" to="/checkout">
                <img className="cart-icon" src="images/icons/cart-icon.png" />
                <div className="cart-quantity">{totalQuantity}</div>
                <div className="cart-text">Cart</div>
                </NavLink>
            </div>
            </div>
        </>
    );
}