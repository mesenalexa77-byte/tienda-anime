
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/app/api/products/data";
import {
    saveProduct,
    updateProductService,
} from "@/services/products-service";

interface Props {
    product?: Product;
}

export function ProductForm({ product }: Props) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const numericId = product ? Number(product.id) : 0;
    const isEditing = Number.isFinite(numericId) && numericId > 0;

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const productData = {
            name: String(formData.get("name") || "").trim(),
            description: String(formData.get("description") || "").trim(),
            brand: String(formData.get("brand") || "").trim(),
            cover: String(formData.get("cover") || "").trim(),
            images: String(formData.get("images") || "")
                .split("\n")
                .map((image) => image.trim())
                .filter((image) => image !== ""),
            price: Number(formData.get("price")),
            currency: String(formData.get("currency") || "MXN"),
            stock: Number(formData.get("stock")),
            rating: Number(formData.get("rating")),
        };

        if (
            !productData.name ||
            !productData.brand ||
            !Number.isFinite(productData.price) ||
            productData.price < 0 ||
            !Number.isInteger(productData.stock) ||
            productData.stock < 0 ||
            !Number.isFinite(productData.rating) ||
            productData.rating < 0 ||
            productData.rating > 5
        ) {
            alert("Verifica los datos del producto.");
            return;
        }

        try {
            setLoading(true);

            if (isEditing && product) {
                await updateProductService(numericId, productData);
                alert("Producto actualizado correctamente.");
            } else {
                await saveProduct(productData);
                alert("Producto registrado correctamente.");
            }

            router.push("/dashboard/products");
            router.refresh();
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "Ocurrió un error al guardar el producto."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-6 max-w-2xl mx-auto"
        >
            <h2 className="text-2xl font-bold">
                {isEditing ? "Editar producto" : "Registrar producto"}
            </h2>

            <div className="flex flex-col gap-1">
                <label htmlFor="name">Nombre del producto:</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    defaultValue={product?.name || ""}
                    required
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="description">Descripción:</label>
                <textarea
                    id="description"
                    name="description"
                    defaultValue={product?.description || ""}
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="brand">Marca:</label>
                <input
                    id="brand"
                    name="brand"
                    type="text"
                    defaultValue={product?.brand || ""}
                    required
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="cover">URL de imagen de portada:</label>
                <input
                    id="cover"
                    name="cover"
                    type="url"
                    defaultValue={product?.cover || ""}
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="images">
                    URLs de imágenes (una por línea):
                </label>
                <textarea
                    id="images"
                    name="images"
                    defaultValue={
                        Array.isArray(product?.images)
                            ? product.images.join("\n")
                            : ""
                    }
                    className="border p-2 rounded"
                    rows={3}
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="price">Precio:</label>
                <input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    defaultValue={product?.price ?? ""}
                    required
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="currency">Moneda:</label>
                <select
                    id="currency"
                    name="currency"
                    defaultValue={product?.currency || "MXN"}
                    required
                    className="border p-2 rounded"
                >
                    <option value="MXN">MXN</option>
                    <option value="USD">USD</option>
                </select>
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="stock">Existencias:</label>
                <input
                    id="stock"
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    defaultValue={product?.stock ?? 0}
                    required
                    className="border p-2 rounded"
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="rating">Calificación (0 a 5):</label>
                <input
                    id="rating"
                    name="rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    defaultValue={product?.rating ?? 0}
                    required
                    className="border p-2 rounded"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
                {loading
                    ? "Guardando..."
                    : isEditing
                        ? "Actualizar producto"
                        : "Guardar producto"}
            </button>
        </form>
    );
}
