import { useEffect, useState } from "react";

export default function ShowProducts() {
    const [error, setError] = useState(null);
    useEffect(() => {
        const deleteProducts = async () => {
            fetch('https://dummyjson.com/products/?delay=1000', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
            }).then(res => {
                if (!res.ok) {
                    throw new Error('Lỗi kết nối.');
                }
                return res.json();
            }).catch(error => {
                setError(error);
                console.log("error:", error);
                setLoading(false);
            });
        };
        deleteProducts();
    }, []);
}

const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

fetch(`http://localhost:8000/posts/6/delete`, {
    method: 'DELETE', // Phương thức DELETE
    headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': csrfToken // Thêm CSRF token vào headers
    }
})
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json(); // Xử lý phản hồi
    })
    .then(data => {
        console.log('Success:', data); // Xử lý thành công
        // Bạn có thể thêm mã để xóa bài viết khỏi giao diện người dùng
    })
    .catch(error => {
        console.error('Error:', error); // In ra lỗi nếu có
    });

    