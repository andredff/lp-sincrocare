import { motion } from "framer-motion";
import botanicalCosmicImage from "../../assets/sincrocare-botanical-cosmic.png";
import { revealContainer, revealItem } from "../../constants/motion";
import { NoiseToSignalGraphic } from "../visuals/NoiseToSignalGraphic";

export function CareNetworkSection() {
  return (
    <section className="px-5 py-7 md:px-10 md:py-8 lg:px-12">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.28 }}
        variants={revealContainer}
        className="relative mx-auto flex max-w-[1328px] items-center justify-center overflow-hidden rounded-[14px] bg-[linear-gradient(90deg,#f9eadf_0%,#fff7ef_52%,#f5e1d0_100%)] px-6 py-9 text-center md:px-8 md:py-10"
      >
        <img src={botanicalCosmicImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply" loading="lazy" />
        <div className="absolute inset-0 bg-white/38" />
        <NoiseToSignalGraphic />
        <motion.p variants={revealItem} className="sincro-display relative z-10 max-w-[720px] text-[22px] leading-[1.38] text-[var(--ink)] md:text-[30px]">
          SincroCare sincroniza o cuidado para prevenir crises, fortalecer vínculos e apoiar o desenvolvimento da criança com mais clareza e acolhimento.
        </motion.p>
      </motion.div>
    </section>
  );
}
