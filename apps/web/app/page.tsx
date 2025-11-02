
import Link from "next/link";

export default function Home() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <section className="card md:col-span-2">
        <h1 className="text-2xl font-semibold mb-2">Featured Meme</h1>
        <p className="text-gray-600 mb-4">
          Hand‑picked by moderators or promoted via recency/trending signals.
        </p>
        <Link className="underline" href="/memes/doge">Read “Doge” →</Link>
      </section>
      <section className="card">
        <h2 className="font-semibold mb-2">Trending</h2>
        <ul className="list-disc ml-5 text-sm">
          <li><Link href="/memes/doge">Doge</Link></li>
          <li><Link href="/memes/random-meme">Random Meme</Link></li>
          <li><Link href="/memes/pumpfun-pill">Pump.fun Pill</Link></li>
        </ul>
      </section>
      <section className="card md:col-span-3">
        <h2 className="font-semibold mb-2">Browse by Era</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          {["2000s","2010s","2020s","On‑chain"].map(tag => (
            <span key={tag} className="px-2 py-1 rounded-full border">{tag}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
