import React from "react";
import Image from "next/image";

export default function PromotionalBanners() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

                {/* Banner 1 - Black with Green Podium */}
                <div className="bg-black rounded-3xl p-6 relative overflow-hidden h-[300px] flex flex-col items-center text-center group md:mt-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                    {/* Confetti Effect */}
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://placehold.co/100x100/transparent/ffffff.png?text=.')] opacity-20 bg-repeat space-x-2"></div>

                    <div className="z-10 mt-4">
                        <h3 className="text-white text-3xl font-extrabold tracking-wide mb-1">SPECIAL PROMO</h3>
                        <p className="text-blue-400 font-bold tracking-widest text-sm mb-4 uppercase">All Electronics Item</p>

                        <p className="text-gray-400 text-[10px] mb-1">Get Free Shipping and Delivery for</p>
                        <p className="text-gray-400 text-[10px]">Shopping at Our Store!</p>
                    </div>

                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-left">
                        <p className="text-white text-xs">UP TO</p>
                        <p className="text-white text-3xl font-bold">25%</p>
                        <p className="text-white text-xs">OFF</p>
                    </div>

                    <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-600 text-white rounded-full w-16 h-16 flex flex-col items-center justify-center -rotate-12 border-2 border-white shadow-lg z-20">
                        <span className="text-[10px] font-bold">SHOP</span>
                        <span className="text-[10px] font-bold">NOW</span>
                    </div>

                    {/* Green Podium & Products */}
                    <div className="absolute bottom-0 w-full flex justify-center">
                        <div className="w-[80%] h-12 bg-green-900/50 rounded-[100%] absolute bottom-2 blur-md"></div>
                        <Image
                            src="https://placehold.co/300x200/png?text=Electronics+Combo"
                            alt="Electronics"
                            width={250}
                            height={180}
                            className="relative z-10 object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Banner 2 - Red Special Promotion */}
                <div className="bg-gradient-to-b from-red-800 to-red-600 rounded-3xl p-6 relative overflow-hidden h-[300px] flex flex-col items-center text-center md:mt-12 shadow-lg hover:shadow-2xl transition-all duration-500">
                    <div className="z-10 mt-2">
                        <h4 className="text-yellow-400 font-handwriting text-2xl italic mb-0">Special Promotion</h4>
                        <h3 className="text-white text-4xl font-bold uppercase leading-none mb-2">Electronic Sale</h3>
                        <p className="text-xs text-white/80 mb-1">Electronics promo this week! Get discounts in-store.</p>
                        <p className="text-xs text-white/80">Shop now and save!</p>
                    </div>

                    <div className="absolute left-6 bottom-10 bg-white text-red-600 font-bold px-3 py-1 text-xl rounded shadow-lg -rotate-6 z-20">
                        30% <span className="text-xs block text-black text-center">OFF</span>
                    </div>

                    <div className="absolute bottom-0 w-full flex justify-center">
                        <Image
                            src="https://placehold.co/300x200/png?text=Home+Appliances"
                            alt="Appliances"
                            width={260}
                            height={160}
                            className="relative z-10 object-contain drop-shadow-xl"
                        />
                    </div>
                </div>

                {/* Banner 3 - Blue/Yellow Flash Sale */}
                <div className="bg-gradient-to-br from-[#1a4b8e] to-[#0d2b56] rounded-3xl relative overflow-hidden h-[300px] flex flex-col items-center justify-center md:mt-24 shadow-lg hover:shadow-2xl transition-all duration-500">
                    {/* Yellow Circle Background */}
                    <div className="absolute w-[280px] h-[280px] bg-yellow-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

                    <div className="z-10 text-center relative mb-20">
                        <h3 className="text-blue-900 text-lg font-bold uppercase tracking-widest mb-0">FLASH</h3>
                        <h2 className="text-[#1a4b8e] text-5xl font-black uppercase leading-none drop-shadow-sm">SALE</h2>
                        <p className="text-xs font-bold text-black bg-yellow-400 px-2 uppercase mt-1">On Electronic Appliances</p>
                    </div>

                    <div className="absolute bottom-0 w-full flex justify-center translate-y-4">
                        <Image
                            src="https://placehold.co/280x220/png?text=Smart+Devices"
                            alt="Flash Sale Items"
                            width={240}
                            height={200}
                            className="relative z-10 object-contain drop-shadow-2xl"
                        />
                    </div>

                    {/* Bottom Orange Strip */}
                    <div className="absolute bottom-0 left-0 w-full h-8 bg-orange-400 flex items-center justify-center">
                        <span className="text-[10px] text-white font-medium">www.yourwebsite.com</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
