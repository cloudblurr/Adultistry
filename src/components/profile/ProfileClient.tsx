"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Crown, Star, Trophy, Shield, CreditCard, Heart,
  Settings, Bell, ChevronRight, Gift, Zap, Calendar,
  Award, TrendingUp, Clock, Lock, Eye, Mail, Edit3,
  ExternalLink, LogOut,
} from "lucide-react";

/* ── Mock Data (replace with auth session & API) ────── */

const mockUser = {
  username: "subscriber_fan",
  displayName: "Loyal Fan",
  email: "fan@example.com",
  avatarGradient: ["#6b21a8", "#ec4899"],
  joinDate: "January 2024",
  subscriptionTier: "monthly" as const,
  subscriptionStatus: "active" as const,
  nextBillingDate: "April 15, 2025",
  loyaltyPoints: 2450,
  totalSpent: 12999,
  contentUnlocked: 18,
  daysActive: 87,
  leaderboardRank: 42,
  leaderboardTotal: 4200,
  badges: [
    { id: "b-1", name: "Early Supporter", icon: "🌟", earned: "Jan 2024" },
    { id: "b-2", name: "Top Tipper", icon: "💎", earned: "Feb 2024" },
    { id: "b-3", name: "Content Collector", icon: "📦", earned: "Mar 2024" },
    { id: "b-4", name: "Loyal Fan", icon: "❤️", earned: "Mar 2024" },
  ],
  perks: [
    { id: "p-1", name: "Priority DM Access", active: true, expiresIn: "22 days" },
    { id: "p-2", name: "Early Content Access", active: true, expiresIn: "Subscription" },
    { id: "p-3", name: "Custom Request Slot", active: false, expiresIn: "Expired" },
  ],
};

const tierConfig = {
  monthly: { label: "Standard Access", color: "var(--accent)", badge: "✨", price: "$15.99/mo" },
  quarterly: { label: "Premium Access", color: "var(--amber)", badge: "🔥", price: "$39.99/qtr" },
  yearly: { label: "VIP Access", color: "var(--rose)", badge: "⭐", price: "$149.99/yr" },
  creator: { label: "Creator", color: "var(--emerald)", badge: "👑", price: "N/A" },
};

const settingSections = [
  { id: "notifications", label: "Notifications", description: "Push, email, and in-app alerts", icon: Bell },
  { id: "privacy", label: "Privacy & Security", description: "Account protection and data", icon: Shield },
  { id: "billing", label: "Billing & Payments", description: "Payment methods and invoices", icon: CreditCard },
  { id: "preferences", label: "Preferences", description: "Content and display settings", icon: Settings },
];

/* ── Component ──────────────────────────────────────── */

export default function ProfileClient() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const tier = tierConfig[mockUser.subscriptionTier];

  const progressToNextRank = Math.min((mockUser.loyaltyPoints / 5000) * 100, 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Profile Header ──────────────────────────────── */}
      <header className="glass-card p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-dim)] via-transparent to-[var(--rose-dim)] opacity-50" />
        <div className="relative z-10">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <div
                className="w-18 h-18 rounded-full flex items-center justify-center text-2xl font-bold text-white ring-2 ring-[var(--accent)]/30"
                style={{ background: `linear-gradient(135deg, ${mockUser.avatarGradient[0]}, ${mockUser.avatarGradient[1]})`, width: "72px", height: "72px" }}
              >
                {mockUser.displayName.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[var(--bg-surface)] border border-[var(--glass-border)] flex items-center justify-center text-[10px]">
                {tier.badge}
              </div>
            </div>
            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{mockUser.displayName}</h1>
                <button className="p-1 rounded hover:bg-[var(--bg-raised)] transition-colors text-[var(--ink-faint)]">
                  <Edit3 size={12} />
                </button>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">@{mockUser.username}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: `color-mix(in srgb, ${tier.color} 15%, transparent)`, color: tier.color }}>
                  {tier.label}
                </span>
                <span className="text-[10px] text-[var(--ink-faint)]">• Member since {mockUser.joinDate}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-3 mt-5">
            {[
              { label: "Rank", value: `#${mockUser.leaderboardRank}`, icon: Trophy, color: "var(--amber)" },
              { label: "Points", value: mockUser.loyaltyPoints.toLocaleString(), icon: Zap, color: "var(--accent)" },
              { label: "Unlocked", value: mockUser.contentUnlocked.toString(), icon: Lock, color: "var(--emerald)" },
              { label: "Days", value: mockUser.daysActive.toString(), icon: Calendar, color: "var(--rose)" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="text-center">
                <Icon size={14} className="mx-auto mb-1" style={{ color }} />
                <p className="text-sm font-bold">{value}</p>
                <p className="text-[9px] text-[var(--ink-faint)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── Subscription Card ───────────────────────────── */}
      <section className="glass-card p-5 border-[var(--accent)]/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Crown size={16} className="text-[var(--accent)]" />
            <h2 className="text-sm font-bold">Subscription</h2>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[var(--emerald)]/15 text-[var(--emerald)] text-[10px] font-semibold uppercase">
            {mockUser.subscriptionStatus}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] text-[var(--ink-faint)] mb-0.5">Current Plan</p>
            <p className="text-sm font-semibold">{tier.label}</p>
            <p className="text-xs text-[var(--accent)]">{tier.price}</p>
          </div>
          <div>
            <p className="text-[10px] text-[var(--ink-faint)] mb-0.5">Next Billing</p>
            <p className="text-sm font-semibold">{mockUser.nextBillingDate}</p>
            <p className="text-xs text-[var(--ink-faint)]">Auto-renew on</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-[var(--glass-border)] flex gap-2">
          <button className="flex-1 py-2 rounded-lg border border-[var(--accent)]/30 text-[var(--accent)] text-xs font-semibold hover:bg-[var(--accent-dim)] transition-colors">
            Upgrade Plan
          </button>
          <button className="flex-1 py-2 rounded-lg border border-[var(--glass-border)] text-[var(--ink-muted)] text-xs font-medium hover:text-[var(--ink)] hover:border-[var(--ink-faint)] transition-colors">
            Manage
          </button>
        </div>
      </section>

      {/* ── Leaderboard Position ────────────────────────── */}
      <section className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy size={16} className="text-[var(--amber)]" />
          <h2 className="text-sm font-bold">Leaderboard</h2>
        </div>
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-1">
            <div className="flex items-end justify-between mb-1.5">
              <div>
                <span className="text-2xl font-bold">#{mockUser.leaderboardRank}</span>
                <span className="text-xs text-[var(--ink-faint)] ml-1">of {mockUser.leaderboardTotal.toLocaleString()}</span>
              </div>
              <span className="text-[10px] text-[var(--emerald)] font-medium flex items-center gap-0.5">
                <TrendingUp size={10} /> +3 this week
              </span>
            </div>
            <div className="h-2 rounded-full bg-[var(--bg-raised)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${100 - (mockUser.leaderboardRank / mockUser.leaderboardTotal) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--amber)]"
              />
            </div>
            <p className="text-[10px] text-[var(--ink-faint)] mt-1">Top {((mockUser.leaderboardRank / mockUser.leaderboardTotal) * 100).toFixed(1)}% of all subscribers</p>
          </div>
        </div>
      </section>

      {/* ── Loyalty & Points ────────────────────────────── */}
      <section className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-[var(--accent)]" />
            <h2 className="text-sm font-bold">Loyalty Points</h2>
          </div>
          <span className="text-sm font-bold text-[var(--accent)]">{mockUser.loyaltyPoints.toLocaleString()} pts</span>
        </div>
        <div className="mb-3">
          <div className="flex justify-between text-[10px] text-[var(--ink-faint)] mb-1">
            <span>Progress to next tier</span>
            <span>{mockUser.loyaltyPoints} / 5,000</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--bg-raised)] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressToNextRank}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-bright)]"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="glass-card p-2">
            <Gift size={12} className="mx-auto text-[var(--accent)] mb-0.5" />
            <p className="text-[10px] font-medium">Earn</p>
            <p className="text-[9px] text-[var(--ink-faint)]">Tips & purchases</p>
          </div>
          <div className="glass-card p-2">
            <Star size={12} className="mx-auto text-[var(--amber)] mb-0.5" />
            <p className="text-[10px] font-medium">Redeem</p>
            <p className="text-[9px] text-[var(--ink-faint)]">Exclusive perks</p>
          </div>
          <div className="glass-card p-2">
            <Award size={12} className="mx-auto text-[var(--rose)] mb-0.5" />
            <p className="text-[10px] font-medium">Rank Up</p>
            <p className="text-[9px] text-[var(--ink-faint)]">Unlock tiers</p>
          </div>
        </div>
      </section>

      {/* ── Badges ──────────────────────────────────────── */}
      <section className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Award size={16} className="text-[var(--rose)]" />
          <h2 className="text-sm font-bold">Badges</h2>
          <span className="text-[10px] text-[var(--ink-faint)]">({mockUser.badges.length} earned)</span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {mockUser.badges.map((badge) => (
            <div key={badge.id} className="text-center group">
              <div className="w-12 h-12 rounded-xl bg-[var(--bg-raised)] border border-[var(--glass-border)] flex items-center justify-center mx-auto mb-1.5 group-hover:border-[var(--accent)]/30 transition-colors">
                <span className="text-lg">{badge.icon}</span>
              </div>
              <p className="text-[9px] font-medium line-clamp-1">{badge.name}</p>
              <p className="text-[8px] text-[var(--ink-faint)]">{badge.earned}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Active Perks ────────────────────────────────── */}
      <section className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={16} className="text-[var(--emerald)]" />
          <h2 className="text-sm font-bold">Active Perks</h2>
        </div>
        <div className="space-y-2">
          {mockUser.perks.map((perk) => (
            <div key={perk.id} className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-raised)]">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${perk.active ? "bg-[var(--emerald)]" : "bg-[var(--ink-faint)]"}`} />
                <span className="text-xs font-medium">{perk.name}</span>
              </div>
              <span className={`text-[10px] ${perk.active ? "text-[var(--emerald)]" : "text-[var(--ink-faint)]"}`}>{perk.expiresIn}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Account Details ─────────────────────────────── */}
      <section className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <User size={16} className="text-[var(--ink-muted)]" />
          <h2 className="text-sm font-bold">Account Details</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-2">
              <User size={13} className="text-[var(--ink-faint)]" />
              <span className="text-xs text-[var(--ink-muted)]">Username</span>
            </div>
            <span className="text-xs font-medium">@{mockUser.username}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-2">
              <Mail size={13} className="text-[var(--ink-faint)]" />
              <span className="text-xs text-[var(--ink-muted)]">Email</span>
            </div>
            <span className="text-xs font-medium">{mockUser.email}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-[var(--glass-border)]">
            <div className="flex items-center gap-2">
              <Calendar size={13} className="text-[var(--ink-faint)]" />
              <span className="text-xs text-[var(--ink-muted)]">Member Since</span>
            </div>
            <span className="text-xs font-medium">{mockUser.joinDate}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <CreditCard size={13} className="text-[var(--ink-faint)]" />
              <span className="text-xs text-[var(--ink-muted)]">Total Spent</span>
            </div>
            <span className="text-xs font-bold text-[var(--accent)]">${(mockUser.totalSpent / 100).toFixed(2)}</span>
          </div>
        </div>
      </section>

      {/* ── Settings ────────────────────────────────────── */}
      <section className="space-y-2">
        <h2 className="text-xs font-semibold text-[var(--ink-faint)] uppercase tracking-wider px-1">Settings</h2>
        {settingSections.map(({ id, label, description, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveSection(activeSection === id ? null : id)}
            className="w-full glass-card p-4 flex items-center gap-3 text-left hover:border-[var(--accent)]/20 transition-colors group"
          >
            <div className="w-9 h-9 rounded-lg bg-[var(--bg-raised)] flex items-center justify-center shrink-0 group-hover:bg-[var(--accent-dim)] transition-colors">
              <Icon size={16} className="text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{label}</p>
              <p className="text-[10px] text-[var(--ink-faint)]">{description}</p>
            </div>
            <ChevronRight size={14} className="text-[var(--ink-faint)] group-hover:text-[var(--accent)] transition-colors" />
          </button>
        ))}
      </section>

      {/* ── Danger Zone ─────────────────────────────────── */}
      <section className="glass-card p-4 border-red-500/10">
        <button className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 transition-colors">
          <LogOut size={14} />
          <span className="font-medium">Sign Out</span>
        </button>
      </section>
    </div>
  );
}
