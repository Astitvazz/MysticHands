import React from 'react'

function BannerSplit() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 gap-6">
      <a href="#" className="group relative overflow-hidden rounded-2xl">
        <img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=2400&auto=format&fit=crop" alt="Solid wood furniture" className="aspect-[3/2] w-full object-cover group-hover:scale-105 transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <div className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs">Solid Wood</div>
          <h4 className="mt-2 text-2xl font-semibold text-white">Furniture that lasts</h4>
        </div>
      </a>
      <a href="#" className="group relative overflow-hidden rounded-2xl">
        <img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=2400&auto=format&fit=crop" alt="Warm lighting" className="aspect-[3/2] w-full object-cover group-hover:scale-105 transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <div className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs">New Season</div>
          <h4 className="mt-2 text-2xl font-semibold text-white">Glow up your evenings</h4>
        </div>
      </a>
    </section>
  );
}

export default BannerSplit
