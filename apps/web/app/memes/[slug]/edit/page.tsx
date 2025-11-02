
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export default async function EditPage({ params }: { params: { slug: string }}) {
  const meme = await prisma.meme.findUnique({ where: { slug: params.slug }});
  if (!meme) return <div className="card">Not found.</div>;

  async function save(formData: FormData) {
    "use server";
    const content = String(formData.get("content")||"");
    await prisma.meme.update({ where: { id: meme.id }, data: { content, status: "REVIEW" } });
    revalidatePath(`/memes/${meme.slug}`);
  }

  return (
    <form action={save} className="card space-y-3">
      <h1 className="text-xl font-semibold">Suggest Edit: {meme.title}</h1>
      <textarea name="content" defaultValue={meme.content} className="w-full h-72 border rounded p-2 font-mono text-sm" />
      <button type="submit" className="px-3 py-2 rounded bg-black text-white">Submit for Review</button>
      <p className="text-xs text-gray-500">Moderators must approve changes before publishing.</p>
    </form>
  );
}
