import { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.error('Error al cargar productos:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <p>Cargando productos...</p>;
    }

   
return (
  <main className="min-h-screen bg-gray-100 px-6 py-10">
    <div className="mx-auto max-w-7xl">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Tienda deportiva
        </h1>
        <p className="mt-2 text-gray-500">
          Encuentra los mejores productos para tu deporte favorito
        </p>
      </header>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">
          No hay productos registrados.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="rounded-xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex h-40 items-center justify-center rounded-lg bg-gray-100">
               <img
                    src="https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500"
                    alt={product.nombre}
                    className="h-full w-full object-contain"
                    />
              </div>

              <h2 className="text-xl font-bold text-gray-800">
                {product.nombre}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {product.descripcion}
              </p>

              <p className="mt-4 text-2xl font-bold text-blue-600">
                ${Number(product.precio).toLocaleString("es-CO")}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Stock disponible: {product.stock}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  </main>
);
}
export default Products;