import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { Card } from "@heroui/react";
import type { Product } from "@/types";
import DeleteProductButton from "@/components/DeleteProductButton";
export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolvedParams = await searchParams;
  const query = resolvedParams?.q?.trim() || "";

  // 1. Conexión a Supabase desde el servidor
  const supabase = await createClient();

  // 2. Consulta base a la tabla
  let supabaseQuery = supabase.from("products").select("*");

  // 3. Si hay búsqueda, filtramos directamente en la base de datos por name o brand
  if (query) {
    supabaseQuery = supabaseQuery.or(
      `name.ilike.%${query}%,brand.ilike.%${query}%`
    );
  }

  const { data, error } = await supabaseQuery;
  const products = (data as Product[] | null) ?? [];

  return (
    <main className="container mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Catálogo de Productos
          </h1>
          {query && (
            <p className="text-sm text-default-500">
              Resultados para: <span className="font-semibold">&ldquo;{query}&rdquo;</span>
            </p>
          )}
        </div>

        <form method="GET" action="/" className="flex w-full gap-2 sm:w-auto">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Buscar por nombre o marca..."
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary sm:w-64"
          />
          <button
            type="submit"
            className="rounded-medium bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Buscar
          </button>
          {query && (
            <Link
              href="/"
              className="flex items-center rounded-medium border border-default-300 px-3 py-2 text-sm"
            >
              Limpiar
            </Link>
          )}
        </form>
      </div>

      {error ? (
        <div className="rounded-large border border-danger-200 bg-danger-50 p-4 text-sm text-danger-700">
          Error al conectar con la base de datos: {error.message}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-large border border-default-200 p-8 text-center text-default-500">
          No se encontraron productos{query ? ` para "${query}"` : " en la tabla products"}.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.id} className="flex flex-col justify-between p-4">
              <div>
                {product.cover && (
                  <img
                    src={product.cover}
                    alt={product.name}
                    className="mb-4 h-48 w-full rounded-medium object-cover"
                  />
                )}
                {product.brand && (
                  <p className="text-xs font-semibold uppercase text-default-400">
                    {product.brand}
                  </p>
                )}
                <h2 className="mt-1 text-base font-semibold">{product.name}</h2>
              </div>

              {/* Parte inferior de la tarjeta: precio + botón Ver detalles */}
              <div className="mt-4 flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">
                    ${Number(product.price).toFixed(2)}{" "}
                    <span className="text-xs font-normal text-default-500">
                      {product.currency || "MXN"}
                    </span>
                  </span>
                </div>

                <Link
                  href={`/${product.id}`}
                  className="w-full rounded-medium bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Ver detalles
                </Link>

                <DeleteProductButton
                productId={product.id}
                productName={product.name}
                />

              </div>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}