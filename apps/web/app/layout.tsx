
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Memepedia",
  description: "AI‑controlled encyclopedia of memes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="container flex items-center justify-between">
            <Link href="/" className="font-semibold text-xl">Memepedia</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/memes">All Memes</Link>
              <Link href="/new">Draft from Link</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="border-t mt-10">
          <div className="container text-sm text-gray-500 py-6">
            © {new Date().getFullYear()} Memepedia — Community‑edited. AI‑assisted.
          </div>
        </footer>
      </body>
    </html>
  );
}
