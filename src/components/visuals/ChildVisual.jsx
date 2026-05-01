import childImage from "../../assets/sincrocare-child.png";

export function ChildVisual() {
  return (
    <div className="relative h-full min-h-[220px] overflow-hidden rounded-l-[12px] bg-[#efe9df]">
      <img
        src={childImage}
        alt="Criança sorrindo abraçando um brinquedo de pelúcia"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/18" />
    </div>
  );
}
