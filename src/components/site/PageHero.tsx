import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Kicker } from "./Kicker";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  kicker: string;
  title: React.ReactNode;
  accent?: string;
  intro: string;
  image?: string;
  imageAlt?: string;
};

export function PageHero({ kicker, title, accent, intro, image, imageAlt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section ref={ref} className="py-24 lg:py-32 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8 space-y-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Kicker label={kicker} />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
              className="font-display font-semibold text-[2.6rem] sm:text-[3.6rem] lg:text-[5rem] leading-[0.98] tracking-[-0.035em]"
            >
              {title}
              {accent && (
                <>
                  {" "}
                  <span className="gradient-text">{accent}</span>
                </>
              )}
            </motion.h1>
          </div>
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.6, ease: EASE }}
          >
            <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
              {intro}
            </p>
          </motion.div>
        </div>

        <motion.div style={{ width: lineWidth }} className="h-px bg-primary/40 mt-16" />

        {image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.3, delay: 0.7, ease: EASE }}
            className="mt-16 overflow-hidden rounded-2xl border border-rule"
          >
            <img
              src={image}
              alt={imageAlt ?? ""}
              className="w-full h-[42vh] lg:h-[58vh] object-cover grayscale"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
