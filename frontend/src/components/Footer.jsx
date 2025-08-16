import React from 'react'

function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-stone-900 font-semibold">EL</span>
            <span className="font-semibold">Everly Lane</span>
          </div>
          <p className="mt-3 text-sm text-stone-400">Thoughtfully designed, responsibly made products that bring joy to everyday living.</p>
        </div>
        <div>
          <div className="font-semibold">Shop</div>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Best Sellers</a></li>
            <li><a href="#">Gifts</a></li>
            <li><a href="#">Sale</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Help</div>
          <ul className="mt-3 space-y-2 text-sm text-stone-400">
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Follow</div>
          <div className="mt-3 flex gap-3">
            {['twitter','instagram','youtube'].map((s)=> (
              <a key={s} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <span className="text-sm capitalize">{s[0]}</span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-stone-500">© {new Date().getFullYear()} Everly Lane</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer
