import { Button, Card, Flex } from "antd";
import { Link } from "react-router-dom";
import { Popconfirm } from "antd";
import { useProductStore } from "../shared/store/productStore";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {

  const removeProduct = useProductStore(
    (state) => state.removeProduct
  );

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      <Card className="h-full">
        <Flex vertical gap={12}>

          <img
            src={product.images?.[0]}
            alt={product.title}
            className="w-full h-60 object-cover rounded"
          />

          <h2 className="text-xl font-semibold">{product.title}</h2>
          <p className="text-blue-600 font-bold">${product.price}</p>

          <Link to={`/products/${product.id}`}>
            <Button type="primary" block>
              More info
            </Button>
          </Link>

          <Link to={`/products/edit/${product.id}`}>
            <Button type="primary" block>
              Edit
            </Button>
          </Link>

          <Popconfirm
            title="delete product?"
            description="Are you sure?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => ( 
              removeProduct(product.id),
              toast.success(`${product.title} deleted`)
            )}
          >
            <Button type="primary" block danger >
              Delete
            </Button>
          </Popconfirm>

        </Flex>
      </Card>
    </div>
  );
};

export default ProductCard;