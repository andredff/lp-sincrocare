import { memo } from "react";
import { motion } from "framer-motion";
import { revealItem } from "../../constants/motion";
import { problemActors } from "../../data/landing-content";
import { SensoryMapSvg } from "./SensoryMapSvg";

export const ProblemCard = memo(function ProblemCard({ node, index, reduceMotion }) {
  return (
    <motion.div
      variants={revealItem}
      animate={reduceMotion ? {} : { y: index % 2 ? [-1.5, 2.5, -1.5] : [2.5, -1.5, 2.5] }}
      transition={{ duration: 4 + index * 0.28, repeat: Infinity, ease: "easeInOut" }}
      className={`relative w-full rounded-[11px] border border-[var(--line)] bg-white/95 p-4 shadow-[0_18px_44px_rgba(41,47,44,0.075)] backdrop-blur sm:absolute sm:w-[190px] ${node.desktopClass}`}
      style={{ order: node.mobileOrder }}
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center overflow-hidden rounded-full border-2 bg-white" style={{ borderColor: node.ring }}>
          <img src={node.avatar} alt="" className="h-full w-full object-cover" loading="lazy" />
        </span>
        <span className="text-[10px] font-semibold text-[var(--ink)]">{node.role}</span>
      </div>
      <p className="text-[10.5px] leading-[1.35] text-[var(--ink)]">{node.body}</p>
      <p className="mt-2 text-[9px] text-[var(--muted-light)]">{node.time}</p>
    </motion.div>
  );
});

export function CareOrbitGraphic({ reduceMotion }) {
  return (
    <div className="relative mx-auto grid w-full max-w-[620px] grid-cols-1 gap-3 sm:block sm:min-h-[360px]">
      <svg className="absolute inset-0 hidden h-full w-full text-[var(--line-strong)] sm:block" viewBox="0 0 620 360" aria-hidden="true">
        <circle cx="310" cy="180" r="132" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 8" strokeOpacity=".42" />
      </svg>
      <div className="order-3 isolate mx-auto grid h-[82px] w-[82px] overflow-hidden rounded-full border border-[#e0e4df] bg-white shadow-[0_14px_38px_rgba(33,42,37,0.12)] sm:absolute sm:left-1/2 sm:top-1/2 sm:h-[88px] sm:w-[88px] sm:-translate-x-1/2 sm:-translate-y-1/2">
        <SensoryMapSvg className="scale-[1.85]" />
      </div>
      {problemActors.map((node, index) => (
        <ProblemCard key={node.role} node={node} index={index} reduceMotion={reduceMotion} />
      ))}
    </div>
  );
}
