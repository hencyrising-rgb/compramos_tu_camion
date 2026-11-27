// Photo with the title written on top (truck categories)
export default function ImageTile({ image, title }: { image: string; title: string }) {
  return (
    <div className="relative h-[256px] overflow-hidden rounded-xl">
      <img src={image} alt={title} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(360deg,rgba(0,0,0,0.7)_20.59%,rgba(0,0,0,0.1)_66.4%)]" />
      <span className="absolute bottom-3 left-3 text-sm font-medium text-white">{title}</span>
    </div>
  );
}
