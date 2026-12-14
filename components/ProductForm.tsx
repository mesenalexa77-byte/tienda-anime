"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import type { Product } from "@/types";

interface ProductFormProps {
  mode: "create" | "edit";
  initialProduct?: Partial<Product> | null;
}
export default function ProductForm({ mode, initialProduct }: ProductFormProps) {
  const router = useRouter();

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [brand, setBrand] = useState(initialProduct?.brand ?? "");
  const [price, setPrice] = useState(
    initialProduct?.price !== undefined && initialProduct?.price !== null
      ? String(initialProduct.price)
      : ""
  );
  const [currency, setCurrency] = useState(initialProduct?.currency || "MXN");
  const [stock, setStock] = useState(
    initialProduct?.stock !== undefined && initialProduct?.stock !== null
      ? String(initialProduct.stock)
      : "1"
  );
  const [rating, setRating] = useState(
    initialProduct?.rating !== undefined && initialProduct?.rating !== null
      ? String(initialProduct.rating)
      : "5"
  );
  const [cover, setCover] = useState(
    typeof initialProduct?.cover === "string"
      ? initialProduct.cover.replace(/^"+|"+$/g, "").trim()
      : ""
  );
  const [description, setDescription] = useState(
    initialProduct?.description ?? ""
  );

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedBrand = brand.trim();
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);
    const parsedRating = Number(rating);

    if (!trimmedName) {
      setErrorMsg("El nombre del producto es obligatorio.");
      return;
    }
    if (!trimmedBrand) {
      setErrorMsg("La marca del producto es obligatoria.");
      return;
    }
    if (!price.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMsg("Ingresa un precio válido mayor a 0.");
      return;
    }
    if (stock.trim() === "" || Number.isNaN(parsedStock) || parsedStock < 0) {
      setErrorMsg("Ingresa una cantidad de stock válida (0 o mayor).");
      return;
    }
    if (
      rating.trim() === "" ||
      Number.isNaN(parsedRating) ||
      parsedRating < 0 ||
      parsedRating > 5
    ) {
      setErrorMsg("La calificación debe estar entre 0 y 5.");
      return;
    }
  const payload = {
      name: trimmedName,
      brand: trimmedBrand,
      price: parsedPrice,
      currency: currency.trim() || "MXN",
      stock: Math.trunc(parsedStock),
      cover: cover.trim() || null,
      description: description.trim() || null,
    };
    setIsSaving(true);
    const supabase = createClient();

    if (mode === "create") {
      const { error } = await supabase.from("products").insert([payload]);
      setIsSaving(false);

      if (error) {
        setErrorMsg(`Error al guardar el producto: ${error.message}`);
        return;
      }
    } else {
      if (!initialProduct?.id) {
        setIsSaving(false);
        setErrorMsg("No se encontró el ID del producto para actualizar.");
        return;
      }

      const { error } = await supabase
        .from("products")
        .update(payload)
        .eq("id", initialProduct.id);

      setIsSaving(false);

      if (error) {
        setErrorMsg(`Error al actualizar el producto: ${error.message}`);
        return;
      }
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-default-200 bg-content1 p-6 shadow-sm"
    >
      {errorMsg && (
        <div
          role="alert"
          className="rounded-medium border border-danger-300 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700"
        >
          {errorMsg}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Nombre del producto <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Figura Nendoroid Gojo Satoru"
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Marca <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Ej. Good Smile Company"
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Precio <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="299.00"
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Moneda</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-medium border border-default-300 bg-background px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="MXN">MXN</option>
            <option value="USD">USD</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Stock <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            step="1"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="10"
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Rating (0 - 5)
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            placeholder="4.8"
            className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">
          URL de imagen (cover)
        </label>
        <input
          type="url"
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          placeholder="https://..."
          className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Descripción</label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Escribe los detalles del producto..."
          className="w-full rounded-medium border border-default-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <Link
          href="/admin"
          className="rounded-medium border border-default-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-default-100"
        >
          Cancelar
        </Link>
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-medium bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
        {isSaving
          ?"Guardando..."
          :mode === "create"
            ? "Guardar producto"
            : "Actualizar producto"}  
        </button>
      </div>
    </form>
  );
}
