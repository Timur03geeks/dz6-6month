import { useMutation } from "@tanstack/react-query";
import { login } from "../shared/api/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const useMutateLogin = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: (data) => login(data),
        onSuccess: ( data ) => {
            toast.success("Login successful");
            localStorage.setItem("access", data.access_token);
            localStorage.setItem("refresh", data.refresh_token);
            navigate("/profile");
        },
        onError: () => {
            toast.error("invalid email or password");
        },
    });
}