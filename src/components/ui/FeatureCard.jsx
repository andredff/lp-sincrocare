import { motion } from "framer-motion";
import { revealItem } from "../../constants/motion";
import { toneClass } from "../../constants/tone";
import { Icon } from "./Icon";

export function FeatureCard({ icon, title, body, tone = "sage", delay = 0 }) {
  return (
    <motion.div
      variants={revealItem}
      whileHover={{ y: -4, transition: { duration: 0.24 } }}
      className="rounded-[9px] border border-[var(--line)] bg-white px-8 py-8 shadow-[0_18px_48px_rgba(41,47,44,0.05)]"
      style={{ animationDelay: delay + "ms" }}
    >
      <div className={"mb-8 grid h-11 w-11 place-items-center rounded-[8px] border " + toneClass[tone]}>
        <Icon name={icon} className="h-[23px] w-[23px]" />
      </div>
      <h3 className="text-[16px] font-semibold leading-tight text-[var(--ink)]">{title}</h3>
      <p className="mt-4 text-[13px] leading-[1.68] text-[var(--muted)]">{body}</p>
    </motion.div>
  );
}
