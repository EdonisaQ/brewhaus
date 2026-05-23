import React from "react";

const ScrollingBanner = () => {
  return (
    <div className="bg-[#3a2115] text-[#f8f0e6] text-sm py-3 overflow-hidden">
      <div className="animate-scroll whitespace-nowrap flex items-center space-x-10 opacity-90">
        <span>Free filter refill, always</span>
        <span>· Roasted weekly in Berlin</span>
        <span>· Beans subscription from €14/mo</span>
        <span>· Oat, almond & soy on the house</span>
        <span>· Free filter refill, always</span>
        <span>· Roasted weekly in Berlin</span>
        <span>· Beans subscription from €14/mo</span>
        <span>· Oat, almond & soy on the house</span>
      </div>
    </div>
  );
};

export default ScrollingBanner;
