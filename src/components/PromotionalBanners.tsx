import React from "react";
import Image from "next/image";

export default function PromotionalBanners() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-9 items-start">
                {/* Banner 1 - Special Promo Image (Top) */}
                <div className="bg-[#1A1A1A] rounded-3xl relative overflow-hidden h-[450px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group md:mt-0">
                    <Image
                        src="/images/special-promo.png"
                        alt="Special Promo"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                </div>

                {/* Banner 2 - Special Promotion Image (Center) */}
                <div className="bg-[#B91C1C] rounded-3xl relative overflow-hidden h-[450px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group md:mt-19">
                    <Image
                        src="/images/special-promation.png"
                        alt="Electronic Sale"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                </div>

                {/* Banner 3 - Flash Sale Image (Bottom) */}
                <div className="bg-[#1E40AF] rounded-3xl relative overflow-hidden h-[450px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group md:mt-39">
                    <Image
                        src="/images/flash-sale.png"
                        alt="Flash Sale"
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                </div>
            </div>
        </section>
    );
}
