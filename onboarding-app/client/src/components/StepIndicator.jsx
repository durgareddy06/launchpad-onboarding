const steps = ["Sign Up", "Payment", "Onboarding", "Dashboard"];

export default function StepIndicator({ current }) {
  // current: 0=signup, 1=payment, 2=onboarding, 3=dashboard
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <div
              className={`step-dot ${
                i < current
                  ? "bg-accent"
                  : i === current
                  ? "bg-paper w-3 h-3"
                  : "bg-border"
              }`}
            />
            <span
              className={`text-xs font-mono hidden sm:block ${
                i === current ? "text-paper" : "text-muted"
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`h-px w-8 mb-4 transition-colors duration-300 ${
                i < current ? "bg-accent" : "bg-border"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
