import { NextResponse } from "next/server";
import {
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/products-store";

export const runtime = "nodejs";

function validateProduct(body) {
  if (!body.name || !body.category || Number.isNaN(Number(body.price))) {
    return "Name, category, and price are required.";
  }

  return null;
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ product });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const error = validateProduct(body);

  if (error) {
    return NextResponse.json({ message: error }, { status: 400 });
  }

  const product = await updateProduct(id, {
    name: body.name,
    category: body.category,
    price: Number(body.price),
  });

  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ message: "Product updated successfully.", product });
}

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const product = await deleteProduct(id);

  if (!product) {
    return NextResponse.json({ message: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ message: "Product deleted successfully.", product });
}

