import React from 'react'

function CaegoryTiles({ categories = CATEGORIES }) {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-end justify-between mb-6">
        <h3 className="text-xl font-semibold">Shop by Category</h3>
        <a href="#" className="text-sm text-stone-600 hover:text-stone-900">View all</a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((c) => (
          <a
            key={c.id}
            id={`cat-${c.id}`}
            href={`#cat-${c.id}`}
            className="group relative rounded-2xl overflow-hidden shadow-sm bg-stone-100"
          >
            <img src={c.image} alt={c.name} className="aspect-[4/5] w-full object-cover group-hover:scale-105 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <div className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-medium">{c.name}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
    </div>
  )
}

export default CaegoryTiles
