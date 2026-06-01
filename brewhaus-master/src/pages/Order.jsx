import React, { useState, useEffect } from "react";

const OrderAhead = () => {
  const [category, setCategory] = useState("All");
  const [pickupTime, setPickupTime] = useState("15 min");
  const [orderItems, setOrderItems] = useState([]);
  const [name, setName] = useState("");
  const [total, setTotal] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const userEmail = localStorage.getItem("userEmail");
    if (savedOrders.length > 0 && userEmail) {
      const myOrder = savedOrders.find((o) => o.owner === userEmail);
      if (myOrder) setStatus(myOrder.status || "Pending");
    }
  }, [orderPlaced]);

  useEffect(() => {
    const interval = setInterval(() => {
      const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
      const userEmail = localStorage.getItem("userEmail");
      if (savedOrders.length > 0 && userEmail) {
        const myOrder = savedOrders.find((o) => o.owner === userEmail);
        if (myOrder) setStatus(myOrder.status || "Pending");
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { name: "Espresso", type: "Espresso", description: "Linden House Blend · double shot", price: 2.6 },
    { name: "Cortado", type: "Espresso", description: "Equal parts espresso & steamed milk", price: 3.4 },
    { name: "Flat White", type: "Espresso", description: "Velvety microfoam, 6oz", price: 3.9 },
    { name: "V60 Pour-over", type: "Slow Brew", description: "Ethiopia Guji Hambela today", price: 4.40 },
    { name: "AeroPress", type: "Slow Brew", description: "Clean cup, bright finish", price: 4.40 },
    { name: "Batch Brew", type: "Slow Brew", description: "Today: Guatemala Huehue", price: 4.40 },
    { name: "Iced Latte", type: "Cold", description: "Espresso over ice with milk", price: 4.2 },
    { name: "Cold Brew", type: "Cold", description: "18-hour steep, on tap", price: 4.40 },
    { name: "Croissant", type: "Pastry", description: "Flaky butter croissant", price: 2.8 },
    { name: "Banana Bread", type: "Pastry", description: "Walnuts, brown butter", price: 3.60 },
  ];

  const categories = ["All", "Espresso", "Slow Brew", "Cold", "Pastry"];
  const filteredItems = category === "All" ? menuItems : menuItems.filter((item) => item.type === category);

  const handleAdd = (item) => {
    setOrderItems([...orderItems, item]);
    setTotal((prev) => prev + item.price);
  };

  const handlePlaceOrder = () => {
    if (orderItems.length > 0 && name.trim() !== "") {
      const userEmail = localStorage.getItem("userEmail");
      const newOrder = {
        customer: name,
        items: orderItems.map((item) => item.name).join(", "),
        total: total.toFixed(2),
        pickupTime,
        time: new Date().toLocaleTimeString(),
        status: "Pending",
        owner: userEmail,
      };

      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
      existingOrders.push(newOrder);
      localStorage.setItem("orders", JSON.stringify(existingOrders));

      setOrderPlaced(true);
    }
  };

  const handleOrderAgain = () => {
    setOrderPlaced(false);
    setOrderItems([]);
    setTotal(0);
    setName("");
  };

  if (orderPlaced) {
    return (
      <div className="bg-[#f9f3eb] text-[#3b2f2f] min-h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">
          See you in {pickupTime}.
        </h1>
        <p className="text-[#6b5b4b] mb-8">
          Your order is in, {name}. Pick it up at the bar — we'll have your name on a cup.
        </p>
        <p className="text-[#4b2a1a] font-medium mb-6">
          Current status:{" "}
          <span className="font-semibold">
            {status === "Done"
              ? "Ready for pickup!"
              : status === "Getting ready"
              ? "Being prepared..."
              : "Pending confirmation"}
          </span>
        </p>
        <button
          onClick={handleOrderAgain}
          className="bg-[#3b2f2f] text-[#f9f3eb] rounded-full px-6 py-3 text-sm font-medium hover:bg-[#b46a2a] transition"
        >
          Order again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f3eb] text-[#3b2f2f] min-h-screen py-20 px-6 md:px-24">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-16 max-w-7xl mx-auto px-7">
        <div>
          <p className="uppercase tracking-[0.2em] text-sm text-[#b46a2a] mb-3">
            Order Ahead
          </p>
          <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-4">
            Skip the queue. <span className="text-[#e58b3c]">Grab it warm.</span>
          </h1>
        </div>
        <p className="text-[#6b5b4b] text-base md:max-w-sm mt-4 md:mt-0">
          Build your order, pick a time, walk in. We'll have it on the counter
          with your name.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 max-w-7xl mx-auto px-7 md:h-[85vh]">
        <div className="flex-1 overflow-y-auto pr-4">
          <div className="flex flex-wrap gap-4 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-full border border-[#e0d3c2] text-sm font-medium transition ${
                  category === cat
                    ? "bg-[#3b2f2f] text-[#f9f3eb]"
                    : "bg-[#f9f3eb] text-[#3b2f2f] hover:bg-[#f3e9dc]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#e0d3c2] overflow-hidden">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-6 border-b border-[#e0d3c2] bg-[#f3e9dc] transition"
              >
                <div>
                  <h3 className="text-xl font-serif mb-1">{item.name}</h3>
                  <p className="uppercase text-xs tracking-wide text-[#7b4a2a] mb-1">
                    {item.type}
                  </p>
                  <p className="text-[#6b5b4b] text-sm">{item.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-medium text-[#3b2f2f]">
                    €{item.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleAdd(item)}
                    className="bg-[#2a1a14] text-[#f9f3eb] rounded-full px-5 py-2 text-sm font-medium hover:bg-[#4b2a1a] transition"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
          <div className="bg-[#f3e9dc] text-[#3b2f2f] rounded-2xl border border-[#e0d3c2] p-8 w-full md:w-[380px] shadow-sm md:sticky md:top-0 md:self-start">
            <h2 className="text-2xl font-serif mb-4">Your order</h2>

            {orderItems.length === 0 ? (
              <p className="text-[#6b5b4b] mb-6">
                Nothing here yet. Add something from the menu.
              </p>
            ) : (
              <ul className="mb-6 space-y-2">
                {orderItems.map((item, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span>{item.name}</span>
                    <span>€{item.price.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            )}

            <hr className="border-[#e0d3c2] mb-6" />

            <label className="block text-sm mb-2 font-medium">Your name</label>
            <input
              type="text"
              placeholder="For the cup"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#e0d3c2] bg-[#f9f3eb] px-4 py-3 mb-6 focus:outline-none focus:ring-1 focus:ring-[#b46a2a]"
            />

            <label className="block text-sm mb-3 font-medium">Pickup in</label>
            <div className="flex gap-3 mb-8">
              {["10 min", "15 min", "30 min"].map((time) => (
                <button
                  key={time}
                  onClick={() => setPickupTime(time)}
                  className={`px-5 py-2 rounded-full border border-[#e0d3c2] text-sm font-medium transition ${
                    pickupTime === time
                      ? "bg-[#3b2f2f] text-[#f9f3eb]"
                      : "bg-[#f9f3eb] text-[#3b2f2f] hover:bg-[#f3e9dc]"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mb-6">
              <p className="font-medium">Total</p>
              <p className="text-xl font-serif">€{total.toFixed(2)}</p>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={orderItems.length === 0 || name.trim() === ""}
              className={`w-full rounded-full py-3 font-medium transition ${
                orderItems.length === 0 || name.trim() === ""
                  ? "bg-[#a98b73] text-[#f9f3eb]"
                  : "bg-[#4b2a1a] text-[#f9f3eb] hover:bg-[#b46a2a]"
              }`}
            >
              {orderItems.length === 0 || name.trim() === ""
                ? "Add something first"
                : "Place your order"}
            </button>

            <p className="text-center text-sm text-[#6b5b4b] mt-4">
              Pay at the bar. Card or cash.
            </p>
          </div>
        </div>
      </div>
    
  );
};

export default OrderAhead;
