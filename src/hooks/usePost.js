import { useQuery } from "@tanstack/react-query";
import { getPost } from "../shared/api/postsApi";

export const usePost = (id) => {
    const queryPost = useQuery({
        queryKey: ["post", id],
        queryFn: () => getPost(id),
    });

    return queryPost;
}