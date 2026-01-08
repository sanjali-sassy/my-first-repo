import Image from "next/image";
import React from "react";
import { FaUserTie, FaFireAlt, FaLeaf } from "react-icons/fa";
const Aboutussection = () => {
  return (
    <section
      className="bg-white  min-[600px]:w-[80%] w-full mx-auto rounded-4xl mt-16 py-8 px-3"
      id="aboutus"
    >
      <h1 className="mb-4 bg-gradient-to-b from-black to-black/50 text-transparent bg-clip-text text-center min-[900px]:text-[90px] min-[500px]:text-[70px] text-[55px]  font-bold  font-sora tracking-tighter leading-tight drop-shadow-2xl ">
        Who we are
      </h1>
      <p className="text-center text-gray-800 text-[22px] max-[400px]:text-[18px] tracking-tight leading-snug max-w-[700px] mx-auto ">
        We Believe in{" "}
        <span className="text-black font-medium"> Quality, Innovation,</span>{" "}
        and{" "}
        <span className="text-black font-medium">Customer Satisfaction</span>{" "}
        And thatswhy we are here.
      </p>
      <div className="mt-5 w-full min-[500px]:px-5 px-0">
        <div className="relative w-full h-[600px] rounded-xl overflow-hidden">
          <Image
            src="/aboutus.jpg"
            alt="Picture of the our"
            fill
            className="object-cover w-full h-full rounded-xl"
            style={{ objectPosition: "center" }}
          />
          {/* Overlay */}
          <div
            className="absolute inset-0 flex flex-col justify-end items-center text-center p-8 z-10"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, #ffffffcc 60%, #fff 100%)",
            }}
          >
            <span className="text-4xl max-[430px]:text-3xl font-semibold text-black drop-shadow-lg">
              At VRSA,
              <br />{" "}
              <span className="text-gray-800 font-sora font-medium text-2xl max-[430px]:text-xl">
                WE always listen to you
              </span>
            </span>
            <span className="text-2xl max-[430px]:text-xl mt-2 font-medium text-gray-800 font-sora">
              We prioritize your needs and deliver exceptional results.
            </span>
            <span className="text-2xl max-[430px]:text-xl mt-2 font-medium text-gray-800 font-sora">
              We are the team of young talents who are passionate about what
              they do.
            </span>
          </div>
        </div>
      </div>
      {/* ADD 3 ICONS */}
      <div className="max-[800px]:hidden mt-10 w-full flex flex-col items-center px-8">
        <div className="flex flex-col sm:flex-row gap-8 w-full justify-between items-center">
          {/* Dedicated */}
          <div className="flex flex-col items-center text-center p-0 w-64 bg-transparent shadow-none rounded-none">
            <FaUserTie className="text-4xl text-gray-600 mb-3" />
            <span className="text-lg font-semibold text-black mb-1">
              Dedicated
            </span>
            <span className="text-gray-600 text-base font-sora">
              We are committed to delivering the best for our clients.
            </span>
          </div>
          {/* Passionate */}
          <div className="flex flex-col items-center text-center p-0 w-64 bg-transparent shadow-none rounded-none">
            <FaFireAlt className="text-4xl text-gray-500 mb-3" />
            <span className="text-lg font-semibold text-black mb-1">
              Passionate
            </span>
            <span className="text-gray-600 text-base font-sora">
              Our passion drives us to create outstanding solutions.
            </span>
          </div>
          {/* Young */}
          <div className="flex flex-col items-center text-center p-0 w-64 bg-transparent shadow-none rounded-none">
            <FaLeaf className="text-4xl text-gray-500 mb-3" />
            <span className="text-lg font-semibold text-black mb-1">Young</span>
            <span className="text-gray-600 text-base font-sora">
              A team of young talents, full of fresh ideas and energy.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutussection;
