import {} from "react";
import ScrollingBanner from "../components/ScrollingBanner";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen flex flex-col">

      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center px-10 py-12">
        <div>
          <div className="inline-flex items-center bg-[#f3e8d3] text-[#4b2a1a] text-sm px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-[#c47a3f] rounded-full mr-2"></span>
            Fresh roast · Drops every Friday
          </div>

          <h1 className="text-5xl md:text-6xl font-serif text-[#4b2a1a] leading-tight mb-6">
            Coffee that <span className="text-[#c47a3f]">wakes you</span>, slowly.
          </h1>

          <p className="text-[#4b2a1a] text-lg mb-8">
            Hand-picked single origins, roasted in small batches and brewed by
            people who actually care which farm your beans came from.
          </p>

       <div className="flex space-x-4 mb-10">
  <Link to="/menu">
    <button className="bg-[#4b2a1a] text-[#f8f0e6] px-6 py-3 rounded-full font-semibold hover:bg-[#3a2115] transition-colors">
      See the menu
    </button>
  </Link>

  <Link to="/beans">
    <button className="border border-[#4b2a1a] text-[#4b2a1a] px-6 py-3 rounded-full font-semibold hover:bg-[#f3e8d3] transition-colors">
      Shop beans -
    </button>
  </Link>
</div>

          <div className="flex space-x-10 text-[#4b2a1a] font-medium">
            <p>4.9★ on Google</p>
            <p>12 origins this season</p>
            <p>2014 est.</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#e5d8c9] h-[400px] flex items-center justify-center text-[#7b4a2a] italic">
                <div className="rounded-2xl overflow-hidden h-[400px]">
  <img
    src="/coffiee.webp"   
    alt="Cafe interior"
    className="w-full h-full object-cover"
  />
</div>
        </div>
      </section>

<section className="max-w-7xl mx-auto px-8 py-16">
  <div className="mb-10">
    <p className="uppercase text-sm tracking-widest text-[#7b4a2a]">
      House Favorites
    </p>
    <h2 className="text-5xl font-serif font-semibold">What people order</h2>
  </div>

  <div className="grid md:grid-cols-3 gap-8">
    <div className="rounded-2xl bg-gradient-to-br from-[#f8f0e6] to-[#f3e8d3] border border-[#e5d8c9] p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-serif">Flat White</h3>
        <span className="text-[#c47a3f] font-semibold">€4.20</span>
      </div>
      <p className="text-sm text-[#7b4a2a]">
        Velvet milk, double shot, no fuss.
      </p>
    </div>

    <div className="rounded-2xl bg-gradient-to-br from-[#f8f0e6] to-[#f3e8d3] border border-[#e5d8c9] p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-serif">V60 Pour-Over</h3>
        <span className="text-[#c47a3f] font-semibold">€5.50</span>
      </div>
      <p className="text-sm text-[#7b4a2a]">
        Slow brewed, single origin of the week.
      </p>
    </div>
    <div className="rounded-2xl bg-gradient-to-br from-[#f8f0e6] to-[#f3e8d3] border border-[#e5d8c9] p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-serif">Cold Brew</h3>
        <span className="text-[#c47a3f] font-semibold">€4.80</span>
      </div>
      <p className="text-sm text-[#7b4a2a]">
        Steeped 16 hours, smooth as silk.
      </p>
    </div>
  </div>

  <div className="text-right mt-6">
    <a
      href="/menu"
      className="underline text-[#7b4a2a] font-medium hover:text-[#c47a3f] transition-colors"
    >
      Full menu
    </a>
  </div>
</section>
      <section className="bg-[#4b2a1a] text-[#f8f0e6] py-20 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl bg-[#3a2115] h-[400px] flex items-center justify-center text-[#d4a97a] italic">
           <div className="rounded-2xl overflow-hidden h-[400px]">
  <img
    src="/farm.avif"  
    alt="Cafe interior"
    className="w-full h-full object-cover"
  />
</div>

          </div>
          <div>
            <p className="uppercase text-sm tracking-widest text-[#d4a97a] mb-3">
              From farm to cup
            </p>
            <h2 className="text-4xl font-serif font-semibold mb-6">
              We know every farm by name.
            </h2>
            <p className="text-[#f3e8d3] text-lg leading-relaxed mb-8">
              Direct trade since day one. We travel, taste, and pay growers what
              their work is worth — then roast each lot the week you brew it. No
              mystery blends, no shortcuts.
            </p>
          
  <Link to="/our-story">
  <button className="border border-[#f8f0e6] text-[#f8f0e6] px-6 py-3 rounded-full font-semibold hover:bg-[#f8f0e6] hover:text-[#4b2a1a] transition-colors">
    Our Story
  </button>
</Link>

          </div>
        </div>
      </section>

      <ScrollingBanner />

      <section className="max-w-7xl mx-auto bg-[#f3e8d3] rounded-2xl px-8 py-16 my-16">
  <div className="grid md:grid-cols-2 gap-12 items-center">
    <div>
      <p className="uppercase text-sm tracking-widest text-[#c47a3f] mb-3">
        Subscription
      </p>
      <h2 className="text-4xl font-serif font-semibold mb-6">
        Fresh beans on your doormat.
      </h2>
      <p className="text-[#4b2a1a] text-lg">
        Pick your style, pick your rhythm. Pause anytime.
      </p>
    </div>

    <div className="space-y-3">
      <div className="flex justify-between items-center bg-[#f8f0e6] border border-[#e5d8c9] rounded-xl px-6 py-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#f3e8d3]">
        <div>
          <h3 className="text-lg font-serif">Weekly</h3>
          <p className="text-sm text-[#7b4a2a]">For the daily ritualist</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-[#4b2a1a]">250g · €14</p>
          <a href="/beans" className="text-sm underline text-[#7b4a2a] hover:text-[#c47a3f]">
            Choose -
          </a>
        </div>
      </div>
      <div className="flex justify-between items-center bg-[#4b2a1a] text-[#f8f0e6] rounded-xl px-6 py-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-[#3a2115]">
        <div>
          <h3 className="text-lg font-serif">Bi-weekly</h3>
          <p className="text-sm text-[#d4a97a]">Most popular</p>
        </div>
        <div className="text-right">
          <p className="font-semibold">500g · €24</p>
          <a href="/beans" className="text-sm underline hover:text-[#d4a97a]">
            Choose -
          </a>
        </div>
      </div>

      <div className="flex justify-between items-center bg-[#f8f0e6] border border-[#e5d8c9] rounded-xl px-6 py-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-[#f3e8d3]">
        <div>
          <h3 className="text-lg font-serif">Monthly</h3>
          <p className="text-sm text-[#7b4a2a]">Slow & steady</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-[#4b2a1a]">1kg · €38</p>
          <a href="/beans" className="text-sm underline text-[#7b4a2a] hover:text-[#c47a3f]">
            Choose -
          </a>
        </div>
      </div>
    </div>
    <div className="mb-24"></div>

  </div>
</section>

    </div>
    
  );
};

export default Home;
