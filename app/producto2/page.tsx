import { title } from "@/components/primitives";
import { Avatar, Card } from "@heroui/react";

const product = {
  id: 1,
  name: "1 Hora Audífonos Bluetooth Inalámbricos de Diadema Over-Ear, Negros",
  description: "Controlador de 40mm y 3 EQ Modos de Música: 1Hora Audífonos Inalámbricos están diseñados para audiófilos, equipados con unidades de sonido dinámicas duales de 40mm y 3 modos de música, lo que le brinda una calidad de sonido estéreo de alta definición al mismo tiempo que equilibra los graves y mejora los tonos medios y altos con más detalle. ¡Simplemente presione el botón EQ tres veces para alternar entre los modos Bass/Vocal/Pop Mode y disfrute de su tiempo de música!",
  brand: "LEGEND TECHNOLOGY SA DE CV",
  images: [
    "https://m.media-amazon.com/images/I/61e-sW86s1L._AC_SL1500_.jpg",
  ],
  cover: "https://m.media-amazon.com/images/I/61e-sW86s1L._AC_SL1500_.jpg",
  price: 282.14,
  currency: "MXN",
  stock: 5, 
  rating: 4.9,
};

export default function Producto1Page() {
  return (
    <div className="max-w-7xl mx-auto p-1 md:p-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start bg-white p-6 rounded-2xl shadow-sm border border-gray-100">

        <div className="flex justify-center items-center bg-gray-50 p-8 rounded-xl border border-gray-100">
          <img
            alt={product.name}
            className="pointer-events-none aspect-square w-full max-w-sm rounded-2xl object-cover select-none"
            loading="lazy"
            src={product.cover}
          />
        </div>

        <div className="flex flex-col gap-4">

          <h1 className={`${title()} text-2xl md:text-3xl font-bold tracking-tight text-gray-900`}>
            {product.name}
          </h1>

          <div className="flex items-center gap-1 text-sm text-gray-600">
            <span className="text-amber-500">★</span> 
            <span className="font-semibold text-gray-800">{product.rating}</span> 
          </div>

          <div className="text-2xl font-bold text-emerald-600">
             ${product.price.toLocaleString("es-MX", { minimumFractionDigits: 2 })} {product.currency}
          </div>

          <Card className="border-none shadow-none bg-gray-50 p-4">
            <Card.Header className="flex flex-col items-start pb-0">
              <Card.Description className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {product.description}
              </Card.Description>
            </Card.Header>
          </Card>

          <div className="flex flex-col gap-2 mt-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Color: Negro</label>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-black border-2 border-gray-300 ring-2 ring-offset-2 ring-brown cursor-pointer"></div>
            </div>
          </div>

          <button className="w-full mt-2 py-3 px-4 border border-gray-900 text-gray-900 font-semibold rounded-xl hover:bg-gray-900 hover:text-white transition-colors">
            Add to Cart
          </button>

          <Card.Footer className="flex gap-2 items-center pt-4 border-t border-gray-100 mt-2 px-0">
            <Avatar aria-label={`${product.brand} profile picture`} className="size-6">
              <Avatar.Image
                alt={`${product.brand} avatar`}
                src="https://media.licdn.com/dms/image/v2/C4E0BAQHTJZvAwzuSmQ/company-logo_200_200/company-logo_200_200/0/1641338984735/corrugados_del_altiplano_logo?e=2147483647&v=beta&t=2G5wANmWN6ZZJAujpCBqFL-_XEfruEPqtFIhfXTJ1Eo"
              />
              <Avatar.Fallback className="text-xs">IH</Avatar.Fallback>
            </Avatar>
            <span className="text-xs text-gray-500 font-medium">By {product.brand}</span>
          </Card.Footer>
        </div>

      </div>
    </div>
  );
}
