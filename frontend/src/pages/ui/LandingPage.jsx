import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AnnouncementBar from '../../components/AnnouncementBar';
import Header from '../../components/Header'
import HeroCarousel from '../../components/HeroCarousel';
import USPstrip from '../../components/USPstrip';
import CategoryTiles from '../../components/CategoryTiles';
import ProductGrid from '../../components/ProductGrid';
import BannerSplit from '../../components/BannerSplit';
import Testimonials from '../../components/Testimonials';
import Newsletter from '../../components/Newsletter';
import Footer from '../../components/Footer';
import Register from '../../components/Register';
function Landing() {
    
  const CATEGORIES = [
  { id: "decor", name: "Home Décor", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop" },
  { id: "kitchen", name: "Kitchen & Dining", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop" },
  { id: "lighting", name: "Lighting", image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1600&auto=format&fit=crop" },
  { id: "furniture", name: "Furniture", image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop" },
  { id: "textiles", name: "Textiles", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1600&auto=format&fit=crop" },
  { id: "gifting", name: "Gifts", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop" },
];
const SLIDES = [
  {
    id: 1,
    title: "Handcrafted for Your Home",
    subtitle: "Curated décor by Indian artisans",
    cta: "Shop New Arrivals",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Kitchen & Dining Essentials",
    subtitle: "Earthy textures, everyday joy",
    cta: "Explore Kitchen",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Light Up Warm Evenings",
    subtitle: "Statement lights that glow softly",
    cta: "Discover Lighting",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=2400&auto=format&fit=crop",
  },
];

  const PRODUCTS = [
  {
    id: "p1",
    title: "Handcrafted Ceramic Mug",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    tag: "Bestseller",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1524594227084-df7d1e6a5d49?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p2",
    title: "Mango Wood Serving Tray",
    price: 1499,
    mrp: 1999,
    rating: 4.4,
    tag: "New",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p3",
    title: "Block-Printed Cushion Cover",
    price: 599,
    mrp: 899,
    rating: 4.2,
    tag: "Limited",
    category: "textiles",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p4",
    title: "Terracotta Planter Pot",
    price: 1099,
    mrp: 1499,
    rating: 4.8,
    tag: "Eco",
    category: "decor",
    image: "https://images.unsplash.com/photo-1487147264018-f937fba0c817?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p5",
    title: "Handwoven Throw Blanket",
    price: 1799,
    mrp: 2399,
    rating: 4.5,
    tag: "Artisan",
    category: "textiles",
    image: "https://images.unsplash.com/photo-1519710884006-091b239b0e93?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p6",
    title: "Rattan Pendant Light",
    price: 3299,
    mrp: 3999,
    rating: 4.7,
    tag: "Trending",
    category: "lighting",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p7",
    title: "Acacia Side Table",
    price: 4499,
    mrp: 5499,
    rating: 4.3,
    tag: "Solid Wood",
    category: "furniture",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "p8",
    title: "Hand-Painted Wall Plate",
    price: 1299,
    mrp: 1699,
    rating: 4.1,
    tag: "Art",
    category: "decor",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1200&auto=format&fit=crop",
  },
];

  const [cartCount, setCartCount] = useState(0);
  const [wishes, setWishes] = useState([]);

  const handleAddToCart = () => setCartCount((c) => c + 1);
  const handleToggleWish = (p) =>
    setWishes((w) => (w.find((x) => x.id === p.id) ? w.filter((x) => x.id !== p.id) : [...w, p]));
  return (
    <div>
        <div className="min-h-screen bg-white text-stone-900">
      
      
      <HeroCarousel slides={SLIDES} />
      <USPstrip />
      <CategoryTiles categories={CATEGORIES} />
      <BannerSplit />
      <ProductGrid
        products={PRODUCTS}
        wishes={wishes}
        onAddToCart={handleAddToCart}
        onToggleWish={handleToggleWish}
        CATEGORIES={CATEGORIES}
      />
      <Testimonials />
      <Newsletter />
      
    </div>
    </div>
  )
}

export default Landing
