export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 px-4 sm:px-6 md:px-12 bg-[#010103] text-white"
    >
      {/* Section Heading */}
      <h2 className="text-center text-3xl sm:text-4xl font-bold uppercase mb-12">
        Visit <span className="text-orange-700">Us</span>
      </h2>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">

        {/* MAP */}
        <div className="h-[320px] sm:h-[420px] md:min-h-[520px] rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3756.1525628603267!2d84.81802477473576!3d19.70612783188972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a22a5b500c0e41b%3A0xb10723e9039bc3ee!2sMaa%20santoshi%20tea%20stall!5e0!3m2!1sen!2sin!4v1702745600798!5m2!1sen!2sin"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* INFO CARD */}
        <div className="bg-[#13131a] p-6 sm:p-8 rounded-2xl flex flex-col gap-5 shadow-[inset_0_0_40px_rgb(62,61,61)]">

          <h3 className="text-2xl sm:text-3xl font-bold text-orange-500 text-center md:text-left">
            Maa Santoshi Tea Stall ☕
          </h3>

          <p className="text-gray-300 leading-relaxed text-sm sm:text-base text-center md:text-left">
            Freshly brewed tea served daily.  
            Famous for our special Masala Tea & Ginger Tea.
          </p>

          {/* DETAILS */}
          <div className="space-y-6 text-sm sm:text-base">
            <div className="flex items-start gap-3">
              <span>📍</span>
              <p><strong> &nbsp; Location:</strong> Polasara, Ganjam, Odisha</p>
            </div>

            <div className="flex items-start gap-3">
              <span>🗺️</span>
              <p><strong>Landmark:</strong> In front of Block Office</p>
            </div>

            <div className="flex items-start gap-3">
              <span>🕒</span>
              <p><strong>Open:</strong> 6:00 AM – 10:30 PM (Daily)</p>
            </div>

            <div className="flex items-start gap-3">
              <span>🛵</span>
              <p><strong>Takeaway:</strong> Available</p>
            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <a
              href="tel:9778822224"
              className="flex-1 text-center py-3 bg-orange-700 hover:bg-orange-600 rounded-xl font-semibold"
            >
              📞 Call to Order
            </a>

            <a
              href="https://wa.me/918917298906"
              target="_blank"
              className="flex-1 text-center py-3 bg-green-600 hover:bg-green-500 rounded-xl font-semibold"
            >
              💬 WhatsApp Us
            </a>
          </div>

          {/* GOOGLE REVIEW */}
          <a
            href="https://share.google/0J338yC1dJ8MrLyNe"
            target="_blank"
            className="pt-2 text-center text-orange-500 hover:text-orange-700 text-sm mt-10"
          >
            ⭐ Enjoyed our tea? Leave a Google Review ❤️
          </a>
        </div>
      </div>
    </section>
  );
}
