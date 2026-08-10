import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { useSidebar } from '../context/SidebarContext';
import { useAuth } from '../context/AuthContext';
import './Header.css';
export function Header({ cart=[] }){
    let totalQuantity=0;
    cart.forEach((cartItem)=>{
        totalQuantity += cartItem.quantity;
    })

    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const navigate = useNavigate();
    const { toggleSidebar } = useSidebar();
    const { isLoggedIn } = useAuth();
    const searchInputRef = useRef(null);

    const searchChanged = (event)=>{
        setSearch(event.target.value);
    }

    const searchClicked = ()=>{
        runSearch(search);
    }

    const runSearch = (term) => {
        const trimmed = term.trim();
        navigate(trimmed ? `/?search=${encodeURIComponent(trimmed)}` : '/');
    };

    // Live search: as the person types, wait a short pause then
    // update the results automatically, instead of requiring a click.
    // Skip navigating if the debounced value already matches the URL —
    // this is what stops it from firing (and redirecting home) on mount.
    useEffect(() => {
        const timer = setTimeout(() => {
            const trimmed = search.trim();
            const currentSearchParam = searchParams.get('search') || '';
            if (trimmed === currentSearchParam) {
                return;
            }
            runSearch(search);
        }, 350);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search]);

    const openMobileSearch = () => {
        setIsMobileSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 0);
    };

    const closeMobileSearch = () => {
        setIsMobileSearchOpen(false);
    };

    return(
        <>
            <div className={`header ${isMobileSearchOpen ? 'mobile-search-open' : ''}`}>
            <div className="left-section">
                <button className="menu-button" onClick={toggleSidebar} aria-label="Open menu">
                    <span className="menu-bar"></span>
                    <span className="menu-bar"></span>
                    <span className="menu-bar"></span>
                </button>
                <NavLink to="/" className="header-link logo-link">
                <svg className="logo-mark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Home">
                    <path d="M6.5 8H17.5L18.3 20.5C18.35 21.33 17.68 22 16.85 22H7.15C6.32 22 5.65 21.33 5.7 20.5L6.5 8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
                    <path d="M9 8V6.5C9 4.57 10.57 3 12.5 3C14.43 3 16 4.57 16 6.5V8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
                </NavLink>
            </div>

            <div className="middle-section">
                <button className="mobile-search-toggle" onClick={openMobileSearch} aria-label="Search">
                    <svg className="search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8"/>
                        <path d="M20 20L15.8 15.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                </button>

                <div className="search-input-wrap">
                    <button className="mobile-search-back" onClick={closeMobileSearch} aria-label="Close search">
                        &larr;
                    </button>
                    <input className="search-bar" type="text" placeholder="Search"
                    ref={searchInputRef}
                    value={search}
                    onChange={searchChanged} />

                    <button className="search-button" onClick={searchClicked} aria-label="Submit search">
                    <svg className="search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8"/>
                        <path d="M20 20L15.8 15.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                    </button>
                </div>
            </div>

            <div className="right-section">
                <NavLink className={({isActive}) => `orders-link header-link ${isActive ? 'active' : ''}`} to="/orders">
                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className={({isActive}) => `login-link header-link ${isActive ? 'active' : ''}`} to="/login">
                    <span className="login-text">{isLoggedIn ? 'Account' : 'Log in'}</span>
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