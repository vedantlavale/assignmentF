interface GridIconProps {
  className?: string;
}

export default function GridIcon({ className = "w-[9px] h-[9px]" }: GridIconProps) {
  return (
    <div className="grid grid-cols-2 gap-0.5">
      <div className={`${className} bg-[#4A4E54]`}></div>
      <div className={`${className} bg-[#4A4E54]`}></div>
      <div className={`${className} bg-[#4A4E54]`}></div>
      <div className={`${className} bg-[#4A4E54]`}></div>
      <div className={`${className} bg-[#4A4E54]`}></div>
      <div className={`${className} bg-[#4A4E54]`}></div>
    </div>
  );
}