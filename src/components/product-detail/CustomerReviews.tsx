import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";

export default function CustomerReviews() {
    const reviews = [
        {
            name: "Sai Kiran",
            rating: 4.5,
            text: "Customers find the laptop's build quality positive and consider it worth its price point. The functionality receives mixed feedback - while some say it works nicely, others report it being extremely slow. The picture quality and heating performance receive negative reviews, with customers noting poor display quality and high temperatures.",
        },
        {
            name: "Sai Kiran",
            rating: 5,
            text: "Customers find the laptop's build quality positive and consider it worth its price point. The functionality receives mixed feedback - while some say it works nicely, others report it being extremely slow. The picture quality and heating performance receive negative reviews, with customers noting poor display quality and high temperatures.",
        },
        {
            name: "Sai Kiran",
            rating: 5,
            text: "Customers find the laptop's build quality positive and consider it worth its price point. The functionality receives mixed feedback - while some say it works nicely, others report it being extremely slow. The picture quality and heating performance receive negative reviews, with customers noting poor display quality and high temperatures.",
        },
        {
            name: "Sai Kiran",
            rating: 5,
            text: "Customers find the laptop's build quality positive and consider it worth its price point. The functionality receives mixed feedback - while some say it works nicely, others report it being extremely slow. The picture quality and heating performance receive negative reviews, with customers noting poor display quality and high temperatures.",
        },
        {
            name: "Sai Kiran",
            rating: 5,
            text: "Customers find the laptop's build quality positive and consider it worth its price point. The functionality receives mixed feedback - while some say it works nicely, others report it being extremely slow. The picture quality and heating performance receive negative reviews, with customers noting poor display quality and high temperatures.",
        },
    ];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Rating Summary */}
            <div className="lg:col-span-4">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit">
                    <h3 className="font-bold text-gray-900 text-sm mb-2">Customer reviews</h3>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl font-bold text-gray-900">4.5 / 5</span>
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                        {[1, 2, 3, 4].map((i) => (
                            <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                        ))}
                        <Star className="w-5 h-5 fill-orange-500 text-orange-500 clip-half" /> {/* Simplification for half star */}
                        {/* Actually lucide star doesn't support half fill easily without SVG mask. 
                 Let's just use a full star but maybe a different icon or just 4.5 stars logic if strict.
                 For now, 5 stars filled for visual impact or 4 full 1 half if needed. 
                 The image shows 4 full stars and one half-filled/half-empty star.
             */}
                        <div className="relative">
                            <Star className="w-5 h-5 text-gray-300 fill-gray-300" />
                            <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                                <Star className="w-5 h-5 text-orange-500 fill-orange-500" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Reviews List */}
            <div className="lg:col-span-8">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 text-base mb-6">Customers say</h3>

                    <div className="space-y-6">
                        {reviews.map((review, idx) => (
                            <div key={idx} className={`${idx !== reviews.length - 1 ? "border-b border-gray-100 pb-6" : ""}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative">
                                        {/* Avatar placeholder */}
                                        <Image
                                            src={`https://placehold.co/100x100/png?text=${review.name.charAt(0)}`}
                                            alt={review.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="font-bold text-sm text-gray-900">{review.name}</span>
                                    <div className="flex items-center gap-0.5 ml-2">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`w-3 h-3 ${i < Math.floor(review.rating) ? 'fill-orange-500 text-orange-500' : 'fill-gray-300 text-gray-300'}`} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-xs text-gray-700 leading-relaxed">
                                    {review.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
