import axios from 'axios';
import { useState, useEffect } from 'react';
import { Fragment } from 'react';
import { Link } from 'react-router';
import { OrderHeader } from './OrderHeader';
import { OrderDetailsGrid } from './OrderDetailsGrid';
export function OrdersGrid({loadCart}){
    const[orders, setOrders]=useState([]);
    
        useEffect(()=>{
            const fetchOrdersPage = async()=>{
            const response = await axios.get('/api/orders?expand=products')
                setOrders(response.data);
            }
            fetchOrdersPage();
        },[]);
    return(
        <div className="orders-grid">
            {orders.map((order)=>{
                return(
                    <div key={order.id}className="order-container">
                        <OrderHeader order={order}/>

                        <OrderDetailsGrid order={order} loadCart={loadCart} />
                    </div>
                );
            })}
        </div>
    );
}