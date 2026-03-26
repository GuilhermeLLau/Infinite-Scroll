import { Post } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "./ui/button";

type PostCardProps = {
  post: Post;
  onClick: (post: Post) => void;
};

function PostCard({ post, onClick }: PostCardProps) {
  return (
    <Card className="">
      <CardHeader>
        <p className="text-2xl font-bold text-primary">User {post.userId}</p>
        <span className="text-xs text-muted-foreground">Post {post.id}</span>
        <CardTitle className="text-lg leading-snug">{post.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col">
        <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
          {post.body}
        </p>
        <Button
          onClick={() => onClick(post)}
          className="w-1/2 transition-shadow duration-200 hover:shadow-lg hover:border-primary/30 cursor-pointer p-4 bg-blue-600 mx-auto"
        >
          Click me
        </Button>
      </CardContent>
    </Card>
  );
}

export default PostCard;
