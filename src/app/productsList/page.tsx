"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function productsList() {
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
            <p className="eyebrow"></p>
            <h1>- Products List -</h1>
            <p className="description"></p>
            
            <div className="card">
                <Link href={`/addProduct`} className="addProduct">
                    Add New Product
                </Link>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                            <th>Brand</th>
                            <th>Model</th>
                            <th>Price</th>
                            <th>Description</th>
                            <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>{product.brand}</td>
                                    <td>{product.model}</td>
                                    <td>€{product.price}</td>
                                    <td>{product.description}</td>
                                    <td>
                                        <Link href={`/singleProduct?id=${product.id}`} className="action">
                                            View
                                        </Link>
                                        <Link href={`/updateProduct?id=${product.id}`} className="action">
                                            Update
                                        </Link>
                                        <button onClick={() => deleteProduct(product.id)} className="action">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                </div>
            <div style={{ height: "20px" }} />
        </section>
    );
}