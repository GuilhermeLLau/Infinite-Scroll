"use client";
import { useInfiniteScroll } from "@/hook/useInfiniteScroll";
import { useState } from "react";
import PostCard from "./PostCard";
import Modal from "./Modal";
import { Post } from "@/lib/types";
import { Button } from "./ui/button";
import InfoModal from "./InfoModal";
import { FeedError } from "./FeedError";
import { Infinity } from "lucide-react";

function Feed() {
  const { posts, loading, hasMore, sentinelRef, error, retry } =
    useInfiniteScroll();

  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="w-full max-w-full flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur-sm mb-8">
        <div className="w-full sm:w-3/4 mx-auto justify-between px-4 py-3 flex items-center">
          <div className="flex gap-2 items-center">
            <div className="h-8 w-8 rounded-lg bg-blue-500 flex items-center justify-center">
              <Infinity className="w-6 h-6 text-primary-foreground font-bold text-sm" />
            </div>
            <h1 className="text-base sm:text-lg font-semibold">
              Infinite Scroll
            </h1>
          </div>
          <Button
            onClick={() => setInfoOpen(true)}
            className="h-12 w-16 font-bold rounded-lg bg-blue-500 flex items-center justify-center cursor-pointer"
          >
            Sobre
          </Button>
        </div>
      </header>

      <Modal
        post={selectedPost}
        open={!!selectedPost}
        onClose={() => setSelectedPost(null)}
      />

      <section className="w-full max-w-2xl mx-auto flex flex-col gap-4 px-4 sm:px-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onClick={setSelectedPost} />
        ))}
      </section>

      {loading && (
        <div className="flex justify-center items-center py-6">
          <div className="w-6 h-6 border-2 border-border border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && <FeedError message={error.message} onRetry={retry} />}

      {hasMore && (
        <div ref={sentinelRef} className="h-4 mt-4" aria-hidden="true" />
      )}

      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  );
}

export default Feed;
