import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

useEffect(() => {
  const loggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("userEmail");

  if (!loggedIn) {
    navigate("/login");
  }

  const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
  const myOrders = savedOrders.filter(order => order.owner === userEmail);
  setOrders(myOrders);
}, [navigate]);

  const updateStatus = (index, status) => {
    const updatedOrders = [...orders];
    updatedOrders[index].status = status;
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    if (status === "Done") {
      setOrders(updatedOrders.filter((order) => order.status !== "Done"));
    } else {
      setOrders(updatedOrders);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#fdf5ec] text-[#4b2a1a] px-20 pt-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold">Incoming Orders</h1>
        <button
          onClick={handleLogout}
          className="bg-[#4b2a1a] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#b46a2a] transition"
        >
          Log Out
        </button>
      </div>

      <p className="text-[#4b2a1a]/80 mb-8">
        Here you can view and manage all orders.
      </p>

      {orders.length === 0 ? (
        <p className="text-[#4b2a1a]/70">No orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-[#e8d9c5] rounded-xl bg-[#fffaf3] p-6 shadow-sm"
            >
              <div className="border-r border-[#e8d9c5] pr-6">
                <h2 className="text-xl font-serif font-bold mb-3">
                  {order.customer}
                </h2>
                <p className="text-sm text-[#4b2a1a]/80 mb-1">
                  Items: {order.items}
                </p>
                <p className="text-sm text-[#4b2a1a]/80 mb-1">
                  Total: €{order.total}
                </p>
                <p className="text-sm text-[#4b2a1a]/80 mb-1">
                  Pickup in: {order.pickupTime}
                </p>
                <p className="text-xs text-[#4b2a1a]/60">
                  Placed at: {order.time}
                </p>
              </div>

              <div className="flex flex-col justify-center gap-4">
                <p className="text-sm text-[#4b2a1a]/80">
                  Status: {order.status || "Pending"}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => updateStatus(index, "Getting ready")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      order.status === "Getting ready"
                        ? "bg-[#4b2a1a] text-white"
                        : "bg-[#fdf5ec] border border-[#e8d9c5] text-[#4b2a1a] hover:bg-[#f3e9dc]"
                    }`}
                  >
                    Getting ready
                  </button>
                  <button
                    onClick={() => updateStatus(index, "Done")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      order.status === "Done"
                        ? "bg-[#b46a2a] text-white"
                        : "bg-[#fdf5ec] border border-[#e8d9c5] text-[#4b2a1a] hover:bg-[#f3e9dc]"
                    }`}
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
