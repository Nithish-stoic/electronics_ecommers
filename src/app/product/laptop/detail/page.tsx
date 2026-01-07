import React from "react";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import PurchaseCard from "@/components/product-detail/PurchaseCard";
import EMICalculator from "@/components/product-detail/EMICalculator";
import ProductSpecs from "@/components/product-detail/ProductSpecs";
import BrandDetails from "@/components/product-detail/BrandDetails";
import TopBrandLeft from "@/components/product-detail/TopBrandLeft";
import ProductDescription from "@/components/product-detail/ProductDescription";
import CustomerReviews from "@/components/product-detail/CustomerReviews";
import TopBrandMobileList from "@/components/product-detail/TopBrandMobileList";

export default function ProductDetailPage() {
    return (
        <div className="bg-[#f5f5f5] py-8 pb-24">
            <div className="container mx-auto px-4 space-y-6">

                {/* Top Section: Gallery - Info - Purchase Card */}
                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left: Gallery (3 cols) */}
                        <div className="lg:col-span-3">
                            <ProductGallery />
                        </div>

                        {/* Center: Info (5 cols) */}
                        <div className="lg:col-span-6">
                            <ProductInfo />
                        </div>

                        {/* Right: Purchase Card (4 cols) */}
                        <div className="lg:col-span-3">
                            <PurchaseCard />
                        </div>
                    </div>
                </div>

                {/* Middle Section: EMI and Specs */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-4">
                        <EMICalculator />
                    </div>
                    <div className="lg:col-span-8">
                        <ProductSpecs />
                    </div>
                </div>

                {/* Bottom Section: Brand Info (Aligned with above) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-4 bg-white border border-gray-200 rounded-xl p-0 overflow-hidden h-full">
                        {/* Remove internal border/padding from component if needed, or wrap nicely */}
                        <TopBrandLeft />
                    </div>
                    <div className="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-6 h-full">
                        <BrandDetails />
                    </div>
                </div>

                {/* Product Description */}
                <ProductDescription />

                {/* Customer Reviews */}
                <CustomerReviews />

                {/* Similar Products List */}
                <TopBrandMobileList />

            </div>

        </div>

    );
}
