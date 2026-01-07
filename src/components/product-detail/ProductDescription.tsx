import React from "react";
import Image from "next/image";

export default function ProductDescription() {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="font-bold text-gray-900 text-lg">Product Description</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Row 1 */}
                <div className="md:col-span-1 aspect-video relative rounded-xl overflow-hidden">
                    <Image
                        src="https://placehold.co/600x400/png?text=Efficient+Everyday+Performance"
                        alt="Efficient performance"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="md:col-span-1 aspect-video relative rounded-xl overflow-hidden">
                    <Image
                        src="https://placehold.co/600x400/png?text=Work+Smart+Perform+Faster"
                        alt="Work Smart"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Row 2 */}
                <div className="md:col-span-1 aspect-video relative rounded-xl overflow-hidden">
                    <Image
                        src="https://placehold.co/600x400/png?text=Everyday+Efficiency+AMD+Power"
                        alt="AMD Power"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="md:col-span-1 grid grid-cols-2 gap-4">
                    <div className="relative rounded-xl overflow-hidden aspect-square md:aspect-auto">
                        <Image
                            src="https://placehold.co/300x400/png?text=Built+to+Connect"
                            alt="Built to Connect"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="relative rounded-xl overflow-hidden aspect-square md:aspect-auto">
                        <Image
                            src="https://placehold.co/300x400/png?text=Sized+for+Comfort"
                            alt="Sized for Comfort"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

            </div>

            {/* Correction for Row 3 based on image: 
           It looks like just 2 smaller images. 
           Let's just put them in a flex row container for the bottom part 
       */}
            <div className="flex flex-wrap gap-4 pt-4">
                <div className="relative rounded-xl overflow-hidden w-full md:w-64 h-64">
                    <Image
                        src="https://placehold.co/300x300/png?text=Multiple+Ports"
                        alt="Multiple Ports"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="relative rounded-xl overflow-hidden w-full md:w-64 h-64">
                    <Image
                        src="https://placehold.co/300x300/png?text=Slim+Sleek"
                        alt="Slim and Sleek"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

        </div>
    );
}
