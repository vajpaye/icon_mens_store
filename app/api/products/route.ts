import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const { getAllProducts } = await import("@/lib/supabase/products");
    const products = await getAllProducts();
    return NextResponse.json(products);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[GET /api/products]", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { createProduct } = await import("@/lib/supabase/products");
    const product = await createProduct(body);
    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[POST /api/products]", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
