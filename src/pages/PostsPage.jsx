import Loader from "../shared/components/Loader";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../shared/components/PostCard";
import ErrorMessage from "../shared/components/ErrorMessage";

const PostsPage = () => {
    const {
      data: posts,
      isLoading,
      isError,
      error,
    } = usePosts();

    if (isLoading) {
      return <Loader />
    }

    if (isError) {
      return <ErrorMessage message={error.message} />
    }

  return (
    <div>
        <h1 className="text-4xl font-bold text-center mb-8">
            Posts
        </h1>

        {posts?.map((post) => (
            <PostCard 
              key={post.id} 
              post={post} 
            />
        ))}
    </div>
  );
}

export default PostsPage;