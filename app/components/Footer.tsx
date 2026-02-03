export default function Footer() {
  return (
    <footer className="bg-[#E9EFF2] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid md:grid-cols-3 gap-12">

        {/* Left */}
        <div>
          <h3 className="text-2xl font-serif mb-4">Dr. Maya Reynolds, PsyD</h3>
          <p className="text-gray-600 leading-relaxed">
            Licensed Clinical Psychologist providing therapy for anxiety, trauma, burnout,
            and high internal pressure in Santa Monica, CA.
          </p>
        </div>

        {/* Middle */}
        <div>
          <h4 className="font-semibold mb-4">Office Location</h4>
          <p className="text-gray-600">123th Street 45 W</p>
          <p className="text-gray-600">Santa Monica, CA 90401</p>
          <p className="text-gray-600 mt-2">In-person & California Telehealth</p>
        </div>

        {/* Right */}
        <div>
          <h4 className="font-semibold mb-4">Get Started</h4>
          <button className="bg-[#4A6FA5] text-white px-6 py-3 rounded-full shadow-md hover:shadow-xl transition hover:-translate-y-1">
            Schedule a Free Consultation
          </button>
          <p className="text-gray-600 mt-4">
            Therapy for adults in Santa Monica and across California.
          </p>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm mt-16">
        © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD • All Rights Reserved
      </div>
    </footer>
  );
}
