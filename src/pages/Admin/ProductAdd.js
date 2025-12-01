import { useEffect, useState } from "react";

export default function ShowProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const abortController = new AbortController();
        const fetchProducts = async () => {
            fetch('https://dummyjson.com/products/?delay=1000', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: 'BMW Pencil'
                }),
                signal: AbortSignal.any([
                    abortController.signal, AbortSignal.timeout(2000)
                ])
            }).then(res => {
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
        return () => {
            abortController.abort();
        };
    }, []);
    return (
        <div>
            {loading && <p>loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {!loading && !error && (
                <ul>
                    {products.map(p => (
                        <li key={p.id}>
                            {p.title}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

fetch(
    'http://localhost:3001/register',
    {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'nguyenle', password: '123456' })
    }).then(res => res.json()).then(data => { console.log(data) }).catch(err => { console.log(err) })
