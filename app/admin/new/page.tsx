import Link from "next/link";
import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <main className="container mx-auto max-w-3xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Agregar Nuevo Producto
          </h1>
          <p className="text-sm text-default-500">
            Completa los campos requeridos para guardar el producto en Supabase.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-medium border border-default-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-default-100"
        >
          ← Volver a admin
        </Link>
      </div>

      <ProductForm mode="create" />
    </main>
  );
}