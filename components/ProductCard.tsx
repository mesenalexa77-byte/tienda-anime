"use client"
import { Product } from "@/app/api/products/data";
import { Button, Checkbox, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { SyntheticEvent } from "react";

interface Props{
    product?: Product;
}

/**
 * Formulario para crear/editar
 * producto
 */
export function ProductForm({product}: Props){

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    console.log('Datos:', data);
}

    return (
    <Form
      className="flex w-96 flex-col gap-4"
      render={(props) => <form {...props} data-custom="foo" />}
      onSubmit={handleSubmit}
    >
      <TextField
        isRequired
        name="name"
        type="text"
        defaultValue={product?.name}
        validate={(value) => {
          if (value.length < 8) {
            return "Ingresa nombre del Producto";
          }
          return null;
        }}
      >
        <Label>Nombre</Label>
        <Input placeholder="Nombre_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="description"
        type="text"
        defaultValue={product?.description}
        validate={(value) => {
          if (value.length < 8) {
            return "Ingresa descripcion del Producto";
          }
          return null;
        }}
      >
        <Label>Descripcion</Label>
        <Input placeholder="Descripcion_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="brand"
        type="text"
        defaultValue={product?.brand}
        validate={(value) => {
          if (value.length < 4) {
            return "Ingresa marca del Producto";
          }
          return null;
        }}
      >
        <Label>Marca</Label>
        <Input placeholder="Marca_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="cover"
        type="text"
        defaultValue={product?.cover}
        validate={(value) => {
          if (value.length < 4) {
            return "Ingresa imagen del Producto";
          }
          return null;
        }}
      >
        <Label>Cubierta</Label>
        <Input placeholder="Imagen_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="rating"
        type="number"
        defaultValue={product?.rating?.toString()}
        validate={(value) => {
          const num = Number(value);
          if (isNaN(num) || num < 0 || num > 5) {
            return "Ingresa Rating del Producto";
          }
          return null;
        }}
      >
        <Label>Rating</Label>
        <Input placeholder="Rating_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="price"
        type="number"
        defaultValue={product?.price?.toString()}
        validate={(value) => {
          const num = Number(value);
          if (isNaN(num) || num <= 0) {
            return "Ingresa precio del Producto";
          }
          return null;
        }}
      >
        <Label>Precio</Label>
        <Input placeholder="Precio_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="currency"
        type="text"
        defaultValue={product?.currency}
        validate={(value) => {
          if (value.length < 8) {
            return "Ingresa tipo de moneda del Producto";
          }
          return null;
        }}
      >
        <Label>Moneda</Label>
        <Input placeholder="Moneda_Producto" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="stock"
        type="number"
        defaultValue={product?.stock?.toString()}
        validate={(value) => {
          const num = Number(value);
          if (isNaN(num) || num < 0) {
            return "Ingresa stock del Producto";
          }
          return null;
        }}
      >
        <Label>stock</Label>
        <Input placeholder="Stock_Producto" />
        <FieldError />
      </TextField>
      
      <div className="flex gap-2">
        <Button type="submit">
          <Checkbox />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
    </Form>
  );
}