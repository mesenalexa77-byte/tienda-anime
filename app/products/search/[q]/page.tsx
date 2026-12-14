import { searchProducts } from "@/services/products-service";

interface SearchPageProps {
  params: Promise<{ q: string }>;
}

export default async function SearchResultsPage({ params }: SearchPageProps) {
  const { q } = await params;
  const decodedQuery = decodeURIComponent(q);
  const results = await searchProducts(decodedQuery);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Resultados de búsqueda para: "{decodedQuery}"</h1>
      
      {results.length === 0 ? (
        <p className="text-gray-500">No se encontraron productos coincidentes.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((product: any) => (
            <div key={product.id} className="border p-4 rounded-xl shadow-sm">
              <h2 className="font-bold">{product.name}</h2>
              <p className="text-emerald-600">${product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}