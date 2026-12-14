import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import type { Product } from "@/types";
import DeleteProductButton from "@/components/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id", { ascending: true });

  const products = (data as Product[] | null) ?? [];

  return (
    <main className="container mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Administración de Productos
          </h1>
          <p className="text-sm text-default-500">
            Gestiona los registros almacenados en la tabla <code>products</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-medium border border-default-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-default-100"
          >
            ← Ver catálogo
          </Link>
          <Link
            href="/admin/new"
            className="rounded-medium bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            + Nuevo producto
          </Link>
        </div>
      </div>

      {error ? (
        <div className="rounded-large border border-danger-200 bg-danger-50 p-4 text-sm text-danger-700">
          Error al cargar productos: {error.message}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-large border border-default-200 p-8 text-center">
          <p className="mb-4 text-default-500">
            No hay productos registrados todavía.
          </p>
          <Link
            href="/admin/new"
            className="inline-block rounded-medium bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Agregar primer producto
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-default-200 bg-content1">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-default-200 bg-default-100/60 text-xs uppercase text-default-500">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Producto</th>
                <th className="px-4 py-3">Marca</th>
                <th className="px-4 py-3">Precio</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-default-200">
              {products.map((product) => {
                const cleanCover =
                  typeof product.cover === "string"
                    ? product.cover.replace(/^"+|"+$/g, "").trim()
                    : "";

                return (
                  <tr key={product.id} className="hover:bg-default-50">
                    <td className="px-4 py-3 font-mono text-xs text-default-500">
                      {product.id}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {cleanCover ? (
                          <img
                            src={cleanCover}
                            alt={product.name}
                            className="h-11 w-11 rounded-medium object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 items-center justify-center rounded-medium bg-default-100 text-[10px] text-default-400">
                            Sin foto
                          </div>
                        )}
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-default-500">
                      {product.brand || "-"}
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      ${Number(product.price ?? 0).toFixed(2)}{" "}
                      <span className="text-xs font-normal text-default-400">
                        {product.currency || "MXN"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-default-600">
                      {typeof product.stock === "number" ? product.stock : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/${product.id}/edit`}
                          className="rounded-medium border border-default-300 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-default-100"
                        >
                          Editar
                        </Link>
                        <div className="w-24">
                          <DeleteProductButton
                          productId={product.id}
                          productName={product.name}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
