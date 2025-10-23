import Image from "next/image";
import QuestionIcon from "./QuestionIcon";
import GridIcon from "./GridIcon";

interface GalleryWidgetProps {
  images: string[];
  currentImageIndex: number;
  handleAddImage: () => void;
  handlePrevImage: () => void;
  handleNextImage: () => void;
}

export default function GalleryWidget({
  images,
  currentImageIndex,
  handleAddImage,
  handlePrevImage,
  handleNextImage,
}: GalleryWidgetProps) {
  return (
    <div className="bg-[#363C43] rounded-[27px] shadow-[0px_8px_24px_rgba(0,0,0,0.4)] min-h-[330px] relative w-full pb-6">
      <div className="flex gap-1 px-4 lg:px-5 pt-6 lg:pt-6 pb-6 flex-wrap lg:flex-nowrap">
        {/* Question Icon */}
        <div className="flex flex-col items-center relative shrink-0">
          <QuestionIcon />

          {/* Grid Icon */}
          <div className="absolute top-[100px] -left-0.5">
            <GridIcon className="w-2.5 h-2.5 rounded-sm" />
          </div>
        </div>

        {/* Gallery Label and buttons section */}
        <div className="flex-1 flex items-center justify-between ml-3 gap-2 flex-wrap lg:flex-nowrap w-full">
          {/* Gallery Label */}
          <div className="bg-[#171717] rounded-[20px] w-[120px] lg:w-[149px] h-[50px] lg:h-[61px] flex items-center justify-center shrink-0">
            <span className="text-white text-base lg:text-[18px] font-medium">Gallery</span>
          </div>

          <div className="flex gap-3 lg:gap-6 items-center ml-auto lg:ml-0">
            {/* Add Image Button */}
            <button onClick={handleAddImage} className="bg-[#FFFFFF08] backdrop-blur-sm hover:bg-[#FFFFFF12] text-white rounded-[104px] w-[110px] lg:w-[133px] h-10 lg:h-[46px] text-xs lg:text-[14px] font-medium shadow-[-3px_-3px_8px_rgba(255,255,255,0.3),4px_4px_16px_rgba(0,0,0,0.8)] cursor-pointer transition-all flex items-center justify-center gap-1 lg:gap-2 shrink-0">
              <span className="text-lg lg:text-[20px]">+</span>
              <span className="hidden lg:inline">ADD IMAGE</span>
              <span className="lg:hidden">ADD</span>
            </button>

            {/* Navigation Arrows */}
            <div className="flex gap-2 lg:gap-3">
              <button
                onClick={handlePrevImage}
                disabled={currentImageIndex === 0}
                aria-label="Previous image"
                className="w-10 lg:w-[47px] h-10 lg:h-[47px] bg-linear-to-br from-[#1A1D21] to-[#0A0B0D] hover:from-[#252A2F] hover:to-[#12151A] rounded-full flex items-center justify-center shadow-[-2px_-2px_6px_rgba(255,255,255,0.15),3px_3px_12px_rgba(0,0,0,0.9)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m10.5 4.5-7.5 7.5m0 0 7.5 7.5M3 12h18" />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                disabled={currentImageIndex >= images.length - 3}
                aria-label="Next image"
                className="w-10 lg:w-[47px] h-10 lg:h-[47px] bg-linear-to-br from-[#1A1D21] to-[#0A0B0D] hover:from-[#252A2F] hover:to-[#12151A] rounded-full flex items-center justify-center shadow-[-2px_-2px_6px_rgba(255,255,255,0.15),3px_3px_12px_rgba(0,0,0,0.9)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="mt-8 md:mt-0 md:absolute md:bottom-0 px-4 md:px-0 md:ml-[39px] md:mb-0.5 w-full md:w-auto md:max-w-[700px] h-auto md:h-[220px] overflow-x-auto md:overflow-x-clip overflow-y-visible pb-4 md:pb-0">
        <div className="flex gap-6 md:gap-[30px] transition-transform duration-500 ease-out md:pt-[21px] md:pb-[21px] md:pl-10" style={{ transform: `translateX(-${currentImageIndex * (190 + 30)}px)` }}>
          {images.map((img, index) => (
            <div key={index} className="w-[150px] md:w-[190px] h-[140px] md:h-[179px] grayscale hover:grayscale-0 hover:scale-110 hover:-translate-y-2 hover:-rotate-3 hover:z-50 hover:drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)] transition-all duration-300 shrink-0 cursor-pointer relative">
              <Image fill src={img} alt={`Gallery image ${index + 1}`} className="object-cover rounded-3xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}