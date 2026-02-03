export default function OfficeSection() {
  return (
    <section className="bg-[#F8F6F2] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* SECTION TITLE */}
        <h2 className="text-4xl md:text-5xl font-serif text-center text-[#1F2937] mb-6">
          A Calm Space for Healing
        </h2>

        {/* SUPPORTING COPY */}
        <p className="text-lg text-[#4B5563] text-center max-w-3xl mx-auto mb-14 leading-relaxed">
          My Santa Monica office is a quiet, private space designed to feel
          calm and grounding. With natural light, soft textures, and a warm
          atmosphere, the space is meant to help you feel safe, comfortable,
          and supported from the moment you walk in.
        </p>

        {/* OFFICE IMAGES */}
        <div className="grid md:grid-cols-3 gap-8">
          <img
            src="/office1.jpeg"
            alt="Therapy office seating area"
            className="rounded-3xl shadow-lg hover:shadow-xl transition duration-300 object-cover h-[260px] w-full"
          />
          <img
            src="/office2.jpeg"
            alt="Comfortable therapy chair and calm decor"
            className="rounded-3xl shadow-lg hover:shadow-xl transition duration-300 object-cover h-[260px] w-full"
          />
          <img
            src="/office3.jpeg"
            alt="Warm and welcoming counseling space"
            className="rounded-3xl shadow-lg hover:shadow-xl transition duration-300 object-cover h-[260px] w-full"
          />
        </div>

        {/* LOCATION + SESSION INFO */}
        <p className="text-center text-[#6B7280] mt-10">
          In-person sessions available in Santa Monica, CA • Secure telehealth across California
        </p>

      </div>
    </section>
  );
}
