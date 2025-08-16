import React from 'react'

function Newsletter() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl bg-gradient-to-r from-stone-900 to-stone-700 p-8 text-white">
        <h3 className="text-xl font-semibold">Join our craft community</h3>
        <p className="mt-1 text-sm text-white/80">Get 10% off your first order. Hear about new collections and offers.</p>
        <form className="mt-4 flex w-full max-w-md gap-2">
          <input type="email" required placeholder="you@example.com" className="flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/30" />
          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-stone-900 hover:-translate-y-0.5 transition-transform">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter
