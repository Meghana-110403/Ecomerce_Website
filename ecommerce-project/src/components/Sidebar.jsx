import { NavLink, Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

export const CATEGORY_OPTIONS = [
    { label: 'Apparel', keyword: 'apparel' },
    { label: 'Kitchen', keyword: 'kitchen' },
    { label: 'Footwear', keyword: 'footwear' },
    { label: 'Home', keyword: 'home' },
    { label: 'Bathroom', keyword: 'bathroom' },
    { label: 'Appliances', keyword: 'appliances' },
    { label: 'Accessories', keyword: 'accessories' },
    { label: 'Bedroom', keyword: 'bedroom' },
    { label: 'Sports', keyword: 'sports' },
    { label: 'Dining', keyword: 'dining' },
];

export const PRICE_OPTIONS = [
    { label: 'All prices', value: 'all' },
    { label: 'Under $10', value: 'under-10' },
    { label: '$10 - $25', value: '10-25' },
    { label: '$25 - $50', value: '25-50' },
    { label: '$50 & above', value: 'over-50' },
];

export function Sidebar({ isOpen, onClose, filters, onToggleCategory, onPriceChange, onClearFilters }) {
    const { isLoggedIn, user, logout } = useAuth();

    return (
        <>
            <div
                className={`sidebar-backdrop ${isOpen ? 'sidebar-backdrop-visible' : ''}`}
                onClick={onClose}
            />

            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <span className="sidebar-title">Menu</span>
                    <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
                        &times;
                    </button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/" className={({isActive}) => `sidebar-nav-link ${isActive ? 'active' : ''}`} onClick={onClose}>
                        Home
                    </NavLink>
                    <NavLink to="/orders" className={({isActive}) => `sidebar-nav-link ${isActive ? 'active' : ''}`} onClick={onClose}>
                        Orders
                    </NavLink>
                    <NavLink to="/checkout" className={({isActive}) => `sidebar-nav-link ${isActive ? 'active' : ''}`} onClick={onClose}>
                        Cart
                    </NavLink>

                    {isLoggedIn ? (
                        <>
                            <div className="sidebar-user">Signed in as {user.name}</div>
                            <button className="sidebar-nav-link sidebar-logout" onClick={() => { logout(); onClose(); }}>
                                Log out
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="sidebar-nav-link" onClick={onClose}>
                            Log in
                        </Link>
                    )}
                </nav>

                <div className="sidebar-divider" />

                <div className="sidebar-filters">
                    <div className="sidebar-filters-header">
                        <span className="sidebar-section-title">Filters</span>
                        <button className="sidebar-clear" onClick={onClearFilters}>
                            Clear
                        </button>
                    </div>

                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Category</div>
                        {CATEGORY_OPTIONS.map((option) => (
                            <label className="sidebar-checkbox" key={option.keyword}>
                                <input
                                    type="checkbox"
                                    checked={filters.categories.includes(option.keyword)}
                                    onChange={() => onToggleCategory(option.keyword)}
                                />
                                {option.label}
                            </label>
                        ))}
                    </div>

                    <div className="sidebar-section">
                        <div className="sidebar-section-title">Price</div>
                        {PRICE_OPTIONS.map((option) => (
                            <label className="sidebar-radio" key={option.value}>
                                <input
                                    type="radio"
                                    name="price-range"
                                    checked={filters.priceRange === option.value}
                                    onChange={() => onPriceChange(option.value)}
                                />
                                {option.label}
                            </label>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    );
}
