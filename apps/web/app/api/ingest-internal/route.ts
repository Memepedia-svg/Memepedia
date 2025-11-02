
import { prisma } from "@/lib/db";

async function fetchText(url: string) {
  const r = await fetch(url);
  const html = await r.text();
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.slice(0, 30000);
}

async function openAIChat(prompt: string) {
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY!}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL_GPT || "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3
    })
  });
  const j = await r.json();
  return j.choices?.[0]?.message?.content as string;
}

async function embed(text: string) {
  const r = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY!}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL_EMBED || "text-embedding-3-small",
      input: text.slice(0, 8000)
    })
  });
  const j = await r.json();
  return j.data?.[0]?.embedding as number[];
}

export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    const text = await fetchText(url);
    const prompt = `Draft a Memepedia page in Markdown with these sections in order:
# [Meme Name]
**Origin:**
**Spread:**
**Formats:**
**Cultural Impact:**
**Related Memes:**
Base ONLY on: ${url}
Context text:
${text}`;
    const md = await openAIChat(prompt);
    const title = (md.match(/^#\s*(.*)/m) || [])[1] || "Untitled Meme";
    const summary = md.split("\n").slice(1, 6).join(" ").slice(0, 260);
    const embedding = await embed(md);
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");

    const meme = await prisma.meme.create({
      data: {
        slug, title, summary, content: md, sources: [url], status: "REVIEW", embedding
      }
    });
    return new Response(JSON.stringify({ slug: meme.slug }), { status: 200 });
  } catch (e:any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
