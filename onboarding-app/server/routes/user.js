import express from "express";
import User from "../models/User.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// @route POST /api/user/pay
// Simulate payment — just sets hasPaid = true
router.post("/pay", protect, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { hasPaid: true },
      { new: true }
    );

    res.json({
      success: true,
      message: "Payment successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        hasPaid: user.hasPaid,
        hasCompletedOnboarding: user.hasCompletedOnboarding,
        onboarding: user.onboarding,
      },
    });
  } catch (error) {
    console.error("Payment error:", error);
    res.status(500).json({ message: "Server error during payment" });
  }
});

// @route POST /api/user/onboarding
// Save onboarding form data
router.post("/onboarding", protect, async (req, res) => {
  try {
    const { collegeName, graduationYear, careerGoal } = req.body;

    // Must have paid first
    if (!req.user.hasPaid) {
      return res
        .status(403)
        .json({ message: "Payment required before onboarding" });
    }

    if (!collegeName || !graduationYear || !careerGoal) {
      return res.status(400).json({ message: "All onboarding fields are required" });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        hasCompletedOnboarding: true,
        onboarding: { collegeName, graduationYear, careerGoal },
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Onboarding complete",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        hasPaid: user.hasPaid,
        hasCompletedOnboarding: user.hasCompletedOnboarding,
        onboarding: user.onboarding,
      },
    });
  } catch (error) {
    console.error("Onboarding error:", error);
    res.status(500).json({ message: "Server error during onboarding" });
  }
});

export default router;
