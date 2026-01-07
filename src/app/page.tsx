import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ProductSection from "@/components/ProductSection";
import PromotionalBanners from "@/components/PromotionalBanners";
import BestOffer from "@/components/BestOffer";
import Testimonials from "@/components/Testimonials";

// Mock Data
const topDeals = [
  { name: "Laptop 14 inch Intel Core", price: 44000, rating: 5, image: "https://placehold.co/200x150/png?text=Laptop" },
  { name: "Apple iPhone 14 128GB", price: 54000, rating: 5, image: "https://placehold.co/100x200/png?text=iPhone" },
  { name: "Wireless Mechanical Keyboard", price: 1500, rating: 4, image: "https://placehold.co/200x100/png?text=Keyboard" },
  { name: "Canon EOS DSLR Camera", price: 35000, rating: 5, image: "https://placehold.co/150x150/png?text=Camera" },
  { name: "Smart Watch Series 7", price: 1700, rating: 4, image: "https://placehold.co/100x100/png?text=Watch", isNew: true },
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
