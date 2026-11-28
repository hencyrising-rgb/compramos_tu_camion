
type Props = {
  image: string;
  title: string;
  text?: string;
  tag?: string;
  noImagePadding?: boolean;
  className?: string;
  imageClassName?: string;
  descriptionClassName?: string;
  titleClassName?: string;
};

export default function ImageCard({
  image,
  title,
  text,
  tag,
  noImagePadding = false,
  className = "",
  imageClassName = "",
  descriptionClassName = "",
  titleClassName = "",
}: Props) {
  return (
    <article className={`overflow-hidden rounded-[12px] border border-[#E7E7E8] bg-white ${className}`}>
      <div className={`relative ${noImagePadding ? "" : ""}`}>
        <img
          src={image}
          alt={title}
          className={`block h-44 w-full rounded-[12px] object-cover ${imageClassName}`}
        />

        {tag && (
          <span className="absolute right-3 top-3 rounded bg-primary px-2 py-1 text-[10px] text-white">
            {tag}
          </span>
        )}
      </div>

      <div className="px-[20px]">
        <h3 className={`text-[16px] leading-[26px] font-semibold text-dark ${titleClassName}`}>
  {title}
</h3>

        {text && (
          <p className={`mt-[10px] text-[14px] leading-[22px] text-gray ${descriptionClassName}`}>
            {text}
          </p>
        )}
      </div>
    </article>
  );
}
