import { NextResponse } from "next/server";
import { getProductByid, updateProduct, deleteProduct } from "../dataSource";

// GET: Obtener un producto por ID

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
)
{
  try {
    const { id } = await context.params;
    const productId = Number(id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID de producto no válido" },
        { status: 400 }
      );
    }
    const product = await getProductByid(productId);

    if (!product) {
      return NextResponse.json(
        { error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    console.error("Error al obtener producto por ID:", error);
    return NextResponse.json(
      { error: "Error al obtener el producto" },
      { status: 500 }
    );
  }
}

// PUT: Actualizar un producto por ID
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID de producto no válido" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updated = await updateProduct(productId, body);

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    return NextResponse.json(
      { error: "Error al actualizar el producto" },
      { status: 500 }
    );
  }
}

// DELETE: Eliminar un producto por ID
export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const productId = Number(id);

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID de producto no válido" },
        { status: 400 }
      );
    }

    await deleteProduct(productId);

    return NextResponse.json(
      { message: "Producto eliminado correctamente" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    return NextResponse.json(
      { error: "Error al eliminar el producto" },
      { status: 500 }
    );
  }
}