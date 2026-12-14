import { getProducts } from "@/services/products-service";
import Link from "next/link";
import { Card } from "@heroui/react";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }> | { q?: string };
}) {
  let query = "";
  try {
    const resolvedParams = await searchParams;
    query = resolvedParams?.q?.toLowerCase() || "";
  } catch (e) {
    query = "";
  }

  let products = [];
  try {
    products = await getProducts();
  } catch (e) {
    products = [];
  }

  const safeProducts = Array.isArray(products) ? products : [];
  
  const filteredProducts = query
    ? safeProducts.filter(
        (product: any) =>
          (product?.name && product.name.toLowerCase().includes(query)) ||
          (product?.brand && product.brand.toLowerCase().includes(query))
      )
    : safeProducts;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Catálogo de Productos
        </h1>
        <Link
          href="/products/new"
          className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors"
        >
          + Agregar producto
        </Link>
      </div>
      
      {/* Formulario de búsqueda */}
      <form method="GET" className="mb-8">
        <input 
          type="text" 
          name="q" 
          defaultValue={query}
          placeholder="Buscar por nombre o marca (ej. Lenovo, Xiaomi)..." 
          className="w-full max-w-md border border-gray-700 bg-gray-900 text-white p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </form>

      {filteredProducts.length === 0 && (
        <p className="text-gray-400 text-lg">No se encontraron productos que coincidan con &quot;{query}&quot;.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product: any) => (
          <Card key={product.id || Math.random()} className="p-4 border border-gray-800 shadow-sm flex flex-col justify-between bg-zinc-900 rounded-2xl">
            <div>
              <img
                src={product?.cover || product?.images?.[0] || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop"}
                alt={product?.name || "Producto"}
                className="aspect-square w-full object-cover rounded-xl mb-4 bg-gray-800"
              />
              <h2 className="font-bold text-white text-lg mb-2 line-clamp-2">{product?.name}</h2>
              <p className="text-emerald-400 font-bold text-xl mb-4">
                ${product?.price?.toLocaleString("es-MX", { minimumFractionDigits: 2 }) || "0.00"} {product?.currency || "MXN"}
              </p>
            </div>
            <Link 
              href={`/products/${product?.id}`} 
              className="w-full py-2 px-4 bg-white text-black text-center font-semibold rounded-xl hover:bg-gray-200 transition-colors block"
            >
              Ver detalles
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}