const shopImages = [
  "/images/sm1.png",
  "/images/sm2.png",
  "/images/sm3.png",
  "/images/sm4.png",
  "/images/sm5.png",
  "/images/sm6.png",
];

export default function Shop() {
  return (
    <section
      id="shop"
      className="py-20 px-6 md:px-12 bg-[#010103] text-white"
    >
      {/* Heading */}
      <h2
        className="text-center text-4xl md:text-4xl font-bold uppercase mb-14"
        data-aos="fade-up"
      >
        Our <span className="text-orange-700">Shop</span>
      </h2>

      {/* Image Grid */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {shopImages.map((img, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-xl shadow-lg shadow-black"
            data-aos="zoom-in"
            data-aos-delay={index * 100} // stagger images
          >
            <img
              src={img}
              alt={`Shop ${index + 1}`}
              className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
}
