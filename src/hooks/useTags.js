import { getTags } from "../shared/api/recipesApi";
import { useQuery } from "@tanstack/react-query";

export const useTags = () => {
    return useQuery({
        queryKey: ["tags"],
        queryFn: getTags,
    });
}