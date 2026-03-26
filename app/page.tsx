import Feed from "@/components/Feed";
import Image from "next/image";

export default function Home() {
  return (
    <div className="h-screen bg-amber-50">
      <h1>HOME</h1>
      <Feed />
    </div>
  );
}
