"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import type { Post, PostsResponse } from "@/lib/types";

export function useInfiniteScroll() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [cursor, setCursor] = useState<number | null>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const loadingRef = useRef(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const fetchMore = useCallback(async (currentCursor: number | null) => {
    if (loadingRef.current || currentCursor === null) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/posts?cursor=${currentCursor}`);
      if (!res.ok)
        throw new Error(`Erro ao carregar posts (HTTP ${res.status})`);

      const data: PostsResponse = await res.json();
      setPosts((prev) => [...prev, ...data.posts]);
      setCursor(data.nextCursor);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Falha ao carregar posts"),
      );
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []); // sem dependências — cursor é passado como argumento

  // fetch inicial
  useEffect(() => {
    fetchMore(0);
  }, []);

  const retry = useCallback(() => {
    setPosts([]);
    setCursor(0);
    setError(null);
    fetchMore(0);
  }, [fetchMore]);

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            // lê o cursor do estado atual via setter funcional para evitar stale closure
            setCursor((current) => {
              fetchMore(current);
              return current;
            });
          }
        },
        { rootMargin: "200px" },
      );

      if (node) observerRef.current.observe(node);
    },
    [fetchMore],
  );

  const hasMore = cursor !== null;

  return { posts, loading, hasMore, sentinelRef, error, retry };
  //                                                         ^ fetchMore removido da interface pública
}
