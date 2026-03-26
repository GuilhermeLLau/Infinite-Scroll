"use client";

import { useInfiniteScroll } from "@/hook/useInfiniteScroll";
import { useEffect } from "react";
import PostCard from "./PostCard";

function Feed() {
  const { posts, loading, hasMore, initialLoaded, sentinelRef, fetchMore } =
    useInfiniteScroll();
  useEffect(() => {
    fetchMore();
  }, []);

  return (
    <div className="">
      <main>
        <h1>Feed</h1>

        <div className="grid grid-cols-1 gap-4">
          {posts &&
            posts.map((post, i) => <PostCard key={i} post={post} index={i} />)}
        </div>
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-3 animate-pulse"
              >
                <div className="flex justify-between">
                  <div className="h-4 w-16 bg-border rounded-full" />
                  <div className="h-4 w-12 bg-border rounded-full" />
                </div>
                <div className="h-5 w-3/4 bg-border rounded-lg" />
                <div className="h-3 w-8 bg-border rounded-full" />
                <div className="space-y-2">
                  <div className="h-3 w-full bg-border rounded" />
                  <div className="h-3 w-5/6 bg-border rounded" />
                  <div className="h-3 w-4/6 bg-border rounded" />
                </div>
              </div>
            ))}
          </div>
        )}
        {hasMore && (
          <div ref={sentinelRef} className="h-4 mt-4" aria-hidden="true" />
        )}
      </main>
    </div>
  );
}

export default Feed;
