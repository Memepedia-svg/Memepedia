
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const cat = await prisma.category.create({ data: { name: "Dog Memes" } });
  await prisma.meme.create({
    data: {
      slug: "doge",
      title: "Doge",
      summary: "Kabosu, the Shiba Inu behind the Doge meme.",
      content: "# Doge\n\n**Origin:** Early 2010s Tumblr/Reddit; Kabosu the Shiba Inu.\n\n**Spread:** Usage as internal monologue in Comic Sans; became crypto icon via DOGE.\n\n**Formats:** Impact font, multicolor Comic Sans captions.\n\n**Cultural Impact:** One of the most enduring internet memes; inspired Dogecoin.",
      sources: ["https://knowyourmeme.com/memes/doge"],
      status: "PUBLISHED",
      categories: { create: [{ categoryId: cat.id }] },
      embedding: Array(1536).fill(0.0),
    },
  });
}

main().finally(() => prisma.$disconnect());
