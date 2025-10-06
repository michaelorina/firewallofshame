"use client";

import { motion, AnimatePresence } from "framer-motion";

type Props = {
  roast: string | null;
};

export function RoastDisplay({ roast }: Props) {
  return (
    <div className="min-h-16 w-full">
      <AnimatePresence mode="wait">
        {roast && (
          <motion.div
            key={roast}
            initial={{ opacity: 0, scale: 0.95, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mt-3 p-4 rounded-xl bg-white/10 dark:bg-black/30 border border-white/20 backdrop-blur-md text-sm leading-6 text-white shadow-lg"
          >
            {roast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


