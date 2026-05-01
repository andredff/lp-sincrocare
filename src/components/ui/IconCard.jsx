import { motion } from "framer-motion";
import { revealItem } from "../../constants/motion";
import { Icon } from "./Icon";

export function IconCard({ icon, title, body }) {
  return (
    <motion.div
      variants={revealItem}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="flex min-h-[140px] flex-col items-center justify-center rounded-[9px] border border-[var(--line)] bg-white px-5 py-6 text-center shadow-[0_16px_36px_rgba(41,47,44,0.045)]"
    >
      <Icon name={icon} className="mb-4 h-9 w-9 text-[var(--sage)]" strokeWidth={1.55} />
      <h3 className="max-w-[160px] text-[16px] font-semibold leading-[1.22] text-[var(--ink)]">{title}</h3>
      <p className="mt-3 text-[12.5px] leading-[1.55] text-[var(--muted)]">{body}</p>
    </motion.div>
  );
}
