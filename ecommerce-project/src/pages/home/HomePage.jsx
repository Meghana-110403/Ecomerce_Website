import { Header } from '../../components/Header';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import {ProductsGrid} from './ProductsGrid';
import './HomePage.css';
import homeFavIcon from '../../assets/images/home-favicon.png';
export function HomePage({cart, loadCart}){
    const[products, setProducts] = useState([]);
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');

    useEffect(()=>{
        const fetchHomePage = async()=>{
        const url = search
            ? `/api/products?search=${search}`
            : '/api/products';
        const response = await axios.get(url)
            setProducts(response.data)
        }
        fetchHomePage();
    },[search]);
    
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