export default function Footer() {
  return (
    <footer className="mx-auto grid w-[80%] grid-cols-3 items-center px-8 py-12 font-mono text-xs tracking-[0.06em] text-black">
      <p>© 2026 RIVERA LABS DIGITAL AGENCY</p>

      <div className="flex justify-center gap-6">
        <a href="#" className="hover:underline">
          Instagram
        </a>
        <a href="#" className="hover:underline">
          LinkedIn
        </a>
        <a href="#" className="hover:underline">
          WhatsApp
        </a>
        <a href="#" className="hover:underline">
          X
        </a>
      </div>

      <p className="text-right">EST. 2026 — BEYOND DIGITAL</p>
    </footer>
  );
}