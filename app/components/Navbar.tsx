export default function Navbar() {
  return (
    <nav className="bg-[#F7F5F2] px-6 md:px-16 py-5 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-serif text-[#1F2A1F]">
          Dr. Maya Reynolds, PsyD
        </h1>

        <div className="hidden md:flex items-center space-x-8 text-sm text-[#2F3A2F]">
          {["About","Services","FAQs","Office","Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="hover:text-[#4A6FA5] transition transform hover:-translate-y-1 hover:scale-105 duration-300">
              {item}
            </a>
          ))}

          <a href="#contact"
            className="bg-[#F4E9A3] text-[#1F2A1F] px-5 py-2 rounded-full font-medium shadow-md hover:shadow-xl transition transform hover:-translate-y-1 hover:scale-105 duration-300">
            Schedule Consultation
          </a>
        </div>
      </div>
    </nav>
  );
}
