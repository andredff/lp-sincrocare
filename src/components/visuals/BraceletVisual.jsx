import { motion } from "framer-motion";
import braceletImage from "../../assets/sincrocare-bracelet.png";

export function BraceletVisual({ reduceMotion }) {
  return (
    <div className="relative min-h-[325px] overflow-hidden bg-[#f7f6f1]">
      <img
        src={braceletImage}
        alt="Pulseira SincroCare em silicone verde"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_24%,rgba(255,255,255,.34),transparent_34%),linear-gradient(90deg,rgba(247,246,241,.08),rgba(247,246,241,.42))]" />
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -8, 0], rotateX: [0, 2, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7f6f1] via-[#f7f6f1]/60 to-transparent"
      >
        <div className="sincro-shimmer h-full w-full" />
      </motion.div>
    </div>
  );
}
