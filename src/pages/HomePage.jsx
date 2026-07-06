import { Button } from "antd";
import { NavLink } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-5xl font-bold">
        Admin Panel
      </h1>

      <p className="mt-4 text-gray-500">
        Product Management System
      </p>

      <NavLink to="/products">
        <Button
          className="mt-6"
          type="primary"
        >
          Open Products
        </Button>
      </NavLink>
    </div>
  );
};

export default HomePage;