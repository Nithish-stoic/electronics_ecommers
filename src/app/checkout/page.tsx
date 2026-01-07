"use client";
import React from "react";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";
import PriceDetails from "@/components/checkout/PriceDetails";

export default function CheckoutPage() {
    return (
        <div className="bg-[#f5f5f5] min-h-screen py-8 pb-24">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Steps */}
                    <div className="lg:col-span-8">
                        <CheckoutSteps />
                    </div>

                    {/* Right Column: Price Details */}
                    <div className="lg:col-span-4">
                        <PriceDetails />
                    </div>
                </div>
            </div>
        </div>
    );
}
