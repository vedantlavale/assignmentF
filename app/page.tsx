"use client";

import React, { useState } from "react";
import TabsWidget from "./components/TabsWidget";
import GalleryWidget from "./components/GalleryWidget";
import HorizontalDivider from "./components/HorizontalDivider";

type TabType = "about" | "experiences" | "recommended";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("about");
  const [images, setImages] = useState<string[]>(["/img.jpg", "/img.jpg", "/img.jpg", "/img.jpg"]);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const handleAddImage = (): void => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const file = target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event: ProgressEvent<FileReader>) => {
          if (event.target?.result) {
            setImages([...images, event.target.result as string]);
          }
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handlePrevImage = (): void => {
    setCurrentImageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextImage = (): void => {
    setCurrentImageIndex((prev) => Math.min(images.length - 3, prev + 1));
  };

  return (
    <div className="min-h-screen w-screen bg-linear-to-b from-[#2E3338] to-[#191B1F] flex items-center justify-center p-0">
      <div className="w-full h-screen bg-linear-to-b from-[#2E3338] to-[#191B1F] rounded-none shadow-none flex flex-col lg:flex-row">
        {/* Left Side - Empty (hidden on mobile, visible on laptop) */}
        <div className="hidden lg:flex flex-1 pl-[5%] pt-[10%]">
          <div className="w-full h-full">{/* Instruction box would go here if needed */}</div>
        </div>

        {/* Right Side - Widgets (responsive) */}
        <div className="flex flex-col py-8 px-4 w-full lg:w-auto flex-1 items-center lg:items-end lg:pr-[5%] lg:py-[95px] justify-center lg:justify-start">
          <div className="w-full min-w-3xl lg:max-w-[900px] space-y-3 px-0">
            {/* Tabs Widget */}
            <TabsWidget activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Horizontal Divider */}
            <HorizontalDivider />

            {/* Gallery Widget */}
            <GalleryWidget
              images={images}
              currentImageIndex={currentImageIndex}
              handleAddImage={handleAddImage}
              handlePrevImage={handlePrevImage}
              handleNextImage={handleNextImage}
            />

            {/* Horizontal Divider */}
            <HorizontalDivider />
          </div>
        </div>
      </div>
    </div>
  );
}
