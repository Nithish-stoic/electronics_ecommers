import React from "react";
import Image from "next/image";

const brands = [
    { name: "boAt", url: "/images/boAt_logo.png" },
    { name: "Skullcandy", url: "/images/skullcandy_logo.png" },
    { name: "AKG", url: "/images/akg.png" },
    { name: "Infinity", url: "/images/infinity.png" },
    { name: "harman/kardon", url: "/images/HK.png" },
    { name: "Mark Levinson", url: "/images/ML.png" },
    { name: "FLUX", url: "/images/flux-brand-logo.png" }
];

export default function BrandStrip() {
    return (
        <section className="bg-[#f5f5f7] py-8 overflow-hidden">
            <div className="relative w-full">
                <div className="flex items-center gap-16 animate-scroll whitespace-nowrap w-max px-4">
                    {[...brands, ...brands, ...brands].map((brand, idx) => (
                        <div key={idx} className="flex items-center justify-center min-w-[120px]">
                            <Image
                                src={brand.url}
                                alt={brand.name}
                                width={120}
                                height={40}
                                className="object-contain h-8 w-auto mix-blend-multiply brightness-0"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
