import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function DELETE(request: NextRequest) {
    try {
        await authenticate();

        const { searchParams } = new URL(request.url);

        const id = searchParams.get("id");

        if(!id) {
            return NextResponse.json(
                { error: "ID is required" },
                { status: 400 }
            )
        }

        const product = await db.collection("products").delete(id);



        return NextResponse.json(product, { status: 201 });

        } catch (error) {
            console.error(error);

        return NextResponse.json(
            { error: "Failed to create product" },
            { status: 500 }
        );
    }
}