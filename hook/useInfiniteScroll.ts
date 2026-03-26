"use client";

import { useState, useCallback, useRef } from "react";
import type { Post, PostsResponse } from "@/lib/types";

export function useInfiniteScroll() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [cursor, setCursor] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);

  const observerRef = useRef<IntersectionObserver | null>(null);

  const fetchMore = useCallback(async () => {
    if (loading || cursor === null) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/posts?cursor=${cursor}`);
      const data: PostsResponse = await res.json();

      setPosts((prev) => [...prev, ...data.posts]);
      setCursor(data.nextCursor);
      setInitialLoaded(true);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  }, [cursor, loading]);

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchMore();
          }
        },
        { rootMargin: "200px" },
      );

      if (node) observerRef.current.observe(node);
    },
    [fetchMore],
  );

  const hasMore = cursor !== null;

  return { posts, loading, hasMore, initialLoaded, sentinelRef, fetchMore };
}
