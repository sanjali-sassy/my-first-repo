'use client';
import React from 'react';
// import { Component as EtherealShadow } from './eternal-shadow';
import Link from 'next/link';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
const Home = () => {
  return (
    <header className='w-full min-h-screen relative overflow-x-hidden bg-black'>
      <div className='absolute inset-0 w-full h-full z-0'>
        {/* <EtherealShadow
          color='rgb(128, 128, 128)'
          animation={{ scale: 100, speed: 90 }}
          noise={{ opacity: 1, scale: 1.2 }}
          sizing='fill'
          className='w-full h-full'
        /> */}
        <ShaderGradientCanvas
          style={{
            position: 'absolute',
            top: 0,
          }}
        >
          <ShaderGradient
            control='query'
            urlString='https://www.shadergradient.co/customize?animate=on&axesHelper=off&brightness=0.8&cAzimuthAngle=270&cDistance=0.5&cPolarAngle=180&cameraZoom=15.1&color1=%2373bfc4&color2=%23ff810a&color3=%238da0ce&destination=onCanvas&embedMode=off&envPreset=city&format=gif&fov=45&frameRate=10&gizmoHelper=hide&grain=on&lightType=env&pixelDensity=1&positionX=-0.1&positionY=0&positionZ=0&range=enabled&rangeEnd=40&rangeStart=0&reflection=0.4&rotationX=0&rotationY=130&rotationZ=70&shader=defaults&toggleAxis=true&type=sphere&uAmplitude=3.2&uDensity=0.8&uFrequency=5.5&uSpeed=0.3&uStrength=0.3&uTime=0&wireframe=false'
          />
        </ShaderGradientCanvas>
      </div>

      <div className='relative z-10 flex flex-col justify-center items-center min-h-screen mt-10'>
        <div className='text-center max-w-7xl mx-auto px-5'>
          {/* Badge content remains unchanged */}
          <div className='relative inline-block rounded-full p-[2px] bg-[radial-gradient(circle_80px_at_80%_-10%,#ffffff,#181b1b)] mb-4'>
            {/* After element for top-right glow */}
            <div className='absolute w-[65%] h-[60%] rounded-[120px] top-0 right-0 shadow-[0_0_20px_#ffffff38] -z-10'></div>

            {/* Inner badge */}
            <div className='relative px-[25px] py-[10px] rounded-full text-white z-[3] bg-[radial-gradient(circle_80px_at_80%_-50%,#555555,#0f1111)]'>
              {/* Before element for inner gradient */}
              <div className='absolute w-full h-full left-0 top-0 rounded-full bg-[radial-gradient(circle_60px_at_0%_100%,#ffffff1a,#ffffff11,transparent)]'></div>

              {/* Badge text */}
              <p className='text-lg text-white flex items-center relative z-10'>
                <span
                  className="relative w-2 h-2 bg-white rounded-full mr-2 transition-all duration-300 
                    before:content-[''] before:absolute before:w-full before:h-full before:rounded-full 
                    before:bg-white before:opacity-70 before:transform before:scale-0 before:transition-transform
                    group-hover:before:scale-150 group-hover:before:opacity-60 
                    hover:shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  title='Copyright'
                ></span>
                DIgital Agency
              </p>
            </div>
          </div>

          {/* HEAD TEXT and PARA */}
          <h1 className='text-6xl mt-12 max-[600px]:mt-6 max-[500px]:text-[42px] bg-gradient-to-b from-white to-white/10 bg-clip-text text-transparent font-sora font-semibold text-balance'>
            WEBSITES THAT SPEAKS FOR THEMSELVES
          </h1>
          <p className='mt-6 text-gray-300 text-2xl max-[500px]:text-xl text-center tracking-wide leading-snug max-w-[800px] mx-auto '>
            We create digital experiences that leave a lasting impression, so
            that you dont have to worry about things.
          </p>

          {/* BUTTON  */}
          <Link href='/contact-us'>
            <button className='relative cursor-pointer rounded-2xl p-[2px] mt-10 w-fit mx-auto bg-[radial-gradient(circle_80px_at_80%_-10%,#ffffff,#181b1b)]'>
              {/* After element for top-right glow */}
              <div className='absolute w-[65%] h-[60%] rounded-[120px] top-0 right-0 shadow-[0_0_20px_#ffffff38] -z-10'></div>

              {/* Bottom left blob effect */}
              <div className='absolute w-[70px] h-full rounded-2xl bottom-0 left-0 bg-[radial-gradient(circle_60px_at_0%100%,#3f3f3f,#3f3f3f80,transparent)] shadow-[-10px_10px_30px#ffffff2d]'></div>

              {/* Inner button */}
              <div className='relative px-[22px] py-[12px] rounded-[14px] text-white z-[3] bg-[radial-gradient(circle_80px_at_80%_-50%,#555555,#0f1111)]'>
                {/* Before element for inner gradient */}
                <div className='absolute w-full h-full left-0 top-0 rounded-[14px] bg-[radial-gradient(circle_60px_at_0%_100%,#ffffff1a,#ffffff11,transparent)]'></div>

                {/* Button text */}
                <span className='relative z-10 text-xl'>Contact Now</span>
              </div>
            </button>
          </Link>

          {/* Scroll down indicator */}
          <div className=' text-center flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer  max-[600px]:mt-8 max-[600px]:mb-0 mt-12'>
            <div className='text-gray-300 text-sm mb-2 flex items-center space-x-2'>
              <div className='h-[1px] w-24 bg-gradient-to-r from-transparent to-gray-400'></div>
              <span>Scroll down</span>
              <div className='h-[1px] w-24 bg-gradient-to-l from-transparent to-gray-400'></div>
            </div>
            <div className='w-6 h-12 rounded-full border border-gray-500 flex justify-center items-start p-1'>
              <div className='w-1 h-2 bg-white rounded-full animate-bounce mt-1'></div>
            </div>
            <div className='text-gray-300 text-sm mt-2 flex items-center space-x-2'>
              <div className='h-[1px] w-24 bg-gradient-to-r from-transparent to-gray-400'></div>
              <span>to see projects</span>
              <div className='h-[1px] w-24 bg-gradient-to-l from-transparent to-gray-400'></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Home;
