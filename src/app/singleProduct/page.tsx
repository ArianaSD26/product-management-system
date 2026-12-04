"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function Home() {
    const searchParams = useSearchParams();
    const id = searchParams.get("id");
    const [product, setProduct] = useState<any>(null);
    
    const getProduct = async () => {
        const res = await fetch(`/api/getOne?id=${id}`);
        setProduct(await res.json());
    };

    useEffect(() => {
        if (id) {
            getProduct();
        }
    }, [id]);

    if (!id) {
        return <p>No product</p>;
    }

    if (!product) {
        return <p>Loading...</p>
    }

    return (
        <section className="page">
            <p className="eyebrow"></p>
            <h1>- {product.model} -</h1>
            <p className="description"></p>
            <div className="card">
                <p>Brand: {product.brand} </p>
                <p>Price: €{product.price} </p>
                <p>Description: {product.description}</p>
            </div>
        </section>
    );
}