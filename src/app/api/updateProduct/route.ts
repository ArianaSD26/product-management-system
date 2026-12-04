import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function PATCH(request: NextRequest) {
    try{
        await authenticate();

        const { searchParams } = new URL(request.url);

        const id = searchParams.get("id");
        const brand = searchParams.get("brand");
        const model = searchParams.get("model");
        const price = searchParams.get("price");
        const description = searchParams.get("description");

        if (!id || !brand || !model || price === null || price.trim() === "" || !description) {
            return NextResponse.json(
                { error: "ID, brand, model, price and description are required" },
                { status: 400 }
            );
        }

        const product = await db.collection("products").update(id, {
            brand,
            model,
            price: price,
            description,
        });

        return NextResponse.json(product, { status: 201 });

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Failed to update product" },
            { status: 500 }
        );
    }
}
