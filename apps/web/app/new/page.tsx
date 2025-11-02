
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";

async function draftFromLink(url: string) {
  const r = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/draft`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url })
  });
  if (!r.ok) throw new Error("Draft failed");
  return await r.json();
}

export default function NewDraftPage() {
  async function action(formData: FormData) {
    "use server";
    const url = String(formData.get("url")||"");
    await draftFromLink(url);
    revalidatePath("/memes");
  }

  return (
    <form action={action} className="card space-y-3">
      <h1 className="text-xl font-semibold">Draft a Meme from a Link</h1>
      <input name="url" placeholder="https://..." className="w-full border rounded p-2" />
      <button className="px-3 py-2 rounded bg-black text-white" type="submit">Draft</button>
      <p className="text-xs text-gray-500">
        Crawls the page and asks AI to draft a Memepedia entry. Drafts go to REVIEW.
      </p>
    </form>
  );
}
