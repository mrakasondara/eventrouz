export const StepCard = ({
  title,
  bgColor,
  icon,
  rotate,
}: {
  title: string;
  bgColor: string;
  icon: any;
  rotate: string;
}) => {
  const Icon = icon;
  return (
    <div
      className={`step-card flex flex-col justify-between gap-5 border-border ${bgColor} ${rotate} w-60 lg:w-70 h-50 p-4 border-2 uppercase font-bold -translate-y-px hover:translate-0.75 hover:shadow-none shadow-[10px_10px_0px_0px_black] transition`}
    >
      <Icon size={60} strokeWidth={2.5} color={"#323232"} />
      <h4 className="text-3xl text-[#323232]">{title}</h4>
    </div>
  );
};
