import { Button, Form, Input, Select } from "antd";

const RecipeForm = ({ onFinish }) => {
  return (
    <Form layout="vertical" onFinish={onFinish}>
      <Form.Item
        label="name"
        name="name"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="cuisine"
        name="cuisine"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="difficulty"
        name="difficulty"
        rules={[{ required: true }]}
      >
        <Select
          options={[
            { value: "easy", label: "Easy" },
            { value: "medium", label: "Medium" },
            { value: "hard", label: "Hard" },
          ]}
        />
      </Form.Item>

      <Form.Item
        name="image"
        label="Image"
      >
        <Input />
      </Form.Item>
      <Form.Item>
        <Button type="primary" block htmlType="submit">
          Submit
        </Button>
      </Form.Item>      
    </Form>
  );
};

export default RecipeForm;