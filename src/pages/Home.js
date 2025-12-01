import { NavLink } from "react-router";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useNavigate } from "react-router";

export default function Home() {
    const { page } = useParams();
    const navigate = useNavigate();
    const pageCount = parseInt(page) ? parseInt(page) : 1;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(30);
    useEffect(() => {
        async function fetchProducts() {
            await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${limit * (pageCount ? pageCount - 1 : 0)}`)
                .then(res => {
                    if (!res.ok) {
                        throw new Error('Lỗi kết nối.');
                    }
                    return res.json();
                }).then(data => {
                    setProducts(data.products);
                    setLoading(false);
                }).catch(error => {
                    setError(error);
                    console.log("error:", error);
                    setLoading(false);
                });
        };
        fetchProducts();
    }, [page, limit]);
    return (
        <>
            <div>
                {loading && <p>loading...</p>}
                {error && <p>Error: {error.message}</p>}
                {!loading && !error && (
                    <>
                        <div style={{ margin: 'auto', maxWidth: '1000px', padding: '50px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                                {products.map(p => (
                                    <div key={p.id} style={{ border: '1px solid black', padding: '10px' }}>
                                        <h4>{p.title}</h4>
                                        <p>Price: {p.price}$</p>
                                        <img style={{ width: 'auto', height: '100px' }} src={p.thumbnail} />
                                        <br />
                                        <NavLink to={`/products/${p.id}`}>View Details</NavLink>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '20px', position: 'fixed', bottom: 0, left: 0, right: 0, backgroundColor: 'white' }}>
                            <button onClick={() => {
                                const prevPage = Math.max(1, pageCount - 1);
                                navigate(`/${prevPage === 1 ? "" : prevPage}`);
                            }}>Previous</button>
                            <span style={{ margin: '0 10px' }}>Page {pageCount}</span>
                            <button onClick={() => {
                                const nextPage = Math.min(7, pageCount + 1);
                                navigate(`/${nextPage}`);
                            }}>Next</button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}