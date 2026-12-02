
type Props = {
  image: string;
  title: string;
  description?: string;
};

// Photo with title and optional description overlaid at the bottom
export default function ImageTile({
  image,
  title,
  description,
}: Props) {
  return (
    <div className="group relative h-full overflow-hidden rounded-xl">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-[linear-gradient(360deg,rgba(0,0,0,0.8)_20.59%,rgba(0,0,0,0.1)_80%)]" />

      <div className="absolute inset-x-0 bottom-0 p-2 md:p-5">
        <h3 className="text-[12px] font-semibold leading-[18px] md:text-[18px] text-white">
          {title}
        </h3>

        {description && (
          <p className="mt-[10px] text-[13px] leading-[19px] text-[#B6B7B9]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
