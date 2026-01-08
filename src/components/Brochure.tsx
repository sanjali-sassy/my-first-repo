import { Download } from "lucide-react";
import Link from "next/link";

const FloatingBrochureButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href="/vrsaBrochure.pdf" download>
        <div className="bg-white  text-black p-4 hover:bg-gray-300 rounded-full shadow-lg flex items-center gap-2 transition-all text-sm font-semibold">
          <Download className="w-4 h-4" />
        </div>
      </Link>
    </div>
  );
};

export default FloatingBrochureButton;
