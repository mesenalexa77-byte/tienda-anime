"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export default function DeleteProductButton({
  productId,
  productName,
  redirectToHome = false,
}: {
  productId: number | string;
  productName?: string;
  redirectToHome?: boolean;
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `¿Seguro que deseas eliminar "${productName || "este producto"}"?`
    );
    if (!confirmed) return;

    setIsDeleting(true);
    const supabase = createClient();

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", productId);

    setIsDeleting(false);

    if (error) {
      alert(`No se pudo eliminar el producto: ${error.message}`);
      return;
    }

    if (redirectToHome) {
      router.push("/");
    }
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className="w-full rounded-medium border border-danger-300 bg-danger-50 px-4 py-2 text-center text-sm font-medium text-danger-600 transition-colors hover:bg-danger-100 disabled:opacity-50"
    >
      {isDeleting ? "Eliminando..." : "Eliminar"}
    </button>
  );
} 
