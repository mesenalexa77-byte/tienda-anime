const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    return "";
  }
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
};

const getApiUrl = (path = "") => `${getBaseUrl()}/api/products${path}`;

// Obtener todos los productos
export async function getProducts() {
  const res = await fetch(getApiUrl(), {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("No se pudieron cargar los productos");
  }

  return res.json();
}

// Obtener producto por ID
export async function getProductById(id: string | number) {
  const res = await fetch(getApiUrl(`/${id}`), {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("El producto no existe");
  }

  return res.json();
}

// Buscar productos
export async function searchProducts(query: string) {
  const res = await fetch(
    getApiUrl(`?query=${encodeURIComponent(query)}`),
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Error al realizar la búsqueda");
  }

  return res.json();
}

// Registrar producto
export async function saveProduct(productData: any) {
  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "No se pudo guardar el producto");
  }

  return res.json();
}

// Actualizar producto
export async function updateProductService(id: number, productData: any) {
  const res = await fetch(getApiUrl(`/${id}`), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "No se pudo actualizar el producto");
  }

  return res.json();
}
// Eliminar producto
export async function deleteProductService(id: number) {
  const res = await fetch(getApiUrl(`/${id}`), {
    method: "DELETE",
    cache: "no-store",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "No se pudo eliminar el producto");
  }

  return res.json();
}