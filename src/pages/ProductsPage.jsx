import { useEffect } from "react";
import { useProductStore } from "../shared/store/productStore";
import Loader from "../shared/components/Loader";
import ProductCard from "../entities/ProductCard";
import { Button } from "antd";
import { Link } from "react-router-dom";

const ProductsPage = () => {
  const { products, loading, error, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <h2 className="text-red-500 text-center">
        {error}
      </h2>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mb-8">
        Products
      </h1>

      <Link to="/products/create">
          <Button type="primary" className="mb-6">
            Create Product
          </Button>
        </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;