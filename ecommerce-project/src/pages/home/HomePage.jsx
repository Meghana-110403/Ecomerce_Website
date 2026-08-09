import { Header } from '../../components/Header';
import axios from 'axios';
import { useEffect, useState } from 'react';
import {ProductsGrid} from './ProductsGrid';
import './HomePage.css';
import homeFavIcon from '../../assets/images/home-favicon.png';
export function HomePage({cart, loadCart}){
    const[products, setProducts] = useState([]);
    
    useEffect(()=>{
        const fetchHomePage = async()=>{
        const response = await axios.get('/api/products')
            setProducts(response.data)
        }
        fetchHomePage();
    },[]);
    
    return(
        <>
            <title>Ecommerce Project</title>
            <link rel="icon" type="image/svg+xml" href={homeFavIcon} />

            <Header cart={cart} />

            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart}/>
            </div>
        </>
    );
}