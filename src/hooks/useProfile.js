import { useQuery } from "@tanstack/react-query"
import { getProfile } from "../shared/api/authApi"

export const useProfile = () => {
    return useQuery({
        queryKey: ["profile"],
        queryFn: getProfile,
    });
}