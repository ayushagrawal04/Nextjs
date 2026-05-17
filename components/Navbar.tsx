export default function Navbar() {
  return (
    <header className="mx-auto w-[80%] bg-[#f8f8f5] px-8">
      <nav className="grid grid-cols-[1fr_auto_1fr] items-center py-8">
        
        <div className="flex items-center gap-4 font-mono text-sm tracking-[0.10em]">
          
          <a
            href="#"
            className="relative w-fit after:absolute after:left-0 after:bottom-[-4px] after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
          >
            ABOUT
          </a>

          <a
            href="#"
            className="relative w-fit after:absolute after:left-0 after:bottom-[-4px] after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
          >
            SERVICES
          </a>

          <a
            href="/blogs"
            className="relative w-fit after:absolute after:left-0 after:bottom-[-4px] after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
          >
            BLOGS
          </a>

          <a
            href="#pricing"
            className="relative w-fit after:absolute after:left-0 after:bottom-[-4px] after:h-[1px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
          >
            PRICING
          </a>

        </div>

        <h1 className="text-center font-mono text-xl font-bold tracking-[0.10em]">
          RIVERA LABS
        </h1>

        <div className="flex justify-end">
          <button className="border border-black px-8 py-4 font-mono text-xs tracking-[0.22em] transition-all duration-300 hover:bg-black hover:text-white">
            CONTACT US
          </button>
        </div>

      </nav>
    </header>
  );
}