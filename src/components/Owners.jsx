import { FaFacebookF, FaInstagram, FaPhoneAlt } from "react-icons/fa";

export default function Owners() {
  const owners = [
    {
      name: "Bichitra",
      phone: "9778822224",
      img: "/images/bichitra.jpg",
      social: {
        facebook: "https://www.facebook.com/bichitra.pradhan.7564",
        instagram: "https://www.instagram.com/bichitra.p?igsh=d2V1ZzR6bzNsd3pj",
      },
    },
    {
      name: "Susant",
      phone: "8917298906",
      img: "/images/susant.jpeg",
      social: {
        facebook: "https://www.facebook.com/susant.sahu.1213",
        instagram: "https://www.instagram.com/kumarsusant835?igsh=MWE3d21nenBubmx1MA==",
      },
    },
  ];

  return (
    <section className="relative py-24 bg-[#010103] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#cd4a1730,transparent_60%)]" />

      {/* Heading */}
      <div className="relative text-center mb-16 px-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
          Apni Chai, <span className="text-orange-700">Apne Log</span>
        </h2>
        <p className="text-gray-400 mt-3 text-lg md:text-xl">
          Garam chai aur pyar bhari muskaan ke saath
        </p>
      </div>

      {/* Cards Grid */}
      <div className="
        relative max-w-[720px] mx-auto px-4
        grid grid-cols-1
        gap-10
        md:grid-cols-2 md:gap-12
      ">
        {owners.map((owner) => (
          <div
            key={owner.name}
            className="
              bg-white/5 backdrop-blur-xl
              border border-white/10
              rounded-2xl p-8 text-center
              hover:-translate-y-3
              hover:shadow-[0_20px_60px_-15px_#cd4a17]
              transition-all duration-500
            "
          >
            {/* Image */}
            <div className="relative mx-auto w-44 h-44 mb-6">
              <div className="absolute inset-0 rounded-full bg-orange-700 blur-lg opacity-40" />
              <img
                src={owner.img}
                alt={owner.name}
                className="relative w-full h-full object-cover rounded-full border-4 border-orange-700"
              />
            </div>

            {/* Name */}
            <h3 className="inline-block px-5 py-1 text-2xl font-semibold bg-orange-700/20 text-orange-50 rounded-lg">
              {owner.name}
            </h3>

            {/* Phone */}
            <p className="mt-4 text-gray-300">{owner.phone}</p>

            {/* Call Button */}
            <a
              href={`tel:${owner.phone}`}
              className="mt-5 inline-flex items-center gap-2 px-6 py-2 rounded-full
                         bg-orange-700 hover:bg-orange-800 transition"
            >
              <FaPhoneAlt size={14} /> Call Now
            </a>

            {/* Social Icons */}
            <div className="mt-6 flex justify-center gap-4">
              <a
                href={owner.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/20 hover:bg-orange-700 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href={owner.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/20 hover:bg-orange-700 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
