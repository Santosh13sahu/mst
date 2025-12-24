import { FaMugHot, FaLeaf, FaHeart } from "react-icons/fa";
import { GiMilkCarton } from "react-icons/gi";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 px-4 md:px-10 bg-[#010103] text-white"
    >
      {/* Heading */}
      <h1
        className="text-center text-3xl md:text-4xl uppercase pb-8 font-bold"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        About <span className="text-orange-700">Us</span>
      </h1>

      {/* Main Row */}
      <div className="flex flex-col md:flex-row items-stretch bg-[#13131a]/90 backdrop-blur-sm max-w-[1400px] mx-auto rounded-sm overflow-hidden shadow-2xl h-auto md:h-[550px]">
        
        {/* Image */}
        <div
          className="w-full md:w-1/2"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <img
            src="/images/about-img.jpg"
            alt="Steaming Hot Masala Chai"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div
          className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Our History
          </h3>
          <p className="text-gray-400 mb-4">
            Our journey began in 2013 when Bichitra, fondly known as
            <span className="text-white font-medium"> Bichi Bhai</span>,
            started a small tea stall with a simple dream — to serve
            honest, great-tasting chai. What began as a humble setup
            has grown into a trusted gathering spot for daily chai lovers,
            where every cup is brewed with consistency, care, and tradition.
            Today, the tea stall is proudly managed by
            <span className="text-white font-medium"> Bichi Bhai</span> and
            <span className="text-white font-medium"> Susant</span>,
            continuing the legacy with the same passion and quality.
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            What Makes Our Tea Special
          </h3>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6">
            We believe great tea comes from quality ingredients and honest preparation.
            Every cup is carefully brewed using premium tea leaves, pure milk with no
            added water, and our secret blend of spices, creating a rich taste that
            stays with you long after the last sip.
          </p>

          {/* Highlights with Icons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div
              className="flex items-center gap-3"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <FaMugHot className="text-orange-600 text-xl" />
              <span className="text-gray-300">Freshly Brewed</span>
            </div>

            <div
              className="flex items-center gap-3"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <GiMilkCarton className="text-orange-600 text-xl" />
              <span className="text-gray-300">Pure Milk</span>
            </div>

            <div
              className="flex items-center gap-3"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <FaLeaf className="text-orange-600 text-xl" />
              <span className="text-gray-300">Premium Tea Leaves</span>
            </div>

            <div
              className="flex items-center gap-3"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              <FaHeart className="text-orange-600 text-xl" />
              <span className="text-gray-300">Made With Love</span>
            </div>
          </div>

          {/* Button */}
          <a
            href="#contact"
            className="inline-block px-6 py-3 text-base md:text-lg font-medium text-white bg-gradient-to-r from-orange-600 to-orange-600 rounded-md hover:from-orange-700 hover:to-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-900/50 w-fit"
            data-aos="zoom-in"
            data-aos-delay="800"
          >
            Taste Our Special Chai ☕
          </a>
        </div>
      </div>
    </section>
  );
}
