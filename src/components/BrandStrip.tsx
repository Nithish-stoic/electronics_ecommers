import React from "react";
import Image from "next/image";

const brands = [
    { name: "boAt", url: "https://placehold.co/120x40/transparent/000.png?text=boAt" },
    { name: "Skullcandy", url: "https://placehold.co/120x40/transparent/000.png?text=Skullcandy" },
    { name: "AKG", url: "https://placehold.co/80x40/transparent/000.png?text=AKG" },
    { name: "Infinity", url: "https://placehold.co/100x40/transparent/000.png?text=Infinity" },
    { name: "harman/kardon", url: "https://placehold.co/150x40/transparent/000.png?text=harman/kardon" },
    { name: "Mark Levinson", url: "https://placehold.co/140x40/transparent/000.png?text=mark+levinson" },
    { name: "FLUX", url: "https://placehold.co/80x40/transparent/000.png?text=FLUX" }
];

export default function BrandStrip() {
    return (
        <section className="bg-[#f5f5f7] py-8 overflow-hidden">
            <div className="relative w-full">
                <div className="flex items-center gap-16 animate-scroll whitespace-nowrap w-max px-4">
                    {[...brands, ...brands, ...brands].map((brand, idx) => (
                        <div key={idx} className="flex items-center justify-center min-w-[120px] opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                            <Image
                                src={brand.url}
                                alt={brand.name}
                                width={120}
                                height={40}
                                className="object-contain h-8 w-auto mix-blend-multiply"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
