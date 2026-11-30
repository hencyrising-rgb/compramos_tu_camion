import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import logo from "../../assets/Logo.png";

type LanguageChangeLoaderProps = {
  isLoading: boolean;
};

export default function LanguageChangeLoader({
  isLoading,
}: LanguageChangeLoaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Changing language"
          aria-busy="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          <motion.img
            src={logo}
            alt=""
            aria-hidden="true"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="w-[136px] object-contain"
          />
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 0.8, repeat: Infinity, ease: "linear" }
            }
            className="mt-3 h-7 w-7 rounded-full border-2 border-[#e5eaf1] border-t-[#F17612]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
