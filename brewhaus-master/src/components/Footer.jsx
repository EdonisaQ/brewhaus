import { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = () => {
    if (email.trim() !== "") {
      setJoined(true);
      setEmail("Successfully joined");
    }
  };

  return (
    <footer className="bg-[#f3e9dc] text-[#3b2f2f] pt-20 pb-10 border-t border-[#e0d3c2]">
      <div className="max-w-7xl mx-auto px-7 grid md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#4b2a1a] text-[#f8f0e6] w-8 h-8 rounded-full flex items-center justify-center font-serif text-lg">
              b
            </div>
            <h2 className="text-xl font-serif font-semibold">brewhaus</h2>
          </div>
          <p className="text-sm leading-relaxed text-[#6b5b4b]">
            Small-batch specialty coffee, roasted in-house. Served with care since 2014.
          </p>
        </div>

        <div>
          <p className="uppercase text-xs tracking-widest text-[#b46a2a] mb-3">Visit</p>
          <p className="text-sm leading-relaxed">
            14 Linden Ave, Berlin <br />
            Mon-Fri · 7am-7pm <br />
            Sat-Sun · 8am-6pm
          </p>
        </div>

        <div>
          <p className="uppercase text-xs tracking-widest text-[#b46a2a] mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-[#b46a2a] transition">Menu</Link></li>
            <li><Link to="/beans" className="hover:text-[#b46a2a] transition">Beans & Subscriptions</Link></li>
            <li><Link to="/our-story" className="hover:text-[#b46a2a] transition">Our Story</Link></li>
            <li><Link to="/visit" className="hover:text-[#b46a2a] transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="uppercase text-xs tracking-widest text-[#b46a2a] mb-3">Newsletter</p>
          <p className="text-sm text-[#6b5b4b] mb-4">
            New roasts, tasting notes, slow Sunday brews.
          </p>
          <div className="flex items-center rounded-full overflow-hidden border border-[#e0d3c2]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@inbox.com"
              className={`flex-1 px-4 py-2 bg-[#f3e9dc] text-sm focus:outline-none ${
                joined ? "text-green-600 font-medium" : "text-[#3b2f2f]"
              }`}
            />
            <button
              onClick={handleJoin}
              className="bg-[#4b2a1a] text-[#f8f0e6] px-5 py-2 text-sm font-medium hover:bg-[#3a2115] transition"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-7 mt-12 flex flex-col md:flex-row justify-between items-center text-sm text-[#6b5b4b] border-t border-[#e0d3c2] pt-6">
        <p>2026 Brewhaus Coffee Roasters</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="/instagram" className="hover:text-[#b46a2a] transition">Instagram</Link>
          <Link to="/privacy" className="hover:text-[#b46a2a] transition">Privacy</Link>
          <Link to="/terms" className="hover:text-[#b46a2a] transition">Terms</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
