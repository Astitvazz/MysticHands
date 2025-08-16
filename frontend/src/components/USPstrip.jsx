import React from 'react'

function USPstrip() {
    const items = [
    { icon: "🚚", title: "Free Shipping", text: "Above ₹999" },
    { icon: "🛡️", title: "Secure Payments", text: "UPI / Cards / COD" },
    { icon: "♻️", title: "Easy Returns", text: "7-day return window" },
    { icon: "🧵", title: "Handcrafted", text: "By Indian artisans" },
  ];
  return (
    
      <div className="bg-stone-50 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((i) => (
          <div key={i.title} className="flex items-center gap-3">
            <div className="text-2xl">{i.icon}</div>
            <div>
              <div className="font-medium text-stone-800">{i.title}</div>
              <div className="text-sm text-stone-500">{i.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
    
  )
}

export default USPstrip
