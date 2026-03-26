import { NextRequest, NextResponse } from "next/server";

const PAGE_SIZE = 8;
const TOTAL_POSTS = 100;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const cursor = parseInt(searchParams.get("cursor") ?? "0", 10);

  const start = cursor + 1;

  const end = Math.min(start + PAGE_SIZE - 1, TOTAL_POSTS);

  if (start > TOTAL_POSTS) {
    return NextResponse.json({ posts: [], nextCursor: null });
  }

  const ids = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const results = await Promise.all(
    ids.map((id) =>
      fetch(`http://jsonplaceholder.typicode.com/posts/${id}`, {
        next: { revalidate: 3600 },
      }).then((r) => r.json()),
    ),
  );

  const nextCursor = end < TOTAL_POSTS ? end : null;

  return NextResponse.json({ posts: results, nextCursor });
}
