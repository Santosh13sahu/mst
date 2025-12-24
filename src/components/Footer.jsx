import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#13131a] text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6">

        {/* <div className="flex justify-center gap-4 mb-4">
          <a className="w-9 h-9 flex items-center justify-center border border-gray-400 bg-black rounded-full hover:bg-orange-800 transition ">
            <FaFacebookF size={14} />
          </a>

          <a className="w-9 h-9 flex items-center justify-center border border-gray-400 bg-black rounded-full hover:bg-orange-800 transition">
            <FaInstagram size={14} />
          </a>

          <a className="w-9 h-9 flex items-center justify-center border border-gray-400 bg-black rounded-full hover:bg-orange-800 transition">
            <FaTwitter size={14} />
          </a>
        </div> */}

        <p className="text-center text-gray-400 text-lg">
          &copy; {new Date().getFullYear()}{" "}
          <span className="text-orange-600 font-bold">Maa Santoshi Tea Stall</span>
        </p>
      </div>
    </footer>
  );
}
