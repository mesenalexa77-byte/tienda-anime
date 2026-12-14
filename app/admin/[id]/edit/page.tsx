import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  return (
    <main className="container mx-auto max-w-3xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Editar Producto
          </h1>
          <p className="text-sm text-default-500">
            Modificando el registro #{product.id}:{" "}
            <span className="font-medium">{product.name}</span>
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-medium border border-default-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-default-100"
        >
           Volver a admin
        </Link>
      </div>

      <ProductForm mode="edit" initialProduct={product} />
    </main>
  );
} 


