import { useParams } from "react-router-dom";
import Loader from "../shared/components/Loader";
import { usePost } from "../hooks/usePost";
import ErrorMessage from "../shared/components/ErrorMessage";

const PostDetailPage = () => {
    const { id } = useParams();

    const {
        data: post,
        isLoading,
        isError,
        error,
    } = usePost(id);

    if (isLoading) {
        return <Loader />
    }

    if (isError) {
        return <ErrorMessage message={error.message} />
    }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">
        {post.title}
      </h1>

      <p className="text-lg text-gray-700 mb-6">
        {post.body}
      </p>

      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">
          Tags
        </h3>

        <div className="flex gap-2 flex-wrap">
          {post?.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>  
  );
}

export default PostDetailPage;