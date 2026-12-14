import { getAllProducts, createProduct } from "./dataSource";
import { NextResponse } from "next/server";


// Endpoint GET para obtener la lista de productos 
export async function GET() {
    try {
        const products = await getAllProducts();
        return Response.json(products, { status: 200 });
    } catch (error) {
        return Response.json({ error: "Error al obtener productos" }, { status: 500 });
    }
}

// Endpoint POST para agregar un nuevo producto
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validación básica opcional
    if (!body.name) {
      return NextResponse.json(
        { error: "El nombre del producto es obligatorio" },
        { status: 400 }
      );
    }

    // Llama a la función del dataSource que inserta en Supabase
    const newProduct = await createProduct(body);

    return NextResponse.json(
      {
        status: "success",
        message: "Producto agregado correctamente a Supabase",
        product: newProduct,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Error al crear el producto" },
      { status: 400 }
    );
  }
}