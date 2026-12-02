import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import logo from "../../assets/Logo.png";

type LanguageChangeLoaderProps = {
  isLoading: boolean;
};

// Waits `delay` ms before showing, and once shown keeps it visible
// for at least `minDuration` ms so it never flashes.
function useSmoothLoading(isLoading: boolean, delay = 150, minDuration = 600) {
  const [visible, setVisible] = useState(false);
  const shownAt = useRef<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (isLoading) {
      timer = setTimeout(() => {
        shownAt.current = Date.now();
        setVisible(true);
      }, delay);
    } else if (shownAt.current !== null) {
      const elapsed = Date.now() - shownAt.current;
      timer = setTimeout(() => {
        shownAt.current = null;
        setVisible(false);
      }, Math.max(0, minDuration - elapsed));
    }

    return () => clearTimeout(timer);
  }, [isLoading, delay, minDuration]);

  return visible;
}

export default function LanguageChangeLoader({
  isLoading,
}: LanguageChangeLoaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const visible = useSmoothLoading(isLoading);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Changing language"
          aria-busy="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm"
        >
          <motion.img
            src={logo}
            alt=""
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-[136px] object-contain"
          />

          {/* wrapper handles fade-in, inner handles rotation (avoids transform conflicts) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
            className="mt-3"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 0.8, repeat: Infinity, ease: "linear" }
              }
              className="h-7 w-7 rounded-full border-2 border-[#e5eaf1] border-t-[#F17612]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}