"use client";

import { useState } from "react";

export default function addProduct() {

    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");

    async function saveData() {
    const params = new URLSearchParams({
    brand: brand,
    model: model,
    price: price,
    description: description
    });

    await fetch(`/api/saveData?${params}`, {
    method: "GET",
    });
    }

    return (
        <section className="page">
            <p className="eyebrow"></p>
            <h1>- Add a Product -</h1>
            <p className="description"></p>

            <div className="card">
                <form>
                    <input
                        placeholder="Brand"
                        onChange={(e) => setBrand(e.target.value)}
                    />

                    <input
                        placeholder="Model"
                        onChange={(e) => setModel(e.target.value)}
                    />

                    <input
                        placeholder="Price"
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <input
                        placeholder="Description"
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button onClick={saveData}>Add Product</button>
                </form>
            </div>
        </section>
    );
}