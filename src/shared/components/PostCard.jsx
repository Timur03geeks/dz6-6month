import { Card, Button } from "antd";
import { Link } from "react-router-dom";

const PostCard = ({ post }) => {
  return (
    <div>
        <Card className="mb-10">
            <h2 className="text-2xl font-bold">
                {post.title}
            </h2>

            <p className="my-3 text-gray-600">
                {post.body}
            </p>

            <Link to={`/posts/${post.id}`}>
                <Button type="primary" block >
                    Read more
                </Button>
            </Link>
        </Card>
    </div>
  );
}

export default PostCard;