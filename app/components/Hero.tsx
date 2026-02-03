export default function Hero() {
  return (
    <section className="bg-[#F8F6F2]">
      <div className="max-w-6xl mx-auto px-10 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <img
            src="/maya-hero.jpeg"
            alt="Therapy"
            className="rounded-xl w-full object-cover shadow-md"
          />
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-[Playfair_Display] leading-tight text-[#1F2937]">
            Anxiety & Trauma Therapist in Santa Monica, CA
          </h1>

          <p className="text-lg text-[#4B5563] leading-relaxed">
            You don’t have to carry everything alone. I offer a warm, supportive space where adults can slow down, feel understood, and work through anxiety, trauma, burnout, and perfectionism.
          </p>

          <button className="bg-[#4A6FA5] text-white px-6 py-3 rounded-full hover:bg-[#355C8C] transition shadow-sm">
            Schedule a free 15-minute consultation
          </button>
        </div>

      </div>
    </section>
  );
}
