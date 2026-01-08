import { Star } from "lucide-react";

export default function Component() {
  return (
    <section className="bg-black text-white py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <p className="text-gray-400 text-sm font-medium tracking-wider uppercase mb-8">
            DIGITAL EXCELLENCE
          </p>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Left side - Main heading (now takes 2/3 width) */}
            <div className="lg:col-span-2">
              <h2 className="text-4xl lg:text-5xl xl:text-5xl font-semibold font-sora leading-tight">
                Leading digital agency creating stunning websites, UI/UX, apps,
                dashboards & branding
              </h2>
            </div>

            {/* Right side - Key metrics cards (now takes 1/3 width and smaller) */}
            <div className="space-y-3 font-inter">
              <div className="bg-gray-100 text-gray-900 rounded-xl p-4 flex items-center justify-between">
                <div className="text-2xl lg:text-3xl font-bold text-blue-600">
                  100%
                </div>
                <div className="text-gray-600 text-sm">
                  Satisfaction Delivered
                </div>
              </div>

              <div className="bg-gray-100 text-gray-900 rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl lg:text-3xl font-bold text-blue-600">
                    4.9
                  </span>
                  <Star className="w-6 h-6 text-blue-600 fill-blue-600" />
                </div>
                <div className="text-gray-600 text-sm">Client Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statistics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-sora">
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-xl lg:text-2xl font-medium mb-2">
              Blazing Fast
            </div>
            <div className="text-gray-400 text-sm lg:text-base">
              Speed. SEO. Mobile-first.
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-xl lg:text-2xl font-medium mb-2">
              Smart Design
            </div>
            <div className="text-gray-400 text-sm lg:text-base">
              Interfaces that convert.
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-xl lg:text-2xl font-medium mb-2">
              Custom-Built
            </div>
            <div className="text-gray-400 text-sm lg:text-base">
              No templates. Just solutions.
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="text-xl lg:text-2xl font-medium mb-2">
              Clients First
            </div>
            <div className="text-gray-400 text-sm lg:text-base">
              Clear, fast & friendly.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
