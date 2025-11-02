
import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Memes() {
  const memes = await prisma.meme.findMany({ orderBy: { updatedAt: "desc" }, take: 50 });
  return (
    <div className="card">
      <h1 className="text-xl font-semibold mb-4">All Memes</h1>
      <ul className="space-y-2">
        {memes.map(m => (
          <li key={m.id}>
            <Link href={`/memes/${m.slug}`} className="underline">{m.title}</Link>
            <p className="text-sm text-gray-600">{m.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
