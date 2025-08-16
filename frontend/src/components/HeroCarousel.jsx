import React from 'react'
import { useState, useEffect } from 'react';



function HeroCarousel({ slides}) {
     const cn = (...classes) => classes.filter(Boolean).join(" ");
    
    const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(id);
  }, [slides.length]);
    return (
        <div>
            <section className="relative w-full overflow-hidden">
                {slides.map((s, i) => (
                    <div
                        key={s.id}
                        className={cn(
                            "absolute inset-0 transition-opacity duration-700",
                            i === active ? "opacity-100" : "opacity-0"
                        )}
                        aria-hidden={i !== active}
                    >
                        <img src={s.image} alt={s.title} className="h-[60vh] w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl mx-auto">
                            <div className="text-white max-w-xl">
                                <h2 className="text-3xl sm:text-4xl font-semibold drop-shadow">{s.title}</h2>
                                <p className="mt-2 text-sm sm:text-base opacity-90">{s.subtitle}</p>
                                <a href="#featured" className="mt-4 inline-block rounded-full bg-white text-stone-900 px-5 py-2 text-sm font-medium hover:-translate-y-0.5 transition-transform">
                                    {s.cta}
                                </a>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Dots */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            className={cn("h-2.5 w-2.5 rounded-full", i === active ? "bg-white" : "bg-white/50")}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}

export default HeroCarousel
