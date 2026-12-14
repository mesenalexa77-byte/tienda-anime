"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { deleteProductService } from "@/services/products-service";

export function ProductActions({
  productId,
  productName,
}: {
  productId: number;
  productName: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      `¿Seguro que deseas eliminar "${productName}"? Esta acción no se puede deshacer.`
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      await deleteProductService(productId);
      router.push("/");
      router.refresh();
    } catch (err: any) {
      alert(err?.message || "No se pudo eliminar el producto.");
      setDeleting(false);
    }
  }

  return (
    <div className="flex gap-3 mt-2">
      <Link
        href={`/products/${productId}/edit`}
        className="flex-1 py-2.5 px-4 text-center border border-amber-500 text-amber-600 font-semibold rounded-xl hover:bg-amber-500 hover:text-white transition-colors"
      >
        Editar producto
      </Link>

      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        className="flex-1 py-2.5 px-4 border border-red-600 text-red-600 font-semibold rounded-xl hover:bg-red-600 hover:text-white disabled:opacity-50 transition-colors"
      >
        {deleting ? "Eliminando..." : "Eliminar"}
      </button>
    </div>
  );
}