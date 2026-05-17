const testimonials = [
  {
    text: "Professional, timely, and innovative. They created a virtual tour experience that helped us sell premium properties faster.",
    name: "Suresh Reddy",
    role: "CEO, Skyline Estates",
    color: "bg-[#dfc18b]",
  },
  {
    text: "Rivera Labs transformed our digital presence completely. Their collage-style design aesthetic gave us exactly the unique look we were aiming for.",
    name: "Sarah Jenkins",
    role: "CEO, TechFlow",
    color: "bg-[#a8c6b3]",
  },
  {
    text: "The lightning fast delivery was no joke. We went from concept to launch in record time without compromising quality.",
    name: "Aarav Patel",
    role: "CTO, FinEdge",
    color: "bg-[#f1a15b]",
  },
  {
    text: "Reliable, creative, and technically sound. The team understood our vision from day one and executed it flawlessly.",
    name: "David Chen",
    role: "Founder, ArtSpace",
    color: "bg-[#f1a15b]",
  },
];

export default function PartnersReview() {
  return (
    <section className="overflow-hidden py-32">
      <div className="text-center">
        <h2 className="font-serif text-[56px] leading-none">
          What our partners
        </h2>

        <p className="mt-6 font-serif text-[46px] italic leading-none">
          are saying
        </p>
      </div>

      <div className="mt-24 flex w-max animate-testimonial-slide gap-10">
        {[...testimonials, ...testimonials].map((item, index) => (
          <div
            key={index}
            className="relative h-[340px] w-[430px] shrink-0 border-l-[6px] border-[#1557ff] bg-white px-12 py-10 shadow-sm"
          >
            <span className="absolute right-8 top-5 font-serif text-5xl text-black/5">
              ”
            </span>

            <p className="font-mono text-[18px] italic leading-8 text-black/70">
              "{item.text}"
            </p>

            <div className="absolute bottom-10 left-12 flex items-center gap-5">
              <div className={`h-14 w-14 rounded-full ${item.color}`} />

              <div>
                <h4 className="font-serif text-lg">{item.name}</h4>
                <p className="mt-1 font-mono text-xs text-black/50">
                  {item.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}