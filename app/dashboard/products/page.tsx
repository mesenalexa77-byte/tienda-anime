
import Link from "next/link";
import { getAllProducts } from "../../api/products/dataSource";
import { Table } from "@heroui/react";

export default async function ProductsPage() {
    const productsData = await getAllProducts();

    return (
        <main className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                    Administración de productos
                </h2>

                <Link
                    href="/dashboard/products/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Nuevo producto
                </Link>
            </div>

            <Table>
                <Table.ScrollContainer>
                    <Table.Content>
                        <Table.Header>
                            <Table.Column>Nombre</Table.Column>
                            <Table.Column>Marca</Table.Column>
                            <Table.Column>Precio</Table.Column>
                            <Table.Column>Stock</Table.Column>
                            <Table.Column>Calificación</Table.Column>
                            <Table.Column>Acciones</Table.Column>
                        </Table.Header>

                        <Table.Body>
                            {productsData.map((product) => (
                                <Table.Row key={product.id}>
                                    <Table.Cell>{product.name}</Table.Cell>
                                    <Table.Cell>{product.brand}</Table.Cell>
                                    <Table.Cell>
                                        ${product.price} {product.currency}
                                    </Table.Cell>
                                    <Table.Cell>{product.stock}</Table.Cell>
                                    <Table.Cell>{product.rating}</Table.Cell>
                                    <Table.Cell>
                                        <Link
                                            href={`/dashboard/products/${product.id}`}
                                            className="text-blue-600 hover:underline"
                                        >
                                            Editar
                                        </Link>
                                    </Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </main>
    );
}
