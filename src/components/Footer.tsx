import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, ShoppingBag, Send } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#1C0F2F] text-white pt-16 pb-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl p-3 inline-block w-40">
                            <div className="flex items-center gap-2 justify-center">
                                <div className="relative text-[#DE3163]">
                                    <ShoppingBag className="w-8 h-8" strokeWidth={2.5} />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#DE3163] rounded-full mt-1"></div>
                                </div>
                                <span className="text-2xl font-bold text-gray-800 tracking-tight">beep</span>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s
                        </p>
                    </div>

                    {/* Links Column 1 */}
                    <div>
                        <ul className="space-y-4 font-medium text-sm">
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">About us</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Product</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Brands</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Cart</Link></li>
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div>
                        <ul className="space-y-4 font-medium text-sm">
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Face Product</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Body Product</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Hair Product</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">Healthy Product</Link></li>
                            <li><Link href="#" className="hover:text-[#d4ff32] transition-colors">New Product</Link></li>
                        </ul>
                    </div>

                    {/* Subscribe Column */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Subscribe Now</h3>
                        <div className="flex bg-white rounded overflow-hidden mb-8 h-12">
                            <input
                                type="email"
                                placeholder="Entre email id"
                                className="w-full px-4 text-gray-800 outline-none text-sm placeholder:text-gray-400"
                            />
                            <button className="bg-[#D4FF32] text-black w-16 flex items-center justify-center hover:bg-[#c1e82e] transition-colors">
                                <Send className="w-5 h-5 -rotate-45 translate-x-1 translate-y-1" /> {/* Adjusted icon rotation */}
                            </button>
                        </div>

                        <h4 className="font-medium text-sm mb-4">Social Media</h4>
                        <div className="flex gap-6">
                            <a href="#" className="text-white hover:text-[#d4ff32] transition-colors"><Instagram className="w-6 h-6" /></a>
                            <a href="#" className="text-white hover:text-[#d4ff32] transition-colors"><Facebook className="w-6 h-6" /></a>
                            <a href="#" className="text-white hover:text-[#d4ff32] transition-colors"><Twitter className="w-6 h-6" /></a>
                            <a href="#" className="text-white hover:text-[#d4ff32] transition-colors"><Linkedin className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
