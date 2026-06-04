import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import PageLayout from "../components/PageLayout";
import api from "../utils/api";

const features = [
  { icon: "🎯", label: "Personalized Career Roadmap" },
  { icon: "🏛️", label: "College Alumni Network" },
  { icon: "📊", label: "Skill Gap Analysis" },
  { icon: "🤝", label: "1:1 Mentor Sessions" },
  { icon: "📜", label: "Certificate of Completion" },
  { icon: "⚡", label: "Priority Job Placement" },
];

export default function PaymentPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    try {
      // Simulate a brief "processing" delay for UX realism
      await new Promise((r) => setTimeout(r, 1800));
      const res = await api.post("/user/pay");
      updateUser(res.data.user);
      setSuccess(true);
      // Navigate after showing success state
      await new Promise((r) => setTimeout(r, 1200));
      navigate("/onboarding");
    } catch (err) {
      console.error("Payment error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout step={1}>
      <div className="w-full max-w-lg">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-accent font-mono text-xs tracking-widest uppercase mb-2">
            Step 02
          </p>
          <h1 className="font-display text-4xl font-bold text-paper leading-tight mb-2">
            Unlock full access
          </h1>
          <p className="text-muted text-sm">
            Hey {user?.name?.split(" ")[0]}! One-time payment, lifetime access.
          </p>
        </motion.div>

        <motion.div
          className="card overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Price banner */}
          <div className="bg-gradient-to-r from-accent to-orange-600 p-6">
            <div className="flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-white">
                ₹4,999
              </span>
              <span className="text-orange-200 text-sm mb-1.5 line-through">
                ₹12,999
              </span>
            </div>
            <p className="text-orange-100 text-sm mt-1">
              One-time · Lifetime access · No hidden charges
            </p>
          </div>

          {/* Features */}
          <div className="p-6">
            <p className="text-xs font-mono text-muted uppercase tracking-wider mb-4">
              What's included
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <span className="text-lg">{f.icon}</span>
                  <span className="text-paper text-xs">{f.label}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  className="bg-green-950 border border-green-700 rounded-lg p-4 text-center"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                >
                  <p className="text-green-400 font-display font-semibold">
                    ✓ Payment successful! Redirecting...
                  </p>
                </motion.div>
              ) : (
                <motion.button
                  key="pay-btn"
                  onClick={handlePay}
                  disabled={loading}
                  className="btn-primary w-full text-lg relative overflow-hidden"
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-3">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing payment...
                    </span>
                  ) : (
                    "Pay ₹4,999 →"
                  )}
                </motion.button>
              )}
            </AnimatePresence>

            <p className="text-center text-muted text-xs mt-3">
              🔒 Secure · No real money charged (demo)
            </p>
          </div>
        </motion.div>

        {/* Logout link */}
        <div className="text-center mt-4">
          <button
            onClick={logout}
            className="text-muted text-xs hover:text-paper transition-colors font-mono"
          >
            Not you? Log out
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
