import QuestionIcon from "./QuestionIcon";
import GridIcon from "./GridIcon";

type TabType = "about" | "experiences" | "recommended";

interface TabsWidgetProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function TabsWidget({ activeTab, setActiveTab }: TabsWidgetProps) {
  return (
    <div className="bg-[#363C43] rounded-[27px] shadow-[0px_8px_24px_rgba(0,0,0,0.4)] min-h-[316px] w-full">
      <div className="flex gap-1 px-3 lg:px-[13px] pt-5 lg:pt-[21px] pb-2.5">
        {/* Question Icon */}
        <div className="flex flex-col items-center relative shrink-0">
          <QuestionIcon />

          {/* Grid Icon */}
          <div className="absolute top-[130px] -left-0.5">
            <GridIcon />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 ml-3">
          <div className="bg-[#171717] rounded-[23px] p-1.5 relative h-[62px] shadow-[0px_4px_12px_rgba(0,0,0,0.8)]">
            {/* Animated background indicator */}
            <div
              className="absolute bg-[#28292F] rounded-2xl shadow-[0px_4px_12px_rgba(0,0,0,0.6),inset_0px_2px_4px_rgba(255,255,255,0.1)] transition-all duration-500 ease-out"
              style={{
                left: activeTab === "about" ? "6px" : activeTab === "experiences" ? "calc(33.33% + 4px)" : "calc(66.66% + 2px)",
                width: "calc(33.33% - 4px)",
                top: "6px",
                bottom: "6px",
              }}
            />

            <div className="flex gap-1.5 relative z-10">
              <button onClick={() => setActiveTab("about")} className={`relative flex-1 py-2.5 px-2 lg:px-6 rounded-2xl text-sm lg:text-[18px] font-medium transition-all overflow-hidden ${activeTab === "about" ? "text-white" : "text-[#A3ADB2] group"}`}>
                <span className="hidden lg:inline">About Me</span>
                <span className="lg:hidden">About</span>
                {activeTab !== "about" && <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/2 to-white/7 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-0 transition-all duration-700 ease-out"></span>}
              </button>
              <button onClick={() => setActiveTab("experiences")} className={`relative flex-1 py-2.5 px-2 lg:px-6 rounded-2xl text-sm lg:text-[18px] font-medium transition-all overflow-hidden ${activeTab === "experiences" ? "text-white" : "text-[#A3ADB2] group"}`}>
                <span className="hidden lg:inline">Experiences</span>
                <span className="lg:hidden">Exp</span>
                {activeTab !== "experiences" && <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/2 to-white/7 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-0 transition-all duration-700 ease-out"></span>}
              </button>
              <button onClick={() => setActiveTab("recommended")} className={`relative flex-1 py-2.5 px-2 lg:px-6 rounded-2xl text-sm lg:text-[18px] font-medium transition-all overflow-hidden ${activeTab === "recommended" ? "text-white" : "text-[#A3ADB2] group"}`}>
                <span className="hidden lg:inline">Recommended</span>
                <span className="lg:hidden">Rec</span>
                {activeTab !== "recommended" && <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/2 to-white/7 opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-0 transition-all duration-700 ease-out"></span>}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="ml-8 lg:ml-[52px] pr-8 lg:pr-[68px] mt-5 lg:mt-5 pb-6">
          <div className="min-h-[175px]">
            <p className="text-[#969696] text-base lg:text-[20px] leading-relaxed lg:leading-[27px]">Hello! I&apos;m Dave, your sales rep here from Salesforce. I&apos;ve been working at this awesome company for 3 years now.</p>
            <p className="text-[#969696] text-base lg:text-[20px] leading-relaxed lg:leading-[27px] mt-4">I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...</p>
          </div>
        </div>
        <div className="absolute right-2 lg:right-2 top-2.5 w-2 h-16 bg-linear-to-b from-[#888] to-[#555] rounded-[10px]"></div>
      </div>
    </div>
  );
}