import { useMutation } from "@tanstack/react-query"
import { login } from "../shared/api/authApi"

export const useLogin = () => {
    return useMutation({
        mutationFn: login,
    });
}