import { Button, Form, Input } from "antd";
import { useMutateLogin } from "../hooks/useMutateLogin";

const LoginPage = () => {
    const { mutate: login, isPending } = useMutateLogin();
    
  return (
    <div className="max-w-md mx-auto mt-20">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>
        <Form layout="vertical" onFinish={login}>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true }]}
          >
            <Input.Password />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={isPending}>
            Login
          </Button>
        </Form>
    </div>
  );
}

export default LoginPage;