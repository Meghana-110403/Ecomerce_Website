import { OrdersGrid } from './OrdersGrid';
import { Link } from 'react-router';
import { Header } from '../../components/Header';
import './OrdersPage.css';
import ordersFavIcon from '../../assets/images/orders-favicon.png';
export function OrdersPage({cart, loadCart}){
    return(
        <>
            <link rel="icon" type="image/svg+xml" href={ordersFavIcon} />
            <title>Orders</title>

            <Header cart={cart}/>

            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrdersGrid loadCart={loadCart}/>
            </div>
        </>
    );
}