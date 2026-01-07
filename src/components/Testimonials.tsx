import React from "react";
import Image from "next/image";

const reviews = [
    {
        name: "Rayan Delk",
        handle: "@Delk",
        comment: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
        img: "https://placehold.co/100x100/png?text=RD"
    },
    {
        name: "Dinesh Kumar",
        handle: "@Dinesh",
        comment: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
        img: "https://placehold.co/100x100/png?text=DK"
    },
    {
        name: "Sean Rose",
        handle: "@Rose",
        comment: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
        img: "https://placehold.co/100x100/png?text=SR"
    },
    {
        name: "Kavin",
        handle: "@Kavin",
        comment: "The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.",
        img: "https://placehold.co/100x100/png?text=K"
    },
    {
        name: "Riya",
        handle: "@Riya",
        comment: "It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
        img: "https://placehold.co/100x100/png?text=R"
    },
    {
        name: "Rayan Delk",
        handle: "@Delk",
        comment: "It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
        img: "https://placehold.co/100x100/png?text=RD"
    }
];

export default function Testimonials() {
    return (
        <section className="bg-gray-100 py-16">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-center mb-10 text-gray-900">Client Review</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <Image
                                    src={review.img}
                                    alt={review.name}
                                    width={40}
                                    height={40}
                                    className="rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-sm text-gray-900">{review.name}</h4>
                                    <p className="text-xs text-gray-500">{review.handle}</p>
                                </div>
                            </div>
                            <p className="text-[11px] text-gray-600 leading-relaxed">
                                {review.comment}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
