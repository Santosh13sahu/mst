import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {
  return (<a
  href="https://wa.me/919876543210"
  target="_blank"
  rel="noopener noreferrer"
  className="
    fixed
    bottom-5
    right-5
    z-50
    bg-black
    hover:bg-green-600
    hover:text-white
    text-green-500
    border border-gray-700
    p-4
    rounded-full
    shadow-lg
    flex
    items-center
    justify-center
    transition-all
    animate-float
  "
>
  <FaWhatsapp size={28} />
</a>

  );
}
