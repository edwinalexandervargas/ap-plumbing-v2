// "Before" / "After" badge in the corner of a job photo
export default function PictureLabel({ label }) {
  return (
    <span
      className={`absolute top-2 left-2 rounded-full px-2.5 py-1 text-[11px] font-bold text-white uppercase ${
        label === "After" ? "bg-brand-600" : "bg-ink/85"
      }`}
    >
      {label}
    </span>
  );
}
