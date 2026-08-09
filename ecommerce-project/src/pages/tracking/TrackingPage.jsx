import { Link, useParams } from 'react-router';
import './TrackingPage.css';
import '../../components/header.css';
import trackingFavIcon from '../../assets/images/tracking-favicon.png'
import { Header } from '../../components/Header';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import axios from 'axios';
export function TrackingPage({cart}){
    const {orderId, productId} = useParams();
    const [order, setOrder] = useState(null);
    useEffect(()=>{
        const fetchOrder = async()=>{
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data);
        };
        fetchOrder();
    },[orderId]);
    if(!order){
        return null;
    }
    const orderProduct = order.products.find(
        (p)=>p.product.id === productId
    );
    const totalDeliveryTimeMs= orderProduct.estimatedTimeDeliveryTimeMs - order.orderTimeMs;
    const timePassesMs = dayjs().valueOf() - order.orderTimeMs;
    let deliveryPercent = (timePassesMs / totalDeliveryTimeMs)*100;
    if(deliveryPercent > 100){
        deliveryPercent=100;
    }
    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent === 100;
    return(
        <>
            <link rel="icon" type="image/svg+xml" href={trackingFavIcon} />
            <title>Tracking</title>
            <Header cart={cart} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>
                    <div className="delivery-date">
                        {isDelivered ? 'Delivered on' : 'Arriving on'}{' '}
                        {dayjs(orderProduct.estimatedTimeDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>
                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>
                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>
                    <img className="product-image" src={orderProduct.product.image} />
                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
                            Delivered
                        </div>
                    </div>
                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width:`${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    );
}