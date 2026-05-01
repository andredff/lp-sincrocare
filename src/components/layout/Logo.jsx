import logoImage from "../../assets/sincrocare-logo.png";
import { cn } from "../../lib/cn";

const LOGO_SIZE = {
  width: 2169,
  height: 725,
};

const SYMBOL_CROP = {
  x: 178,
  y: 145,
  width: 430,
  height: 450,
  scale: 0.18,
};

function symbolStyle() {
  return {
    width: SYMBOL_CROP.width * SYMBOL_CROP.scale,
    height: SYMBOL_CROP.height * SYMBOL_CROP.scale,
    backgroundImage: `url(${logoImage})`,
    backgroundPosition: `${-SYMBOL_CROP.x * SYMBOL_CROP.scale}px ${-SYMBOL_CROP.y * SYMBOL_CROP.scale}px`,
    backgroundSize: `${LOGO_SIZE.width * SYMBOL_CROP.scale}px ${LOGO_SIZE.height * SYMBOL_CROP.scale}px`,
  };
}

export function Logo({ compact = false, className }) {
  if (compact) {
    return (
      <span
        className={cn("block shrink-0 overflow-hidden bg-no-repeat mix-blend-multiply", className)}
        style={symbolStyle()}
        role="img"
        aria-label="Símbolo da SincroCare"
      />
    );
  }

  return (
    <img
      src={logoImage}
      alt="SincroCare. Juntos, a cada passo."
      width={LOGO_SIZE.width}
      height={LOGO_SIZE.height}
      className={cn("h-auto w-[218px] shrink-0 mix-blend-multiply sm:w-[248px] md:w-[282px]", className)}
      decoding="async"
    />
  );
}
