import {} from "react";
import { Link } from "react-router-dom";

const OurStory = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">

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
    <section className="max-w-7xl mx-auto px-7 pb-20">
  <div className="rounded-2xl overflow-hidden h-[480px] border border-[#e5d8c9]">
    <img
      src="/girl.webp"
      alt="Cafe interior"
      className="w-full h-full object-cover"
    />
  </div>
</section>
   <section className="max-w-7xl mx-auto px-7 py-16 grid md:grid-cols-2 gap-8">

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
  className="bg-[#f3e9dc] text-[#3b2f2f] rounded-2xl p-8 shadow-md border border-[#e0d3c2] hover:shadow-lg transition-all duration-300"
>


            <div className="flex items-start space-x-3">
              <span className="w-2 h-2 bg-[#4b2a1a] rounded-full mt-2"></span>
              <div><h3 className="text-xl font-serif mb-2">{item.title}</h3>

                <p className="text-[#7b4a2a] text-sm">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
      <section className="max-w-7xl mx-auto px-7 py-24 border-t border-[#e0d3c2]">

 <h2 className="text-5xl md:text-4xl font-serif font-semibold mb-16 text-[#3b2f2f]">
  A short timeline.
</h2>

  <div className="space-y-12">
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
      <p className="text-[#c47a3f] text-3xl font-semibold">2014</p>
<p className="text-[#4b2a1a] text-lg leading-relaxed">

          Two friends, one espresso machine in a Kreuzberg basement.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">
        <p className="text-[#c47a3f] text-3xl font-semibold">2016</p>
<p className="text-[#4b2a1a] text-lg leading-relaxed">
          First direct-trade trip to Ethiopia. Everything changed.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6"> 
         <p className="text-[#c47a3f] text-3xl font-semibold">2019</p>
<p className="text-[#4b2a1a] text-lg leading-relaxed">
          Opened the Linden Ave café. Started roasting in-house.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6">  
        <p className="text-[#c47a3f] text-3xl font-semibold">2022</p>
<p className="text-[#4b2a1a] text-lg leading-relaxed">
          Subscription launched. Now in 12 countries.
        </p>
      </div>
    </div>
    <div className="pb-6 border-b border-[#e5d8c9]">
      <div className="flex items-start space-x-6"> 
         <p className="text-[#c47a3f] text-3xl font-semibold">2026</p>
<p className="text-[#4b2a1a] text-lg leading-relaxed">
          Six origins, one café, still the same espresso machine.
        </p>
      </div>
    </div>
  </div>
</section>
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
