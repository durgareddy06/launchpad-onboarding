import { motion } from "framer-motion";
import StepIndicator from "./StepIndicator";

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

export default function PageLayout({ children, step = 0, showSteps = true }) {
  return (
    <div className="min-h-screen bg-ink flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-accent rounded" />
          <span className="font-display font-bold text-paper tracking-tight">
            LaunchPad
          </span>
        </div>
        {showSteps && <StepIndicator current={step} />}
      </header>

      {/* Main */}
      <motion.main
        className="flex-1 flex items-center justify-center px-4 py-12"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {children}
      </motion.main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-4 text-center">
        <p className="text-muted text-xs font-mono">
          © 2024 LaunchPad. Your journey starts here.
        </p>
      </footer>
    </div>
  );
}
