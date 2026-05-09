import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800 dark:text-white">

  <div className="w-full bg-[#000000] relative text-white">
    <div className="flex justify-center px-28 py-20 bg-sky-200 dark:bg-black h-[500px] ">
        <img src="data:image/svg+xml;utf8,%3Csvg%20width%3D%22420%22%20height%3D%22140%22%20viewBox%3D%220%200%20420%20140%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%20%20%3Cstyle%3E%0A%20%20%20%20.reel-rotate%20%7B%0A%20%20%20%20%20%20transform-origin%3A%2050px%2070px%3B%0A%20%20%20%20%20%20animation%3A%20spin%206s%20linear%20infinite%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20.play-pulse%20%7B%0A%20%20%20%20%20%20transform-origin%3A%2050px%2070px%3B%0A%20%20%20%20%20%20animation%3A%20pulse%201.4s%20ease-in-out%20infinite%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20.text-slide%20%7B%0A%20%20%20%20%20%20animation%3A%20slideIn%201.2s%20ease-out%20forwards%3B%0A%20%20%20%20%20%20opacity%3A%200%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20.text-delay%20%7B%0A%20%20%20%20%20%20animation-delay%3A%200.4s%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20%40keyframes%20spin%20%7B%0A%20%20%20%20%20%20from%20%7B%20transform%3A%20rotate(0deg)%3B%20%7D%0A%20%20%20%20%20%20to%20%7B%20transform%3A%20rotate(360deg)%3B%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20%40keyframes%20pulse%20%7B%0A%20%20%20%20%20%200%25%20%7B%20transform%3A%20scale(1)%3B%20%7D%0A%20%20%20%20%20%2050%25%20%7B%20transform%3A%20scale(1.15)%3B%20%7D%0A%20%20%20%20%20%20100%25%20%7B%20transform%3A%20scale(1)%3B%20%7D%0A%20%20%20%20%7D%0A%0A%20%20%20%20%40keyframes%20slideIn%20%7B%0A%20%20%20%20%20%20from%20%7B%20transform%3A%20translateX(-20px)%3B%20opacity%3A%200%3B%20%7D%0A%20%20%20%20%20%20to%20%7B%20transform%3A%20translateX(0)%3B%20opacity%3A%201%3B%20%7D%0A%20%20%20%20%7D%0A%20%20%3C%2Fstyle%3E%0A%0A%20%20%3C!--%20Logo%20Icon%20--%3E%0A%20%20%3Crect%20x%3D%2210%22%20y%3D%2220%22%20width%3D%22120%22%20height%3D%22120%22%20rx%3D%2226%22%20fill%3D%22%230F172A%22%3E%3C%2Frect%3E%0A%0A%20%20%3C!--%20Reel%20Ring%20--%3E%0A%20%20%3Ccircle%20cx%3D%2270%22%20cy%3D%2280%22%20r%3D%2230%22%20stroke%3D%22%23FF3D00%22%20stroke-width%3D%226%22%20fill%3D%22none%22%20class%3D%22reel-rotate%22%3E%3C%2Fcircle%3E%0A%0A%20%20%3C!--%20Reel%20Dots%20--%3E%0A%20%20%3Ccircle%20cx%3D%2270%22%20cy%3D%2244%22%20r%3D%223%22%20fill%3D%22%23FF3D00%22%3E%3C%2Fcircle%3E%0A%20%20%3Ccircle%20cx%3D%22106%22%20cy%3D%2280%22%20r%3D%223%22%20fill%3D%22%23FF3D00%22%3E%3C%2Fcircle%3E%0A%20%20%3Ccircle%20cx%3D%2270%22%20cy%3D%22116%22%20r%3D%223%22%20fill%3D%22%23FF3D00%22%3E%3C%2Fcircle%3E%0A%20%20%3Ccircle%20cx%3D%2234%22%20cy%3D%2280%22%20r%3D%223%22%20fill%3D%22%23FF3D00%22%3E%3C%2Fcircle%3E%0A%0A%20%20%3C!--%20Play%20Button%20--%3E%0A%20%20%3Cpolygon%20points%3D%2264%2C64%2064%2C96%2088%2C80%22%20fill%3D%22%23FFFFFF%22%20class%3D%22play-pulse%22%3E%3C%2Fpolygon%3E%0A%0A%20%20%3C!--%20Text%20--%3E%0A%20%20%3Ctext%20x%3D%22160%22%20y%3D%2285%22%20font-size%3D%2244%22%20font-weight%3D%22600%22%20fill%3D%22%23FFFFFF%22%20font-family%3D%22Poppins%2C%20sans-serif%22%20class%3D%22text-slide%22%3E%0A%20%20%20%20Reel%0A%20%20%3C%2Ftext%3E%0A%0A%20%20%3Ctext%20x%3D%22245%22%20y%3D%2285%22%20font-size%3D%2244%22%20font-weight%3D%22700%22%20fill%3D%22%23FF3D00%22%20font-family%3D%22Poppins%2C%20sans-serif%22%20class%3D%22text-slide%20text-delay%22%3E%0A%20%20%20%20Baazi%0A%20%20%3C%2Ftext%3E%0A%3C%2Fsvg%3E%0A" alt="" />
      </div>
  {/* Gradient Diagonal Lines Pattern */}
  {/* <div className="absolute inset-0 z-0 pointer-events-none"
    style={{
      backgroundImage: `
         repeating-linear-gradient(45deg, rgba(0, 255, 65, 0.08) 0, rgba(0, 255, 65, 0.08) 1px, transparent 1px, transparent 12px),
        repeating-linear-gradient(-45deg, rgba(0, 255, 65, 0.08) 0, rgba(0, 255, 65, 0.08) 1px, transparent 1px, transparent 12px),
        repeating-linear-gradient(90deg, rgba(0, 255, 65, 0.03) 0, rgba(0, 255, 65, 0.03) 1px, transparent 1px, transparent 4px)
      `,
        backgroundSize: '24px 24px, 24px 24px, 8px 8px',
    }}
  /> */}
  {/* Your Content/Components */}
    {/* Hero Section */}
      {/* <section className="bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#33425b37] via-[#87dfd697] to-[#38817a] text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Build Modern Web Apps Faster
          </h2>
          <p className="text-lg md:text-xl mb-8 text-indigo-100">
            React + Tailwind CSS helps you build beautiful UIs quickly.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-100">
             <Link to="/dashboard">Get Started</Link>
            </button>
            <button className="px-8 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-indigo-600">
              Learn More
            </button>
          </div>
        </div>
      </section> */}
</div>

    
      

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 bg-sky-200 dark:bg-black">
        <h3 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h3>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-gradient-to-tl from-[#f6fbf4] via-[#f5df99] to-[#5fd068] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Fast Development</h4>
            <p className="text-gray-600">
              Utility-first CSS speeds up development.
            </p>
          </div>
          <div className="bg-gradient-to-bl from-[#f7f5b2] via-[#bad4f9] to-[#5e89ef] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Responsive Design</h4>
            <p className="text-gray-600">Optimized for all screen sizes.</p>
          </div>
          <div className="bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-[#008dda] via-[#41c9e2] to-[#ace2e1] p-8 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-3">Clean UI</h4>
            <p className="text-gray-600">
              Minimal, professional, and modern look.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C6496] text-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <p>© 2026 ReelBaazi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;