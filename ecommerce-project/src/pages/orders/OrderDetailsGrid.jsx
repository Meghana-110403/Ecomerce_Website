import { Fragment } from "react";
import { Link } from "react-router";
import axios from "axios";
import dayjs from "dayjs";
export function OrderDetailsGrid({order, loadCart}){
    const addToCart = async(productId)=>{
        await axios.post('/api/cart-items',{
            productId,
            quantity: 1
        });
        await loadCart();
    }
    return(
        <div className="order-details-grid">
            {order.products.map((OrderProduct)=>{
                return(
                    <Fragment key={OrderProduct.product.id}>
                        <div className="product-image-container">
                            <img src={OrderProduct.product.image} />
                        </div>
                        <div className="product-details">
                            <div className="product-name">
                                {OrderProduct.product.name}
                            </div>
                            <div className="product-delivery-date">
                                Arriving on:{dayjs(OrderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
                            </div>
                            <div className="product-quantity">
                                Quantity: {OrderProduct.quantity}
                            </div>
                            <button className="buy-again-button button-primary" onClick={() => addToCart(OrderProduct.product.id)}>
                                <img className="buy-again-icon" src="images/icons/buy-again.png" />
                                <span className="buy-again-message">Add to Cart</span>
                            </button>
                        </div>
                        <div className="product-actions">
                            <Link to={`/tracking/${order.id}/${OrderProduct.product.id}`}>
                                <button className="track-package-button button-secondary">
                                    Track package
                                </button>
                            </Link>
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
}