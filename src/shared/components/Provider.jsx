import { Navigate, Outlet } from "react-router-dom";

export const Provider = () => {
    const token = localStorage.getItem("access");

    if (token) {
        return <Outlet />
    } else {
        return <Navigate to={"/login"} />
    };
}
