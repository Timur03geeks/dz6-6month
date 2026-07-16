import { useNavigate } from "react-router-dom";
import { useProfile } from "../hooks/useProfile";
import Loader from "../shared/components/Loader";
import ErrorMessage from "../shared/components/ErrorMessage";
import { Button, Image } from "antd";
import { toast } from "react-toastify";

const ProfilePage = () => {
    const navigate = useNavigate();
    const { 
      data: user,
      isLoading,
      isError,
      error
    } = useProfile();

    if (isLoading) {
      return <Loader />;
    }

    if (isError) {
      return <ErrorMessage message={error.message} />;
    }

    const logout = () => {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      toast.success("Logout successful");
      navigate("/login");
    };

  return (
    <div>
        <Image 
          src={user?.avatar}
          alt={user?.name}
        />

        <h2 className="text-2xl font-bold text-center mt-4">
            {user?.name}
        </h2>

        <p className="mt-3">
            <strong>ID: </strong> {user?.id}
        </p>

        <p>
           <strong>Email: </strong> {user?.email}
        </p>

        <p>
            <strong>Role: </strong> {user?.role}
        </p>

        <Button 
          type="primary" 
          block
          className="mt-6" 
          onClick={logout}
        >
          Logout?
        </Button>
    </div>
  );
}

export default ProfilePage;