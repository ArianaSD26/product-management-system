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

        const product = await db.collection("products").create({
            brand,
            model,
            price,
            description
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