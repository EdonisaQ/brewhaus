import React from "react";
import { Link } from "react-router-dom";

const OurStory = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">
      {/* Seksioni kryesor */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <p className="uppercase text-sm tracking-widest text-[#c47a3f] mb-3">
          Our Story
        </p>
        <h1 className="text-4xl md:text-5xl font-serif font-semibold leading-tight mb-6">
          We started this because{" "}
          <span className="text-[#c47a3f]">we couldn't find a cup we loved.</span>
        </h1>
        <p className="text-[#7b4a2a] text-lg max-w-2xl mx-auto">
          Brewhaus is a small specialty coffee roastery in Berlin. We source
          directly, roast in micro-batches, and serve from one café on Linden
          Avenue.
        </p>
      </section>
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="rounded-2xl bg-[#e5d8c9] h-[300px] flex items-center justify-center text-[#7b4a2a] italic">
                 
  <img
    src="/ourstory.avif"   
    alt="Cafe interior"
    className="w-full h-full object-cover"
  />
       
        </div>
      </section>

      {/* Vlerat kryesore */}
      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-6">
        {[
          {
            title: "Direct trade",
            text: "We pay growers 30–60% above market. Always have.",
          },
          {
            title: "Roast fresh",
            text: "Every bag is roasted within 7 days of shipping.",
          },
          {
            title: "No filler",
            text: "Single origins and honest blends. No mystery beans.",
          },
          {
            title: "Slow on purpose",
            text: "Good coffee takes time. We're okay with that.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#f3e8d3] rounded-2xl p-5 shadow-sm border border-[#e5d8c9] hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start space-x-3">
              <span className="w-2 h-2 bg-[#4b2a1a] rounded-full mt-2"></span>
              <div>
                <h3 className="text-lg font-serif mb-2">{item.title}</h3>
                <p className="text-[#7b4a2a] text-sm">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
<section className="max-w-5xl mx-auto px-6 py-20 border-t border-[#e5d8c9]">
  <h2 className="text-4xl font-serif font-semibold mb-12">
    A short timeline.
  </h2>
  <div className="space-y-8">
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-2xl font-semibold">2014</p>
        <p className="text-[#4b2a1a] text-base">
          Two friends, one espresso machine in a Kreuzberg basement.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-2xl font-semibold">2016</p>
        <p className="text-[#4b2a1a] text-base">
          First direct-trade trip to Ethiopia. Everything changed.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-2xl font-semibold">2019</p>
        <p className="text-[#4b2a1a] text-base">
          Opened the Linden Ave café. Started roasting in-house.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-2xl font-semibold">2022</p>
        <p className="text-[#4b2a1a] text-base">
          Subscription launched. Now in 12 countries.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-2xl font-semibold">2026</p>
        <p className="text-[#4b2a1a] text-base">
          Six origins, one café, still the same espresso machine.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Come say hi */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-serif font-semibold mb-4">Come say hi.</h2>
        <p className="text-[#7b4a2a] text-lg mb-8">
          The espresso is on us if it's your first time.
        </p>
       
        <Link to="/visit">
         <button className="bg-[#4b2a1a] text-[#f8f0e6] px-8 py-3 rounded-full font-semibold hover:bg-[#3a2115] transition-colors">
         Find the Cafe
            </button>
          </Link>
      </section>
    </div>
  );
};

export default OurStory;
