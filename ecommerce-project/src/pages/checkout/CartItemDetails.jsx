import { formatMoney } from "../../utils/money";
import axios from "axios";
import { useState } from "react";
export function CartItemDetails({cartItem, loadCart}){
    const [quantity, setQuantity] = useState(cartItem.quantity);

    const deleteCartItems = async()=>{
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        loadCart();
    }

    const changeQuantity = async(newQuantity)=>{
        if (newQuantity < 1) return;
        setQuantity(newQuantity);
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity: newQuantity
        });
        await loadCart();
    }

    const increaseQuantity = ()=>{
        changeQuantity(quantity + 1);
    }

    const decreaseQuantity = ()=>{
        changeQuantity(quantity - 1);
    }

    return(
        <>
            <img className="product-image"
            src={cartItem.product.image}/>
            <div className="cart-item-details">
                <div className="product-name">
                    {cartItem.product.name}
                </div>
                <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span className="quantity-stepper-label">Quantity:</span>
                    <div className="quantity-stepper">
                        <button className="quantity-stepper-btn"
                        onClick={decreaseQuantity}
                        disabled={quantity <= 1}>
                            &minus;
                        </button>
                        <span className="quantity-stepper-value">{quantity}</span>
                        <button className="quantity-stepper-btn"
                        onClick={increaseQuantity}>
                            +
                        </button>
                    </div>
                    <span className="delete-quantity-link link-primary"
                    onClick={deleteCartItems}>
                        Remove
                    </span>
                </div>
            </div>
        </>
    );
}