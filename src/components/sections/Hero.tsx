import { motion } from "framer-motion";
import { useLang } from "@/contexts/language-context";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="relative w-full overflow-hidden bg-background flex flex-col items-center justify-center min-h-[82vh]">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 55% at 50% -5%, hsl(var(--primary)/0.2), transparent 65%)" }}
      />
      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full">
        {/* Baghdad pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8 flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-primary/90">
            {t.baghdadIraq}
          </span>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-7"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 80% 60% at 50% 55%, hsl(var(--primary)/0.18), transparent 70%)",
              filter: "blur(24px)",
              transform: "scale(1.15)",
            }}
          />
          <img
            src="/brand-logo.png"
            alt="Royal GLX"
            className="relative w-[68vw] sm:w-[36vw] max-w-[300px] sm:max-w-[400px] object-contain select-none"
            style={{
              filter: "drop-shadow(0 6px 28px rgba(0,0,0,0.55)) drop-shadow(0 2px 8px rgba(0,0,0,0.3))",
              imageRendering: "crisp-edges",
            }}
            draggable={false}
          />
        </motion.div>

        {/* CAR ACCESSORIES tag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22, duration: 0.5 }}
          className="text-[9px] sm:text-[11px] font-bold tracking-[0.42em] uppercase text-muted-foreground/70"
        >
          {t.heroTag}
        </motion.p>
      </div>
    </section>
  );
}
