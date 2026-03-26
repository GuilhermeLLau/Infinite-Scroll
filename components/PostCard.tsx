import { Post } from "@/lib/types";
import React from "react";

type PostCardProps = {
  post: Post;
  index: number;
};

function PostCard({ post, index }: PostCardProps) {
  return (
    <div className="h-72 bg-red-500">
      <h3>{post.title}</h3>
    </div>
  );
}

export default PostCard;
