
type Props = {
  items: string[];
  light?: boolean;
  className?: string;
};

export default function PillCheckList({
  items,
  light = false,
  className = "",
}: Props) {
  return (
    <ul
      className={`flex w-full flex-row flex-wrap items-center gap-2 sm:gap-3 md:gap-[15px] ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={`inline-flex w-fit max-w-full min-w-0 min-h-[40px] items-center gap-2.5 rounded-full p-2 md:px-5 md:py-[15px] text-sm font-normal sm:min-h-[44px] sm:text-base leading-[16px] ${
            light
              ? "border border-white/10 bg-[linear-gradient(90deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.03)_100%)] text-white backdrop-blur-[2px]"
              : "border border-[#E7E7E8] bg-[#F3F3F3] text-[#3B3F45]"
          }`}
        >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.00351 1.12891C11.0674 1.1662 13.0342 2.01228 14.4807 3.48507C15.9271 4.95786 16.7375 6.93963 16.7375 9.00391C16.7375 11.0682 15.9271 13.0499 14.4807 14.5227C13.0342 15.9955 11.0674 16.8416 9.00351 16.8789C6.93957 16.8416 4.97277 15.9955 3.52635 14.5227C2.07994 13.0499 1.26953 11.0682 1.26953 9.00391C1.26953 6.93963 2.07994 4.95786 3.52635 3.48507C4.97277 2.01228 6.93957 1.1662 9.00351 1.12891ZM7.36808 11.562L5.43951 9.63176C5.28165 9.47335 5.19301 9.25883 5.19301 9.03519C5.19301 8.81155 5.28165 8.59703 5.43951 8.43862C5.59839 8.28133 5.81294 8.1931 6.03651 8.1931C6.26008 8.1931 6.47462 8.28133 6.63351 8.43862L7.99208 9.79891L11.3735 6.41748C11.5319 6.25961 11.7464 6.17097 11.9701 6.17097C12.1937 6.17097 12.4082 6.25961 12.5667 6.41748C12.7243 6.576 12.8128 6.79048 12.8128 7.01405C12.8128 7.23762 12.7243 7.4521 12.5667 7.61062L8.58779 11.5895C8.50702 11.6698 8.41085 11.7331 8.30505 11.7753C8.19925 11.8176 8.086 11.8381 7.9721 11.8355C7.85819 11.833 7.74597 11.8074 7.64218 11.7604C7.53839 11.7134 7.44516 11.646 7.36808 11.562Z" fill-rule="evenodd" clip-rule="evenodd" fill="#F17612"/>
</svg>

          <span className="min-w-0 whitespace-normal break-words font-medium sm:whitespace-nowrap">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
