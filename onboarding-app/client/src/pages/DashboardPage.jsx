import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import PageLayout from "../components/PageLayout";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // If somehow user hasn't completed onboarding, redirect
  if (user && !user.hasCompletedOnboarding) {
    navigate(user.hasPaid ? "/onboarding" : "/payment");
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const stats = [
    { label: "College", value: user?.onboarding?.collegeName || "—" },
    { label: "Graduation Year", value: user?.onboarding?.graduationYear || "—" },
    { label: "Career Goal", value: user?.onboarding?.careerGoal || "—" },
  ];

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <PageLayout step={3}>
      <div className="w-full max-w-2xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {/* Welcome hero */}
          <motion.div variants={itemVariants} className="text-center">
            {/* Avatar */}
            <div className="flex justify-center mb-5">
              <motion.div
                className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center"
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.1,
                }}
              >
                <span className="font-display text-2xl font-bold text-white">
                  {initials}
                </span>
              </motion.div>
            </div>

            <p className="text-accent font-mono text-xs tracking-widest uppercase mb-2">
              You're all set 🎉
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-paper leading-tight">
              Welcome,{" "}
              <span className="text-accent">{user?.name?.split(" ")[0]}</span>!
            </h1>
            <p className="text-muted mt-3 text-sm max-w-sm mx-auto">
              Your journey has officially begun. Here's a snapshot of your profile.
            </p>
          </motion.div>

          {/* Profile card */}
          <motion.div variants={itemVariants} className="card overflow-hidden">
            <div className="border-b border-border px-6 py-4">
              <p className="text-xs font-mono text-muted uppercase tracking-wider">
                Your Profile
              </p>
            </div>

            {/* Email row */}
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <span className="text-muted text-sm">Email</span>
              <span className="text-paper text-sm font-mono">{user?.email}</span>
            </div>

            {/* Onboarding stats */}
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`px-6 py-4 flex items-center justify-between ${
                  i < stats.length - 1 ? "border-b border-border" : ""
                }`}
                variants={itemVariants}
              >
                <span className="text-muted text-sm">{stat.label}</span>
                <span className="text-paper text-sm font-semibold text-right max-w-xs">
                  {stat.value}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Status badges */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
            {[
              { icon: "✓", label: "Account Created", color: "green" },
              { icon: "✓", label: "Payment Done", color: "green" },
              { icon: "✓", label: "Onboarding Complete", color: "green" },
            ].map((badge) => (
              <div
                key={badge.label}
                className="card px-3 py-4 text-center flex flex-col items-center gap-1.5"
              >
                <span className="w-7 h-7 bg-green-900 rounded-full flex items-center justify-center text-green-400 text-xs font-bold">
                  {badge.icon}
                </span>
                <span className="text-xs text-muted leading-tight">
                  {badge.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* What's next */}
          <motion.div variants={itemVariants} className="card p-6">
            <p className="text-xs font-mono text-muted uppercase tracking-wider mb-4">
              What's next
            </p>
            <div className="space-y-3">
              {[
                "Complete your skill assessment",
                "Connect with a mentor in your field",
                "Browse job listings matching your goal",
              ].map((item, i) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-border flex items-center justify-center text-xs text-muted font-mono flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-paper text-sm">{item}</span>
                  <span className="ml-auto text-xs text-muted font-mono">
                    Soon
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Logout */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <button
              onClick={handleLogout}
              className="btn-ghost text-sm"
            >
              Log out of this account
            </button>
          </motion.div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
