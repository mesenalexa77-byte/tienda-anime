import { createClient } from "@/utils/supabase/server";
import { title } from "@/components/primitives";
import { Avatar, Card } from "@heroui/react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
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

  const cleanCover =
    typeof product.cover === "string"
      ? product.cover.replace(/^"+|"+$/g, "").trim()
      : "";

  const priceNumber = Number(product.price ?? 0);
  const currency = product.currency || "MXN";
  const brand = product.brand || "Tienda";
  const rating = product.rating ?? 5.0;

  return (
    <div className="max-w-7xl mx-auto p-1 md:p-1">
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
        >
          ← Volver al catálogo
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-center items-center bg-gray-50 p-8 rounded-xl border border-gray-100">
          {cleanCover ? (
            <img
              alt={product.name}
              className="pointer-events-none aspect-square w-full max-w-sm rounded-2xl object-cover select-none"
              loading="lazy"
              src={cleanCover}
            />
          ) : (
            <span className="py-20 text-sm text-gray-400">Sin imagen</span>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h1
            className={`${title()} text-2xl md:text-3xl font-bold tracking-tight text-gray-900`}
          >
            {product.name}
          </h1>

          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="text-amber-500">★</span>
              <span className="font-semibold text-gray-800">{rating}</span>
            </span>
            {typeof product.stock === "number" && (
              <span className="text-gray-500">• Stock: {product.stock}</span>
            )}
          </div>

          <div className="text-2xl font-bold text-emerald-600">
            ${priceNumber.toLocaleString("es-MX", { minimumFractionDigits: 2 })}{" "}
            {currency}
          </div>

          {product.description && (
            <Card className="border-none shadow-none bg-gray-50 p-4">
              <Card.Header className="flex flex-col items-start pb-0">
                <Card.Description className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                  {product.description}
                </Card.Description>
              </Card.Header>
            </Card>
          )}

          <Card.Footer className="flex gap-2 items-center pt-4 border-t border-gray-100 mt-2 px-0">
            <Avatar aria-label={`${brand} profile picture`} className="size-6">
              <Avatar.Image
                alt={`${brand} avatar`}
                src="https://media.licdn.com/dms/image/v2/C4E0BAQHTJZvAwzuSmQ/company-logo_200_200/company-logo_200_200/0/1641338984735/corrugados_del_altiplano_logo?e=2147483647&v=beta&t=2G5wANmWN6ZZJAujpCBqFL-_XEfruEPqtFIhfXTJ1Eo"
              />
              <Avatar.Fallback className="text-xs">IH</Avatar.Fallback>
            </Avatar>
            <span className="text-xs text-gray-500 font-medium">
              By {brand}
            </span>
          </Card.Footer>
        </div>
      </div>
    </div>
  );
}