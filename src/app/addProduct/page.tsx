"use client";

import { useState } from "react";

export default function Home() {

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
            <h1>Add Product</h1>

            <div className="card">
                <h2>Send this to the db!</h2>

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
            </div>
        </section>
    );
}