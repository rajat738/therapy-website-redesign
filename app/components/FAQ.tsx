export default function FAQ() {
  return (
    <section className="bg-[#F7F5F2] px-6 md:px-16 py-28">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src="/faq.jpg"
            alt="Calm therapy space"
            className="w-full max-w-md rounded-full object-cover shadow-md"
          />
        </div>

        {/* FAQ Content */}
        <div className="space-y-8">
          <h2 className="text-5xl font-serif text-[#1F2A1F]">FAQs</h2>

          <div className="border-t border-[#D6D3CF] pt-6 space-y-4">
            <h3 className="text-2xl font-semibold">Do you offer online therapy?</h3>
            <p className="text-gray-600">
              Yes, I offer secure telehealth sessions for clients located anywhere in California.
            </p>
          </div>

          <div className="border-t border-[#D6D3CF] pt-6 space-y-4">
            <h3 className="text-2xl font-semibold">What issues do you specialize in?</h3>
            <p className="text-gray-600">
              I work with adults experiencing anxiety, trauma, burnout, perfectionism, and chronic stress.
            </p>
          </div>

          <div className="border-t border-[#D6D3CF] pt-6 space-y-4">
            <h3 className="text-2xl font-semibold">What therapy approaches do you use?</h3>
            <p className="text-gray-600">
              My work integrates CBT, EMDR, mindfulness-based practices, and body-oriented techniques.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
