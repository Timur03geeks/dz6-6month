import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProductStore } from "../shared/store/productStore";
import Loader from "../shared/components/Loader";
import ProductForm from "../widgets/ProductForm";

const EditProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { selectedProduct, editProduct, fetchProduct } = useProductStore();

    const onFinish = async (values) => {
        await editProduct(id, {
            title: values.title,
            price: values.price,
            description: values.description,
            images: [values.image],
            categoryId: 1,
        });
    
        navigate("/products");
    };

    useEffect(() => {
        fetchProduct(id);
    }, [id]);

    if (!selectedProduct) {
        return <Loader />;
    }

  return (
    <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
            Edit Product
        </h1>

        <ProductForm 
            onFinish={onFinish}
            initialValues={{
                title: selectedProduct.title,
                price: selectedProduct.price,
                description: selectedProduct.description,
                image: selectedProduct.images?.[0],
            }}
        />
    </div>
  );
}

export default EditProductPage;
