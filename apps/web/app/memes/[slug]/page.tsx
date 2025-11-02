
import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function MemePage({ params }: { params: { slug: string }}) {
  const meme = await prisma.meme.findUnique({ where: { slug: params.slug }});
  if (!meme) return <div className="card">Not found.</div>;
  const sections = meme.content.split("\n").map((l,i)=>(<p key={i} className="mb-2">{l}</p>));
  return (
    <article className="card">
      <h1 className="text-2xl font-semibold mb-2">{meme.title}</h1>
      <div className="prose max-w-none">{sections}</div>
      <div className="mt-4 text-sm text-gray-600">
        Sources: {meme.sources.join(", ")}
      </div>
      <div className="mt-6">
        <Link className="underline" href={`/memes/${meme.slug}/edit`}>Suggest edit</Link>
      </div>
    </article>
  );
}
