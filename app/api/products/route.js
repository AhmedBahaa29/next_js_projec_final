import { NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/products-store";

export const runtime = "nodejs";

function validateProduct(body) {
  if (!body.name || !body.category || Number.isNaN(Number(body.price))) {
    return "Name, category, and price are required.";
  }

  return null;
}

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(request) {
  const body = await request.json();
  const error = validateProduct(body);

  if (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }

  const product = await createProduct({
    name: body.name,
    category: body.category,
    price: Number(body.price),
  });

  return NextResponse.json(
    { message: "Product created successfully.", product },
    { status: 201 }
  );
}

