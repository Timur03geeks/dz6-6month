import { Spin } from "antd";

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-96" className="loader">
      <Spin size="large" description="Loading..." />
    </div>
  );
};

export default Loader;