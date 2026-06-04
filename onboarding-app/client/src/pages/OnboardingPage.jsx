import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import PageLayout from "../components/PageLayout";
import api from "../utils/api";

const GRADUATION_YEARS = Array.from({ length: 10 }, (_, i) =>
  String(new Date().getFullYear() + i - 2)
);

const CAREER_GOALS = [
  "Software Engineer",
  "Data Scientist / ML Engineer",
  "Product Manager",
  "UI/UX Designer",
  "DevOps / Cloud Engineer",
  "Business Analyst",
  "Entrepreneur / Startup Founder",
  "Other",
];

export default function OnboardingPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0, 1, 2 = individual question steps
  const [form, setForm] = useState({
    collegeName: "",
    graduationYear: "",
    careerGoal: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const questions = [
    {
      key: "collegeName",
      label: "Which college are you studying at?",
      sub: "Tell us your institution name.",
      type: "text",
      placeholder: "e.g. IIT Bombay, Delhi University...",
    },
    {
      key: "graduationYear",
      label: "When do you graduate?",
      sub: "Select your expected graduation year.",
      type: "select",
      options: GRADUATION_YEARS,
    },
    {
      key: "careerGoal",
      label: "What's your career goal?",
      sub: "Pick the role you're working towards.",
      type: "cards",
      options: CAREER_GOALS,
    },
  ];

  const current = questions[step];

  const handleNext = () => {
    setError("");
    if (!form[current.key]) {
      setError("Please answer this question to continue.");
      return;
    }
    if (step < questions.length - 1) {
      setStep((s) => s + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!form.collegeName || !form.graduationYear || !form.careerGoal) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/user/onboarding", form);
      updateUser(res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout step={2}>
      <div className="w-full max-w-lg">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-accent font-mono text-xs tracking-widest uppercase mb-2">
            Step 03 — Question {step + 1} of {questions.length}
          </p>
          <h1 className="font-display text-4xl font-bold text-paper leading-tight mb-2">
            Tell us about yourself
          </h1>
          {/* Progress bar */}
          <div className="w-full h-1 bg-border rounded-full mt-4">
            <motion.div
              className="h-full bg-accent rounded-full"
              animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Question card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="card p-8"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6">
              <h2 className="font-display text-xl font-semibold text-paper mb-1">
                {current.label}
              </h2>
              <p className="text-muted text-sm">{current.sub}</p>
            </div>

            {/* Text input */}
            {current.type === "text" && (
              <input
                type="text"
                value={form[current.key]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [current.key]: e.target.value }))
                }
                placeholder={current.placeholder}
                className="input-field"
                onKeyDown={(e) => e.key === "Enter" && handleNext()}
                autoFocus
              />
            )}

            {/* Select dropdown */}
            {current.type === "select" && (
              <select
                value={form[current.key]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [current.key]: e.target.value }))
                }
                className="input-field appearance-none cursor-pointer"
              >
                <option value="" disabled>
                  Select a year...
                </option>
                {current.options.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            )}

            {/* Card grid selection */}
            {current.type === "cards" && (
              <div className="grid grid-cols-2 gap-2">
                {current.options.map((opt) => (
                  <motion.button
                    key={opt}
                    onClick={() =>
                      setForm((p) => ({ ...p, [current.key]: opt }))
                    }
                    className={`text-left px-4 py-3 rounded-lg border text-sm transition-all duration-150 ${
                      form[current.key] === opt
                        ? "border-accent bg-accent/10 text-paper"
                        : "border-border text-muted hover:border-paper hover:text-paper"
                    }`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {opt}
                  </motion.button>
                ))}
              </div>
            )}

            {error && (
              <motion.p
                className="text-red-400 text-sm mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </motion.p>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={() => {
                  setError("");
                  setStep((s) => Math.max(0, s - 1));
                }}
                className={`btn-ghost ${step === 0 ? "invisible" : ""}`}
              >
                ← Back
              </button>

              <motion.button
                onClick={handleNext}
                disabled={loading}
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : step < questions.length - 1 ? (
                  "Next →"
                ) : (
                  "Complete Setup →"
                )}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Summary of previous answers */}
        {step > 0 && (
          <motion.div
            className="mt-4 card px-5 py-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-xs font-mono text-muted uppercase tracking-wider mb-3">
              Your answers so far
            </p>
            <div className="space-y-1">
              {step >= 1 && form.collegeName && (
                <p className="text-paper text-sm">
                  <span className="text-muted">College: </span>
                  {form.collegeName}
                </p>
              )}
              {step >= 2 && form.graduationYear && (
                <p className="text-paper text-sm">
                  <span className="text-muted">Graduation: </span>
                  {form.graduationYear}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </PageLayout>
  );
}
