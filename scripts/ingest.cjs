
#!/usr/bin/env node
/**
 * Crawl a URL, extract text, ask OpenAI to draft a Memepedia page, and store it.
 * Usage: npm run ingest -- "https://example.com/link"
 */
const { loadEnvConfig } = require('@next/env');
loadEnvConfig(process.cwd());
const fetch = require('node-fetch');
const cheerio = require('cheerio');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function embedText(text) {
  const model = process.env.OPENAI_MODEL_EMBED || "text-embedding-3-small";
  const r = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({ input: text.slice(0, 8000), model })
  });
  const j = await r.json();
  return j.data?.[0]?.embedding || [];
}

async function draftFromSource(url, pageText) {
  const model = process.env.OPENAI_MODEL_GPT || "gpt-4.1-mini";
  const prompt = `Draft a Memepedia page in Markdown with this strict section order:
# [Meme Name]
**Origin:** (platform, approximate date, creator if known)
**Spread:** (how it went viral, notable moments)
**Formats:** (templates in bullets)
**Cultural Impact:**
**Related Memes:** (comma separated names)
Return only Markdown. Base on the following text (no quotes):\n${pageText}\nSource: ${url}`;

  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3
    })
  });
  const j = await r.json();
  return j.choices?.[0]?.message?.content || "";
}

async function main() {
  const url = process.argv[2];
  if (!url) {
    console.error("Usage: npm run ingest -- "https://example.com/link"");
    process.exit(1);
  }
  const html = await (await fetch(url)).text();
  const $ = cheerio.load(html);
  const pageText = $("body").text().replace(/\s+/g, " ").trim().slice(0, 30000);

  const draft = await draftFromSource(url, pageText);
  const title = (draft.match(/^#\s*(.*)/) || [])[1] || "Untitled Meme";
  const summary = draft.split("\n").slice(1, 6).join(" ").slice(0, 260);

  const embedding = await embedText(draft);

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const meme = await prisma.meme.create({
    data: {
      slug,
      title,
      summary,
      content: draft,
      sources: [url],
      status: "DRAFT",
      embedding
    }
  });
  console.log("Draft created:", meme.slug);
}

main().finally(() => prisma.$disconnect());
