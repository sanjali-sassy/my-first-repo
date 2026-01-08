// components/WhatsappButton.tsx
import { MessageCircle } from "lucide-react";

export default function WhatsappButton() {
  return (
    <a
      href="https://wa.me/916280620947?text=Hello%20VRSASolution%2C%20I%27m%20interested%20in%20your%20services"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-5 z-50 bg-green-500 hover:bg-green-600 text-white font-medium font-inter px-4 py-3 max-[500px]:px-2 max-[500px]:py-2 rounded-full shadow-lg flex items-center gap-2 transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5" />
      Continue to WhatsApp
    </a>
  );
}
