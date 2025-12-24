import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const reviews = [
  {
    id: 1,
    name: "JajnaSena Nanda",
    text: "Awesome place for tea and snacks. Mashala tea OMG…",
    img: "/images/pic-1.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Barsha Mishra",
    text: "The shopkeeper is a good person.. Awesome coffee he served.",
    img: "/images/pic-2.png",
    rating: 5,
  },
  {
    id: 3,
    name: "Santosh Pradhan",
    text: "Good taste and quality.",
    img: "/images/pic-3.png",
    rating: 4.5,
  },
];

// ⭐ Reusable Star Component
const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex justify-center gap-1 text-orange-500 text-lg">
      {/* Full Stars */}
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={`full-${i}`} />
      ))}

      {/* Half Star */}
      {hasHalfStar && <FaStarHalfAlt />}

      {/* Empty Stars */}
      {[...Array(emptyStars)].map((_, i) => (
        <FaRegStar key={`empty-${i}`} className="text-orange-500/40" />
      ))}
    </div>
  );
};

export default function Review() {
  return (
    <section
      id="review"
      className="py-20 px-6 md:px-12 bg-[#13131a] text-white"
    >
      {/* Heading */}
      <h2
        className="text-center text-4xl md:text-4xl font-bold uppercase mb-16"
        data-aos="fade-up"
      >
        <span className="text-orange-700">Customer</span> Reviews
      </h2>

      {/* Reviews Grid */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {reviews.map((review, index) => (
          <div
            key={review.id}
            className="
              bg-[#010103]
              p-8
              rounded-2xl
              text-center
              shadow-[inset_0_0_40px_rgb(62,61,61)]
              hover:shadow-[inset_0_0_50px_rgb(62,61,61)]
              transition-all
              duration-500
            "
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <img
              src={review.img}
              alt={review.name}
              className="w-20 h-20 rounded-full mx-auto mb-5 object-cover border-2 border-orange-500"
            />

            <p className="text-gray-300 mb-4 leading-relaxed">
              “{review.text}”
            </p>

            <h3 className="text-xl font-semibold mb-3">{review.name}</h3>

            {/* ⭐ Rating */}
            <StarRating rating={review.rating} />
          </div>
        ))}
      </div>
    </section>
  );
}
