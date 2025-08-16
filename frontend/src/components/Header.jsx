import React from 'react'
import { Link } from 'react-router-dom'

function Header({ cartCount=0 ,CATEGORIES=[]}) {
    
    return (
        <div>
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-stone-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 gap-4">
                        {/* Logo */}
                        <a href="#" className="flex items-center gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-white font-semibold">EL</span>
                            <span className="font-semibold tracking-wide">Everly Lane</span>
                        </a>

                        {/* Search */}
                        <div className="hidden md:flex items-center flex-1 max-w-xl">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    placeholder="Search handcrafted décor, kitchen…"
                                    className="w-full rounded-full border border-stone-300 bg-white/90 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900/20"
                                />
                                <svg aria-hidden className="absolute right-3 top-2.5 h-5 w-5 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="m21 21-4.3-4.3" />
                                </svg>
                            </div>
                        </div>

                        {/* Icons */}
                        <nav className="flex items-center gap-4">
                        <Link to="/login">
                            <button className="text-sm hover:underline">Sign in</button>
                        </Link>
                            <button className="relative rounded-full border border-stone-300 p-2 hover:bg-stone-50" aria-label="Wishlist">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                            <button className="relative rounded-full border border-stone-300 p-2 hover:bg-stone-50" aria-label="Cart">
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 12.39A2 2 0 0 0 9.62 15h8.76a2 2 0 0 0 1.97-1.64L23 6H6" />
                                </svg>
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 h-5 min-w-[1.25rem] rounded-full bg-stone-900 text-white text-[10px] grid place-items-center px-1">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </nav>
                    </div>

                    {/* Nav */}
                    <div className="hidden md:flex items-center gap-6 h-12">
                        {CATEGORIES.map(c => (
                            <a key={c.id} href={`#cat-${c.id}`} className="text-sm text-stone-700 hover:text-stone-900 py-3 relative group">
                                {c.name}
                                <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-stone-900 transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                        <span className="ml-auto text-xs text-stone-500">Free returns within 7 days</span>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
