import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET(request: NextRequest) {
    try {
        await authenticate();

        const { searchParams } = new URL(request.url);

        const brand = searchParams.get("brand");
        const model = searchParams.get("model");
        const price = searchParams.get("price");
        const description = searchParams.get("description");
        const url = searchParams.get("url");

        if(!brand || !model || !description || price === null || price.trim() === "") {
            return NextResponse.json(
                { error: "All fields required" },
                { status: 400 }
            )
        }

        const product = await db.collection("products").create({
            brand,
            model,
            price,
            description,
            url
        });

        return NextResponse.json(product, { status: 201 });

        } catch (error) {
            console.error(error);

        return NextResponse.json(
            { error: "Failed to create product" },
            { status: 500 }
        );
    }
}