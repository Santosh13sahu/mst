const menuCategories = [
  {
    title: "Tea",
    items: [
      { id: 1, name: "Ginger Tea", price: "₹7", img: "/images/menu/ginger-tea.png" },
      { id: 2, name: "Masala Tea", price: "₹20", img: "/images/menu/masala-tea.png" },
      { id: 3, name: "Green Tea", price: "₹15", img: "/images/menu/green-tea.png" },
      { id: 4, name: "Blue Tea", price: "₹20", img: "/images/menu/blue-tea.png" },
      { id: 5, name: "Red Tea", price: "₹20", img: "/images/menu/red-tea.png" },
      { id: 6, name: "Khawaa Tea", price: "₹20", img: "/images/menu/khawa-tea.png" },
      { id: 7, name: "Lemongrass Tea", price: "₹15", img: "/images/menu/lemongrass-tea.png" },
      { id: 8, name: "Rose Tea", price: "₹15", img: "/images/menu/rose-tea.png" },
      { id: 9, name: "Lemon Tea", price: "₹10", img: "/images/menu/lemon-tea.png" },
      { id: 10, name: "Black Tea", price: "₹10", img: "/images/menu/black-tea.png" },
      { id: 11, name: "Kulhad Tea", price: "₹10", img: "/images/menu/kulhads.png" },
    ],
  },
  {
    title: "Coffee & Cold Beverages",
    items: [
      { id: 11, name: "Black Coffee", price: "₹10", img: "/images/menu/black-coffee.png" },
      { id: 12, name: "Milk Coffee", price: "₹15", img: "/images/menu/milk-coffee.png" },
      { id: 13, name: "Horlicks", price: "₹18", img: "/images/menu/horlicks.png" },
      { id: 14, name: "Chia Misiri", price: "₹8", img: "/images/menu/chia-misiri.png" },
      { id: 15, name: "Masala Soda", price: "₹15", img: "/images/menu/masala-soda.png" },
            { id: 16, name: "Soft Drink", price: "₹10-100", img: "/images/menu/soft-drink.png" },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-[#010103] text-white py-20 px-6 md:px-12">
      {/* Heading */}
      <h1
        className="text-center text-4xl md:text-4xl font-bold uppercase text-orange-700 mb-16"
        data-aos="fade-up"
      >
        Our <span className="text-white">Menu</span>
      </h1>

      <div className="max-w-[1400px] mx-auto space-y-16">
        {menuCategories.map((category) => (
          <div key={category.title}>
            {/* Category Title */}
            <h2
              className="inline-block mb-8 px-8 py-3 text-2xl font-semibold uppercase bg-orange-700 text-black tracking-wider"
              data-aos="fade-right"
            >
              {category.title}
            </h2>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
              {category.items.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-[#13131a] p-8 text-center shadow-[inset_0_0_40px_rgb(62,61,61)] hover:shadow-[inset_0_0_120px_#f9f9f9] transition duration-300 rounded-md"
                  data-aos="fade-up"
                  data-aos-delay={index * 100} // Stagger animation per card
                >
                  {/* Image */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-32 mx-auto mb-5 object-contain"
                  />

                  {/* Title */}
                  <h3 className="text-xl font-medium mb-4">{item.name}</h3>

                  {/* Price */}
                  <span className="inline-block bg-orange-600 text-black px-6 py-2 text-lg tracking-wide shadow-[inset_0_0_15px_black] hover:tracking-[.2rem] transition-all">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
