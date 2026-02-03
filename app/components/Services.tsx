export default function Services() {
  return (
    <section className="bg-[#EFEAE2] px-6 md:px-16 py-28 border-y border-[#E2DDD5]">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-serif text-[#1F2A1F]">
          How I Can Support You
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-10">

        {/* Card 1 */}
        <div className="border border-[#D6D3CF] p-10 bg-white space-y-6 shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 rounded-xl">
          <h3 className="text-2xl font-serif text-left">Anxiety & Stress</h3>
          <p className="text-gray-600 text-left leading-relaxed">
            Support for constant worry, overthinking, emotional tension, and the feeling that your mind never fully rests.
          </p>
          <div className="flex justify-center pt-4">
            <img
              src="/anxiety.jpeg"
              alt="Anxiety therapy"
              className="w-56 h-56 rounded-full object-cover shadow-md"
            />
          </div>
        </div>

        {/* Card 2 */}
        <div className="border border-[#D6D3CF] p-10 bg-white space-y-6 shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 rounded-xl">
          <h3 className="text-2xl font-serif text-left">Trauma Recovery</h3>
          <p className="text-gray-600 text-left leading-relaxed">
            Gentle, paced trauma work using EMDR and body-based approaches to help you feel safer and more regulated.
          </p>
          <div className="flex justify-center pt-4">
            <img
              src="/trauma.jpeg"
              alt="Trauma therapy"
              className="w-56 h-56 rounded-full object-cover shadow-md"
            />
          </div>
        </div>

        {/* Card 3 */}
        <div className="border border-[#D6D3CF] p-10 bg-white space-y-6 shadow-sm hover:shadow-xl transition duration-500 hover:-translate-y-2 rounded-xl">
          <h3 className="text-2xl font-serif text-left">Burnout & Perfectionism</h3>
          <p className="text-gray-600 text-left leading-relaxed">
            Therapy for professionals and creatives feeling exhausted, pressured, and disconnected from themselves.
          </p>
          <div className="flex justify-center pt-4">
            <img
              src="/burnout.jpeg"
              alt="Burnout therapy"
              className="w-56 h-56 rounded-full object-cover shadow-md"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
