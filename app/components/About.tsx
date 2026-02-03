export default function About() {
  return (
    <section className="bg-[#F2F5F7] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT — IMAGE */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#AFC7C2]/30 to-transparent rounded-[30px] blur-2xl opacity-70 group-hover:opacity-100 transition duration-500"></div>

          <img
              src="/maya-profile.jpeg"
              alt="Dr Maya Reynolds"
              className="w-full max-w-md h-[500px] object-cover rounded-2xl shadow-md transition duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
            />
        </div>

        {/* RIGHT — TEXT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1F2937] mb-6 leading-tight">
            Hi, I’m{" "}
            <a
              href="https://docs.google.com/document/d/1-IJVKEjuqV9CTd9QH16UNHJ7SQfdiweS4oAIZ8vmgHU/edit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A6FA5] hover:text-[#3E5F8A] transition duration-300 no-underline border-b-2 border-transparent hover:border-[#4A6FA5]"
            >
              Dr. Maya Reynolds
            </a>
          </h2>

          <p className="text-lg text-[#374151] mb-6 leading-relaxed">
            I’m a licensed clinical psychologist in Santa Monica helping adults
            manage anxiety, trauma, burnout, and high internal pressure.
          </p>

          <p className="text-lg text-[#374151] mb-6 leading-relaxed">
            My work integrates CBT, EMDR, mindfulness, and body-based
            techniques in a warm, collaborative environment designed to help
            you feel safe, understood, and supported.
          </p>

          <p className="text-lg text-[#374151] leading-relaxed">
            I specialize in working with high-achieving adults who appear
            “functional” on the outside but feel overwhelmed, anxious, or
            emotionally exhausted on the inside.
          </p>
        </div>

      </div>
    </section>
  );
}
