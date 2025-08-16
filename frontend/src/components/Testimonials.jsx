import React from 'react'

function Testimonials() {
  const list = [
    { name: "Anita", text: "Beautiful craftsmanship and quick delivery!", rating: 5 },
    { name: "Rahul", text: "The planter quality is top-notch.", rating: 4 },
    { name: "Meera", text: "Loved the textiles—exactly as pictured.", rating: 5 },
  ];
  return (
    <section className="bg-stone-50 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-xl font-semibold mb-6">What customers say</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {list.map((t, idx) => (
            <div key={idx} className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="text-amber-500">{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</div>
              <p className="mt-2 text-stone-700">{t.text}</p>
              <div className="mt-4 text-sm text-stone-500">— {t.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials
