import { useNavigate } from "react-router-dom";
import ProductForm from "../widgets/ProductForm";
import { useProductStore } from "../shared/store/productStore";

const CreateProductPage = () => {
  const addProduct = useProductStore((state) => state.addProduct);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    await addProduct({
      title: values.title,
      price: values.price,
      description: values.description,
      images: [values.image],
      categoryId: 1,
    });

    navigate("/products");
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Create Product
      </h1>

      <ProductForm onFinish={onFinish} />
    </div>
  );
};

export default CreateProductPage;