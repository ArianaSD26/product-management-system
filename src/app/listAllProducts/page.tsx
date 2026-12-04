"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
    const [products, setProducts] = useState<any[]>([]);
    
    const getProducts = async () => {
        const res = await fetch("/api/getAll");
        setProducts(await res.json());
    };

    useEffect(() => {
        getProducts();
    }, []);

    const deleteProduct = async (id: string) => {
        await fetch(`/api/deleteProduct?id=${id}`, {
            method: "DELETE",
        });
    };

    return (
        <section className="page">
            <h1>Product Management System</h1>
            <div className="card">
                <h2>Product List</h2>
                <button>
                    <Link href={`/addProduct`}>
                        Add New Product
                    </Link>
                </button>
                <table>
                    <thead>
                        <tr>
                            <th>Brand</th>
                            <th>Model</th>
                            <th>Price</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.brand}</td>
                                <td>
                                    <Link href={`/singleProduct?id=${product.id}`}>
                                        {product.model}
                                    </Link>
                                </td>
                                <td>€{product.price}</td>
                                <td>{product.description}</td>
                                <td>
                                    <button>
                                        <Link href={`/updateProduct?id=${product.id}`}>
                                            Update
                                    </Link>
                                    </button>
                                </td>
                                <td>
                                    <button onClick={() => deleteProduct(product.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}