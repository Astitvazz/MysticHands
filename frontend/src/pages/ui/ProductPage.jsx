import { useState } from "react";
import ProductCard from "../../components/ProductCard"; // Assuming you already have this component

export default function ProductPage() {
  const product = {
    title: "Sheesham Wood Square Spice Box with Spoon - 9 Compartments",
    price: "₹1,299",
    originalPrice: "₹1,699",
    description:
      "Handcrafted Sheesham wood spice box with nine compartments, perfect for storing spices, dry fruits, or small knick-knacks.",
    offers: [
      "Get extra 10% off on prepaid orders.",
      "Free shipping on orders above ₹999.",
    ],
    rating: 4.5,
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop",
    ],
  };

  const similarProducts = [
    { id: "p1",
    title: "Handcrafted Ceramic Mug",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    tag: "Bestseller",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop" },

    { id: "p1",
    title: "Handcrafted Ceramic Mug",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    tag: "Bestseller",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop" },
    { id: "p1",
    title: "Handcrafted Ceramic Mug",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    tag: "Bestseller",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop" },
    {id: "p1",
    title: "Handcrafted Ceramic Mug",
    price: 899,
    mrp: 1299,
    rating: 4.6,
    tag: "Bestseller",
    category: "kitchen",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200&auto=format&fit=crop"},
    
  ].slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill={i <= Math.floor(rating) ? "#fbbf24" : "#d1d5db"}
          className="w-5 h-5"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.945a1 1 0 00.95.69h4.148c.969 0 1.371 1.24.588 1.81l-3.357 2.44a1 1 0 00-.364 1.118l1.287 3.945c.3.921-.755 1.688-1.54 1.118l-3.357-2.44a1 1 0 00-1.176 0l-3.357 2.44c-.784.57-1.838-.197-1.539-1.118l1.287-3.945a1 1 0 00-.364-1.118L2.075 9.372c-.783-.57-.38-1.81.588-1.81h4.148a1 1 0 00.95-.69l1.287-3.945z" />
        </svg>
      );
    }
    return <div className="flex items-center gap-1">{stars}</div>;
  };

  const ProfileIcon = ({ name }) => (
    <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-white font-bold mr-2">
      {name.charAt(0)}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white text-gray-900">
      {/* Main Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div>
          <img src={selectedImage} alt={product.title} className="w-full h-[500px] object-cover rounded-2xl shadow-md" />
          <div className="flex gap-4 mt-4">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="Thumbnail"
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${selectedImage === img ? "border-yellow-600" : "border-gray-200"}`}
              />
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold flex items-center gap-3">
            {product.title}
            <button className="bg-white p-2 rounded-full border border-gray-300 shadow hover:bg-red-100">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733C11.285 4.876 9.623 3.75 7.688 3.75 5.099 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-red-600">{product.price}</span>
            <span className="line-through text-gray-500">{product.originalPrice}</span>
          </div>
          {renderStars(product.rating)}
          <ul className="bg-gray-100 p-4 rounded-lg shadow-sm">
            {product.offers.map((offer, idx) => (
              <li key={idx} className="text-green-700 text-sm">• {offer}</li>
            ))}
          </ul>
          <p className="text-gray-800 leading-relaxed">{product.description}</p>
          <div className="flex gap-4 mt-4">
            <button className="bg-gray-600 hover:bg-gray-700 text-white rounded-lg px-6 py-3">Add to Cart</button>
            <button className="bg-black hover:bg-gray-800 text-white rounded-lg px-6 py-3">Buy Now</button>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>
        <div className="bg-gray-50 shadow-sm rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ProfileIcon name="Aditi" />
              <p className="font-semibold">Aditi Sharma</p>
            </div>
            {renderStars(5)}
          </div>
          <p className="text-sm text-gray-700 mt-1">Beautifully made, worth the price!</p>
        </div>
        <div className="bg-gray-50 shadow-sm rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ProfileIcon name="Rohit" />
              <p className="font-semibold">Rohit Verma</p>
            </div>
            {renderStars(4)}
          </div>
          <p className="text-sm text-gray-700 mt-1">High-quality wood and great finish.</p>
        </div>
      </div>

      {/* Similar Products */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-6">Similar Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {similarProducts.map((item, idx) => (
            <ProductCard key={idx}
            product={item}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
