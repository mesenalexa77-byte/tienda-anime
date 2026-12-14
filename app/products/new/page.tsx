"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { saveProduct } from "@/services/products-service";

export default function NewProductPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [currency, setCurrency] = useState("MXN");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [rating, setRating] = useState("5");
  const [cover, setCover] = useState("");
  const [imagesText, setImagesText] = useState("");
  const [description, setDescription] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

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
      setErrorMsg("Las existencias deben ser un número entero mayor o igual a 0.");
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
      setSubmitting(true);
      await saveProduct(payload);
      setSuccessMsg("Producto agregado correctamente.");
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err?.message || "No se pudo guardar el producto.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm font-medium text-emerald-400 hover:underline"
        >
          ← Volver al catálogo
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-2">
          Agregar Nuevo Producto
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

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-700 text-emerald-200 text-sm">
            {successMsg}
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
              placeholder="Ej. Teclado mecánico inalámbrico"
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
              placeholder="Ej. Logitech"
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
              placeholder="599.00"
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
              placeholder="MXN"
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
            placeholder="https://..."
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
            placeholder="https://img1.jpg, https://img2.jpg"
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
            placeholder="Describe las características principales del producto..."
            className="w-full rounded-xl bg-zinc-950 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Link
            href="/"
            className="px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:bg-zinc-800 transition-colors"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 disabled:opacity-50 transition-colors"
          >
            {submitting ? "Guardando..." : "Guardar producto"}
          </button>
        </div>
      </form>
    </div>
  );
}