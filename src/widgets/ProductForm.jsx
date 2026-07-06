import { Button, Form, Input, InputNumber, Select } from "antd";
import { useProductStore } from "../shared/store/productStore";
import { useEffect } from "react";
import { Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { uploadImage } from "../shared/api/productsApi";
import { toast } from "react-toastify";

const ProductForm = ({ onFinish, initialValues }) => {

  const categories = useProductStore(
    (state) => state.categories
  );

  const fetchCategories = useProductStore(
    (state) => state.fetchCategories
  );

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleUpload = async ({ file, onSuccess, onError }) => {
    try {
      const url = await uploadImage(file);
      form.setFieldsValue({
        image: url,
      });

      onSuccess("ok");

    } catch (error) {
      onError(error);
    }
  };

  const [form] = Form.useForm();

  return (
    <Form layout="vertical" onFinish={onFinish} initialValues={initialValues} form={form}>
      <Form.Item
        label="Title"
        name="title"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Price"
        name="price"
        rules={[{ required: true }]}
      >
        <InputNumber className="w-full" />
      </Form.Item>

      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>

      <Form.Item
        label="Image URL"
        name="image"
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Upload"
      >
        <Upload
          customRequest={handleUpload}
          showUploadList={false}
        >
          <Button icon={<UploadOutlined />}>Upload</Button>
        </Upload>
      </Form.Item>

      <Form.Item
        label="Category"
        name="categoryId"
      >
        <Select>
          {categories.map((category) => (
            <Select.Option 
              key={category.id} 
              value={category.id}>
              {category.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Button type="primary" htmlType="submit" block onClick={() => toast.success(`${initialValues?.title} saved`)} >
        Save
      </Button>
    </Form>
  );
};

export default ProductForm;