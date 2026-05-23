import React from "react";

const Beans = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">
      <section className="max-w-7xl mx-auto px-8 py-20 text-center">
        <p className="uppercase text-sm tracking-widest text-[#c47a3f]">
          The Bean Shop
        </p>
        <h2 className="text-5xl font-serif font-semibold mt-3">
          Roasted Friday. <span className="text-[#c47a3f]">In your cup Monday.</span>
        </h2>
        <p className="text-lg mt-4 text-[#7b4a2a]">
          Whole bean or ground to order. Free shipping in the EU on orders over €30.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-8 pb-20 grid md:grid-cols-3 gap-10">
        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Guji Hambela.jpg')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Ethiopia</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Light</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Guji Hambela</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">jasmine · bergamot · honey</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€18 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">Add to bag</button>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Finca El Paraíso.jfif')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Colombia</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Medium</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Finca El Paraíso</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">raspberry · cocoa · vanilla</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€19 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">Add to bag</button>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Nyeri AA.jfif')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Kenya</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Light</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Nyeri AA</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">blackcurrant · grapefruit · brown sugar</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€21 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">Add to bag</button>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Panama Geisha.jfif')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Panama</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Light</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Panama Geisha</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">jasmine · citrus · floral</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€25 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">Add to bag</button>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Sumatra Mandheling.jfif')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Indonesia</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Dark</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Sumatra Mandheling</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">earthy · chocolate · spice</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€20 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">Add to bag</button>
            </div>
          </div>
          </div>
        <div
          className="rounded-2xl h-96 bg-cover bg-center flex flex-col justify-end p-6 shadow-md hover:shadow-xl transition-all duration-300"
          style={{ backgroundImage: "url('/Colombian Caturra.jfif')" }}
        >
          <div className="bg-black/40 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3 text-[#f8f0e6]">
              <p className="uppercase text-sm">Colombia</p>
              <span className="text-sm border border-[#f8f0e6] rounded-full px-3 py-1">Medium</span>
            </div>
            <h3 className="text-2xl font-serif mb-2 text-[#f8f0e6]">Colombian Caturra</h3>
            <p className="text-sm italic text-[#f3e8d3] mb-5">chocolate · red fruit · balanced acidity</p>
            <div className="flex justify-between items-center text-[#f8f0e6]">
              <p className="font-semibold text-lg">€18 / 250g</p>
              <button className="bg-[#c47a3f] text-[#f8f0e6] px-5 py-2 rounded-full text-sm hover:bg-[#a8642f] transition-colors">
                Add to bag
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto bg-[#4b2a1a] text-[#f8f0e6] rounded-2xl px-8 py-16 my-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="uppercase text-sm tracking-widest text-[#d4a97a] mb-3">
              Subscribe & save 10%
            </p>
            <h2 className="text-4xl font-serif font-semibold mb-6">
              A roaster's curation, on your schedule.
            </h2>
            <p className="text-[#f3e8d3] text-lg leading-relaxed">
              Tell us how you brew and how often. We send a different lot every
              delivery so you never get bored.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center bg-[#5a2f1b] rounded-xl px-6 py-4 hover:bg-[#3a2115] transition-all duration-300">
              <div>
                <h3 className="text-lg font-serif">Weekly</h3>
                <p className="text-sm text-[#d4a97a]">250g</p>
              </div>
              <div className="flex items-center space-x-4">
                <p className="font-semibold">€12.60</p>
                <button className="bg-[#f8f0e6] text-[#4b2a1a] px-5 py-2 rounded-full font-medium hover:bg-[#d4a97a] transition-colors">Start</button>
              </div>
            </div>

            <div className="flex justify-between items-center bg-[#5a2f1b] rounded-xl px-6 py-4 hover:bg-[#3a2115] transition-all duration-300">
              <div>
                <h3 className="text-lg font-serif">Bi-weekly</h3>
                <p className="text-sm text-[#d4a97a]">500g</p>
              </div>
              <div className="flex items-center space-x-4">
                <p className="font-semibold">€21.60</p>
                <button className="bg-[#f8f0e6] text-[#4b2a1a] px-5 py-2 rounded-full font-medium hover:bg-[#d4a97a] transition-colors">Start</button>
              </div>
            </div>

            <div className="flex justify-between items-center bg-[#5a2f1b] rounded-xl px-6 py-4 hover:bg-[#3a2115] transition-all duration-300">
              <div>
                <h3 className="text-lg font-serif">Monthly</h3>
                <p className="text-sm text-[#d4a97a]">1kg</p>
              </div>
              <div className="flex items-center space-x-4">
                <p className="font-semibold">€34.20</p>
                <button className="bg-[#f8f0e6] text-[#4b2a1a] px-5 py-2 rounded-full font-medium hover:bg-[#d4a97a] transition-colors">Start</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Beans;
