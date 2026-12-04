"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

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
            <div className="card product-container">
                <div className="image-container">
                    <Image
                        src={product.url}
                        alt={product.model}
                        width={300}
                        height={300}
                        className="productImage"
                    />
                </div>

                <div className="productInfo">
                    <h2>{product.model}</h2>
                    <p>Brand: {product.brand}</p>
                    <p><strong>€{product.price}</strong></p>
                    <h4>Description</h4>
                    <p>{product.description}</p>
                </div>
            </div>
        </section>
    );
}