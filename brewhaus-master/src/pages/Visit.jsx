import {} from "react";

const Visit = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="uppercase text-sm tracking-widest text-[#c47a3f] mb-3">
          Visit
        </p>
        <h1 className="text-5xl font-serif font-semibold mb-4">
          One café. <span className="text-[#c47a3f]">Always warm.</span>
        </h1>
        <p className="text-[#7b4a2a] text-lg mb-10">
          14 Linden Ave, 10115 Berlin. Two minutes from Rosenthaler Platz.
        </p>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <img
            src="/farm.avif"
            alt="Café interior"
            className="rounded-2xl w-full h-[420px] object-cover"
          />
          <div className="bg-[#f3e8d3] rounded-2xl p-8 border border-[#e5d8c9]">
            <h2 className="text-2xl font-serif font-semibold mb-6">
              Opening hours
            </h2>
            <div className="space-y-3 text-[#4b2a1a]">
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Monday - Friday</p>
                <p className="font-semibold">7:00 - 19:00</p>
              </div>
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Saturday</p>
                <p className="font-semibold">8:00 - 18:00</p>
              </div>
              <div className="flex justify-between border-b border-[#e5d8c9] pb-2">
                <p>Sunday</p>
                <p className="font-semibold">8:00 - 16:00</p>
              </div>
            </div>

            <h2 className="text-2xl font-serif font-semibold mt-8 mb-4">
              Get in touch
            </h2>
            <div className="space-y-2 text-[#7b4a2a] text-lg">
              <p>
                Café · <span className="font-medium">+49 30 1234 5678</span>
              </p>
              <p>
                Wholesale ·{" "}
                <span className="font-medium">wholesale@brewhaus.coffee</span>
              </p>
              <p>
                Press · <span className="font-medium">press@brewhaus.coffee</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Visit;
