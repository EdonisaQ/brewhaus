import React from "react";

const Menu = () => {
  return (
    <div className="bg-[#f8f0e6] text-[#4b2a1a] min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="uppercase text-sm tracking-widest text-[#c47a3f] mb-3">
          Menu
        </p>
        <h1 className="text-5xl font-serif font-semibold mb-10">
          Our coffee, <span className="text-[#c47a3f]">your ritual.</span>
        </h1>
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-semibold mb-6">Espresso</h2>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Espresso</span><span className="font-semibold">€2.50</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Macchiato</span><span className="font-semibold">€2.80</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Cappuccino</span><span className="font-semibold">€3.20</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Flat White</span><span className="font-semibold">€3.50</span></li>
          </ul>
        </div>
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-semibold mb-6">Filter</h2>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Batch Brew</span><span className="font-semibold">€2.80</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Pour Over</span><span className="font-semibold">€3.50</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Chemex</span><span className="font-semibold">€4.00</span></li>
          </ul>
        </div>
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-semibold mb-6">Pastry</h2>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Croissant</span><span className="font-semibold">€2.20</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Pain au Chocolat</span><span className="font-semibold">€2.50</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Cinnamon Roll</span><span className="font-semibold">€2.80</span></li>
          </ul>
        </div>
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-semibold mb-6">Cold Drinks</h2>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Iced Latte</span><span className="font-semibold">€3.50</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Iced Americano</span><span className="font-semibold">€3.00</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Cold Brew</span><span className="font-semibold">€3.80</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Lemonade</span><span className="font-semibold">€2.50</span></li>
          </ul>
        </div>
        <div>
          <h2 className="text-3xl font-serif font-semibold mb-6">Seasonal Specials</h2>
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Pumpkin Spice Latte</span><span className="font-semibold">€4.20</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Gingerbread Cappuccino</span><span className="font-semibold">€4.00</span></li>
            <li className="flex justify-between border-b border-[#e5d8c9] pb-2"><span>Summer Berry Iced Tea</span><span className="font-semibold">€3.50</span></li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Menu;
