const testimonials = [
  {
    quote:
      "I used to dread code reviews in English. I'd write three sentences, delete them, and just approve silently. Now I leave proper comments and my team actually thanks me for them.",
    name: "Martina R.",
    role: "Backend Developer · Italy",
    avatar: "M",
  },
  {
    quote:
      "My standup updates were one sentence. 'I worked on the API.' That was it. After two months on Lingua-e I can actually explain what I did and why. My manager noticed.",
    name: "Carlos V.",
    role: "Full-stack Developer · Spain",
    avatar: "C",
  },
  {
    quote:
      "The job interview track got me the offer at a company I thought was completely out of reach. The technical vocabulary section alone was worth it.",
    name: "Giulia M.",
    role: "Frontend Developer · Italy",
    avatar: "G",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f8d7cc] py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[#ff3701] mb-5">
            Developers who took the leap
          </h2>
          <p className="text-[20px] text-neutral-700 max-w-xl mx-auto">
            Real engineers. Real progress. Real results at work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white p-8 shadow-sm flex flex-col"
            >
              <p className="text-[18px] text-neutral-700 leading-relaxed flex-1 mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#ff3701] text-white text-[20px] font-bold flex items-center justify-center shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[17px] font-semibold text-[#1a1a1a]">
                    {t.name}
                  </div>
                  <div className="text-[15px] text-neutral-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
