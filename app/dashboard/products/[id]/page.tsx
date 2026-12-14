
import { getProductByid } from "@/app/api/products/dataSource";
import { ProductForm } from "../components/ProductForm";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditProductPage({ params }: Props) {
    const { id } = await params;
    const productId = Number(id);

    if (!Number.isInteger(productId) || productId <= 0) {
        notFound();
    }

    const product = await getProductByid(productId);

    if (!product) {
        notFound();
    }

    return <ProductForm product={product} />;
}
