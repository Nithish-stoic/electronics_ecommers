import React from "react";

export default function ProductSpecs() {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 h-full">
            <h3 className="font-bold text-gray-900 mb-3 text-sm">About this item</h3>
            <ul className="list-disc list-outside ml-4 space-y-1 text-[11px] md:text-xs text-gray-800 font-medium leading-relaxed">
                <li>Processor: AMD Ryzen 5 7520U processor, base speed 2.8 Ghz, max speed 4.3 Ghz, 4 Cores, 4MB L3 cache | Memory: 16GB LPDDR5 RAM 5500 MHz | Storage: 512GB M.2 PCIe SSD (expandable upto 1TB)</li>
                <li>Operating System: Windows 11</li>
                <li>Display: 15.6" (39.62 cm) FHD (1920x1080) 250 Nits, Antiglare, Contrast Ratio: 500:1 | Graphics: Integrated AMD Radeon graphics | Monitor Supports: Supports upto 3 independent displays</li>
                <li>Ports: 2x USB 3.2 Gen 1 | 1x USB-C 3.2 Gen 1 (support data transfer, Power Delivery (20V only) and DisplayPort 1.2) | 1x HDMI 1.4b | 1x Ethernet (RJ-45) | 1x Headphone / microphone combo jack (3.5mm) | 1x Power connector</li>
                <li>Camera: HD 720p with Privacy Shutter | Keyboard: 6-row, spill-resistant, multimedia Fn keys, SMB Service Hot key, numeric keypad | Touchpad: Buttonless Mylar surface multi-touch touchpad, supports Precision TouchPa</li>
            </ul>
        </div>
    );
}
