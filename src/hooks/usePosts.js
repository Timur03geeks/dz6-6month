import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../shared/api/postsApi";

export const usePosts = () => {
    const queryPosts = useQuery({
        queryKey: ["posts"],
        queryFn: getPosts,
    });

    return queryPosts;
}