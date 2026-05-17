export default function CTA() {
  return (
    <section className="flex min-h-[520px] items-center justify-center px-8 py-32 text-center">
      <div>
        <h2 className="font-serif text-[72px] leading-none text-black">
          Take{" "}
          <span className="inline-block rounded-full border border-black px-6 pb-2 italic">
            control
          </span>{" "}
          of your brand
        </h2>

        <p className="mt-10 font-mono text-[16px] text-black/80">
          Ready to start your next project? Let's talk.
        </p>

        <button className="mt-9 bg-black px-12 py-5 font-mono text-sm font-bold tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#1557ff]">
          GET IN TOUCH
        </button>
      </div>
    </section>
  );
}