// ╔══════════════════════════════════════════════════════════════════╗
// ║         KidneyCare — Complete Health Management App             ║
// ║   For Kidney Disease, Dialysis & Chronic Illness Patients       ║
// ║   React + Recharts + Lucide React | Persistent via window.storage║
// ╚══════════════════════════════════════════════════════════════════╝

import { useState, useEffect, useCallback } from "react";
import {
  Heart, Activity, Droplets, Scale, Pill, User, Calendar,
  Phone, MapPin, Plus, X, Check, ChevronRight, ChevronDown,
  ChevronLeft, Bell, AlertTriangle, Settings, Home, MoreHorizontal,
  ArrowLeft, FileText, Edit2, Trash2, Clock, Info, Shield,
  TrendingUp, TrendingDown, LogOut, BookOpen, CheckCircle,
  AlertCircle, Stethoscope, FlaskConical, Zap, Eye, Search
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Legend
} from "recharts";

// ══════════════════════════════════════════════════════════════════
// DESIGN TOKENS
// ══════════════════════════════════════════════════════════════════

const C = {
  primary: "#0369A1",
  primaryDk: "#075985",
  primaryLt: "#E0F2FE",
  primaryPale: "#F0F9FF",
  accent: "#059669",
  accentLt: "#D1FAE5",
  dialysis: "#7C3AED",
  dialysisLt: "#EDE9FE",
  warn: "#D97706",
  warnLt: "#FEF3C7",
  danger: "#DC2626",
  dangerLt: "#FEE2E2",
  success: "#16A34A",
  successLt: "#DCFCE7",
  bg: "#F0F9FF",
  card: "#FFFFFF",
  text: "#1E293B",
  muted: "#64748B",
  border: "#E2E8F0",
  // Per-metric accent colors
  bpColor: "#EF4444",
  sugarColor: "#F97316",
  weightColor: "#8B5CF6",
  spo2Color: "#06B6D4",
};

// ══════════════════════════════════════════════════════════════════
// CONSTANTS
// ══════════════════════════════════════════════════════════════════

const DISEASES = [
  { id: "ckd", label: "CKD (Kidney Disease)", emoji: "🫘", cat: "Kidney" },
  { id: "dialysis", label: "Dialysis Patient", emoji: "💧", cat: "Kidney" },
  { id: "kidney_tx", label: "Kidney Transplant", emoji: "🏥", cat: "Kidney" },
  { id: "kidney_stone", label: "Kidney Stone", emoji: "🪨", cat: "Kidney" },
  { id: "hypertension", label: "High BP / Hypertension", emoji: "❤️", cat: "Heart" },
  { id: "heart", label: "Heart Disease", emoji: "💔", cat: "Heart" },
  { id: "diabetes1", label: "Diabetes Type 1", emoji: "💉", cat: "Diabetes" },
  { id: "diabetes2", label: "Diabetes Type 2", emoji: "🍭", cat: "Diabetes" },
  { id: "liver", label: "Liver Disease", emoji: "🫁", cat: "Liver" },
  { id: "anemia", label: "Anemia", emoji: "🩸", cat: "Blood" },
];

const MED_CATS = [
  { id: "kidney", label: "Kidney Medicine", emoji: "🫘" },
  { id: "bp", label: "Blood Pressure", emoji: "❤️" },
  { id: "diabetes", label: "Diabetes", emoji: "💉" },
  { id: "vitamin", label: "Vitamin/Supplement", emoji: "💊" },
  { id: "iron", label: "Iron/Hemoglobin", emoji: "🩸" },
  { id: "phosphate", label: "Phosphate Binder", emoji: "⚗️" },
  { id: "pain", label: "Pain Reliever", emoji: "🩹" },
  { id: "other", label: "Other", emoji: "💊" },
];

const FOOD_TIMING = ["Before meal", "After meal", "With food", "Empty stomach"];
const FREQUENCY = ["Once daily", "Twice daily", "Three times daily", "As needed", "Weekly", "Alternate days"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const STATES_INDIA = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Chandigarh","Puducherry","Goa"];
const CAREGIVER_RELATIONS = ["Spouse", "Son", "Daughter", "Parent", "Sibling", "Friend", "Professional Caregiver", "Other"];
const DIALYSIS_SYMPTOMS = ["Dizziness", "Low BP drop", "Muscle cramps", "Nausea", "Headache", "Chest discomfort", "Fatigue", "Fever", "Vomiting"];

const SLOTS = [
  { id: "morning", label: "Morning", time: "8:00 AM", emoji: "🌅" },
  { id: "afternoon", label: "Afternoon", time: "1:00 PM", emoji: "☀️" },
  { id: "evening", label: "Evening", time: "7:00 PM", emoji: "🌆" },
  { id: "night", label: "Night", time: "10:00 PM", emoji: "🌙" },
];

const LAB_TESTS = [
  { name: "Creatinine", unit: "mg/dL", normal: "0.6–1.2", cat: "kidney" },
  { name: "eGFR", unit: "mL/min/1.73m²", normal: ">60", cat: "kidney" },
  { name: "BUN / Urea", unit: "mg/dL", normal: "7–25", cat: "kidney" },
  { name: "Potassium", unit: "mEq/L", normal: "3.5–5.0", cat: "kidney" },
  { name: "Sodium", unit: "mEq/L", normal: "136–145", cat: "kidney" },
  { name: "Calcium", unit: "mg/dL", normal: "8.5–10.5", cat: "kidney" },
  { name: "Phosphorus", unit: "mg/dL", normal: "2.5–4.5", cat: "kidney" },
  { name: "Hemoglobin", unit: "g/dL", normal: "12–17", cat: "blood" },
  { name: "HbA1c", unit: "%", normal: "<5.7", cat: "diabetes" },
  { name: "Fasting Blood Sugar", unit: "mg/dL", normal: "70–100", cat: "diabetes" },
  { name: "Total Cholesterol", unit: "mg/dL", normal: "<200", cat: "lipid" },
  { name: "Albumin", unit: "g/dL", normal: "3.5–5.0", cat: "kidney" },
  { name: "Parathyroid Hormone (PTH)", unit: "pg/mL", normal: "15–65", cat: "kidney" },
  { name: "Ferritin", unit: "ng/mL", normal: "12–300", cat: "blood" },
];

// ══════════════════════════════════════════════════════════════════
// SAMPLE DEMO DATA
// ══════════════════════════════════════════════════════════════════

const DEMO = {
  profile: {
    name: "Ramesh Kumar", email: "ramesh.kumar@gmail.com",
    age: "65", gender: "Male", phone: "9876543210",
    city: "Pune", state: "Maharashtra", bloodGroup: "B+",
    emergencyContact: "9812345678", emergencyName: "Sunita Kumar",
    caregiverName: "Sunita Kumar", caregiverRelation: "Spouse",
    diseases: ["ckd", "dialysis", "hypertension", "diabetes2"],
  },
  medicines: [
    { id: "m1", name: "Amlodipine 5mg", category: "bp", emoji: "❤️", dose: "1 tablet", frequency: "Once daily", timing: ["morning"], foodTiming: "After meal", doctor: "Dr. Ajay Sharma", doctorSpec: "Nephrologist", startDate: "2024-01-15", duration: "Permanent", status: "active", notes: "Blood pressure control", takenToday: false },
    { id: "m2", name: "Calcitriol 0.25mcg", category: "vitamin", emoji: "💊", dose: "1 capsule", frequency: "Once daily", timing: ["evening"], foodTiming: "After meal", doctor: "Dr. Ajay Sharma", doctorSpec: "Nephrologist", startDate: "2024-02-01", duration: "Permanent", status: "active", notes: "Vitamin D for kidney patients", takenToday: true },
    { id: "m3", name: "Sevelamer 800mg", category: "phosphate", emoji: "⚗️", dose: "2 tablets", frequency: "Three times daily", timing: ["morning", "afternoon", "evening"], foodTiming: "With food", doctor: "Dr. Ajay Sharma", doctorSpec: "Nephrologist", startDate: "2024-03-01", duration: "Permanent", status: "active", notes: "Take with every meal — phosphate binder", takenToday: false },
    { id: "m4", name: "Metformin 500mg", category: "diabetes", emoji: "💉", dose: "1 tablet", frequency: "Twice daily", timing: ["morning", "evening"], foodTiming: "After meal", doctor: "Dr. Priya Patel", doctorSpec: "Diabetologist", startDate: "2023-06-15", duration: "Permanent", status: "active", notes: "Diabetes management", takenToday: false },
    { id: "m5", name: "Folic Acid 5mg", category: "vitamin", emoji: "💊", dose: "1 tablet", frequency: "Once daily", timing: ["morning"], foodTiming: "After meal", doctor: "Dr. Ajay Sharma", doctorSpec: "Nephrologist", startDate: "2024-04-01", duration: "Permanent", status: "active", notes: "", takenToday: false },
    { id: "m6", name: "Erythropoietin 4000 IU", category: "iron", emoji: "🩸", dose: "1 injection", frequency: "Alternate days", timing: ["morning"], foodTiming: "Empty stomach", doctor: "Dr. Ajay Sharma", doctorSpec: "Nephrologist", startDate: "2024-01-20", duration: "Permanent", status: "active", notes: "Hemoglobin booster — given at dialysis center", takenToday: false },
  ],
  bp: [
    { id: "b1", date: "2024-06-15", time: "08:30", sys: 138, dia: 88, pulse: 78 },
    { id: "b2", date: "2024-06-16", time: "08:15", sys: 135, dia: 85, pulse: 76 },
    { id: "b3", date: "2024-06-17", time: "08:45", sys: 142, dia: 92, pulse: 80 },
    { id: "b4", date: "2024-06-18", time: "08:20", sys: 130, dia: 82, pulse: 74 },
    { id: "b5", date: "2024-06-19", time: "08:30", sys: 128, dia: 80, pulse: 72 },
    { id: "b6", date: "2024-06-20", time: "08:10", sys: 136, dia: 86, pulse: 77 },
    { id: "b7", date: "2024-06-21", time: "08:25", sys: 134, dia: 84, pulse: 75 },
  ],
  sugar: [
    { id: "s1", date: "2024-06-15", time: "07:00", value: 118, type: "fasting" },
    { id: "s2", date: "2024-06-16", time: "07:00", value: 122, type: "fasting" },
    { id: "s3", date: "2024-06-17", time: "10:30", value: 168, type: "post_meal" },
    { id: "s4", date: "2024-06-18", time: "07:00", value: 115, type: "fasting" },
    { id: "s5", date: "2024-06-19", time: "07:00", value: 120, type: "fasting" },
    { id: "s6", date: "2024-06-20", time: "07:00", value: 108, type: "fasting" },
    { id: "s7", date: "2024-06-21", time: "10:00", value: 145, type: "post_meal" },
  ],
  weight: [
    { id: "w1", date: "2024-06-15", morning: 68.5, evening: 69.2 },
    { id: "w2", date: "2024-06-16", morning: 67.8, evening: 68.5 },
    { id: "w3", date: "2024-06-17", morning: 69.0, evening: 69.8 },
    { id: "w4", date: "2024-06-18", morning: 67.2, evening: 68.0 },
    { id: "w5", date: "2024-06-19", morning: 68.8, evening: 69.5 },
    { id: "w6", date: "2024-06-20", morning: 67.5, evening: 68.3 },
    { id: "w7", date: "2024-06-21", morning: 68.2, evening: null },
  ],
  spo2: [
    { id: "o1", date: "2024-06-15", value: 97, pulse: 76 },
    { id: "o2", date: "2024-06-18", value: 96, pulse: 78 },
    { id: "o3", date: "2024-06-21", value: 97, pulse: 75 },
  ],
  dialysis: [
    { id: "d1", date: "2024-06-14", center: "City Dialysis Center, Pune", doctor: "Dr. Ajay Sharma", wtBefore: 69.5, wtAfter: 67.0, bpBefore: "145/90", bpAfter: "130/82", fluidRemoved: 2.5, duration: 240, symptoms: [], notes: "Smooth session. Tolerated well." },
    { id: "d2", date: "2024-06-17", center: "City Dialysis Center, Pune", doctor: "Dr. Ajay Sharma", wtBefore: 70.0, wtAfter: 67.2, bpBefore: "148/92", bpAfter: "132/84", fluidRemoved: 2.8, duration: 240, symptoms: ["Muscle cramps"], notes: "Cramping towards end. Saline given." },
    { id: "d3", date: "2024-06-19", center: "City Dialysis Center, Pune", doctor: "Dr. Ajay Sharma", wtBefore: 69.8, wtAfter: 67.0, bpBefore: "140/88", bpAfter: "128/80", fluidRemoved: 2.8, duration: 240, symptoms: [], notes: "Good session." },
    { id: "d4", date: "2024-06-21", center: "City Dialysis Center, Pune", doctor: "Dr. Ajay Sharma", wtBefore: 69.5, wtAfter: 67.0, bpBefore: "142/90", bpAfter: "130/82", fluidRemoved: 2.5, duration: 240, symptoms: [], notes: "" },
  ],
  doctors: [
    { id: "doc1", name: "Dr. Ajay Sharma", specialty: "Nephrologist", hospital: "Ruby Hall Clinic, Pune", phone: "9800012345", nextDate: "2024-06-28", nextTime: "10:30", notes: "Regular monthly checkup + creatinine review" },
    { id: "doc2", name: "Dr. Priya Patel", specialty: "Diabetologist", hospital: "Jehangir Hospital, Pune", phone: "9800067890", nextDate: "2024-07-05", nextTime: "11:00", notes: "HbA1c review + medicine adjustment" },
    { id: "doc3", name: "Dr. Rajesh Mehta", specialty: "Cardiologist", hospital: "Deenanath Mangeshkar Hospital", phone: "9800099001", nextDate: "2024-07-15", nextTime: "09:30", notes: "Echo cardiogram follow-up" },
  ],
  labs: [
    { id: "l1", date: "2024-06-01", name: "Creatinine", value: "4.2", unit: "mg/dL", normal: "0.6–1.2", category: "kidney" },
    { id: "l2", date: "2024-06-01", name: "eGFR", value: "18", unit: "mL/min/1.73m²", normal: ">60", category: "kidney" },
    { id: "l3", date: "2024-06-01", name: "Hemoglobin", value: "9.5", unit: "g/dL", normal: "12–17", category: "blood" },
    { id: "l4", date: "2024-06-01", name: "Potassium", value: "5.1", unit: "mEq/L", normal: "3.5–5.0", category: "kidney" },
    { id: "l5", date: "2024-06-01", name: "BUN / Urea", value: "85", unit: "mg/dL", normal: "7–25", category: "kidney" },
    { id: "l6", date: "2024-06-01", name: "Phosphorus", value: "5.8", unit: "mg/dL", normal: "2.5–4.5", category: "kidney" },
    { id: "l7", date: "2024-06-01", name: "Albumin", value: "3.2", unit: "g/dL", normal: "3.5–5.0", category: "kidney" },
    { id: "l8", date: "2024-06-01", name: "HbA1c", value: "7.2", unit: "%", normal: "<5.7", category: "diabetes" },
  ],
};

// ══════════════════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════════════════

const fmtDate = (d) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};
const fmtDateS = (d) => {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
};
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

const bpStatus = (sys, dia) => {
  if (sys < 120 && dia < 80) return { label: "Normal", color: C.success, bg: C.successLt };
  if (sys < 130 && dia < 80) return { label: "Elevated", color: C.warn, bg: C.warnLt };
  if (sys < 140 || dia < 90) return { label: "High Stage 1", color: "#EA580C", bg: "#FEF3C7" };
  if (sys >= 180 || dia >= 120) return { label: "⚠️ Crisis", color: C.danger, bg: C.dangerLt };
  return { label: "High Stage 2", color: C.danger, bg: C.dangerLt };
};

const sugarStatus = (val, type) => {
  if (type === "fasting") {
    if (val < 100) return { label: "Normal", color: C.success, bg: C.successLt };
    if (val < 126) return { label: "Pre-diabetic", color: C.warn, bg: C.warnLt };
    return { label: "High", color: C.danger, bg: C.dangerLt };
  }
  if (val < 140) return { label: "Normal", color: C.success, bg: C.successLt };
  if (val < 200) return { label: "Pre-diabetic", color: C.warn, bg: C.warnLt };
  return { label: "High", color: C.danger, bg: C.dangerLt };
};

const spo2Status = (v) => {
  if (v >= 95) return { label: "Normal", color: C.success, bg: C.successLt };
  if (v >= 90) return { label: "Low", color: C.warn, bg: C.warnLt };
  return { label: "Very Low", color: C.danger, bg: C.dangerLt };
};

// ══════════════════════════════════════════════════════════════════
// PERSISTENT STORAGE (window.storage)
// ══════════════════════════════════════════════════════════════════

const store = {
  async save(key, data) {
    try { await window.storage.set("kc2_" + key, JSON.stringify(data)); } catch (e) {}
  },
  async load(key) {
    try {
      const r = await window.storage.get("kc2_" + key);
      return r ? JSON.parse(r.value) : null;
    } catch (e) { return null; }
  },
  async clearAll() {
    const keys = ["profile", "medicines", "bp", "sugar", "weight", "spo2", "dialysis", "doctors", "labs"];
    for (const k of keys) {
      try { await window.storage.delete("kc2_" + k); } catch (e) {}
    }
  },
};

// ══════════════════════════════════════════════════════════════════
// BASE COMPONENTS
// ══════════════════════════════════════════════════════════════════

const Card = ({ children, className = "", style = {}, onClick }) => (
  <div
    className={`rounded-2xl bg-white ${className}`}
    style={{ border: `1px solid ${C.border}`, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", ...style }}
    onClick={onClick}
  >
    {children}
  </div>
);

const Badge = ({ label, color, bg, small }) => (
  <span
    className={`font-bold rounded-full ${small ? "text-xs px-2 py-0.5" : "text-xs px-2.5 py-1"}`}
    style={{ color, backgroundColor: bg }}
  >
    {label}
  </span>
);

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ backgroundColor: "rgba(15,23,42,0.65)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white w-full rounded-t-3xl overflow-y-auto"
        style={{ maxHeight: "92vh", maxWidth: 480 }}
      >
        <div
          className="sticky top-0 bg-white z-10 flex items-center justify-between px-5 py-4"
          style={{ borderBottom: `1px solid ${C.border}` }}
        >
          <h2 className="text-lg font-bold" style={{ color: C.text }}>{title}</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#F1F5F9" }}
          >
            <X size={18} style={{ color: C.muted }} />
          </button>
        </div>
        <div className="p-5 pb-10">{children}</div>
      </div>
    </div>
  );
};

const Inp = ({ label, value, onChange, placeholder, type = "text", required, textarea }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>
      {label}
      {required && <span style={{ color: C.danger }}> *</span>}
    </label>
    {textarea ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-3.5 py-3 text-base rounded-xl outline-none resize-none"
        style={{ border: `2px solid ${C.border}`, color: C.text }}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-3.5 text-base rounded-xl outline-none"
        style={{ border: `2px solid ${C.border}`, color: C.text }}
      />
    )}
  </div>
);

const Sel = ({ label, value, onChange, options, required }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold mb-1.5" style={{ color: C.text }}>
      {label}
      {required && <span style={{ color: C.danger }}> *</span>}
    </label>
    <div className="relative" style={{ border: `2px solid ${C.border}`, borderRadius: 12 }}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-3.5 text-base appearance-none outline-none rounded-xl bg-transparent"
        style={{ color: value ? C.text : C.muted }}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={typeof o === "string" ? o : o.value} value={typeof o === "string" ? o : o.value}>
            {typeof o === "string" ? o : o.label}
          </option>
        ))}
      </select>
      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.muted }} />
    </div>
  </div>
);

const Btn = ({ children, onClick, variant = "primary", full, disabled, sm, style: s }) => {
  const vars = {
    primary: { backgroundColor: C.primary, color: "white" },
    secondary: { backgroundColor: C.primaryLt, color: C.primary },
    danger: { backgroundColor: C.dangerLt, color: C.danger },
    ghost: { backgroundColor: "#F1F5F9", color: C.muted },
    success: { backgroundColor: C.accentLt, color: C.accent },
    dialysis: { backgroundColor: C.dialysisLt, color: C.dialysis },
    warn: { backgroundColor: C.warnLt, color: C.warn },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${full ? "w-full" : ""} ${sm ? "py-2 px-4 text-sm" : "py-3.5 px-5 text-base"} rounded-xl font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50`}
      style={{ ...vars[variant], ...s }}
    >
      {children}
    </button>
  );
};

const EmptyState = ({ emoji, title, subtitle, onAction, actionLabel }) => (
  <div className="py-12 text-center">
    <div className="text-5xl mb-3">{emoji}</div>
    <p className="font-bold text-base mb-1" style={{ color: C.text }}>{title}</p>
    <p className="text-sm mb-4" style={{ color: C.muted }}>{subtitle}</p>
    {onAction && (
      <Btn onClick={onAction} sm>
        {actionLabel}
      </Btn>
    )}
  </div>
);

const SectionHeader = ({ title, action, actionLabel }) => (
  <div className="flex items-center justify-between mb-3">
    <h2 className="text-base font-bold" style={{ color: C.text }}>{title}</h2>
    {action && (
      <button onClick={action} className="text-sm font-semibold" style={{ color: C.primary }}>
        {actionLabel || "See all"}
      </button>
    )}
  </div>
);

// ══════════════════════════════════════════════════════════════════
// LOGIN SCREEN
// ══════════════════════════════════════════════════════════════════

function LoginScreen({ onDemo, onSetup }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-between pb-8"
      style={{ background: "linear-gradient(160deg, #DBEAFE 0%, #F0F9FF 45%, #ECFDF5 100%)" }}
    >
      {/* Logo & hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center pt-20">
        <div
          className="w-28 h-28 rounded-3xl flex items-center justify-center mb-6"
          style={{
            background: `linear-gradient(145deg, ${C.primary}, #0EA5E9)`,
            boxShadow: "0 8px 32px rgba(3,105,161,0.35)",
          }}
        >
          <span style={{ fontSize: 56 }}>🫘</span>
        </div>

        <h1
          className="text-4xl font-black mb-2"
          style={{ color: C.text, letterSpacing: "-0.02em" }}
        >
          KidneyCare
        </h1>
        <p className="text-base mb-1" style={{ color: C.muted }}>
          Your Complete Health Companion
        </p>
        <p className="text-sm leading-relaxed max-w-xs" style={{ color: "#94A3B8" }}>
          Specially designed for kidney disease, dialysis patients & their caregivers
        </p>

        {/* Feature chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {["💊 Medicines", "❤️ Vitals", "💧 Dialysis", "🧪 Lab Reports", "📊 Analytics", "🆘 Emergency Card"].map(
            (f) => (
              <span
                key={f}
                className="text-xs font-semibold px-3 py-1.5 rounded-full"
                style={{ backgroundColor: C.primaryLt, color: C.primary }}
              >
                {f}
              </span>
            )
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="w-full px-6 space-y-3" style={{ maxWidth: 420 }}>
        <button
          onClick={onSetup}
          className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3"
          style={{
            backgroundColor: "white",
            color: C.text,
            border: `2px solid ${C.border}`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Sign in with Google
        </button>

        <button
          onClick={onDemo}
          className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 text-white"
          style={{ backgroundColor: C.primary }}
        >
          🎯 Load Demo Patient Data
        </button>

        <p className="text-xs text-center" style={{ color: "#94A3B8" }}>
          🔒 Your data is private and stays on your device
        </p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// PROFILE SETUP — 3-STEP WIZARD
// ══════════════════════════════════════════════════════════════════

function ProfileSetupScreen({ onComplete }) {
  const [step, setStep] = useState(1);
  const TOTAL = 3;
  const [form, setForm] = useState({
    name: "", email: "", age: "", gender: "", phone: "",
    city: "", state: "", bloodGroup: "",
    emergencyContact: "", emergencyName: "",
    caregiverName: "", caregiverRelation: "",
    diseases: [],
  });

  const upd = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggleDisease = (id) =>
    setForm((f) => ({
      ...f,
      diseases: f.diseases.includes(id)
        ? f.diseases.filter((d) => d !== id)
        : [...f.diseases, id],
    }));

  const canNext = () => {
    if (step === 1) return form.name && form.age && form.gender && form.phone;
    if (step === 2) return form.city && form.state && form.bloodGroup;
    return form.diseases.length > 0;
  };

  const next = () => {
    if (step < TOTAL) setStep((s) => s + 1);
    else onComplete(form);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: C.bg }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-5" style={{ backgroundColor: C.primary }}>
        <div className="flex items-center gap-3 mb-3">
          {step > 1 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              <ArrowLeft size={18} color="white" />
            </button>
          )}
          <div>
            <p className="text-sm text-white opacity-75">Step {step} of {TOTAL}</p>
            <h1 className="text-xl font-black text-white">
              {step === 1 ? "Personal Details" : step === 2 ? "Medical Information" : "Your Health Conditions"}
            </h1>
          </div>
        </div>
        <div className="h-2 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
          <div
            className="h-2 rounded-full bg-white transition-all"
            style={{ width: `${(step / TOTAL) * 100}%` }}
          />
        </div>
      </div>

      <div className="px-5 py-5 overflow-y-auto pb-32">
        {/* ─── Step 1: Personal ─── */}
        {step === 1 && (
          <>
            <Inp label="Full Name" value={form.name} onChange={(v) => upd("name", v)} placeholder="e.g. Ramesh Kumar" required />
            <Inp label="Gmail / Email" value={form.email} onChange={(v) => upd("email", v)} placeholder="your@gmail.com" type="email" />
            <Inp label="Age (years)" value={form.age} onChange={(v) => upd("age", v)} placeholder="e.g. 65" type="number" required />
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>
                Gender <span style={{ color: C.danger }}>*</span>
              </label>
              <div className="flex gap-2">
                {["Male", "Female", "Other"].map((g) => (
                  <button
                    key={g}
                    onClick={() => upd("gender", g)}
                    className="flex-1 py-3 rounded-xl font-semibold text-sm"
                    style={{
                      backgroundColor: form.gender === g ? C.primary : C.primaryLt,
                      color: form.gender === g ? "white" : C.primary,
                    }}
                  >
                    {g === "Male" ? "👨 Male" : g === "Female" ? "👩 Female" : "🧑 Other"}
                  </button>
                ))}
              </div>
            </div>
            <Inp label="Mobile Number" value={form.phone} onChange={(v) => upd("phone", v)} placeholder="10-digit number" type="tel" required />
          </>
        )}

        {/* ─── Step 2: Medical Info ─── */}
        {step === 2 && (
          <>
            <Inp label="City / District" value={form.city} onChange={(v) => upd("city", v)} placeholder="e.g. Pune" required />
            <Sel label="State" value={form.state} onChange={(v) => upd("state", v)} options={STATES_INDIA} required />
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>
                Blood Group <span style={{ color: C.danger }}>*</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {BLOOD_GROUPS.map((bg) => (
                  <button
                    key={bg}
                    onClick={() => upd("bloodGroup", bg)}
                    className="py-3 rounded-xl font-bold text-base"
                    style={{
                      backgroundColor: form.bloodGroup === bg ? C.danger : "#FEF2F2",
                      color: form.bloodGroup === bg ? "white" : C.danger,
                    }}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>
            <Inp label="Emergency Contact Number" value={form.emergencyContact} onChange={(v) => upd("emergencyContact", v)} placeholder="Family mobile number" type="tel" />
            <Inp label="Emergency Contact Name" value={form.emergencyName} onChange={(v) => upd("emergencyName", v)} placeholder="e.g. Sunita Kumar" />
            <Inp label="Caregiver / Guardian Name" value={form.caregiverName} onChange={(v) => upd("caregiverName", v)} placeholder="Who helps you daily?" />
            <Sel label="Caregiver Relationship" value={form.caregiverRelation} onChange={(v) => upd("caregiverRelation", v)} options={CAREGIVER_RELATIONS} />
          </>
        )}

        {/* ─── Step 3: Diseases ─── */}
        {step === 3 && (
          <>
            <p className="text-sm mb-4" style={{ color: C.muted }}>
              Select all conditions that apply to you. You can update this later.
            </p>
            <div className="space-y-2">
              {DISEASES.map((d) => {
                const sel = form.diseases.includes(d.id);
                return (
                  <button
                    key={d.id}
                    onClick={() => toggleDisease(d.id)}
                    className="w-full flex items-center gap-3 p-4 rounded-2xl text-left"
                    style={{
                      backgroundColor: sel ? C.primaryLt : "white",
                      border: `2px solid ${sel ? C.primary : C.border}`,
                    }}
                  >
                    <span className="text-2xl">{d.emoji}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm" style={{ color: sel ? C.primary : C.text }}>{d.label}</p>
                      <p className="text-xs" style={{ color: C.muted }}>{d.cat}</p>
                    </div>
                    {sel && <Check size={18} style={{ color: C.primary }} />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Fixed bottom CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 bg-white"
        style={{ borderTop: `1px solid ${C.border}`, maxWidth: 480, margin: "0 auto" }}
      >
        <Btn onClick={next} full disabled={!canNext()}>
          {step < TOTAL ? "Continue →" : "✅ Complete Setup & Start"}
        </Btn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// HEADER COMPONENT
// ══════════════════════════════════════════════════════════════════

function AppHeader({ profile }) {
  const diseases = profile.diseases.map((id) => DISEASES.find((d) => d.id === id)).filter(Boolean);
  return (
    <div
      className="px-5 pt-12 pb-4"
      style={{ background: `linear-gradient(135deg, ${C.primary} 0%, #0284C7 100%)` }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-white opacity-80">{getGreeting()} 👋</p>
          <h1 className="text-xl font-black text-white">{profile.name}</h1>
          <p className="text-xs text-white opacity-65 mt-0.5">
            {profile.city} · {profile.state} · 🩸 {profile.bloodGroup}
          </p>
        </div>
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black"
          style={{ backgroundColor: "rgba(255,255,255,0.25)", color: "white" }}
        >
          {profile.name[0]}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {diseases.map((d) => (
          <span
            key={d.id}
            className="text-xs px-2.5 py-1 rounded-full font-semibold text-white"
            style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
          >
            {d.emoji} {d.label}
          </span>
        ))}
      </div>
      <p className="text-xs text-white opacity-50 mt-2">
        {new Date().toLocaleDateString("en-IN", {
          weekday: "long", day: "2-digit", month: "long", year: "numeric",
        })}
      </p>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// DASHBOARD SCREEN
// ══════════════════════════════════════════════════════════════════

function DashboardScreen({ appData, setTab }) {
  const { profile, bp, sugar, weight, spo2, medicines, dialysis, doctors } = appData;

  const latestBP = bp.at(-1);
  const latestSugar = sugar.at(-1);
  const latestWeight = weight.at(-1);
  const latestSpo2 = spo2.at(-1);
  const lastDialysis = dialysis.at(-1);

  const activeMeds = medicines.filter((m) => m.status === "active");
  const takenMeds = activeMeds.filter((m) => m.takenToday).length;
  const bpS = latestBP ? bpStatus(latestBP.sys, latestBP.dia) : null;
  const sugarS = latestSugar ? sugarStatus(latestSugar.value, latestSugar.type) : null;
  const spo2S = latestSpo2 ? spo2Status(latestSpo2.value) : null;

  // Generate smart alerts
  const alerts = [];
  if (latestBP && latestBP.sys >= 140) alerts.push({ text: `BP is high: ${latestBP.sys}/${latestBP.dia} mmHg`, level: "warn" });
  if (latestSugar && latestSugar.value >= 140) alerts.push({ text: `Blood sugar elevated: ${latestSugar.value} mg/dL`, level: "warn" });
  if (takenMeds < activeMeds.length) alerts.push({ text: `${activeMeds.length - takenMeds} of ${activeMeds.length} medicines not taken today`, level: "info" });
  if (lastDialysis) {
    const days = Math.floor((Date.now() - new Date(lastDialysis.date)) / 86400000);
    if (days >= 3) alerts.push({ text: `Last dialysis was ${days} days ago`, level: "info" });
  }

  const upcomingDoc = [...doctors]
    .filter((d) => d.nextDate)
    .sort((a, b) => new Date(a.nextDate) - new Date(b.nextDate))[0];

  const weightChange =
    weight.length >= 2 ? (latestWeight?.morning - weight.at(-2)?.morning).toFixed(1) : null;

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <AppHeader profile={profile} />

      <div className="px-4 py-4">
        {/* Smart Alerts */}
        {alerts.length > 0 && (
          <div className="mb-4 space-y-2">
            {alerts.map((a, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 p-3.5 rounded-2xl"
                style={{ backgroundColor: a.level === "warn" ? C.warnLt : C.primaryLt }}
              >
                <AlertTriangle
                  size={17}
                  style={{ color: a.level === "warn" ? C.warn : C.primary, flexShrink: 0, marginTop: 1 }}
                />
                <p className="text-sm font-semibold" style={{ color: a.level === "warn" ? C.warn : C.primary }}>
                  {a.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Health Metric Cards — 2×2 grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <MetricCard
            emoji="❤️" title="Blood Pressure" accent={C.bpColor}
            value={latestBP ? `${latestBP.sys}/${latestBP.dia}` : "—"}
            unit={latestBP ? "mmHg" : "No data"}
            status={bpS}
            sub={latestBP ? `Pulse: ${latestBP.pulse} bpm` : ""}
            onClick={() => setTab("health")}
          />
          <MetricCard
            emoji="🍭" title="Blood Sugar" accent={C.sugarColor}
            value={latestSugar ? String(latestSugar.value) : "—"}
            unit={latestSugar ? "mg/dL" : "No data"}
            status={sugarS}
            sub={latestSugar ? (latestSugar.type === "fasting" ? "Fasting" : "Post meal") : ""}
            onClick={() => setTab("health")}
          />
          <MetricCard
            emoji="⚖️" title="Weight" accent={C.weightColor}
            value={latestWeight?.morning ? String(latestWeight.morning) : "—"}
            unit="kg"
            status={null}
            sub={weightChange !== null ? `${+weightChange > 0 ? "↑ +" : "↓ "}${Math.abs(weightChange)} kg` : ""}
            onClick={() => setTab("health")}
          />
          <MetricCard
            emoji="🫁" title="SpO₂ / Oxygen" accent={C.spo2Color}
            value={latestSpo2 ? `${latestSpo2.value}%` : "—"}
            unit={latestSpo2 ? `Pulse: ${latestSpo2.pulse}` : "No data"}
            status={spo2S}
            sub=""
            onClick={() => setTab("health")}
          />
        </div>

        {/* Medicines Progress Card */}
        <Card className="p-4 mb-3" onClick={() => setTab("meds")} style={{ cursor: "pointer" }}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ backgroundColor: "#FEF3C7" }}>
                💊
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: C.text }}>Today's Medicines</p>
                <p className="text-xs" style={{ color: C.muted }}>
                  {takenMeds} of {activeMeds.length} taken
                </p>
              </div>
            </div>
            <div className="text-right flex items-center gap-1">
              <span className="text-2xl font-black" style={{ color: takenMeds === activeMeds.length ? C.success : C.warn }}>
                {takenMeds}/{activeMeds.length}
              </span>
              <ChevronRight size={16} style={{ color: C.muted }} />
            </div>
          </div>
          {activeMeds.length > 0 && (
            <div className="h-2 rounded-full" style={{ backgroundColor: C.border }}>
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${(takenMeds / activeMeds.length) * 100}%`,
                  backgroundColor: takenMeds === activeMeds.length ? C.success : C.warn,
                }}
              />
            </div>
          )}
        </Card>

        {/* Dialysis Summary Card */}
        <Card className="p-4 mb-4" onClick={() => setTab("dialysis")} style={{ cursor: "pointer" }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ backgroundColor: C.dialysisLt }}>
              💧
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm" style={{ color: C.text }}>Dialysis History</p>
              <p className="text-xs" style={{ color: C.muted }}>
                {lastDialysis
                  ? `Last session: ${fmtDate(lastDialysis.date)} · ${lastDialysis.fluidRemoved}L removed`
                  : "No sessions recorded"}
              </p>
              <p className="text-xs font-semibold mt-0.5" style={{ color: C.dialysis }}>
                {dialysis.length} total sessions
              </p>
            </div>
            <ChevronRight size={16} style={{ color: C.muted }} />
          </div>
        </Card>

        {/* Upcoming Doctor */}
        {upcomingDoc && (
          <>
            <SectionHeader title="📅 Upcoming Appointment" />
            <Card className="p-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ backgroundColor: C.accentLt }}>
                  🩺
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: C.text }}>{upcomingDoc.name}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{upcomingDoc.specialty} · {upcomingDoc.hospital}</p>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: C.accent }}>
                    {fmtDate(upcomingDoc.nextDate)} at {upcomingDoc.nextTime}
                  </p>
                </div>
              </div>
            </Card>
          </>
        )}

        {/* Quick Add Actions */}
        <SectionHeader title="⚡ Quick Add" />
        <div className="grid grid-cols-4 gap-2">
          {[
            { emoji: "❤️", label: "BP", tab: "health" },
            { emoji: "🍭", label: "Sugar", tab: "health" },
            { emoji: "⚖️", label: "Weight", tab: "health" },
            { emoji: "💧", label: "Dialysis", tab: "dialysis" },
          ].map((q) => (
            <button
              key={q.label}
              onClick={() => setTab(q.tab)}
              className="flex flex-col items-center p-3 rounded-2xl gap-1 bg-white"
              style={{ border: `1px solid ${C.border}` }}
            >
              <span className="text-2xl">{q.emoji}</span>
              <span className="text-xs font-semibold" style={{ color: C.muted }}>{q.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ emoji, title, accent, value, unit, status, sub, onClick }) {
  return (
    <Card className="p-4 relative overflow-hidden" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: accent }} />
      <div className="flex items-start justify-between mb-1.5">
        <span className="text-2xl">{emoji}</span>
        <Plus size={14} style={{ color: C.muted }} />
      </div>
      <p className="text-xs font-semibold mb-0.5" style={{ color: C.muted }}>{title}</p>
      <p className="text-2xl font-black leading-tight" style={{ color: C.text }}>{value}</p>
      <p className="text-xs mt-0.5" style={{ color: C.muted }}>{unit}</p>
      {status && (
        <div className="mt-2">
          <Badge label={status.label} color={status.color} bg={status.bg} small />
        </div>
      )}
      {sub && <p className="text-xs mt-1 font-medium" style={{ color: C.muted }}>{sub}</p>}
    </Card>
  );
}

// ══════════════════════════════════════════════════════════════════
// MEDICINES SCREEN
// ══════════════════════════════════════════════════════════════════

function MedicinesScreen({ appData, updateData }) {
  const [slot, setSlot] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [viewMed, setViewMed] = useState(null);
  const { medicines } = appData;

  const active = medicines.filter((m) => m.status === "active");
  const slotMeds = (sid) => active.filter((m) => m.timing?.includes(sid));
  const displayMeds = slot === "all" ? active : slotMeds(slot);

  const toggleTaken = (id) => {
    updateData("medicines", medicines.map((m) => (m.id === id ? { ...m, takenToday: !m.takenToday } : m)));
  };

  const addMed = (med) => {
    updateData("medicines", [...medicines, { ...med, id: genId(), status: "active", takenToday: false }]);
    setShowAdd(false);
  };

  const deleteMed = (id) => {
    updateData("medicines", medicines.map((m) => (m.id === id ? { ...m, status: "deleted" } : m)));
    setViewMed(null);
  };

  const takenCount = active.filter((m) => m.takenToday).length;

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: C.primary }}>
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-black text-white">My Medicines</h1>
            <p className="text-sm opacity-75 text-white">
              {takenCount} of {active.length} taken today
            </p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
          >
            <Plus size={24} color="white" />
          </button>
        </div>
        {/* Time slot tabs */}
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
          <SlotTab id="all" label="All" emoji="💊" count={active.length} sel={slot} onSel={setSlot} />
          {SLOTS.map((s) => (
            <SlotTab key={s.id} id={s.id} label={s.label} emoji={s.emoji} count={slotMeds(s.id).length} sel={slot} onSel={setSlot} />
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {displayMeds.length === 0 ? (
          <EmptyState emoji="💊" title="No medicines in this slot" subtitle="Add your prescription medicines to track your daily schedule" onAction={() => setShowAdd(true)} actionLabel="+ Add Medicine" />
        ) : (
          <div className="space-y-2">
            {displayMeds.map((med) => (
              <MedCard key={med.id} med={med} onToggle={() => toggleTaken(med.id)} onView={() => setViewMed(med)} />
            ))}
          </div>
        )}

        {/* Deleted medicines notice */}
        {medicines.some((m) => m.status === "deleted") && (
          <p className="text-xs text-center mt-4" style={{ color: C.muted }}>
            🗄️ {medicines.filter((m) => m.status === "deleted").length} medicines in trash (history preserved)
          </p>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Medicine">
        <AddMedForm onSave={addMed} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!viewMed} onClose={() => setViewMed(null)} title="Medicine Details">
        {viewMed && <MedDetail med={viewMed} onDelete={() => deleteMed(viewMed.id)} />}
      </Modal>
    </div>
  );
}

const SlotTab = ({ id, label, emoji, count, sel, onSel }) => (
  <button
    onClick={() => onSel(id)}
    className="flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-sm whitespace-nowrap"
    style={{
      backgroundColor: sel === id ? "white" : "rgba(255,255,255,0.2)",
      color: sel === id ? C.primary : "white",
    }}
  >
    {emoji} {label}
    {count > 0 && (
      <span
        className="text-xs w-5 h-5 rounded-full flex items-center justify-center"
        style={{
          backgroundColor: sel === id ? C.primaryLt : "rgba(255,255,255,0.3)",
          color: sel === id ? C.primary : "white",
        }}
      >
        {count}
      </span>
    )}
  </button>
);

const MedCard = ({ med, onToggle, onView }) => {
  const cat = MED_CATS.find((c) => c.id === med.category);
  return (
    <Card className="p-4" style={{ opacity: med.takenToday ? 0.7 : 1 }}>
      <div className="flex items-center gap-3">
        <button
          onClick={onToggle}
          className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl"
          style={{
            backgroundColor: med.takenToday ? C.successLt : C.primaryLt,
            border: `2px solid ${med.takenToday ? C.success : C.border}`,
          }}
        >
          {med.takenToday ? "✅" : med.emoji || cat?.emoji || "💊"}
        </button>
        <div className="flex-1 min-w-0" onClick={onView} style={{ cursor: "pointer" }}>
          <p className="font-bold text-sm" style={{ color: C.text, textDecoration: med.takenToday ? "line-through" : "none" }}>
            {med.name}
          </p>
          <p className="text-xs" style={{ color: C.muted }}>{med.dose} · {med.foodTiming}</p>
          <div className="flex flex-wrap gap-1 mt-1">
            {med.timing?.map((t) => {
              const s = SLOTS.find((sl) => sl.id === t);
              return (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: C.primaryLt, color: C.primary }}>
                  {s?.emoji} {s?.label}
                </span>
              );
            })}
          </div>
        </div>
        <button onClick={onView}>
          <ChevronRight size={16} style={{ color: C.muted }} />
        </button>
      </div>
    </Card>
  );
};

const MedDetail = ({ med, onDelete }) => {
  const cat = MED_CATS.find((c) => c.id === med.category);
  return (
    <div>
      <div className="text-center mb-5">
        <div className="text-5xl mb-2">{med.emoji || cat?.emoji || "💊"}</div>
        <h3 className="text-xl font-black" style={{ color: C.text }}>{med.name}</h3>
        <Badge label={cat?.label || med.category} color={C.primary} bg={C.primaryLt} />
      </div>
      <div className="space-y-0">
        {[
          ["💊 Dose", med.dose],
          ["🔄 Frequency", med.frequency],
          ["🍽️ Take With Food", med.foodTiming],
          ["🌅 Timing", med.timing?.map((t) => SLOTS.find((s) => s.id === t)?.label).join(", ")],
          ["🩺 Prescribed by", med.doctor],
          ["🏥 Specialty", med.doctorSpec],
          ["📅 Started on", fmtDate(med.startDate)],
          ["⏳ Duration", med.duration],
          ["🔔 Reminder", med.reminderEnabled ? `${med.reminderHour}:${med.reminderMin} ${med.reminderAmPm}` : null],
        ].filter(([, v]) => v).map(([k, v]) => (
          <div key={k} className="flex items-start justify-between py-2.5" style={{ borderBottom: `1px solid ${C.border}` }}>
            <span className="text-sm" style={{ color: C.muted }}>{k}</span>
            <span className="text-sm font-semibold text-right ml-4" style={{ color: C.text }}>{v}</span>
          </div>
        ))}
      </div>
      {med.notes && (
        <div className="mt-4 p-3 rounded-xl" style={{ backgroundColor: C.primaryLt }}>
          <p className="text-xs font-bold mb-1" style={{ color: C.primary }}>📝 Notes</p>
          <p className="text-sm" style={{ color: C.text }}>{med.notes}</p>
        </div>
      )}
      <div className="mt-4 p-3 rounded-xl text-center" style={{ backgroundColor: C.warnLt }}>
        <p className="text-xs font-semibold" style={{ color: C.warn }}>
          ⚠️ Do not stop or change dose without consulting your doctor
        </p>
      </div>
      <div className="mt-4">
        <Btn onClick={onDelete} variant="danger" full>
          <Trash2 size={16} /> Move to Trash
        </Btn>
        <p className="text-xs text-center mt-2" style={{ color: C.muted }}>
          History will be preserved — not permanently deleted
        </p>
      </div>
    </div>
  );
};

const AddMedForm = ({ onSave, onCancel }) => {
  const [f, setF] = useState({
    name: "", category: "other", emoji: "💊", dose: "1 tablet",
    frequency: "Once daily", timing: ["morning"], foodTiming: "After meal",
    doctor: "", doctorSpec: "", startDate: new Date().toISOString().split("T")[0],
    duration: "Permanent", endDate: "", notes: "",
    reminderEnabled: false, reminderHour: "8", reminderMin: "00", reminderAmPm: "AM",
  });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggleT = (t) => setF((p) => ({ ...p, timing: p.timing.includes(t) ? p.timing.filter((x) => x !== t) : [...p.timing, t] }));

  return (
    <div>
      <Inp label="Medicine Name" value={f.name} onChange={(v) => u("name", v)} placeholder="e.g. Amlodipine 5mg, Sevelamer 800mg" required />

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>Category</label>
        <div className="grid grid-cols-2 gap-2">
          {MED_CATS.map((c) => (
            <button key={c.id} onClick={() => { u("category", c.id); u("emoji", c.emoji); }}
              className="flex items-center gap-2 p-2.5 rounded-xl text-left"
              style={{ backgroundColor: f.category === c.id ? C.primaryLt : "white", border: `2px solid ${f.category === c.id ? C.primary : C.border}` }}>
              <span className="text-lg">{c.emoji}</span>
              <span className="text-xs font-semibold" style={{ color: f.category === c.id ? C.primary : C.text }}>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <Inp label="Dose" value={f.dose} onChange={(v) => u("dose", v)} placeholder="e.g. 1 tablet, 500mg, 2 capsules" />
      <Sel label="Frequency" value={f.frequency} onChange={(v) => u("frequency", v)} options={FREQUENCY} />

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>Timing</label>
        <div className="grid grid-cols-2 gap-2">
          {SLOTS.map((s) => (
            <button key={s.id} onClick={() => toggleT(s.id)}
              className="flex items-center gap-2 p-3 rounded-xl"
              style={{ backgroundColor: f.timing.includes(s.id) ? C.primaryLt : "white", border: `2px solid ${f.timing.includes(s.id) ? C.primary : C.border}` }}>
              <span className="text-xl">{s.emoji}</span>
              <div className="text-left">
                <p className="text-sm font-semibold" style={{ color: f.timing.includes(s.id) ? C.primary : C.text }}>{s.label}</p>
                <p className="text-xs" style={{ color: C.muted }}>{s.time}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Sel label="Take With Food" value={f.foodTiming} onChange={(v) => u("foodTiming", v)} options={FOOD_TIMING} />
      <Inp label="Doctor Name" value={f.doctor} onChange={(v) => u("doctor", v)} placeholder="Who prescribed this?" />
      <Inp label="Doctor Specialty" value={f.doctorSpec} onChange={(v) => u("doctorSpec", v)} placeholder="e.g. Nephrologist" />
      <Inp label="Start Date" value={f.startDate} onChange={(v) => u("startDate", v)} type="date" />

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>Duration</label>
        <div className="flex gap-2">
          {["Permanent", "Temporary"].map((d) => (
            <button key={d} onClick={() => u("duration", d)}
              className="flex-1 py-3 rounded-xl font-semibold text-sm"
              style={{ backgroundColor: f.duration === d ? C.primary : C.primaryLt, color: f.duration === d ? "white" : C.primary }}>
              {d === "Permanent" ? "♾️ Permanent" : "⏳ Temporary"}
            </button>
          ))}
        </div>
        {f.duration === "Temporary" && (
          <div className="mt-2">
            <Inp label="End Date" value={f.endDate} onChange={(v) => u("endDate", v)} type="date" />
          </div>
        )}
      </div>

      <Inp label="Notes / Instructions" value={f.notes} onChange={(v) => u("notes", v)} placeholder="Any special instructions..." textarea />

      {/* ─── Reminder / Alarm Section ─── */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold" style={{ color: C.text }}>🔔 Reminder / Alarm</label>
          <button
            onClick={() => u("reminderEnabled", !f.reminderEnabled)}
            className="relative w-12 h-6 rounded-full transition-colors"
            style={{ backgroundColor: f.reminderEnabled ? C.primary : C.border }}
          >
            <span
              className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all"
              style={{ left: f.reminderEnabled ? "calc(100% - 22px)" : "2px" }}
            />
          </button>
        </div>

        {f.reminderEnabled && (
          <div className="p-4 rounded-2xl" style={{ backgroundColor: C.primaryLt, border: `2px solid ${C.primary}` }}>
            <p className="text-xs font-bold mb-3" style={{ color: C.primary }}>🔔 Set Reminder Time for this Medicine</p>
            <div className="flex items-center gap-2">
              {/* Hour */}
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1" style={{ color: C.text }}>Hour</label>
                <div className="relative" style={{ border: `2px solid ${C.border}`, borderRadius: 10, backgroundColor: "white" }}>
                  <select
                    value={f.reminderHour}
                    onChange={(e) => u("reminderHour", e.target.value)}
                    className="w-full px-2 py-2.5 text-base font-bold text-center appearance-none outline-none rounded-xl bg-transparent"
                    style={{ color: C.text }}
                  >
                    {["1","2","3","4","5","6","7","8","9","10","11","12"].map((h) => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>

              <span className="text-2xl font-black mt-4" style={{ color: C.text }}>:</span>

              {/* Minute */}
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1" style={{ color: C.text }}>Minute</label>
                <div className="relative" style={{ border: `2px solid ${C.border}`, borderRadius: 10, backgroundColor: "white" }}>
                  <select
                    value={f.reminderMin}
                    onChange={(e) => u("reminderMin", e.target.value)}
                    className="w-full px-2 py-2.5 text-base font-bold text-center appearance-none outline-none rounded-xl bg-transparent"
                    style={{ color: C.text }}
                  >
                    {["00","05","10","15","20","25","30","35","40","45","50","55"].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* AM / PM */}
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: C.text }}>AM / PM</label>
                <div className="flex flex-col gap-1">
                  {["AM", "PM"].map((ap) => (
                    <button
                      key={ap}
                      onClick={() => u("reminderAmPm", ap)}
                      className="px-4 py-2 rounded-lg font-bold text-sm"
                      style={{
                        backgroundColor: f.reminderAmPm === ap ? C.primary : "white",
                        color: f.reminderAmPm === ap ? "white" : C.muted,
                        border: `2px solid ${f.reminderAmPm === ap ? C.primary : C.border}`,
                      }}
                    >
                      {ap}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="mt-3 p-2.5 rounded-xl text-center" style={{ backgroundColor: "white" }}>
              <p className="text-xs font-semibold" style={{ color: C.muted }}>Reminder will fire at:</p>
              <p className="text-xl font-black" style={{ color: C.primary }}>
                {f.reminderHour}:{f.reminderMin} {f.reminderAmPm}
              </p>
            </div>
            <p className="text-xs mt-2 text-center" style={{ color: C.muted }}>
              💡 Install app on phone home screen for push notifications
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-2">
        <Btn onClick={onCancel} variant="ghost" full>Cancel</Btn>
        <Btn onClick={() => f.name && onSave(f)} full disabled={!f.name}>
          <Plus size={16} /> Add Medicine
        </Btn>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// HEALTH SCREEN — BP / SUGAR / WEIGHT / SPO2
// ══════════════════════════════════════════════════════════════════

function HealthScreen({ appData, updateData }) {
  const [tab, setTab] = useState("bp");
  const [showAdd, setShowAdd] = useState(false);

  const addRecord = (type, data) => {
    updateData(type, [...appData[type], { ...data, id: genId() }]);
    setShowAdd(false);
  };

  const TABS = [
    { id: "bp", emoji: "❤️", label: "BP" },
    { id: "sugar", emoji: "🍭", label: "Sugar" },
    { id: "weight", emoji: "⚖️", label: "Weight" },
    { id: "spo2", emoji: "🫁", label: "SpO₂" },
  ];

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: C.primary }}>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-black text-white">Health Records</h1>
          <button onClick={() => setShowAdd(true)} className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <Plus size={24} color="white" />
          </button>
        </div>
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => { setTab(t.id); setShowAdd(false); }}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-sm"
              style={{ backgroundColor: tab === t.id ? "white" : "rgba(255,255,255,0.2)", color: tab === t.id ? C.primary : "white" }}>
              {t.emoji} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {tab === "bp" && <BPTab data={appData.bp} showAdd={showAdd} setShowAdd={setShowAdd} onAdd={(r) => addRecord("bp", r)} />}
        {tab === "sugar" && <SugarTab data={appData.sugar} showAdd={showAdd} setShowAdd={setShowAdd} onAdd={(r) => addRecord("sugar", r)} />}
        {tab === "weight" && <WeightTab data={appData.weight} showAdd={showAdd} setShowAdd={setShowAdd} onAdd={(r) => addRecord("weight", r)} />}
        {tab === "spo2" && <SpO2Tab data={appData.spo2} showAdd={showAdd} setShowAdd={setShowAdd} onAdd={(r) => addRecord("spo2", r)} />}
      </div>
    </div>
  );
}

/* ── BP Tab ── */
function BPTab({ data, showAdd, setShowAdd, onAdd }) {
  const latest = data.at(-1);
  const st = latest ? bpStatus(latest.sys, latest.dia) : null;
  const chart = data.slice(-7).map((r) => ({ d: fmtDateS(r.date), sys: r.sys, dia: r.dia }));

  return (
    <>
      {latest ? (
        <Card className="p-5 mb-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: C.muted }}>Latest BP Reading</p>
              <p className="text-5xl font-black" style={{ color: C.text }}>
                {latest.sys}<span className="text-2xl font-bold" style={{ color: C.muted }}>/{latest.dia}</span>
              </p>
              <p className="text-sm mt-1" style={{ color: C.muted }}>mmHg · Pulse: {latest.pulse} bpm</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{fmtDate(latest.date)} at {latest.time}</p>
            </div>
            {st && <Badge label={st.label} color={st.color} bg={st.bg} />}
          </div>
        </Card>
      ) : (
        <EmptyState emoji="❤️" title="No BP readings yet" subtitle="Start tracking your blood pressure daily" onAction={() => setShowAdd(true)} actionLabel="+ Add Reading" />
      )}

      {chart.length > 1 && (
        <Card className="p-4 mb-4">
          <p className="text-sm font-bold mb-3" style={{ color: C.text }}>Last 7 Days — Blood Pressure</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="d" tick={{ fontSize: 10 }} stroke={C.muted} />
              <YAxis domain={[60, 180]} tick={{ fontSize: 10 }} stroke={C.muted} />
              <Tooltip contentStyle={{ borderRadius: 12, border: `1px solid ${C.border}`, fontSize: 12 }} />
              <ReferenceLine y={140} stroke={C.danger} strokeDasharray="5 5" />
              <ReferenceLine y={90} stroke={C.warn} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="sys" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4 }} name="Systolic" />
              <Line type="monotone" dataKey="dia" stroke="#F97316" strokeWidth={2.5} dot={{ r: 4 }} name="Diastolic" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-1">
            <span className="text-xs flex items-center gap-1.5"><span style={{ width: 14, height: 3, backgroundColor: "#EF4444", display: "inline-block", borderRadius: 2 }} />Systolic</span>
            <span className="text-xs flex items-center gap-1.5"><span style={{ width: 14, height: 3, backgroundColor: "#F97316", display: "inline-block", borderRadius: 2 }} />Diastolic</span>
          </div>
        </Card>
      )}

      <SectionHeader title={`All Readings (${data.length})`} />
      <div className="space-y-2">
        {[...data].reverse().map((r) => {
          const s = bpStatus(r.sys, r.dia);
          return (
            <Card key={r.id} className="p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold" style={{ color: C.text }}>
                    {r.sys}/{r.dia} <span className="text-xs font-normal" style={{ color: C.muted }}>mmHg · Pulse: {r.pulse}</span>
                  </p>
                  <p className="text-xs" style={{ color: C.muted }}>{fmtDate(r.date)} at {r.time}</p>
                </div>
                <Badge label={s.label} color={s.color} bg={s.bg} small />
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add BP Reading">
        <AddBPForm onSave={onAdd} />
      </Modal>
    </>
  );
}

const AddBPForm = ({ onSave }) => {
  const [f, setF] = useState({ date: new Date().toISOString().split("T")[0], time: new Date().toTimeString().slice(0, 5), sys: "", dia: "", pulse: "" });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[["Systolic", "sys", "120"], ["Diastolic", "dia", "80"], ["Pulse", "pulse", "72"]].map(([l, k, ph]) => (
          <div key={k}>
            <label className="block text-xs font-bold mb-1 text-center" style={{ color: C.text }}>{l}</label>
            <input value={f[k]} onChange={(e) => u(k, e.target.value)} type="number" placeholder={ph}
              className="w-full px-2 py-3.5 rounded-xl text-center text-xl font-black outline-none"
              style={{ border: `2px solid ${C.border}`, color: C.text }} />
          </div>
        ))}
      </div>
      <Inp label="Date" value={f.date} onChange={(v) => u("date", v)} type="date" />
      <Inp label="Time" value={f.time} onChange={(v) => u("time", v)} type="time" />
      <Btn onClick={() => f.sys && f.dia && onSave({ ...f, sys: +f.sys, dia: +f.dia, pulse: +f.pulse || 0 })} full disabled={!f.sys || !f.dia}>
        <Check size={16} /> Save BP Reading
      </Btn>
    </div>
  );
};

/* ── Sugar Tab ── */
function SugarTab({ data, showAdd, setShowAdd, onAdd }) {
  const latest = data.at(-1);
  const st = latest ? sugarStatus(latest.value, latest.type) : null;
  const chart = data.slice(-7).map((r) => ({ d: fmtDateS(r.date), v: r.value }));

  return (
    <>
      {latest ? (
        <Card className="p-5 mb-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: C.muted }}>Latest Blood Sugar</p>
              <p className="text-5xl font-black" style={{ color: C.text }}>{latest.value}</p>
              <p className="text-sm mt-1" style={{ color: C.muted }}>mg/dL · {latest.type === "fasting" ? "Fasting" : latest.type === "post_meal" ? "Post Meal" : "Random"}</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{fmtDate(latest.date)} at {latest.time}</p>
            </div>
            {st && <Badge label={st.label} color={st.color} bg={st.bg} />}
          </div>
        </Card>
      ) : (
        <EmptyState emoji="🍭" title="No sugar readings yet" subtitle="Track fasting and post-meal blood sugar" onAction={() => setShowAdd(true)} actionLabel="+ Add Reading" />
      )}

      {chart.length > 1 && (
        <Card className="p-4 mb-4">
          <p className="text-sm font-bold mb-3" style={{ color: C.text }}>Blood Sugar Trend</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="d" tick={{ fontSize: 10 }} stroke={C.muted} />
              <YAxis domain={[60, 280]} tick={{ fontSize: 10 }} stroke={C.muted} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <ReferenceLine y={126} stroke={C.warn} strokeDasharray="5 5" />
              <Area type="monotone" dataKey="v" stroke={C.sugarColor} fill="#FEF3C7" strokeWidth={2.5} name="Sugar (mg/dL)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      )}

      <div className="space-y-2">
        {[...data].reverse().map((r) => {
          const s = sugarStatus(r.value, r.type);
          return (
            <Card key={r.id} className="p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold" style={{ color: C.text }}>{r.value} <span className="text-xs font-normal" style={{ color: C.muted }}>mg/dL</span></p>
                  <p className="text-xs" style={{ color: C.muted }}>{r.type === "fasting" ? "Fasting" : r.type === "post_meal" ? "Post Meal" : "Random"} · {fmtDate(r.date)}</p>
                </div>
                <Badge label={s.label} color={s.color} bg={s.bg} small />
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Blood Sugar Reading">
        <AddSugarForm onSave={onAdd} />
      </Modal>
    </>
  );
}

const AddSugarForm = ({ onSave }) => {
  const [f, setF] = useState({ date: new Date().toISOString().split("T")[0], time: new Date().toTimeString().slice(0, 5), value: "", type: "fasting" });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  return (
    <div>
      <div className="flex gap-2 mb-4">
        {[{ id: "fasting", label: "🌙 Fasting" }, { id: "post_meal", label: "☀️ After Meal" }, { id: "random", label: "🔀 Random" }].map((t) => (
          <button key={t.id} onClick={() => u("type", t.id)}
            className="flex-1 py-3 rounded-xl font-semibold text-xs"
            style={{ backgroundColor: f.type === t.id ? C.primary : C.primaryLt, color: f.type === t.id ? "white" : C.primary }}>
            {t.label}
          </button>
        ))}
      </div>
      <Inp label="Blood Sugar Value (mg/dL)" value={f.value} onChange={(v) => u("value", v)} type="number" placeholder="e.g. 120" required />
      <Inp label="Date" value={f.date} onChange={(v) => u("date", v)} type="date" />
      <Inp label="Time" value={f.time} onChange={(v) => u("time", v)} type="time" />
      <Btn onClick={() => f.value && onSave({ ...f, value: +f.value })} full disabled={!f.value}>
        <Check size={16} /> Save Sugar Reading
      </Btn>
    </div>
  );
};

/* ── Weight Tab ── */
function WeightTab({ data, showAdd, setShowAdd, onAdd }) {
  const latest = data.at(-1);
  const prev = data.at(-2);
  const change = latest && prev ? +(latest.morning - prev.morning).toFixed(1) : null;
  const chart = data.slice(-7).map((r) => ({ d: fmtDateS(r.date), m: r.morning, e: r.evening }));

  return (
    <>
      {latest ? (
        <Card className="p-5 mb-4">
          <p className="text-xs font-semibold mb-1" style={{ color: C.muted }}>Today's Weight</p>
          <div className="flex items-end gap-3">
            <p className="text-5xl font-black" style={{ color: C.text }}>{latest.morning}</p>
            <div className="pb-1">
              <p className="text-lg" style={{ color: C.muted }}>kg</p>
              {change !== null && (
                <p className="text-sm font-bold" style={{ color: change > 0 ? C.warn : C.success }}>
                  {change > 0 ? "↑ +" : "↓ "}{Math.abs(change)} kg
                </p>
              )}
            </div>
          </div>
          {latest.evening && <p className="text-sm mt-1" style={{ color: C.muted }}>Evening weight: {latest.evening} kg</p>}
          <p className="text-xs mt-0.5" style={{ color: C.muted }}>{fmtDate(latest.date)}</p>
          <div className="mt-3 p-2.5 rounded-xl" style={{ backgroundColor: C.dialysisLt }}>
            <p className="text-xs font-semibold" style={{ color: C.dialysis }}>
              💡 For dialysis patients: Daily weight monitoring is critical to track fluid retention
            </p>
          </div>
        </Card>
      ) : (
        <EmptyState emoji="⚖️" title="No weight records" subtitle="Daily morning weight tracking is important for dialysis patients" onAction={() => setShowAdd(true)} actionLabel="+ Add Weight" />
      )}

      {chart.length > 1 && (
        <Card className="p-4 mb-4">
          <p className="text-sm font-bold mb-3" style={{ color: C.text }}>Weight Trend (kg)</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
              <XAxis dataKey="d" tick={{ fontSize: 10 }} stroke={C.muted} />
              <YAxis domain={["dataMin-2", "dataMax+2"]} tick={{ fontSize: 10 }} stroke={C.muted} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="m" stroke={C.weightColor} fill="#EDE9FE" strokeWidth={2.5} name="Morning (kg)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      )}

      <div className="space-y-2">
        {[...data].reverse().map((r) => (
          <Card key={r.id} className="p-3.5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-base font-bold" style={{ color: C.text }}>
                  Morning: {r.morning} kg {r.evening ? `· Evening: ${r.evening} kg` : ""}
                </p>
                <p className="text-xs" style={{ color: C.muted }}>{fmtDate(r.date)}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Weight">
        <AddWeightForm onSave={onAdd} />
      </Modal>
    </>
  );
}

const AddWeightForm = ({ onSave }) => {
  const [f, setF] = useState({ date: new Date().toISOString().split("T")[0], morning: "", evening: "" });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  return (
    <div>
      <Inp label="Date" value={f.date} onChange={(v) => u("date", v)} type="date" />
      <Inp label="Morning Weight (kg)" value={f.morning} onChange={(v) => u("morning", v)} type="number" placeholder="e.g. 68.5" required />
      <Inp label="Evening Weight (kg) — Optional" value={f.evening} onChange={(v) => u("evening", v)} type="number" placeholder="e.g. 69.2" />
      <Btn onClick={() => f.morning && onSave({ ...f, morning: +f.morning, evening: f.evening ? +f.evening : null })} full disabled={!f.morning}>
        <Check size={16} /> Save Weight
      </Btn>
    </div>
  );
};

/* ── SpO2 Tab ── */
function SpO2Tab({ data, showAdd, setShowAdd, onAdd }) {
  const latest = data.at(-1);
  const st = latest ? spo2Status(latest.value) : null;

  return (
    <>
      {latest ? (
        <Card className="p-5 mb-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: C.muted }}>Oxygen Saturation</p>
              <p className="text-5xl font-black" style={{ color: C.text }}>{latest.value}<span className="text-2xl">%</span></p>
              <p className="text-sm mt-1" style={{ color: C.muted }}>SpO₂ · Pulse: {latest.pulse} bpm</p>
              <p className="text-xs mt-0.5" style={{ color: C.muted }}>{fmtDate(latest.date)}</p>
            </div>
            {st && <Badge label={st.label} color={st.color} bg={st.bg} />}
          </div>
        </Card>
      ) : (
        <EmptyState emoji="🫁" title="No SpO₂ readings" subtitle="Track your oxygen saturation regularly" onAction={() => setShowAdd(true)} actionLabel="+ Add Reading" />
      )}

      <div className="space-y-2">
        {[...data].reverse().map((r) => {
          const s = spo2Status(r.value);
          return (
            <Card key={r.id} className="p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-bold" style={{ color: C.text }}>{r.value}% <span className="text-xs font-normal" style={{ color: C.muted }}>SpO₂ · Pulse: {r.pulse} bpm</span></p>
                  <p className="text-xs" style={{ color: C.muted }}>{fmtDate(r.date)}</p>
                </div>
                <Badge label={s.label} color={s.color} bg={s.bg} small />
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add SpO₂ Reading">
        <AddSpO2Form onSave={onAdd} />
      </Modal>
    </>
  );
}

const AddSpO2Form = ({ onSave }) => {
  const [f, setF] = useState({ date: new Date().toISOString().split("T")[0], value: "", pulse: "" });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[["SpO₂ %", "value", "95-100"], ["Pulse (bpm)", "pulse", "72"]].map(([l, k, ph]) => (
          <div key={k}>
            <label className="block text-sm font-semibold mb-1.5 text-center" style={{ color: C.text }}>{l}</label>
            <input value={f[k]} onChange={(e) => u(k, e.target.value)} type="number" placeholder={ph}
              className="w-full px-2 py-3.5 rounded-xl text-center text-xl font-black outline-none"
              style={{ border: `2px solid ${C.border}`, color: C.text }} />
          </div>
        ))}
      </div>
      <Inp label="Date" value={f.date} onChange={(v) => u("date", v)} type="date" />
      <Btn onClick={() => f.value && onSave({ ...f, value: +f.value, pulse: +f.pulse || 0 })} full disabled={!f.value}>
        <Check size={16} /> Save SpO₂ Reading
      </Btn>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// DIALYSIS SCREEN
// ══════════════════════════════════════════════════════════════════

function DialysisScreen({ appData, updateData }) {
  const [showAdd, setShowAdd] = useState(false);
  const [viewSession, setViewSession] = useState(null);
  const { dialysis } = appData;

  const addSession = (s) => {
    updateData("dialysis", [...dialysis, { ...s, id: genId() }]);
    setShowAdd(false);
  };

  const avgFluid = dialysis.length
    ? (dialysis.reduce((s, d) => s + d.fluidRemoved, 0) / dialysis.length).toFixed(1)
    : "—";
  const last = dialysis.at(-1);
  const chart = dialysis.slice(-8).map((d) => ({
    d: fmtDateS(d.date),
    fluid: d.fluidRemoved,
    wt: +(d.wtBefore - d.wtAfter).toFixed(1),
  }));

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-5" style={{ background: `linear-gradient(135deg, ${C.dialysis}, #6D28D9)` }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black text-white">Dialysis Records</h1>
            <p className="text-sm opacity-75 text-white">{dialysis.length} sessions recorded</p>
          </div>
          <button onClick={() => setShowAdd(true)} className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <Plus size={24} color="white" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Sessions", value: dialysis.length },
            { label: "Avg Fluid Out", value: `${avgFluid}L` },
            { label: "Last Session", value: last ? fmtDateS(last.date) : "—" },
          ].map((s) => (
            <div key={s.label} className="text-center p-3 rounded-2xl" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
              <p className="text-xl font-black text-white">{s.value}</p>
              <p className="text-xs opacity-70 text-white leading-tight mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {chart.length > 1 && (
          <Card className="p-4 mb-4">
            <p className="text-sm font-bold mb-3" style={{ color: C.text }}>💧 Fluid Removed per Session</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="d" tick={{ fontSize: 10 }} stroke={C.muted} />
                <YAxis domain={[0, 5]} tick={{ fontSize: 10 }} stroke={C.muted} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="fluid" fill={C.dialysis} radius={[5, 5, 0, 0]} name="Fluid (L)" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {dialysis.length === 0 ? (
          <EmptyState emoji="💧" title="No sessions recorded" subtitle="Log your dialysis sessions to track fluid removal, weight change and BP trends" onAction={() => setShowAdd(true)} actionLabel="+ Add Session" />
        ) : (
          <div className="space-y-3">
            {[...dialysis].reverse().map((sess) => (
              <Card key={sess.id} className="p-4" onClick={() => setViewSession(sess)} style={{ cursor: "pointer" }}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">💧</span>
                      <p className="font-bold text-base" style={{ color: C.text }}>{fmtDate(sess.date)}</p>
                    </div>
                    <p className="text-xs mb-2" style={{ color: C.muted }}>{sess.center} · {sess.doctor}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ backgroundColor: C.dialysisLt, color: C.dialysis }}>
                        💧 {sess.fluidRemoved}L removed
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ backgroundColor: C.primaryLt, color: C.primary }}>
                        ⚖️ {(sess.wtBefore - sess.wtAfter).toFixed(1)}kg loss
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ backgroundColor: "#F3F4F6", color: C.muted }}>
                        ⏱ {sess.duration} min
                      </span>
                    </div>
                    {sess.symptoms?.length > 0 && (
                      <p className="text-xs mt-1.5 font-semibold" style={{ color: C.warn }}>⚠️ {sess.symptoms.join(", ")}</p>
                    )}
                  </div>
                  <ChevronRight size={16} style={{ color: C.muted }} />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Dialysis Session">
        <AddDialysisForm onSave={addSession} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!viewSession} onClose={() => setViewSession(null)} title="Session Details">
        {viewSession && (
          <div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: "Fluid Removed", value: `${viewSession.fluidRemoved}L`, color: C.dialysis, bg: C.dialysisLt },
                { label: "Weight Loss", value: `${(viewSession.wtBefore - viewSession.wtAfter).toFixed(1)}kg`, color: C.primary, bg: C.primaryLt },
                { label: "Weight Before", value: `${viewSession.wtBefore}kg`, color: C.muted, bg: "#F8FAFC" },
                { label: "Weight After", value: `${viewSession.wtAfter}kg`, color: C.success, bg: C.successLt },
              ].map((s) => (
                <div key={s.label} className="p-3 rounded-xl text-center" style={{ backgroundColor: s.bg }}>
                  <p className="text-xl font-black" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: s.color }}>{s.label}</p>
                </div>
              ))}
            </div>
            <div className="space-y-0">
              {[
                ["📅 Date", fmtDate(viewSession.date)],
                ["🏥 Center", viewSession.center],
                ["🩺 Doctor", viewSession.doctor],
                ["❤️ BP Before", viewSession.bpBefore],
                ["❤️ BP After", viewSession.bpAfter],
                ["⏱ Duration", `${viewSession.duration} minutes`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between py-2.5" style={{ borderBottom: `1px solid ${C.border}` }}>
                  <span className="text-sm" style={{ color: C.muted }}>{k}</span>
                  <span className="text-sm font-semibold" style={{ color: C.text }}>{v}</span>
                </div>
              ))}
            </div>
            {viewSession.symptoms?.length > 0 && (
              <div className="mt-3 p-3 rounded-xl" style={{ backgroundColor: C.warnLt }}>
                <p className="text-xs font-bold mb-1" style={{ color: C.warn }}>⚠️ Symptoms During Session</p>
                <p className="text-sm" style={{ color: C.text }}>{viewSession.symptoms.join(", ")}</p>
              </div>
            )}
            {viewSession.notes && (
              <div className="mt-3 p-3 rounded-xl" style={{ backgroundColor: C.primaryLt }}>
                <p className="text-xs font-bold mb-1" style={{ color: C.primary }}>📝 Notes</p>
                <p className="text-sm" style={{ color: C.text }}>{viewSession.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

const AddDialysisForm = ({ onSave, onCancel }) => {
  const [f, setF] = useState({
    date: new Date().toISOString().split("T")[0], center: "", doctor: "",
    wtBefore: "", wtAfter: "", bpBefore: "", bpAfter: "",
    fluidRemoved: "", duration: "240", symptoms: [], notes: "",
  });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggleSym = (s) => setF((p) => ({
    ...p, symptoms: p.symptoms.includes(s) ? p.symptoms.filter((x) => x !== s) : [...p.symptoms, s],
  }));

  return (
    <div>
      <Inp label="Date" value={f.date} onChange={(v) => u("date", v)} type="date" required />
      <Inp label="Dialysis Center" value={f.center} onChange={(v) => u("center", v)} placeholder="e.g. City Dialysis Center, Pune" />
      <Inp label="Doctor Name" value={f.doctor} onChange={(v) => u("doctor", v)} placeholder="e.g. Dr. Sharma" />
      <div className="grid grid-cols-2 gap-3">
        <Inp label="Weight Before (kg)" value={f.wtBefore} onChange={(v) => u("wtBefore", v)} type="number" placeholder="69.5" required />
        <Inp label="Weight After (kg)" value={f.wtAfter} onChange={(v) => u("wtAfter", v)} type="number" placeholder="67.0" required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Inp label="BP Before" value={f.bpBefore} onChange={(v) => u("bpBefore", v)} placeholder="145/90" />
        <Inp label="BP After" value={f.bpAfter} onChange={(v) => u("bpAfter", v)} placeholder="130/82" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Inp label="Fluid Removed (L)" value={f.fluidRemoved} onChange={(v) => u("fluidRemoved", v)} type="number" placeholder="2.5" />
        <Inp label="Duration (min)" value={f.duration} onChange={(v) => u("duration", v)} type="number" placeholder="240" />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>Symptoms During Session</label>
        <div className="flex flex-wrap gap-2">
          {DIALYSIS_SYMPTOMS.map((s) => (
            <button key={s} onClick={() => toggleSym(s)}
              className="px-3 py-1.5 rounded-full text-sm font-semibold"
              style={{ backgroundColor: f.symptoms.includes(s) ? C.dangerLt : "#F1F5F9", color: f.symptoms.includes(s) ? C.danger : C.muted }}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <Inp label="Notes" value={f.notes} onChange={(v) => u("notes", v)} textarea placeholder="Any observations or notes..." />
      <div className="flex gap-3">
        <Btn onClick={onCancel} variant="ghost" full>Cancel</Btn>
        <Btn onClick={() => f.wtBefore && f.wtAfter && onSave({ ...f, wtBefore: +f.wtBefore, wtAfter: +f.wtAfter, fluidRemoved: f.fluidRemoved ? +f.fluidRemoved : +(f.wtBefore - f.wtAfter).toFixed(1), duration: +f.duration })} full disabled={!f.wtBefore || !f.wtAfter}>
          <Plus size={16} /> Save Session
        </Btn>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════
// MORE SCREEN — Hub
// ══════════════════════════════════════════════════════════════════

function MoreScreen({ appData, updateData, onLogout, onSignOut }) {
  const [sub, setSub] = useState("list");

  if (sub === "analytics") return <AnalyticsScreen appData={appData} onBack={() => setSub("list")} />;
  if (sub === "emergency") return <EmergencyCardScreen appData={appData} onBack={() => setSub("list")} />;
  if (sub === "labs") return <LabsScreen appData={appData} updateData={updateData} onBack={() => setSub("list")} />;
  if (sub === "doctors") return <DoctorsScreen appData={appData} updateData={updateData} onBack={() => setSub("list")} />;
  if (sub === "settings") return <SettingsScreen profile={appData.profile} onBack={() => setSub("list")} onLogout={onLogout} onSignOut={onSignOut} />;
  if (sub === "sync") return <SyncScreen profile={appData.profile} onBack={() => setSub("list")} />;

  const items = [
    { id: "analytics", emoji: "📊", title: "Analytics & Charts", sub: "BP, Sugar, Weight & Dialysis trends", color: C.dialysis, bg: C.dialysisLt },
    { id: "emergency", emoji: "🆘", title: "Emergency Medical Card", sub: "Show this to doctors in an emergency", color: C.danger, bg: C.dangerLt },
    { id: "labs", emoji: "🧪", title: "Lab Reports", sub: "Creatinine, eGFR, Hemoglobin & more", color: C.primary, bg: C.primaryLt },
    { id: "doctors", emoji: "🩺", title: "Doctor Visits", sub: "Appointments, specialists & prescriptions", color: C.accent, bg: C.accentLt },
    { id: "sync", emoji: "☁️", title: "Sync to Google Account", sub: "Backup & restore data from Google Drive", color: "#1A73E8", bg: "#E8F0FE" },
    { id: "settings", emoji: "⚙️", title: "Settings & Profile", sub: "Personal info, language, sign out", color: C.muted, bg: "#F1F5F9" },
  ];

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: C.primary }}>
        <h1 className="text-2xl font-black text-white">More</h1>
        <p className="text-sm opacity-75 text-white">Lab reports, analytics, emergency & settings</p>
      </div>
      <div className="px-4 py-4 space-y-3">
        {items.map((item) => (
          <Card key={item.id} className="p-4" onClick={() => setSub(item.id)} style={{ cursor: "pointer" }}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0" style={{ backgroundColor: item.bg }}>
                {item.emoji}
              </div>
              <div className="flex-1">
                <p className="font-bold text-base" style={{ color: C.text }}>{item.title}</p>
                <p className="text-sm" style={{ color: C.muted }}>{item.sub}</p>
              </div>
              <ChevronRight size={20} style={{ color: C.muted }} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// ANALYTICS SCREEN
// ══════════════════════════════════════════════════════════════════

function AnalyticsScreen({ appData, onBack }) {
  const [period, setPeriod] = useState("week");
  const n = period === "week" ? 7 : period === "month" ? 30 : 90;

  const bpD = appData.bp.slice(-n).map((r) => ({ d: fmtDateS(r.date), sys: r.sys, dia: r.dia }));
  const sgD = appData.sugar.slice(-n).map((r) => ({ d: fmtDateS(r.date), v: r.value }));
  const wtD = appData.weight.slice(-n).map((r) => ({ d: fmtDateS(r.date), m: r.morning }));
  const dlD = appData.dialysis.slice(-n).map((d) => ({ d: fmtDateS(d.date), fluid: d.fluidRemoved }));

  const ChartCard = ({ title, children }) => (
    <Card className="p-4 mb-4">
      <p className="text-sm font-bold mb-3" style={{ color: C.text }}>{title}</p>
      {children}
    </Card>
  );

  return (
    <div className="pb-10 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ background: `linear-gradient(135deg, ${C.dialysis}, #6D28D9)` }}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 className="text-2xl font-black text-white">Analytics</h1>
        </div>
        <div className="flex gap-2">
          {[{ id: "week", label: "1 Week" }, { id: "month", label: "1 Month" }, { id: "quarter", label: "3 Months" }].map((p) => (
            <button key={p.id} onClick={() => setPeriod(p.id)}
              className="px-3.5 py-2 rounded-xl font-bold text-sm"
              style={{ backgroundColor: period === p.id ? "white" : "rgba(255,255,255,0.2)", color: period === p.id ? C.dialysis : "white" }}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        {bpD.length > 1 && (
          <ChartCard title="❤️ Blood Pressure (mmHg)">
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={bpD}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="d" tick={{ fontSize: 9 }} stroke={C.muted} />
                <YAxis domain={[60, 180]} tick={{ fontSize: 9 }} stroke={C.muted} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
                <ReferenceLine y={140} stroke={C.danger} strokeDasharray="5 5" />
                <ReferenceLine y={90} stroke={C.warn} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="sys" stroke="#EF4444" strokeWidth={2.5} dot={false} name="Systolic" />
                <Line type="monotone" dataKey="dia" stroke="#F97316" strokeWidth={2.5} dot={false} name="Diastolic" />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {sgD.length > 1 && (
          <ChartCard title="🍭 Blood Sugar (mg/dL)">
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={sgD}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="d" tick={{ fontSize: 9 }} stroke={C.muted} />
                <YAxis domain={[60, 280]} tick={{ fontSize: 9 }} stroke={C.muted} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
                <ReferenceLine y={126} stroke={C.warn} strokeDasharray="5 5" />
                <Area type="monotone" dataKey="v" stroke={C.sugarColor} fill="#FEF3C7" strokeWidth={2.5} name="Sugar (mg/dL)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {wtD.length > 1 && (
          <ChartCard title="⚖️ Weight (kg)">
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={wtD}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="d" tick={{ fontSize: 9 }} stroke={C.muted} />
                <YAxis domain={["dataMin-2", "dataMax+2"]} tick={{ fontSize: 9 }} stroke={C.muted} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
                <Area type="monotone" dataKey="m" stroke={C.weightColor} fill="#EDE9FE" strokeWidth={2.5} name="Morning (kg)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {dlD.length > 0 && (
          <ChartCard title="💧 Dialysis — Fluid Removed (L)">
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={dlD}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="d" tick={{ fontSize: 9 }} stroke={C.muted} />
                <YAxis domain={[0, 5]} tick={{ fontSize: 9 }} stroke={C.muted} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
                <Bar dataKey="fluid" fill={C.dialysis} radius={[4, 4, 0, 0]} name="Fluid (L)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {bpD.length === 0 && sgD.length === 0 && wtD.length === 0 && dlD.length === 0 && (
          <EmptyState emoji="📊" title="No data to display" subtitle="Add health readings to see your analytics charts" />
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// EMERGENCY CARD SCREEN
// ══════════════════════════════════════════════════════════════════

function EmergencyCardScreen({ appData, onBack }) {
  const { profile, medicines } = appData;
  const activeMeds = medicines.filter((m) => m.status === "active");
  const diseases = profile.diseases.map((id) => DISEASES.find((d) => d.id === id)).filter(Boolean);

  return (
    <div className="pb-10 overflow-y-auto" style={{ backgroundColor: "#FFF1F2" }}>
      {/* Red header */}
      <div className="px-5 pt-12 pb-5" style={{ backgroundColor: C.danger }}>
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <div>
            <p className="text-xs font-bold text-white opacity-75">🆘 EMERGENCY MEDICAL CARD</p>
            <h1 className="text-xl font-black text-white">Patient Information</h1>
          </div>
        </div>
        <div className="mt-2 p-3 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
          <p className="text-xs text-white font-semibold">
            Show this screen to any doctor or emergency responder immediately
          </p>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Identity */}
        <div className="p-5 rounded-2xl mb-4" style={{ backgroundColor: "white", border: `3px solid ${C.danger}` }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black" style={{ backgroundColor: C.dangerLt, color: C.danger }}>
              {profile.name[0]}
            </div>
            <div>
              <h2 className="text-2xl font-black" style={{ color: C.text }}>{profile.name}</h2>
              <p className="text-base font-semibold" style={{ color: C.muted }}>{profile.age} years · {profile.gender}</p>
              <p className="text-lg font-black mt-1" style={{ color: C.danger }}>🩸 Blood Group: {profile.bloodGroup}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#FEF2F2" }}>
              <p className="text-xs font-bold mb-0.5" style={{ color: C.danger }}>📍 Location</p>
              <p className="font-semibold text-sm" style={{ color: C.text }}>{profile.city}, {profile.state}</p>
            </div>
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#FEF2F2" }}>
              <p className="text-xs font-bold mb-0.5" style={{ color: C.danger }}>📞 Emergency Contact</p>
              <p className="font-semibold text-sm" style={{ color: C.text }}>{profile.emergencyName}</p>
              <p className="text-sm" style={{ color: C.muted }}>{profile.emergencyContact}</p>
            </div>
          </div>
        </div>

        {/* Diseases */}
        <Card className="p-4 mb-3">
          <p className="text-sm font-black mb-3" style={{ color: C.danger }}>🏥 Medical Conditions</p>
          <div className="flex flex-wrap gap-2">
            {diseases.map((d) => (
              <span key={d.id} className="px-3 py-2 rounded-full text-sm font-bold" style={{ backgroundColor: C.dangerLt, color: C.danger }}>
                {d.emoji} {d.label}
              </span>
            ))}
          </div>
        </Card>

        {/* Current Medicines */}
        <Card className="p-4 mb-3">
          <p className="text-sm font-black mb-3" style={{ color: C.primary }}>💊 Current Medicines ({activeMeds.length})</p>
          <div className="space-y-1.5">
            {activeMeds.map((m) => (
              <div key={m.id} className="flex items-center justify-between py-2" style={{ borderBottom: `1px solid ${C.border}` }}>
                <div>
                  <p className="text-sm font-semibold" style={{ color: C.text }}>{m.name}</p>
                  <p className="text-xs" style={{ color: C.muted }}>{m.dose} · {m.frequency} · Dr. {m.doctor}</p>
                </div>
                <span className="text-lg">{m.emoji}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Caregiver */}
        {profile.caregiverName && (
          <Card className="p-4 mb-3">
            <p className="text-sm font-black mb-2" style={{ color: C.accent }}>👨‍👩‍👧 Caregiver</p>
            <p className="font-semibold" style={{ color: C.text }}>{profile.caregiverName} ({profile.caregiverRelation})</p>
          </Card>
        )}

        <div className="p-3 rounded-xl text-center" style={{ backgroundColor: C.warnLt }}>
          <p className="text-xs font-semibold" style={{ color: C.warn }}>
            ⚠️ This card is for reference only. Always consult a qualified medical professional for treatment decisions.
          </p>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// LAB REPORTS SCREEN
// ══════════════════════════════════════════════════════════════════

function LabsScreen({ appData, updateData, onBack }) {
  const [showAdd, setShowAdd] = useState(false);
  const [selTest, setSelTest] = useState("");
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], name: "", value: "", unit: "", category: "kidney", normal: "" });
  const u = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const { labs } = appData;

  const addLab = () => {
    if (!form.name || !form.value) return;
    updateData("labs", [...labs, { ...form, id: genId() }]);
    setForm({ date: new Date().toISOString().split("T")[0], name: "", value: "", unit: "", category: "kidney", normal: "" });
    setShowAdd(false);
  };

  const LAB_GROUPS = [
    { id: "kidney", label: "Kidney Function", emoji: "🫘" },
    { id: "blood", label: "Blood Tests", emoji: "🩸" },
    { id: "diabetes", label: "Diabetes", emoji: "💉" },
    { id: "lipid", label: "Lipid Profile", emoji: "🫀" },
    { id: "other", label: "Other Tests", emoji: "🧪" },
  ];

  const grouped = LAB_GROUPS.map((g) => ({
    ...g, items: labs.filter((l) => l.category === g.id).sort((a, b) => new Date(b.date) - new Date(a.date)),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: C.primary }}>
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 className="text-2xl font-black text-white">Lab Reports</h1>
        </div>
        <button onClick={() => setShowAdd(true)} className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm text-white" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
          <Plus size={16} /> Add Lab Result
        </button>
      </div>

      <div className="px-4 py-4">
        {grouped.length === 0 ? (
          <EmptyState emoji="🧪" title="No lab reports yet" subtitle="Track creatinine, eGFR, hemoglobin and all your test results" onAction={() => setShowAdd(true)} actionLabel="+ Add Result" />
        ) : (
          grouped.map((g) => (
            <div key={g.id} className="mb-5">
              <SectionHeader title={`${g.emoji} ${g.label}`} />
              <div className="space-y-2">
                {g.items.map((lab) => (
                  <Card key={lab.id} className="p-3.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-sm" style={{ color: C.text }}>{lab.name}</p>
                        <p className="text-xs" style={{ color: C.muted }}>{fmtDate(lab.date)} · Normal: {lab.normal}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black" style={{ color: C.text }}>{lab.value}</p>
                        <p className="text-xs" style={{ color: C.muted }}>{lab.unit}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Lab Result">
        <div>
          {/* Quick select from known tests */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: C.text }}>Quick Select Test</label>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {LAB_TESTS.map((t) => (
                <button key={t.name} onClick={() => { u("name", t.name); u("unit", t.unit); u("normal", t.normal); u("category", t.cat); setSelTest(t.name); }}
                  className="px-2.5 py-1.5 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: selTest === t.name ? C.primary : C.primaryLt, color: selTest === t.name ? "white" : C.primary }}>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
          <Inp label="Test Name" value={form.name} onChange={(v) => u("name", v)} placeholder="e.g. Creatinine" required />
          <div className="grid grid-cols-2 gap-3">
            <Inp label="Result" value={form.value} onChange={(v) => u("value", v)} placeholder="4.2" required />
            <Inp label="Unit" value={form.unit} onChange={(v) => u("unit", v)} placeholder="mg/dL" />
          </div>
          <Inp label="Normal Range" value={form.normal} onChange={(v) => u("normal", v)} placeholder="e.g. 0.6–1.2" />
          <Sel label="Category" value={form.category} onChange={(v) => u("category", v)} options={[{ value: "kidney", label: "🫘 Kidney Function" }, { value: "blood", label: "🩸 Blood Tests" }, { value: "diabetes", label: "💉 Diabetes" }, { value: "lipid", label: "🫀 Lipid Profile" }, { value: "other", label: "🧪 Other" }]} />
          <Inp label="Date of Test" value={form.date} onChange={(v) => u("date", v)} type="date" />
          <Btn onClick={addLab} full disabled={!form.name || !form.value}><Plus size={16} /> Add Result</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// DOCTORS SCREEN
// ══════════════════════════════════════════════════════════════════

function DoctorsScreen({ appData, updateData, onBack }) {
  const [showAdd, setShowAdd] = useState(false);
  const { doctors } = appData;
  const [form, setForm] = useState({ name: "", specialty: "Nephrologist", hospital: "", phone: "", nextDate: "", nextTime: "", notes: "" });
  const u = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const addDoc = () => {
    if (!form.name) return;
    updateData("doctors", [...doctors, { ...form, id: genId() }]);
    setForm({ name: "", specialty: "Nephrologist", hospital: "", phone: "", nextDate: "", nextTime: "", notes: "" });
    setShowAdd(false);
  };

  const sorted = [...doctors].sort((a, b) => new Date(a.nextDate || "9999") - new Date(b.nextDate || "9999"));

  return (
    <div className="pb-28 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: C.accent }}>
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 className="text-2xl font-black text-white">Doctor Visits</h1>
        </div>
        <button onClick={() => setShowAdd(true)} className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm text-white" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
          <Plus size={16} /> Add Doctor
        </button>
      </div>

      <div className="px-4 py-4">
        {sorted.length === 0 ? (
          <EmptyState emoji="🩺" title="No doctors added" subtitle="Add your doctors and track upcoming appointments" onAction={() => setShowAdd(true)} actionLabel="+ Add Doctor" />
        ) : (
          <div className="space-y-3">
            {sorted.map((doc) => (
              <Card key={doc.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ backgroundColor: C.accentLt }}>🩺</div>
                  <div className="flex-1">
                    <p className="font-bold text-base" style={{ color: C.text }}>{doc.name}</p>
                    <p className="text-sm" style={{ color: C.muted }}>{doc.specialty}</p>
                    <p className="text-sm" style={{ color: C.muted }}>🏥 {doc.hospital}</p>
                    {doc.nextDate && (
                      <p className="text-sm font-semibold mt-1" style={{ color: C.accent }}>
                        📅 {fmtDate(doc.nextDate)} {doc.nextTime && `at ${doc.nextTime}`}
                      </p>
                    )}
                    {doc.phone && <p className="text-xs mt-0.5" style={{ color: C.muted }}>📞 {doc.phone}</p>}
                    {doc.notes && <p className="text-xs mt-0.5" style={{ color: C.muted }}>📝 {doc.notes}</p>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Doctor">
        <div>
          <Inp label="Doctor Name" value={form.name} onChange={(v) => u("name", v)} placeholder="e.g. Dr. Ajay Sharma" required />
          <Sel label="Specialty" value={form.specialty} onChange={(v) => u("specialty", v)} options={["Nephrologist", "Cardiologist", "Diabetologist", "Endocrinologist", "General Physician", "Urologist", "Pulmonologist", "Nutritionist / Dietitian", "Other"]} />
          <Inp label="Hospital / Clinic" value={form.hospital} onChange={(v) => u("hospital", v)} placeholder="Hospital name and location" />
          <Inp label="Phone / Clinic Number" value={form.phone} onChange={(v) => u("phone", v)} type="tel" placeholder="Doctor's contact number" />
          <Inp label="Next Appointment Date" value={form.nextDate} onChange={(v) => u("nextDate", v)} type="date" />
          <Inp label="Appointment Time" value={form.nextTime} onChange={(v) => u("nextTime", v)} type="time" />
          <Inp label="Purpose / Notes" value={form.notes} onChange={(v) => u("notes", v)} textarea placeholder="Reason for visit, tests needed, etc." />
          <Btn onClick={addDoc} full disabled={!form.name}><Plus size={16} /> Add Doctor</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// SETTINGS SCREEN
// ══════════════════════════════════════════════════════════════════

function SettingsScreen({ profile, onBack, onLogout, onSignOut }) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="pb-10 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ backgroundColor: "#475569" }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 className="text-2xl font-black text-white">Settings & Profile</h1>
        </div>
      </div>

      <div className="px-4 py-4">
        {/* Profile Card */}
        <Card className="p-4 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black" style={{ backgroundColor: C.primaryLt, color: C.primary }}>
              {profile.name[0]}
            </div>
            <div>
              <p className="font-black text-lg" style={{ color: C.text }}>{profile.name}</p>
              <p className="text-sm" style={{ color: C.muted }}>{profile.email}</p>
              <p className="text-sm font-semibold mt-0.5" style={{ color: C.muted }}>{profile.age} yrs · {profile.gender} · 🩸 {profile.bloodGroup}</p>
            </div>
          </div>
        </Card>

        <div className="space-y-2 mb-4">
          {[
            { emoji: "🏙️", label: "City / State", value: `${profile.city}, ${profile.state}` },
            { emoji: "📞", label: "Mobile Number", value: profile.phone },
            { emoji: "🚨", label: "Emergency Contact", value: `${profile.emergencyName || "—"} · ${profile.emergencyContact || "—"}` },
            { emoji: "👨‍👩‍👧", label: "Caregiver", value: profile.caregiverName ? `${profile.caregiverName} (${profile.caregiverRelation})` : "—" },
          ].map((item) => (
            <Card key={item.label} className="p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <p className="text-xs font-semibold" style={{ color: C.muted }}>{item.label}</p>
                  <p className="font-semibold text-sm" style={{ color: C.text }}>{item.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Diseases */}
        <Card className="p-4 mb-4">
          <p className="text-sm font-bold mb-2" style={{ color: C.text }}>🏥 Your Health Conditions</p>
          <div className="flex flex-wrap gap-2">
            {profile.diseases.map((id) => {
              const d = DISEASES.find((x) => x.id === id);
              return d ? (
                <span key={id} className="px-3 py-1.5 rounded-full text-sm font-semibold" style={{ backgroundColor: C.primaryLt, color: C.primary }}>
                  {d.emoji} {d.label}
                </span>
              ) : null;
            })}
          </div>
        </Card>

        <Card className="p-4 mb-5" style={{ backgroundColor: C.primaryLt }}>
          <p className="text-sm font-bold" style={{ color: C.primary }}>📱 App Information</p>
          <p className="text-xs mt-1" style={{ color: C.muted }}>KidneyCare v1.0 · Built with React + Recharts</p>
          <p className="text-xs" style={{ color: C.muted }}>Free & open-source · For kidney patients in India</p>
          <p className="text-xs mt-1" style={{ color: C.muted }}>Data stored securely on your device</p>
        </Card>

        {/* ─── Sign Out (keeps data) ─── */}
        <button
          onClick={onSignOut}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base mb-3"
          style={{ backgroundColor: C.primaryLt, color: C.primary, border: `2px solid ${C.primary}` }}
        >
          <LogOut size={18} /> Sign Out
        </button>
        <p className="text-xs text-center mb-4" style={{ color: C.muted }}>
          Your health data will be saved. Sign in again to restore.
        </p>

        {/* ─── Reset All Data (danger) ─── */}
        {!confirmReset ? (
          <>
            <button
              onClick={() => setConfirmReset(true)}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base"
              style={{ backgroundColor: C.dangerLt, color: C.danger }}
            >
              <Trash2 size={18} /> Reset All Data
            </button>
            <p className="text-xs text-center mt-2" style={{ color: C.muted }}>
              ⚠️ This will permanently erase all health records
            </p>
          </>
        ) : (
          <div className="p-4 rounded-2xl" style={{ backgroundColor: C.dangerLt, border: `2px solid ${C.danger}` }}>
            <p className="text-sm font-black text-center mb-1" style={{ color: C.danger }}>⚠️ Are you sure?</p>
            <p className="text-xs text-center mb-3" style={{ color: C.danger }}>
              This will permanently delete ALL your medicines, health records, lab reports, dialysis sessions and doctor data. This cannot be undone.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setConfirmReset(false)}
                className="flex-1 py-3 rounded-xl font-bold"
                style={{ backgroundColor: "#F1F5F9", color: C.muted }}>
                Cancel
              </button>
              <button onClick={onLogout}
                className="flex-1 py-3 rounded-xl font-bold text-white"
                style={{ backgroundColor: C.danger }}>
                Yes, Delete All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// SYNC TO GOOGLE SCREEN
// ══════════════════════════════════════════════════════════════════

function SyncScreen({ profile, onBack }) {
  const [syncStatus, setSyncStatus] = useState("idle"); // idle | syncing | done | error
  const [lastSync, setLastSync] = useState(null);

  const handleSync = async () => {
    setSyncStatus("syncing");
    await new Promise((r) => setTimeout(r, 2500)); // simulate network call
    setSyncStatus("done");
    setLastSync(new Date().toLocaleTimeString("en-IN"));
  };

  return (
    <div className="pb-10 overflow-y-auto" style={{ backgroundColor: C.bg }}>
      <div className="px-5 pt-12 pb-4" style={{ background: "linear-gradient(135deg, #1A73E8, #4285F4)" }}>
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <ArrowLeft size={18} color="white" />
          </button>
          <h1 className="text-2xl font-black text-white">Sync to Google</h1>
        </div>
        <p className="text-sm opacity-75 text-white">Backup your health data to Google Drive</p>
      </div>

      <div className="px-4 py-4">
        {/* Google Account Card */}
        <Card className="p-4 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "#E8F0FE" }}>
              <svg viewBox="0 0 24 24" width="32" height="32">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-base" style={{ color: C.text }}>Google Account</p>
              <p className="text-sm" style={{ color: C.muted }}>{profile?.email || "Not signed in"}</p>
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ backgroundColor: C.successLt, color: C.success }}>
                ✅ Connected
              </span>
            </div>
          </div>
        </Card>

        {/* What will be synced */}
        <Card className="p-4 mb-4">
          <p className="text-sm font-bold mb-3" style={{ color: C.text }}>📦 What will be backed up</p>
          <div className="space-y-2">
            {[
              ["💊", "All Medicines & History"],
              ["❤️", "BP, Sugar, Weight, SpO₂ Records"],
              ["💧", "All Dialysis Sessions"],
              ["🧪", "Lab Reports & Values"],
              ["🩺", "Doctor & Appointment Records"],
              ["👤", "Patient Profile & Emergency Card"],
            ].map(([e, label]) => (
              <div key={label} className="flex items-center gap-3 py-1.5" style={{ borderBottom: `1px solid ${C.border}` }}>
                <span className="text-xl">{e}</span>
                <p className="text-sm" style={{ color: C.text }}>{label}</p>
                <Check size={15} className="ml-auto" style={{ color: C.success }} />
              </div>
            ))}
          </div>
        </Card>

        {/* Sync Button */}
        {syncStatus === "idle" && (
          <button onClick={handleSync}
            className="w-full py-4 rounded-2xl font-bold text-base text-white flex items-center justify-center gap-2"
            style={{ backgroundColor: "#1A73E8" }}>
            ☁️ Sync Now to Google Drive
          </button>
        )}

        {syncStatus === "syncing" && (
          <div className="p-5 rounded-2xl text-center" style={{ backgroundColor: "#E8F0FE" }}>
            <div className="text-3xl mb-2">☁️</div>
            <p className="font-bold" style={{ color: "#1A73E8" }}>Syncing your data…</p>
            <p className="text-sm mt-1" style={{ color: C.muted }}>Please wait, backing up to Google Drive</p>
            <div className="mt-3 h-2 rounded-full overflow-hidden" style={{ backgroundColor: C.border }}>
              <div className="h-2 rounded-full bg-blue-500 animate-pulse" style={{ width: "70%" }} />
            </div>
          </div>
        )}

        {syncStatus === "done" && (
          <div className="p-5 rounded-2xl text-center" style={{ backgroundColor: C.successLt }}>
            <div className="text-3xl mb-2">✅</div>
            <p className="font-bold" style={{ color: C.success }}>Sync Successful!</p>
            <p className="text-sm mt-1" style={{ color: C.muted }}>Last synced at {lastSync}</p>
            <button onClick={() => setSyncStatus("idle")} className="mt-3 px-5 py-2 rounded-xl font-semibold text-sm" style={{ backgroundColor: C.accentLt, color: C.accent }}>
              Sync Again
            </button>
          </div>
        )}

        <div className="mt-4 p-3 rounded-xl" style={{ backgroundColor: C.warnLt }}>
          <p className="text-xs font-semibold" style={{ color: C.warn }}>
            ℹ️ Full Google Drive sync requires the app to be installed as a PWA or Android app. This demo simulates the sync process. See instructions below to convert to APK.
          </p>
        </div>

        <Card className="p-4 mt-4">
          <p className="text-sm font-bold mb-2" style={{ color: C.text }}>📱 Convert to Android APK</p>
          <p className="text-xs mb-2" style={{ color: C.muted }}>To enable real Google login + Drive sync + push notifications:</p>
          <div className="space-y-1.5">
            {[
              "1. Host this app on a free server (Netlify / Vercel)",
              "2. Go to pwabuilder.com and enter your app URL",
              "3. Click 'Android' → Download APK package",
              "4. Install APK on your Android phone",
              "5. Full Google login + Drive sync + alarms work!",
            ].map((s) => (
              <p key={s} className="text-xs" style={{ color: C.text }}>{s}</p>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// BOTTOM NAVIGATION
// ══════════════════════════════════════════════════════════════════

function BottomNav({ active, setTab }) {
  const tabs = [
    { id: "home", emoji: "🏠", label: "Home" },
    { id: "meds", emoji: "💊", label: "Medicines" },
    { id: "health", emoji: "❤️", label: "Health" },
    { id: "dialysis", emoji: "💧", label: "Dialysis" },
    { id: "more", emoji: "⋯", label: "More" },
  ];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 bg-white flex items-center justify-around pt-2 pb-5 px-1"
      style={{ borderTop: `1px solid ${C.border}`, maxWidth: 480, margin: "0 auto", zIndex: 40, boxShadow: "0 -4px 20px rgba(0,0,0,0.07)" }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl"
          style={{ backgroundColor: active === t.id ? C.primaryLt : "transparent", minWidth: 52 }}
        >
          <span className="text-2xl">{t.emoji}</span>
          <span className="text-xs font-semibold" style={{ color: active === t.id ? C.primary : C.muted }}>
            {t.label}
          </span>
        </button>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// MAIN APP — State, Routing, Persistence
// ══════════════════════════════════════════════════════════════════

const INIT = {
  profile: null,
  medicines: [], bp: [], sugar: [], weight: [],
  spo2: [], dialysis: [], doctors: [], labs: [],
};

export default function App() {
  const [screen, setScreen] = useState("login"); // login | setup | main
  const [tab, setTab] = useState("home");
  const [appData, setAppData] = useState(INIT);
  const [ready, setReady] = useState(false);

  // Load persisted data on mount
  useEffect(() => {
    (async () => {
      try {
        const profile = await store.load("profile");
        if (profile) {
          const keys = ["medicines", "bp", "sugar", "weight", "spo2", "dialysis", "doctors", "labs"];
          const loaded = await Promise.all(keys.map((k) => store.load(k)));
          const data = { profile };
          keys.forEach((k, i) => { data[k] = loaded[i] || []; });
          setAppData(data);
          setScreen("main");
        }
      } catch (e) {}
      setReady(true);
    })();
  }, []);

  // Auto-save whenever appData changes
  useEffect(() => {
    if (!ready || !appData.profile) return;
    const keys = ["profile", "medicines", "bp", "sugar", "weight", "spo2", "dialysis", "doctors", "labs"];
    keys.forEach((k) => store.save(k, appData[k]));
  }, [appData, ready]);

  const updateData = useCallback((key, value) => {
    setAppData((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleDemo = async () => {
    setAppData({ profile: DEMO.profile, medicines: DEMO.medicines, bp: DEMO.bp, sugar: DEMO.sugar, weight: DEMO.weight, spo2: DEMO.spo2, dialysis: DEMO.dialysis, doctors: DEMO.doctors, labs: DEMO.labs });
    setScreen("main");
    setTab("home");
  };

  const handleSetupComplete = (form) => {
    const profile = { ...form };
    setAppData((prev) => ({ ...prev, profile }));
    setScreen("main");
    setTab("home");
  };

  const handleLogout = async () => {
    await store.clearAll();
    setAppData(INIT);
    setScreen("login");
    setTab("home");
  };

  const handleSignOut = () => {
    // Just go back to login — data is preserved in storage
    setScreen("login");
    setTab("home");
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: C.bg }}>
        <div className="text-center">
          <div className="text-5xl mb-3">🫘</div>
          <p className="font-bold" style={{ color: C.primary }}>Loading KidneyCare…</p>
        </div>
      </div>
    );
  }

  // App container — mobile-width centered
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100vh", position: "relative", backgroundColor: C.bg, fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {screen === "login" && <LoginScreen onDemo={handleDemo} onSetup={() => setScreen("setup")} />}
      {screen === "setup" && <ProfileSetupScreen onComplete={handleSetupComplete} />}

      {screen === "main" && appData.profile && (
        <>
          {tab === "home" && <DashboardScreen appData={appData} updateData={updateData} setTab={setTab} />}
          {tab === "meds" && <MedicinesScreen appData={appData} updateData={updateData} />}
          {tab === "health" && <HealthScreen appData={appData} updateData={updateData} />}
          {tab === "dialysis" && <DialysisScreen appData={appData} updateData={updateData} />}
          {tab === "more" && <MoreScreen appData={appData} updateData={updateData} onLogout={handleLogout} onSignOut={handleSignOut} />}
          <BottomNav active={tab} setTab={setTab} />
        </>
      )}
    </div>
  );
}
