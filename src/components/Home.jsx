import Owners from "../components/Owners";


export default function Home() {
  return (
    <>
    <section
      id="home"
      className="
        min-h-screen
        flex items-center
        bg-cover bg-center
        bg-no-repeat
        relative
      "
      style={{ backgroundImage: "url('/images/home-img.jpeg')" }}
    >
      {/* Dark overlay for readability (mobile only) */}
      <div className="absolute inset-0 bg-black/70 md:hidden"></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="max-w-2xl text-center md:text-left">
          
          {/* Small Heading */}
          <h3
            data-aos="fade-up"
            data-aos-delay="100"
            className="
              text-orange-700
              text-xl
              sm:text-4xl
              mb-3
              font-bold
            "
          >
            Welcome to Maa Santoshi Tea Stall
          </h3>

          {/* Main Heading */}
          <h2
            data-aos="fade-up"
            data-aos-delay="200"
            className="
              text-white
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-bold
              leading-tight
            "
          >
            Start Your Day With..
            <br />
            Fresh Tea And Coffee
          </h2>

          {/* Paragraph */}
          <p
            data-aos="fade-up"
            data-aos-delay="300"
            className="
              mt-4
              text-gray-200
              text-md
              sm:text-base
            "
          >
            Start your day with the best coffee in town. Fresh, hot & premium quality.
          </p>

          {/* Button */}
          <a
            href="#"
            data-aos="zoom-in"
            data-aos-delay="400"
            style={{ boxShadow: "inset 0 0 25px black" }}
            className="
              inline-block
              mt-6
              bg-orange-700
              hover:bg-orange-600
              text-white
              px-6
              py-3
              text-sm
              sm:text-base
              rounded
              transition-all
              hover:[letter-spacing:0.1rem]
            "
          >
            Happiness is a Cup of Tea with Good Friends
          </a>

        </div>
      </div>
    </section>
          <Owners />
</>
  );
}
