"use client";

import { useState, useEffect, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProductById, updateProductService } from "@/services/products-service";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params?.id;

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [currency, setCurrency] = useState("MXN");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [rating, setRating] = useState("5");
  const [cover, setCover] = useState("");
  const [imagesText, setImagesText] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    async function loadProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        const product = Array.isArray(data)
          ? data[0]
          : data?.product ?? data?.data ?? data;

        if (!product) {
          setErrorMsg("No se encontró el producto.");
          return;
        }

        setName(product.name || "");
        setBrand(product.brand || "");
        setCurrency(product.currency || "MXN");
        setPrice(String(product.price ?? ""));
        setStock(String(product.stock ?? 0));
        setRating(String(product.rating ?? 0));
        setCover(product.cover || "");
        setImagesText(
          Array.isArray(product.images) ? product.images.join(", ") : ""
        );
        setDescription(product.description || "");
      } catch (err: any) {
        setErrorMsg(err?.message || "Error al cargar el producto.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!id) return;
    setErrorMsg(null);

    const cleanName = name.trim();
    const cleanBrand = brand.trim();
    const cleanCurrency = currency.trim();
    const numericPrice = Number(price);
    const numericStock = Number(stock);
    const numericRating = Number(rating);

    if (!cleanName || !cleanBrand || !cleanCurrency) {
      setErrorMsg("Nombre, marca y moneda son obligatorios.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setErrorMsg("El precio debe ser un número válido mayor o igual a 0.");
      return;
    }

    if (!Number.isInteger(numericStock) || numericStock < 0) {
      setErrorMsg("Las existencias deben ser un entero mayor o igual a 0.");
      return;
    }

    if (!Number.isFinite(numericRating) || numericRating < 0 || numericRating > 5) {
      setErrorMsg("La calificación debe estar entre 0 y 5.");
      return;
    }

    const extraImages = imagesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const cleanCover = cover.trim();
    const images =
      extraImages.length > 0
        ? extraImages
        : cleanCover
          ? [cleanCover]
          : [];

    const payload = {
      name: cleanName,
      brand: cleanBrand,
      currency: cleanCurrency,
      price: numericPrice,
      stock: numericStock,
      rating: numericRating,
      cover: cleanCover,
      images,
      description: description.trim(),
    };

    try {
      setSaving(true);
      await updateProductService(Number(id), payload);
      router.push(`/products/${id}`);
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err?.message || "No se pudo actualizar el producto.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-gray-400">
        Cargando datos del producto...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-6">
        <Link
          href={`/products/${id}`}
          className="text-sm font-medium text-emerald-400 hover:underline"
        >
          ← Volver al detalle
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-2">
          Editar Producto
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 bg-zinc-900 border border-gray-800 p-6 rounded-2xl text-white"
      >
        {errorMsg && (
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-700 text-red-200 text-sm">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Nombre *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Marca *
            </label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Precio *
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Moneda *
            </label>
            <input
              type="text"
              required
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Stock (entero) *
            </label>
            <input
              type="number"
              step="1"
              min="0"
              required
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Calificación (0-5) *
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              required
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            URL de portada (cover)
          </label>
          <input
            type="url"
            value={cover}
            onChange={(e) => setCover(e.target.value)}
            className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            URLs de imágenes adicionales (separadas por coma)
          </label>
          <input
            type="text"
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Descripción
          </label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            href={`/products/${id}`}
            className="px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-zinc-800 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors"
          >
            {saving ? "Guardando cambios..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}