"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function product() {

    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [url, setUrl] = useState("");

    const getProduct = async () => {
        const res = await fetch(`/api/getOne?id=${id}`);
        const data = await res.json();

        setBrand(data.brand);
        setModel(data.model);
        setPrice(data.price);
        setDescription(data.description);
        setUrl(data.url);
    };

     useEffect(() => {
        if(!id) return;
        getProduct();
    }, [id]);

    const updateProduct = async () => {
        if(!id) return;

        const params = new URLSearchParams({
            id: id,
            brand: brand,
            model: model,
            price: price,
            description: description,
            url: url,
        })

        const res = await fetch(`/api/updateProduct?${params}`, {
            method: "PATCH",
        })

        if (res.ok) {
            window.location.reload();
        } else {
            alert("Failed to add product.");
        }
    }

    return (
        <section className="page">
            <p className="eyebrow"></p>
            <h1>- Update {model} -</h1>
            <p className="description"></p>

            <div className="card">
                <form>
                    <input
                        placeholder="Brand"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                    />

                    <input
                        placeholder="Model"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                    />

                    <input
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <input
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <input
                        placeholder="URL"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />

                    <button type="button" onClick={updateProduct} className="updateButton">
                        Update Product
                    </button>
                </form>
            </div>
        </section>
    );
}