import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CtaComponent() {
  return (
    <div className=" bg-black relative overflow-hidden mt-14 px-4">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-10">
        <div className="flex items-center justify-center min-h-[70vh]">
          {/* Central Box Container */}
          <div className="relative bg-gray-900 backdrop-blur-sm border border-gray-800 rounded-4xl overflow-hidden max-w-6xl w-full min-h-[500px] flex items-center justify-center">
            {/* Left Dashboard Mockup - Website Analytics */}
            <div className="absolute -left-32 top-1/2 -translate-y-1/2 hidden lg:block">
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 shadow-2xl transform -rotate-12 w-80">
                <div className="mb-4">
                  <h3 className="text-white text-lg font-semibold mb-2">
                    Website Analytics
                  </h3>
                  <div className="text-gray-400 text-sm">Last 30 days</div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Page Views</span>
                    <span className="text-blue-400 font-bold">124,580</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Unique Visitors</span>
                    <span className="text-white font-bold">45,230</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Conversion Rate</span>
                    <span className="text-blue-400 font-bold">8.5%</span>
                  </div>
                  <div className="mt-6">
                    <div className="text-gray-400 text-xs mb-2">
                      Traffic Growth
                    </div>
                    <div className="flex space-x-1 h-16 items-end">
                      {[45, 72, 58, 89, 67, 95, 78, 92].map((height, i) => (
                        <div
                          key={i}
                          className="bg-blue-500 rounded-t flex-1"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Dashboard Mockup - Social Media & SEO */}
            <div className="absolute -right-32 top-1/2 -translate-y-1/2 hidden lg:block">
              <div className="bg-gray-900 rounded-2xl p-6 border border-gray-700 shadow-2xl transform rotate-12 w-80">
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    SEO Rank #3
                  </div>
                  <div className="text-right">
                    <div className="text-white text-2xl font-bold">89K</div>
                    <div className="text-gray-400 text-sm">Followers</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Organic Traffic</span>
                    <span className="text-white font-bold">67,420</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Social Reach</span>
                    <span className="text-blue-400 font-bold">234K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Engagement</span>
                    <span className="text-gray-400 font-bold">12.8%</span>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-300 text-sm">
                        Campaign Performance
                      </span>
                    </div>
                    <div className="bg-gray-800 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: "85%" }}
                      ></div>
                    </div>
                    <div className="text-gray-400 text-xs mt-1">
                      85% Goal Achieved
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Content - Takes major width */}
            <div className="text-center space-y-8 px-4 md:px-8 lg:px-12 max-w-2xl mx-auto">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-sora  font-semibold text-white leading-tight tracking-tight">
                  Unlock Your Powerful
                  <br />
                  <span className="bg-gradient-to-r from-white to-white/20 tracking-tight bg-clip-text text-transparent">
                    Digital Presence with Us
                  </span>
                </h1>

                <p className="text-gray-400 font-inter tracking-tight text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
                  Transform your brand with cutting-edge web design, strategic
                  SEO, and powerful admin Dashboards that drives real results
                  and grows your online impact.
                </p>
              </div>
              <Link href="/contact-us">
                <Button
                  size="lg"
                  className="bg-white cursor-pointer text-black hover:bg-gray-100 px-8 py-6 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-sora"
                >
                  Get Started Today
                </Button>
              </Link>
            </div>

            {/* Decorative Elements inside the box */}
            <div className="absolute top-10 left-10 w-16 h-16 bg-blue-500/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 right-10 w-20 h-20 bg-blue-400/10 rounded-full blur-2xl"></div>
            <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white/5 rounded-full blur-lg"></div>
          </div>
        </div>
      </div>

      {/* Mobile Dashboard Cards - Outside the main box */}
      {/* <div className="lg:hidden px-4 pb-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <h3 className="text-white font-semibold mb-3">
              Website Performance
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Monthly Visitors</span>
                <span className="text-blue-400">45,230</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Page Views</span>
                <span className="text-white">124K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Bounce Rate</span>
                <span className="text-white">24.5%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
            <h3 className="text-white font-semibold mb-3">Digital Reach</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Social Followers</span>
                <span className="text-white">89K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">SEO Ranking</span>
                <span className="text-blue-400">#3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Engagement</span>
                <span className="text-blue-400">12.8%</span>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Background Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl"></div>
    </div>
  );
}
