import {} from "react";

const BeansHeader = () => {
  return (
 <section className="bg-[#f9f3eb] text-[#3b2f2f] py-24 px-7">
  <div className="max-w-7xl mx-auto px-7">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#b46a2a] font-semibold mb-3">
              Our Beans
            </p>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">
              Every cup starts{" "}
              <span className="text-[#e58b3c]">at the farm.</span>
            </h2>
          </div>
          <p className="mt-6 md:mt-0 md:max-w-md text-[#6b5b4b] text-base leading-relaxed">
            These are the six lots currently on our bar. No webshop, no checkout —
            just what we're brewing for you this season.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#e0d3c2] rounded-2xl overflow-hidden mt-16">
          <div className="bg-[#f3e9dc] p-8 text-center border-r border-[#e0d3c2]">
            <h3 className="text-4xl font-serif">6</h3>
            <p className="text-sm uppercase tracking-wide text-[#6b5b4b] mt-2">
              Origins on the bar
            </p>
          </div>
          <div className="bg-[#f3e9dc] p-8 text-center border-r border-[#e0d3c2]">
            <h3 className="text-4xl font-serif">3</h3>
            <p className="text-sm uppercase tracking-wide text-[#6b5b4b] mt-2">
              Countries this season
            </p>
          </div>
          <div className="bg-[#f3e9dc] p-8 text-center border-r border-[#e0d3c2]">
            <h3 className="text-4xl font-serif">7 days</h3>
            <p className="text-sm uppercase tracking-wide text-[#6b5b4b] mt-2">
              From roast to cup
            </p>
          </div>
          <div className="bg-[#f3e9dc] p-8 text-center">
            <h3 className="text-4xl font-serif">100%</h3>
            <p className="text-sm uppercase tracking-wide text-[#6b5b4b] mt-2">
              Specialty-grade (84+)
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-start gap-10 mt-24">
          <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
            <img
              src="./guji.jpg"
              alt="Guji Hambela"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
                Ethiopia
              </span>
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
                Guji, Hambela
              </span>
            </div>

            <h3 className="text-4xl font-serif mb-4">Guji Hambela</h3>

            <div className="flex gap-2 mb-5">
              {["jasmine", "bergamot", "honey"].map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
                >
                  {note}
                </span>
              ))}
            </div>

            <p className="text-[#6b5b4b] mb-6 leading-relaxed">
              Picked by hand at the Hambela washing station and dried on raised
              African beds. It's the cup we hand to anyone tasting specialty coffee
              for the first time.
            </p>

            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="font-semibold">Altitude</p>
                <p>1,950 - 2,100m</p>
              </div>
              <div>
                <p className="font-semibold">Process</p>
                <p>Natural</p>
              </div>

              <div>
                <p className="font-semibold">Variety</p>
                <p>Heirloom</p>
              </div>

              <div>
                <p className="font-semibold">On the bar as</p>
                <p>Our signature filter&pour-over</p>
              </div>
            </div>
          </div>
        </div>
<div className="flex flex-col md:flex-row-reverse items-start gap-10 mt-24">
  <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
    <img
      src="./Finca El Paraíso.jpg"
      alt="Finca El Paraíso"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="md:w-1/2">
    <div className="flex gap-2 mb-3">
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
        Colombia
      </span>
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
        Cauca, El Paraíso
      </span>
    </div>

    <h3 className="text-4xl font-serif mb-4">Finca El Paraíso</h3>

    <div className="flex gap-2 mb-5">
      {["raspberry", "cocoa", "vanilla"].map((note) => (
        <span
          key={note}
          className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
        >
          {note}
        </span>
      ))}
    </div>

    <p className="text-[#6b5b4b] mb-6 leading-relaxed">
      Diego Bermúdez ferments this lot in sealed tanks for 70+ hours. The result
      is a syrupy espresso with enough body to cut through steamed milk.
    </p>

    <div className="grid grid-cols-2 gap-y-4 text-sm">
      <div>
        <p className="font-semibold">Altitude</p>
        <p>1,750m</p>
      </div>
      <div>
        <p className="font-semibold">Process</p>
        <p>Double anaerobic washed</p>
      </div>
      <div>
        <p className="font-semibold">Variety</p>
        <p>Castillo</p>
      </div>
      <div>
        <p className="font-semibold">On the bar as</p>
        <p>Espresso base for our flat whites&lattes</p>
      </div>
    </div>
  </div>
</div>
        <div className="flex flex-col md:flex-row items-start gap-10 mt-24">
          <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
            <img
              src="./Nyeri AA.jfif"
              alt="Guji Hambela"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
               Kenya Nyeri, 
              </span>
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
                Karatina
              </span>
            </div>

            <h3 className="text-4xl font-serif mb-4">Nyeri AA</h3>

            <div className="flex gap-2 mb-5">
              {["blackcurrant", "grapefruit", "brown sugar"].map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
                >
                  {note}
                </span>
              ))}
            </div>

            <p className="text-[#6b5b4b] mb-6 leading-relaxed">
             Bright, juicy and unapologetically loud — the bean we reach for when we want to remind ourselves what coffee can do.
            </p>

            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="font-semibold">Altitude</p>
                <p>1,800 m</p>
              </div>
              <div>
                <p className="font-semibold">Process</p>
                <p>Washed</p>
              </div>

              <div>
                <p className="font-semibold">Variety</p>
                <p>SL28 · SL34</p>
              </div>

              <div>
                <p className="font-semibold">On the bar as</p>
                <p>Saturday guest filter on the V60</p>
              </div>
            </div>
          </div>
        </div>
<div className="flex flex-col md:flex-row-reverse items-start gap-10 mt-24">
  <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
    <img
      src="./Fazenda Santa Inês.jpg"
      alt="Fazenda Santa Inês"
      className="w-full h-full object-cover"
    />
  </div>
  <div className="md:w-1/2">
    <div className="flex gap-2 mb-3">
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
        Brazil
      </span>
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
        Sul de Minas
      </span>
    </div>

    <h3 className="text-4xl font-serif mb-4">Fazenda Santa Inês</h3>

    <div className="flex gap-2 mb-5">
      {["milk chocolate", "hazelnut", "caramel"].map((note) => (
        <span
          key={note}
          className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
        >
          {note}
        </span>
      ))}
    </div>

    <p className="text-[#6b5b4b] mb-6 leading-relaxed">
      Soft, sweet and dependable. It rounds out our blend and gives every cortado
      that nutty, caramel finish you remember.
    </p>

    <div className="grid grid-cols-2 gap-y-4 text-sm">
      <div>
        <p className="font-semibold">Altitude</p>
        <p>1,150 m</p>
      </div>
      <div>
        <p className="font-semibold">Process</p>
        <p>Pulped natural</p>
      </div>
      <div>
        <p className="font-semibold">Variety</p>
        <p>Yellow Bourbon</p>
      </div>
      <div>
        <p className="font-semibold">On the bar as</p>
        <p>Backbone of our house espresso blend</p>
      </div>
    </div>
  </div>
</div>

        <div className="flex flex-col md:flex-row items-start gap-10 mt-24">
          <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
            <img
              src="./Huehue · La Esperanza.jpg"
              alt="Guji Hambela"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <div className="flex gap-2 mb-3">
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
             Guatemala

              </span>
              <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
                Huehuetenango
              </span>
            </div>

            <h3 className="text-4xl font-serif mb-4">Huehue · La Esperanza</h3>

            <div className="flex gap-2 mb-5">
              {["orange peel", "apricot", "toffee"].map((note) => (
                <span
                  key={note}
                  className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
                >
                  {note}
                </span>
              ))}
            </div>

            <p className="text-[#6b5b4b] mb-6 leading-relaxed">
             A clean, gentle cup with stone-fruit sweetness. The reason our 8am drip tastes nothing like the office stuff.


            </p>

            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="font-semibold">Altitude</p>
                <p>1,950 - 2,100m</p>
              </div>
              <div>
                <p className="font-semibold">Process</p>
                <p>Natural</p>
              </div>

              <div>
                <p className="font-semibold">Variety</p>
                <p>Heirloom</p>
              </div>

              <div>
                <p className="font-semibold">On the bar as</p>
                <p>Our signature filter&pour-over</p>
              </div>
            </div>
          </div>
        </div>
<div className="flex flex-col md:flex-row-reverse items-start gap-10 mt-24">
  <div className="bg-[#f3e9dc] rounded-2xl w-full md:w-1/2 h-[420px] border border-[#e0d3c2] overflow-hidden">
    <img
      src="./Linden Blend.jfif"
      alt="Fazenda Santa Inês"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="md:w-1/2">
    <div className="flex gap-2 mb-3">
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
       House Blend
      </span>
      <span className="px-3 py-1 bg-[#e8dccb] rounded-full text-sm">
      
Brazil + Colombia + Ethiopia
      </span>
    </div>

    <h3 className="text-4xl font-serif mb-4">Linden Blend</h3>

    <div className="flex gap-2 mb-5">
      {["dark chocolate", "almond", "plum"].map((note) => (
        <span
          key={note}
          className="px-3 py-1 bg-[#f3e9dc] rounded-full text-sm text-[#b46a2a]"
        >
          {note}
        </span>
      ))}
    </div>

    <p className="text-[#6b5b4b] mb-6 leading-relaxed">
      Soft, sweet and dependable. It rounds out our blend and gives every cortado
      that nutty, caramel finish you remember.
    </p>

    <div className="grid grid-cols-2 gap-y-4 text-sm">
      <div>
        <p className="font-semibold">Altitude</p>
        <p>1,150 m</p>
      </div>
      <div>
        <p className="font-semibold">Process</p>
        <p>Pulped natural</p>
      </div>
      <div>
        <p className="font-semibold">Variety</p>
        <p>Yellow Bourbon</p>
      </div>
      <div>
        <p className="font-semibold">On the bar as</p>
        <p>Backbone of our house espresso blend</p>
      </div>
    </div>
  </div>
</div>
<div className="bg-[#4b2618] text-[#f9f3eb] rounded-2xl py-12 px-6 md:px-24 mt-16 text-center">
  <p className="uppercase tracking-[0.2em] text-xs mb-4 text-[#d9c3b3]">
    A Note from the Roaster
  </p>
  <h3 className="text-2xl md:text-3xl font-serif leading-relaxed mb-4">
    We choose lots that taste like where they grew up — and we roast them so you
    can taste it too.
  </h3>
  <p className="text-[#d9c3b3] text-sm leading-relaxed max-w-2xl mx-auto">
    Beans rotate with the harvest. Come back in a season and the bar will look
    different — that's the whole point.
  </p>
</div>

      </div>
    </section>
  );
};

export default BeansHeader;
