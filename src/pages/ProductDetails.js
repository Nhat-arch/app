import { useParams } from "react-router";
import { useLocation } from "react-router";
import { useState } from "react";
import { useEffect } from "react";
import { NavLink } from "react-router";

export default function ProductDetails() {
    const { id } = useParams();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState({});
    const [reviews, setReviews] = useState([]);
    async function fetchData() {
        await fetch(`https://dummyjson.com/products/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Khong the ket noi product');
                }
                return res.json();
            }).then(data => {
                setProduct(data);
                setReviews(data.reviews || []);
                setLoading(false);
            });
    }
    useEffect(() => {
        fetchData();
    }, []);
    return (
        <>
            {loading ? <h1>Loading...</h1> : <>
                <NavLink to={location.state?.returnTo || "/"}>Quay lại</NavLink>
                <div key={product.id} style={{ border: '1px solid black', margin: 10, padding: 10 }}>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>Price: {product.price}$</p>
                    <p>Rating: {product.rating}</p>
                    <div style={{ display: "flex" }}>
                        {product.images.map((i, index) => (
                            <img key={index} src={i} style={{ width: 100, marginLeft: 10 }} />
                        ))}
                    </div>
                </div>
                <div style={{ border: '1px solid black', margin: 10, padding: 10 }}>
                    {reviews.map(r => (
                        <div key={r}>
                            <h4>{r.reviewerName} || Rating: {r.rating}</h4>
                            <div style={{ border: '1px solid black', margin: 10, padding: 10 }}>
                                <p>{r.comment}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </>}
        </>
    );
}
