import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ProductSection from "@/components/ProductSection";
import PromotionalBanners from "@/components/PromotionalBanners";
import BestOffer from "@/components/BestOffer";
import Testimonials from "@/components/Testimonials";

// Mock Data
const topDeals = [
  { name: "HP 255 Athlon 4 GB / 128 GB SSD", price: 46000, rating: 5, image: "/images/laptop.png" },
  { name: "Apple iPhone 15 (128 GB) - Blue", price: 54740, rating: 5, image: "/images/phone.png" },
  { name: "Basics Wired Keyboard and Mouse", price: 560, rating: 4, image: "/images/keyboard.png" },
  { name: "Canon EOS R50 RF-S18-45mm f/4.5-6.3...", price: 27000, rating: 5, image: "/images/camera.png" },
  { name: "Noise Twist Round dial Smart Watch...", price: 1300, rating: 4, image: "/images/watch.png" },
];

const mobilePhones = [
  { name: "Samsung Galaxy S22", price: 65000, rating: 5, image: "https://placehold.co/100x200/png?text=Samsung" },
  { name: "OnePlus 11 5G", price: 56999, rating: 4, image: "https://placehold.co/100x200/png?text=OnePlus", isNew: true },
  { name: "Google Pixel 7 Pro", price: 72000, rating: 5, image: "https://placehold.co/100x200/png?text=Pixel" },
  { name: "Xiaomi 13 Pro", price: 68000, rating: 4, image: "https://placehold.co/100x200/png?text=Xiaomi" },
  { name: "Nothing Phone (2)", price: 45000, rating: 4, image: "https://placehold.co/100x200/png?text=Nothing" },
];

const favoriteProducts = [
  { name: "HP 200 Wireless Mouse", price: 600, rating: 4, image: "https://placehold.co/100x100/png?text=Mouse" },
  { name: "Apple iPhone 14", price: 64000, rating: 5, image: "https://placehold.co/100x200/png?text=iPhone" },
  { name: "Mechanical Keyboard RGB", price: 4000, rating: 5, image: "https://placehold.co/200x100/png?text=Keyboard" },
  { name: "Canon DSLR Kit Lens", price: 44000, rating: 5, image: "https://placehold.co/150x150/png?text=Camera" },
];


import BrandStrip from "@/components/BrandStrip";
import TopBrandMobile from "@/components/TopBrandMobile";
import FavouriteProducts from "@/components/FavouriteProducts";

export default function Home() {
  return (
    <div className="space-y-8 pb-16">
      <Hero />
      <BrandStrip />
      <CategorySection />
      <ProductSection title="Top Best Deal For You" products={topDeals} />
      <PromotionalBanners />
      <TopBrandMobile />
      <BestOffer />
      <FavouriteProducts />
      <Testimonials />
    </div>
  );
}
