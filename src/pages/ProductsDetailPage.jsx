import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useProductStore } from "../shared/store/productStore";
import Loader from "../shared/components/Loader";

const ProductDetailPage = () => {
  const { id } = useParams();

  const { selectedProduct, loading, error, fetchProduct } = useProductStore();

  useEffect(() => {
    fetchProduct(id);
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <h2 className="text-center text-red-500">
        {error}
      </h2>
    );
  }

  if (!selectedProduct) {
    return (
      <h2 className="text-center">
        Product not found
      </h2>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={selectedProduct.images?.[0]}
        alt={selectedProduct.title}
        className="w-full h-96 object-cover rounded-lg"
      />

      <h1 className="text-4xl font-bold mt-6">
        {selectedProduct.title}
      </h1>

      <p className="text-2xl text-blue-600 font-bold mt-4">
        ${selectedProduct.price}
      </p>

      <p className="mt-4 text-gray-600">
        {selectedProduct.description}
      </p>
    </div>
  );
};

export default ProductDetailPage;