import React, { useState, useEffect, useRef } from "react";
import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { createIcons, X, LayoutDashboard, CalendarClock, Calendar, Users, Stethoscope, FileText, Sparkles, Repeat, IndianRupee, BarChart3, Settings, Smartphone, ChevronDown, ChevronRight, Menu, Search, Plus, CheckCircle2, UserPlus, CalendarCheck, GraduationCap, LogOut, Download } from "lucide";
const allIcons = { X, LayoutDashboard, CalendarClock, Calendar, Users, Stethoscope, FileText, Sparkles, Repeat, IndianRupee, BarChart3, Settings, Smartphone, ChevronDown, ChevronRight, Menu, Search, Plus, CheckCircle2, UserPlus, CalendarCheck, GraduationCap, LogOut, Download };
import IMG1 from "./assets/img1.png";
import MALE_DOCTOR from "./assets/doctor-male.svg";
import FEMALE_DOCTOR from "./assets/doctor-female.svg";
import LoginPage from "./components/LoginPage.jsx";
import AITutor from "./components/AITutor.jsx";

    const safeStorage = {
      get(key, fallback) {
        try { const r = window.localStorage.getItem(key); return r ? JSON.parse(r) : fallback; } catch { return fallback; }
      },
      set(key, val) {
        try { window.localStorage.setItem(key, JSON.stringify(val)); } catch {}
      }
    };

    function Icon({ name, className = "w-4 h-4", strokeWidth = 1.8 }) {
      const hostRef = useRef(null);
      useEffect(() => {
        if (!hostRef.current) return;
        hostRef.current.innerHTML = `<i data-lucide="${name}" class="${className}" stroke-width="${strokeWidth}"></i>`;
        createIcons({ icons: allIcons, root: hostRef.current });
      }, [name, className, strokeWidth]);
      return <span ref={hostRef} className="inline-flex items-center justify-center shrink-0" aria-hidden="true" />;
    }

    function Avatar({ name, src, className = "w-10 h-10 rounded-full" }) {
      const [imageFailed, setImageFailed] = useState(!src);
      useEffect(() => setImageFailed(!src), [src]);
      const initials = name
        .replace(/^Dr\.\s*/i, "")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();

      if (imageFailed) {
        return <span className={`avatar-fallback ${className}`} role="img" aria-label={name}>{initials}</span>;
      }

      return <img src={src} alt={name} onError={() => setImageFailed(true)} className={className} />;
    }

    const formatINR = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

    // ==================== MOCK DATA (WITH DR. RAJ MISHRA) ====================
    const INITIAL_DOCTORS = [
      { id: "DOC-01", name: "Dr. Raj Mishra", qualifications: "MD (Dermatology), Founder & CEO", specialisation: "Hair Restoration, PRP, GFC & Clinical Dermatology", branch: "Patia, Bhubaneswar", availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], hours: "09:30 AM – 06:30 PM", fee: 800, room: "Chief Suite 101", liveStatus: "In Consultation", image: MALE_DOCTOR, phone: "+91 96437 88487", revisitRate: 91 },
      { id: "DOC-02", name: "Dr. Ananya Deshmukh", qualifications: "MD (Dermatology, Venereology & Leprology)", specialisation: "Pigmentation, Melasma & Laser Toning", branch: "Patia, Bhubaneswar", availableDays: ["Mon", "Tue", "Thu", "Fri", "Sat"], hours: "10:00 AM – 06:00 PM", fee: 700, room: "Suite 102", liveStatus: "Available", image: FEMALE_DOCTOR, phone: "+91 98204 11234", revisitRate: 85 },
      { id: "DOC-03", name: "Dr. Meera Krishnan", qualifications: "DDVL, PG Dip. Aesthetic Medicine", specialisation: "Acne, Scars & Skin Rejuvenation", branch: "Budharaja, Sambalpur", availableDays: ["Mon", "Wed", "Thu", "Fri", "Sat"], hours: "10:00 AM – 06:00 PM", fee: 650, room: "Suite 201", liveStatus: "Next at 11:00 AM", image: FEMALE_DOCTOR, phone: "+91 97761 44012", revisitRate: 82 },
      { id: "DOC-04", name: "Dr. Vikramaditya Nair", qualifications: "MS, MCh, Aesthetic & Laser Specialist", specialisation: "Laser Dermatology & FUE Hair Transplant", branch: "Budharaja, Sambalpur", availableDays: ["Tue", "Wed", "Fri", "Sat", "Sun"], hours: "11:00 AM – 07:00 PM", fee: 900, room: "Laser Suite 202", liveStatus: "Available", image: MALE_DOCTOR, phone: "+91 99372 88310", revisitRate: 87 }
    ];

    const PATIENT_SEED = [
      ["PT-1001", "Aarav Kulkarni", "+91 98231 45610", 29, "Male", "2026-09-14", "2026-12-09", "2026-12-13", "DOC-01", "Active", "Patia, Bhubaneswar", "None", "Androgenetic Alopecia Grade II", "Responded well to first 4 GFC sessions with Dr. Raj Mishra."],
      ["PT-1002", "Priya Nair", "+91 98452 71023", 32, "Female", "2026-10-02", "2026-12-06", "2026-12-13", "DOC-02", "Active", "Patia, Bhubaneswar", "Sulfa drugs", "Melasma (Malar pattern)", "Strict SPF 50+ compliance advised."],
      ["PT-1003", "Rohan Chatterjee", "+91 97481 30294", 24, "Male", "2026-11-11", "2026-12-02", "2026-12-14", "DOC-03", "Active", "Budharaja, Sambalpur", "None", "Nodulocystic Acne", "Monitoring liver enzymes on isotretinoin."],
      ["PT-1004", "Sneha Patnaik", "+91 94371 88420", 27, "Female", "2026-08-19", "2026-11-28", "2026-12-13", "DOC-01", "Active", "Patia, Bhubaneswar", "Benzoyl Peroxide sensitivity", "Post-inflammatory hyperpigmentation", "Scheduled for Hydra Glow review."],
      ["PT-1005", "Vikram Malhotra", "+91 98114 66209", 38, "Male", "2026-07-05", "2026-11-18", "2026-12-11", "DOC-01", "Follow-up Due", "Patia, Bhubaneswar", "None", "Telogen Effluvium", "Ferritin & Vit D3 supplementation ongoing."],
      ["PT-1006", "Ananya Panda", "+91 94382 19044", 35, "Female", "2026-12-08", "2026-12-08", "2026-12-18", "DOC-02", "Active", "Patia, Bhubaneswar", "Latex", "Adult-onset hormonal acne", "New registration; baseline labs ordered."],
      ["PT-1007", "Siddharth Mohapatra", "+91 99370 54128", 41, "Male", "2026-06-12", "2026-12-01", "2026-12-15", "DOC-04", "Active", "Budharaja, Sambalpur", "None", "Atrophic Acne Scars", "Completed 2 of 4 Fractional CO2 laser sessions."],
      ["PT-1008", "Kavita Joshi", "+91 98260 33192", 44, "Female", "2026-10-21", "2026-11-24", "2026-12-13", "DOC-03", "Active", "Budharaja, Sambalpur", "Fragrance allergens", "Photo-ageing & fine lines", "Interested in skin rejuvenation peel."],
      ["PT-1009", "Arjun Das", "+91 94375 77213", 30, "Male", "2026-12-10", "2026-12-10", "2026-12-20", "DOC-01", "New", "Patia, Bhubaneswar", "None", "Seborrheic Dermatitis & Hair Fall", "Scalp detox recommended."],
      ["PT-1010", "Nandini Mishra", "+91 98610 49281", 26, "Female", "2026-11-04", "2026-12-05", "2026-12-16", "DOC-02", "Active", "Patia, Bhubaneswar", "None", "Periorbital Pigmentation", "Gentle under-eye peptide regimen."],
      ["PT-1011", "Karthik Subramanian", "+91 98401 62910", 34, "Male", "2026-09-28", "2026-11-15", "2026-12-10", "DOC-01", "Overdue", "Patia, Bhubaneswar", "Minoxidil Propylene Glycol", "Vertex Thinning", "Switched to alcohol-free topical foam."],
      ["PT-1012", "Ritika Sen", "+91 98304 81205", 29, "Female", "2026-12-11", "2026-12-11", "2026-12-22", "DOC-03", "New", "Budharaja, Sambalpur", "None", "Active Comedonal Acne", "Started mild salicylic cleanser."]
    ];

    const INITIAL_PATIENTS = PATIENT_SEED.map((p, idx) => ({
      id: p[0], name: p[1], phone: p[2], age: p[3], gender: p[4],
      dob: `${2026 - p[3]}-0${(idx % 9) + 1}-1${idx % 9}`,
      email: `${p[1].toLowerCase().replace(/\s+/g, ".")}@gmail.com`,
      address: p[10].includes("Patia") ? "KIIT Road, Patia, Bhubaneswar, Odisha" : "Budharaja Main Rd, Sambalpur, Odisha",
      emergencyContact: `+91 9437${10000 + idx * 137}`,
      registrationDate: p[5], lastConsultation: p[6], nextFollowUp: p[7],
      doctorId: p[8], status: p[9], branch: p[10], allergies: p[11],
      conditions: p[12], notes: p[13]
    }));

    const INITIAL_APPOINTMENTS = [
      { id: "APT-501", patientId: "PT-1001", doctorId: "DOC-01", date: "2026-12-13", time: "09:30 AM", duration: 30, type: "Treatment Session", treatment: "GFC Hair Therapy", room: "Chief Suite 101", source: "Walk-in", paymentStatus: "Paid", status: "Completed" },
      { id: "APT-502", patientId: "PT-1002", doctorId: "DOC-02", date: "2026-12-13", time: "10:00 AM", duration: 20, type: "Follow-up", treatment: "Melasma Review", room: "Suite 102", source: "Phone", paymentStatus: "Paid", status: "Completed" },
      { id: "APT-503", patientId: "PT-1004", doctorId: "DOC-01", date: "2026-12-13", time: "10:30 AM", duration: 45, type: "Procedure", treatment: "Hydra Glow Facial", room: "Chief Suite 101", source: "WhatsApp", paymentStatus: "Paid", status: "In Consultation" },
      { id: "APT-504", patientId: "PT-1006", doctorId: "DOC-02", date: "2026-12-13", time: "11:30 AM", duration: 30, type: "New Consultation", treatment: "Hormonal Acne Intake", room: "Suite 102", source: "Online Portal", paymentStatus: "Pending", status: "Checked In" },
      { id: "APT-505", patientId: "PT-1008", doctorId: "DOC-03", date: "2026-12-13", time: "11:00 AM", duration: 30, type: "Follow-up", treatment: "Anti-Ageing Peel", room: "Suite 201", source: "Phone", paymentStatus: "Paid", status: "Confirmed" },
      { id: "APT-506", patientId: "PT-1009", doctorId: "DOC-01", date: "2026-12-13", time: "12:15 PM", duration: 30, type: "Follow-up", treatment: "Scalp Detox & Trichoscopy", room: "Chief Suite 101", source: "Clinic Desk", paymentStatus: "Pending", status: "Scheduled" }
    ];

    const MEDICINE_CATALOG = [
      { name: "Minoxidil 5% Topical Solution", strength: "5% w/v", defaultFreq: "1-0-1", defaultDuration: "60 Days" },
      { name: "Ketoconazole 2% Medicated Shampoo", strength: "2% w/v", defaultFreq: "Twice Weekly", defaultDuration: "45 Days" },
      { name: "Finasteride Oral Tablet", strength: "1 mg", defaultFreq: "1-0-0", defaultDuration: "30 Days" },
      { name: "Kojic Acid + Arbutin Serum", strength: "2%", defaultFreq: "0-0-1", defaultDuration: "45 Days" },
      { name: "SPF 50+ PA++++ Matte Sunscreen", strength: "50g", defaultFreq: "Morning & Noon", defaultDuration: "60 Days" },
      { name: "Biotin + Amino Acid Supplement", strength: "10 mg", defaultFreq: "1-0-0", defaultDuration: "60 Days" }
    ];

    const INITIAL_FOLLOWUPS = [
      { id: "FU-301", patientId: "PT-1001", doctorId: "DOC-01", dueDate: "2026-12-13", reason: "GFC Session 4 Post-Procedure Check", channel: "WhatsApp", status: "Due Today" },
      { id: "FU-302", patientId: "PT-1004", doctorId: "DOC-01", dueDate: "2026-12-13", reason: "Hydra Glow Pre-Event Review", channel: "SMS", status: "Due Today" },
      { id: "FU-303", patientId: "PT-1011", doctorId: "DOC-01", dueDate: "2026-12-10", reason: "Vertex Thinning 4-Week Review", channel: "WhatsApp", status: "Overdue" },
      { id: "FU-304", patientId: "PT-1005", doctorId: "DOC-01", dueDate: "2026-12-11", reason: "Missed Hair Fall Review", channel: "WhatsApp", status: "Missed Appointment" }
    ];

    const INITIAL_TREATMENTS = [
      { id: "TP-401", patientId: "PT-1001", doctorId: "DOC-01", category: "GFC Therapy", name: "GFC Hair Restoration Protocol", done: 4, total: 6, review: "2026-12-23", status: "In Progress" },
      { id: "TP-402", patientId: "PT-1002", doctorId: "DOC-02", category: "Pigmentation", name: "Melasma & Pigment Peel Series", done: 2, total: 4, review: "2026-12-20", status: "In Progress" },
      { id: "TP-403", patientId: "PT-1007", doctorId: "DOC-04", category: "Laser", name: "Fractional CO2 Acne Scar Resurfacing", done: 2, total: 4, review: "2026-12-15", status: "In Progress" }
    ];

    const INITIAL_INVOICES = [
      { id: "INV-801", patientId: "PT-1001", date: "2026-12-13", total: 7612, paid: 7612, status: "Paid", method: "UPI" },
      { id: "INV-802", patientId: "PT-1002", date: "2026-12-13", total: 2678, paid: 2678, status: "Paid", method: "Card" },
      { id: "INV-805", patientId: "PT-1007", date: "2026-12-01", total: 11392, paid: 8000, status: "Partial", method: "Card" },
      { id: "INV-806", patientId: "PT-1006", date: "2026-12-13", total: 700, paid: 0, status: "Pending", method: "—" }
    ];

    const WEEKLY_STATS = [
      { day: "Mon", Completed: 16, Pending: 2 },
      { day: "Tue", Completed: 19, Pending: 3 },
      { day: "Wed", Completed: 14, Pending: 2 },
      { day: "Thu", Completed: 21, Pending: 1 },
      { day: "Fri", Completed: 18, Pending: 4 },
      { day: "Sat", Completed: 24, Pending: 3 }
    ];

    const REVENUE_DATA = [
      { month: "Jul", Consultation: 112000, Treatment: 265000 },
      { month: "Aug", Consultation: 124000, Treatment: 298000 },
      { month: "Sep", Consultation: 118000, Treatment: 315000 },
      { month: "Oct", Consultation: 136000, Treatment: 342000 },
      { month: "Nov", Consultation: 142000, Treatment: 376000 },
      { month: "Dec", Consultation: 158000, Treatment: 412000 }
    ];

    async function assetToDataUrl(assetUrl) {
      const response = await fetch(assetUrl);
      if (!response.ok) throw new Error("Unable to load report logo");
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Unable to read report logo"));
        reader.readAsDataURL(blob);
      });
    }

    function createSamplePracticeReportPdf(jsPDF, logoData) {
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const completedVisits = WEEKLY_STATS.reduce((sum, day) => sum + day.Completed, 0);
      const pendingVisits = WEEKLY_STATS.reduce((sum, day) => sum + day.Pending, 0);
      const december = REVENUE_DATA.at(-1);
      const decemberRevenue = december.Consultation + december.Treatment;

      doc.setProperties({
        title: "Genesis Practice Performance Report - December 2026",
        subject: "Sample clinic performance report",
        author: "Genesis Hair & Skin",
        creator: "Genesis Clinical Intelligence Suite"
      });

      doc.setFillColor(246, 243, 237);
      doc.rect(0, 0, 210, 297, "F");
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(9, 8, 192, 281, 4, 4, "F");
      doc.addImage(logoData, "PNG", 16, 13, 44, 19, undefined, "FAST");

      doc.setFont("helvetica", "bold");
      doc.setTextColor(36, 41, 38);
      doc.setFontSize(10);
      doc.text("PRACTICE PERFORMANCE REPORT", 194, 18, { align: "right" });
      doc.setFont("helvetica", "normal");
      doc.setTextColor(112, 116, 112);
      doc.setFontSize(8);
      doc.text("December 2026  |  Sample export", 194, 24, { align: "right" });
      doc.text("Patia, Bhubaneswar & Budharaja, Sambalpur", 194, 29, { align: "right" });
      doc.setDrawColor(223, 216, 205);
      doc.line(16, 39, 194, 39);

      doc.setTextColor(18, 63, 55);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(21);
      doc.text("A clear view of clinic performance", 16, 52);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(102, 109, 105);
      doc.setFontSize(9);
      doc.text("Aggregate operational insights for leadership review. No patient-identifiable data included.", 16, 59);

      const cards = [
        ["GROSS REVENUE", `INR ${decemberRevenue.toLocaleString("en-IN")}`, "+14.2% vs Nov"],
        ["COMPLETED VISITS", String(completedVisits), "Across six clinic days"],
        ["PENDING VISITS", String(pendingVisits), "Follow-up required"],
        ["REVISIT RATE", "86%", "+3.1% this quarter"]
      ];
      cards.forEach(([label, value, detail], index) => {
        const x = 16 + index * 45;
        doc.setFillColor(index === 0 ? 236 : 247, index === 0 ? 242 : 245, index === 0 ? 239 : 240);
        doc.roundedRect(x, 68, 41, 28, 2.5, 2.5, "F");
        doc.setFont("helvetica", "bold");
        doc.setTextColor(112, 116, 112);
        doc.setFontSize(6.5);
        doc.text(label, x + 4, 75);
        doc.setTextColor(28, 37, 33);
        doc.setFontSize(index === 0 ? 10.5 : 14);
        doc.text(value, x + 4, 84);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(120, 126, 122);
        doc.setFontSize(6.5);
        doc.text(detail, x + 4, 91);
      });

      doc.setFont("helvetica", "bold");
      doc.setTextColor(36, 41, 38);
      doc.setFontSize(12);
      doc.text("Six-month revenue trend", 16, 110);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(119, 124, 120);
      doc.setFontSize(7.5);
      doc.text("Consultation and treatment revenue in INR", 16, 116);
      doc.setDrawColor(232, 227, 219);
      [0, 1, 2].forEach((line) => doc.line(26, 128 + line * 13, 188, 128 + line * 13));
      const maxRevenue = 600000;
      REVENUE_DATA.forEach((entry, index) => {
        const x = 31 + index * 26;
        const consultationHeight = (entry.Consultation / maxRevenue) * 39;
        const treatmentHeight = (entry.Treatment / maxRevenue) * 39;
        const baseY = 165;
        doc.setFillColor(183, 142, 77);
        doc.roundedRect(x, baseY - consultationHeight, 6, consultationHeight, 1, 1, "F");
        doc.setFillColor(29, 83, 72);
        doc.roundedRect(x + 7, baseY - treatmentHeight, 6, treatmentHeight, 1, 1, "F");
        doc.setTextColor(116, 121, 117);
        doc.setFontSize(6.5);
        doc.text(entry.month, x + 6.5, 171, { align: "center" });
      });
      doc.setFillColor(183, 142, 77);
      doc.circle(151, 112.5, 1.3, "F");
      doc.setTextColor(104, 109, 105);
      doc.text("Consultation", 155, 114);
      doc.setFillColor(29, 83, 72);
      doc.circle(174, 112.5, 1.3, "F");
      doc.text("Treatment", 178, 114);

      doc.setFillColor(248, 246, 241);
      doc.roundedRect(16, 181, 178, 50, 3, 3, "F");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(36, 41, 38);
      doc.setFontSize(11);
      doc.text("December highlights", 22, 192);
      const highlights = [
        ["Treatment revenue", `INR ${december.Treatment.toLocaleString("en-IN")}`],
        ["Consultation revenue", `INR ${december.Consultation.toLocaleString("en-IN")}`],
        ["Total appointment flow", `${completedVisits + pendingVisits} visits`],
        ["Completion rate", `${Math.round((completedVisits / (completedVisits + pendingVisits)) * 100)}%`]
      ];
      highlights.forEach(([label, value], index) => {
        const y = 202 + index * 7;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(105, 111, 107);
        doc.setFontSize(7.5);
        doc.text(label, 22, y);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(36, 41, 38);
        doc.text(value, 188, y, { align: "right" });
      });

      doc.setFillColor(24, 28, 26);
      doc.roundedRect(16, 241, 178, 27, 3, 3, "F");
      doc.setTextColor(224, 193, 133);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text("LEADERSHIP NOTE", 22, 250);
      doc.setTextColor(242, 239, 232);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text("Treatment revenue continues to lead growth. Prioritise overdue follow-ups", 22, 257);
      doc.text("and maintain consistent review documentation across both branches.", 22, 262);

      doc.setDrawColor(225, 219, 208);
      doc.line(16, 276, 194, 276);
      doc.setTextColor(133, 137, 133);
      doc.setFontSize(6.5);
      doc.text("Genesis Hair & Skin  |  Clinical Intelligence Suite", 16, 282);
      doc.text("Sample report - aggregate demo data", 194, 282, { align: "right" });
      return doc.output("blob");
    }

    function StatusPill({ status }) {
      const map = {
        "Completed": "bg-success-container text-on-success-container",
        "Paid": "bg-success-container text-on-success-container",
        "Active": "bg-success-container text-on-success-container",
        "Confirmed": "bg-light-secondary-container text-light-on-secondary-container",
        "Checked In": "bg-info-container text-on-info-container",
        "In Consultation": "bg-info-container text-on-info-container",
        "In Progress": "bg-info-container text-on-info-container",
        "Scheduled": "bg-light-surface-container-high text-light-on-surface",
        "New": "bg-light-tertiary-container text-light-on-tertiary-container",
        "Pending": "bg-warning-container text-on-warning-container",
        "Partial": "bg-warning-container text-on-warning-container",
        "Due Today": "bg-warning-container text-on-warning-container",
        "Follow-up Due": "bg-warning-container text-on-warning-container",
        "Overdue": "bg-light-error-container text-light-on-error-container",
        "Missed Appointment": "bg-light-error-container text-light-on-error-container"
      };
      return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-md whitespace-nowrap shadow-sm ${map[status] || "bg-light-surface-container text-light-on-surface-variant"}`}>{status}</span>;
    }

    const AUTH_SESSION_KEY = "genesis_demo_session";

    function readAuthSession() {
      try {
        const saved = window.sessionStorage.getItem(AUTH_SESSION_KEY) || window.localStorage.getItem(AUTH_SESSION_KEY);
        return saved ? JSON.parse(saved) : null;
      } catch {
        return null;
      }
    }

    function App() {
      const [session, setSession] = useState(readAuthSession);

      const handleLogin = (profile, remember) => {
        try {
          const storage = remember ? window.localStorage : window.sessionStorage;
          const otherStorage = remember ? window.sessionStorage : window.localStorage;
          storage.setItem(AUTH_SESSION_KEY, JSON.stringify(profile));
          otherStorage.removeItem(AUTH_SESSION_KEY);
        } catch {}
        setSession(profile);
      };

      const handleLogout = () => {
        try {
          window.localStorage.removeItem(AUTH_SESSION_KEY);
          window.sessionStorage.removeItem(AUTH_SESSION_KEY);
        } catch {}
        setSession(null);
      };

      if (!session) return <LoginPage onLogin={handleLogin} />;
      return <ClinicApp session={session} onLogout={handleLogout} />;
    }

    // ==================== AUTHENTICATED CLINIC WORKSPACE ====================
    function ClinicApp({ session, onLogout }) {
      const [activePage, setActivePage] = useState("overview");
      const [subView, setSubView] = useState("default");
      const [openMenus, setOpenMenus] = useState({
        clinical: true,
        appointments: false,
        patients: false,
        care: false,
        followups: false,
        learning: true,
        practice: false
      });
      const [mobileNavOpen, setMobileNavOpen] = useState(false);
      const [branchFilter, setBranchFilter] = useState("All Branches");
      const [globalSearch, setGlobalSearch] = useState("");
      const [toast, setToast] = useState("");

      const [patients, setPatients] = useState(() => safeStorage.get("genesis_glossy_patients", INITIAL_PATIENTS));
      const [doctors] = useState(INITIAL_DOCTORS);
      const [appointments, setAppointments] = useState(() => safeStorage.get("genesis_glossy_apts", INITIAL_APPOINTMENTS));
      const [followUps, setFollowUps] = useState(() => safeStorage.get("genesis_glossy_fu", INITIAL_FOLLOWUPS));
      const [treatments, setTreatments] = useState(() => safeStorage.get("genesis_glossy_tp", INITIAL_TREATMENTS));
      const [invoices, setInvoices] = useState(() => safeStorage.get("genesis_glossy_inv", INITIAL_INVOICES));

      const [selectedPatientId, setSelectedPatientId] = useState(null);
      const [showBookModal, setShowBookModal] = useState(false);
      const [showAddPatientModal, setShowAddPatientModal] = useState(false);

      useEffect(() => safeStorage.set("genesis_glossy_patients", patients), [patients]);
      useEffect(() => safeStorage.set("genesis_glossy_apts", appointments), [appointments]);
      useEffect(() => safeStorage.set("genesis_glossy_fu", followUps), [followUps]);
      useEffect(() => safeStorage.set("genesis_glossy_tp", treatments), [treatments]);
      useEffect(() => safeStorage.set("genesis_glossy_inv", invoices), [invoices]);

      const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 3000);
      };

      const toggleGroup = (key) => setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
      const getPatient = (id) => patients.find((p) => p.id === id) || { name: "Unknown", phone: "", id };
      const getDoctor = (id) => doctors.find((d) => d.id === id) || doctors[0];

      // Hierarchical Menu & Sub-menu Structure
      const menuGroups = [
        {
          key: "clinical",
          title: "Clinical Desk",
          items: [
            { id: "overview", label: "Overview", icon: "layout-dashboard" },
            {
              id: "appointments",
              label: "Appointments",
              icon: "calendar-clock",
              badge: appointments.filter(a => a.date === "2026-12-13").length,
              subMenuKey: "appointments",
              subItems: [
                { id: "appointments", sub: "all", label: "All Appointments" },
                { id: "appointments", sub: "day", label: "Today's Suite Queue" },
                { id: "calendar", sub: "month", label: "Clinic Calendar" }
              ]
            },
            {
              id: "patients",
              label: "Patients",
              icon: "users",
              subMenuKey: "patients",
              subItems: [
                { id: "patients", sub: "directory", label: "Patient Directory" },
                { id: "patients", sub: "register", label: "Register New Patient", action: () => setShowAddPatientModal(true) }
              ]
            },
            { id: "doctors", label: "Doctors & Suites", icon: "stethoscope" }
          ]
        },
        {
          key: "care",
          title: "Care & Continuity",
          items: [
            { id: "prescriptions", label: "Digital Prescriptions", icon: "file-text" },
            { id: "treatments", label: "Treatment Plans", icon: "sparkles" },
            {
              id: "followups",
              label: "Follow-ups",
              icon: "repeat",
              badge: followUps.filter(f => f.status === "Due Today" || f.status === "Overdue").length,
              subMenuKey: "followups",
              subItems: [
                { id: "followups", sub: "queue", label: "Smart Follow-up Queue" },
                { id: "reminders", sub: "meds", label: "Medicine Reminders" },
                { id: "communications", sub: "comms", label: "WhatsApp / SMS Centre" }
              ]
            }
          ]
        },
        {
          key: "learning",
          title: "Learning & Support",
          items: [
            { id: "ai-tutor", label: "AI Tutor", icon: "graduation-cap", badge: "New" }
          ]
        },
        {
          key: "practice",
          title: "Practice & Admin",
          items: [
            { id: "billing", label: "Billing & Payments", icon: "indian-rupee" },
            { id: "analytics", label: "Reports & Analytics", icon: "bar-chart-3" },
            { id: "settings", label: "Settings & Roles", icon: "settings" },
            { id: "portal", label: "Patient Portal Preview", icon: "smartphone" }
          ]
        }
      ];

      return (
        <div className="app-shell min-h-screen flex text-light-on-surface">
          {mobileNavOpen && <div className="fixed inset-0 bg-[#171917]/60 backdrop-blur-sm z-30 lg:hidden" onClick={() => setMobileNavOpen(false)} />}

          {/* Premium clinic navigation */}
          <aside className={`premium-sidebar fixed lg:sticky top-0 left-0 z-40 w-[288px] min-h-screen max-h-screen flex flex-col glossy-sidebar transition-transform duration-surface-enter no-print ${mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
            <div className="brand-panel h-24 px-gutter-lg flex items-center justify-between shrink-0">
              <div className="brand-panel__logo">
                <img src={IMG1} alt="Genesis Hair &amp; Skin" className="h-9 w-auto object-contain" />
                <span>Clinical Intelligence Suite</span>
              </div>
              <button type="button" onClick={() => setMobileNavOpen(false)} className="lg:hidden p-2 rounded-full text-white/70 hover:bg-white/10 hover:text-white" aria-label="Close navigation">
                <Icon name="x" className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3.5 py-gutter-md flex flex-col gap-3" aria-label="Clinic Navigation">
              {menuGroups.map((group) => (
                <div key={group.key} className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.key)}
                    className="flex items-center justify-between px-2.5 py-1.5 text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary"
                  >
                    <span>{group.title}</span>
                    <Icon name={openMenus[group.key] ? "chevron-down" : "chevron-right"} className="w-3.5 h-3.5" />
                  </button>

                  {openMenus[group.key] && (
                    <div className="flex flex-col gap-1">
                      {group.items.map((item) => {
                        const isActive = activePage === item.id;
                        const hasSub = Boolean(item.subItems);
                        const subOpen = hasSub && openMenus[item.subMenuKey];

                        return (
                          <div key={item.id} className="flex flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                if (hasSub) toggleGroup(item.subMenuKey);
                                setActivePage(item.id);
                                setSubView("default");
                                setMobileNavOpen(false);
                                if (item.id !== "patients") setSelectedPatientId(null);
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-left transition-all ${
                                isActive ? "glossy-active-nav font-bold" : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface"
                              }`}
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <Icon name={item.icon} className="w-4 h-4" />
                                <span className="text-body-md truncate">{item.label}</span>
                              </span>
                              <span className="flex items-center gap-1.5 shrink-0">
                                {item.badge ? (
                                  <span className={`px-2 py-0.5 rounded-full text-label-sm tabular-nums ${isActive ? "bg-light-surface-container-lowest/20 text-light-on-primary" : "bg-light-surface-container text-light-on-surface-variant"}`}>
                                    {item.badge}
                                  </span>
                                ) : null}
                                {hasSub && <Icon name={subOpen ? "chevron-down" : "chevron-right"} className="w-3.5 h-3.5 opacity-80" />}
                              </span>
                            </button>

                            {hasSub && subOpen && (
                              <div className="ml-5 pl-3 border-l border-light-outline-variant flex flex-col gap-1 my-0.5">
                                {item.subItems.map((sub) => {
                                  const subActive = activePage === sub.id && subView === sub.sub;
                                  return (
                                    <button
                                      key={sub.label}
                                      type="button"
                                      onClick={() => {
                                        if (sub.action) {
                                          sub.action();
                                        } else {
                                          setActivePage(sub.id);
                                          setSubView(sub.sub);
                                          setMobileNavOpen(false);
                                        }
                                      }}
                                      className={`w-full text-left px-3 py-1.5 rounded text-body-sm transition-colors ${
                                        subActive ? "glossy-sub-active" : "text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low/70"
                                      }`}
                                    >
                                      {sub.label}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Signed-in profile */}
            <div className="sidebar-profile shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={session.name || "Dr. Raj Mishra"} src={doctors[0]?.image} className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20" />
                <div className="min-w-0 flex-1">
                  <div className="text-label-md text-white truncate">{session.name}</div>
                  <div className="text-body-sm text-white/55 truncate">{session.role}</div>
                </div>
                <button type="button" onClick={onLogout} className="sidebar-logout" aria-label="Sign out" title="Sign out">
                  <Icon name="log-out" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 flex flex-col min-w-0">
            <header className="premium-topbar sticky top-0 z-20 h-20 px-gutter-lg lg:px-gutter-xl flex items-center justify-between gap-4 no-print">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <button type="button" onClick={() => setMobileNavOpen(true)} className="lg:hidden p-2 rounded-md glossy-btn-secondary border border-light-outline-variant" aria-label="Open menu">
                  <Icon name="menu" className="w-5 h-5" />
                </button>
                <div className="relative flex-1 max-w-md hidden sm:block">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none">
                    <Icon name="search" className="w-4 h-4" />
                  </span>
                  <input
                    type="search"
                    value={globalSearch}
                    onChange={(e) => { setGlobalSearch(e.target.value); if (e.target.value.trim() && activePage === "overview") setActivePage("patients"); }}
                    placeholder="Search patients, PT-ID, or +91 mobile..."
                    className="w-full pl-10 pr-4 py-2 rounded-full border-light-outline-variant bg-light-surface-container-low/80 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <select
                  aria-label="Select clinic branch"
                  value={branchFilter}
                  onChange={(e) => setBranchFilter(e.target.value)}
                  className="rounded-full border-light-outline-variant glossy-btn-secondary text-body-sm text-light-on-surface py-2 pl-3.5 pr-8 hidden md:block"
                >
                  <option>All Branches</option>
                  <option>Patia, Bhubaneswar</option>
                  <option>Budharaja, Sambalpur</option>
                </select>

                <button type="button" onClick={() => setActivePage("ai-tutor")} className="hidden xl:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant glossy-btn-secondary text-label-md text-light-on-surface">
                  <Icon name="graduation-cap" className="w-4 h-4 text-light-tertiary" />
                  <span>Ask AI Tutor</span>
                </button>

                <button type="button" onClick={() => setShowBookModal(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glossy-btn-primary text-label-md">
                  <Icon name="plus" className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </header>

            <main className="premium-main flex-1 p-gutter-lg lg:p-gutter-xl max-w-[1480px] w-full mx-auto">
              {activePage === "overview" && (
                <GlossyOverview
                  userName={session.name}
                  patients={patients}
                  doctors={doctors}
                  appointments={appointments}
                  setAppointments={setAppointments}
                  followUps={followUps}
                  invoices={invoices}
                  getPatient={getPatient}
                  getDoctor={getDoctor}
                  onNavigate={setActivePage}
                  onOpenPatient={(id) => { setSelectedPatientId(id); setActivePage("patients"); }}
                  onAddPatient={() => setShowAddPatientModal(true)}
                  showToast={showToast}
                />
              )}
              {activePage === "appointments" && (
                <SimpleAppointments appointments={appointments} setAppointments={setAppointments} getPatient={getPatient} getDoctor={getDoctor} onBook={() => setShowBookModal(true)} showToast={showToast} />
              )}
              {activePage === "calendar" && (
                <SimpleCalendar appointments={appointments} getPatient={getPatient} getDoctor={getDoctor} onBook={() => setShowBookModal(true)} />
              )}
              {activePage === "patients" && (
                <SimplePatients patients={patients} selectedPatientId={selectedPatientId} setSelectedPatientId={setSelectedPatientId} globalSearch={globalSearch} getDoctor={getDoctor} onAddPatient={() => setShowAddPatientModal(true)} />
              )}
              {activePage === "doctors" && (
                <SimpleDoctors doctors={doctors} appointments={appointments} patients={patients} />
              )}
              {activePage === "prescriptions" && (
                <SimplePrescriptions patients={patients} doctors={doctors} getPatient={getPatient} getDoctor={getDoctor} showToast={showToast} />
              )}
              {activePage === "treatments" && (
                <SimpleTreatments treatments={treatments} setTreatments={setTreatments} getPatient={getPatient} getDoctor={getDoctor} showToast={showToast} />
              )}
              {activePage === "followups" && (
                <SimpleFollowUps followUps={followUps} setFollowUps={setFollowUps} getPatient={getPatient} getDoctor={getDoctor} showToast={showToast} />
              )}
              {(activePage === "reminders" || activePage === "communications") && (
                <SimpleComms patients={patients} getPatient={getPatient} showToast={showToast} />
              )}
              {activePage === "billing" && (
                <SimpleBilling invoices={invoices} setInvoices={setInvoices} getPatient={getPatient} showToast={showToast} />
              )}
              {activePage === "analytics" && (
                <SimpleAnalytics showToast={showToast} />
              )}
              {activePage === "settings" && (
                <SimpleSettings showToast={showToast} />
              )}
              {activePage === "ai-tutor" && (
                <AITutor />
              )}
              {activePage === "portal" && (
                <SimplePortal patients={patients} appointments={appointments} treatments={treatments} getDoctor={getDoctor} />
              )}
            </main>
          </div>

          {showBookModal && (
            <BookModal patients={patients} doctors={doctors} appointments={appointments} onClose={() => setShowBookModal(false)} onSave={(a) => { setAppointments([a, ...appointments]); setShowBookModal(false); showToast("Appointment booked."); }} />
          )}
          {showAddPatientModal && (
            <AddPatientModal doctors={doctors} onClose={() => setShowAddPatientModal(false)} onSave={(p) => { setPatients([p, ...patients]); setShowAddPatientModal(false); showToast(`Registered ${p.name}.`); }} />
          )}

          {toast && (
            <div className="fixed bottom-6 right-6 z-50 glossy-btn-primary px-4 py-3 rounded-lg flex items-center gap-2.5 text-body-md no-print">
              <Icon name="check-circle-2" className="w-4 h-4" />
              <span>{toast}</span>
            </div>
          )}
        </div>
      );
    }

    // ==================== GLOSSY GRADIENT OVERVIEW ====================
    function GlossyOverview({ userName, patients, doctors, appointments, setAppointments, followUps, invoices, getPatient, getDoctor, onNavigate, onOpenPatient, onAddPatient, showToast }) {
      const [queueFilter, setQueueFilter] = useState("All");
      const todayApts = appointments.filter((a) => a.date === "2026-12-13");
      const visibleQueue = todayApts.filter((a) => queueFilter === "All" || (queueFilter === "Active" ? a.status !== "Completed" : a.status === "Completed"));
      const dueFollowUps = followUps.filter((f) => f.status === "Due Today" || f.status === "Overdue");

      const advanceStatus = (apt) => {
        const order = ["Scheduled", "Confirmed", "Checked In", "In Consultation", "Completed"];
        const next = order[Math.min(order.length - 1, order.indexOf(apt.status) + 1)];
        setAppointments(appointments.map((a) => a.id === apt.id ? { ...a, status: next } : a));
        showToast(`${getPatient(apt.patientId).name} moved to ${next}.`);
      };

      return (
        <div className="flex flex-col gap-gutter-xl">
          {/* Asymmetrical Row 1: Glossy Botanical Hero + Specialist Suites */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-stretch">
            <section className="xl:col-span-8 glossy-hero rounded-lg p-gutter-xl text-light-on-primary flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-4 max-w-xl relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surface-container-lowest/15 border border-light-surface-container-lowest/25 text-label-md w-fit">
                  <span>Sunday, 13 Dec 2026</span>
                  <span>·</span>
                  <span>Genesis Hair &amp; Skin</span>
                </div>
                <h1 className="font-headline text-display-lg text-light-on-primary text-balance">
                  Welcome back, {userName}
                </h1>
                <p className="text-body-lg text-light-on-primary/90 text-pretty">
                  {todayApts.length} consultations are scheduled today across Patia and Budharaja suites, with {dueFollowUps.length} patient follow-ups ready for outreach.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button type="button" onClick={onAddPatient} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glossy-btn-secondary text-light-on-surface text-label-md">
                    <Icon name="user-plus" className="w-4 h-4 text-light-primary" />
                    <span>Register Patient</span>
                  </button>
                  <button type="button" onClick={() => onNavigate("prescriptions")} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/10 border border-light-surface-container-lowest/20 text-light-on-primary text-label-md hover:bg-light-surface-container-lowest/20">
                    <Icon name="file-text" className="w-4 h-4" />
                    <span>Write Digital Rx</span>
                  </button>
                  <button type="button" onClick={() => onNavigate("ai-tutor")} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#c9a96b]/15 border border-[#ddc28c]/35 text-[#f7e8c9] text-label-md hover:bg-[#c9a96b]/25">
                    <Icon name="graduation-cap" className="w-4 h-4" />
                    <span>Open AI Tutor</span>
                  </button>
                </div>
              </div>
              <div className="hero-care-card w-full md:w-60 min-h-48 shrink-0 relative z-10">
                <div className="hero-care-card__top">
                  <span><Icon name="sparkles" className="w-3.5 h-3.5" /> Live clinic</span>
                  <small>On schedule</small>
                </div>
                <div className="hero-care-card__metric">
                  <strong>{todayApts.length}</strong>
                  <span>visits scheduled</span>
                </div>
                <div className="hero-care-card__divider" />
                <div className="hero-care-card__footer">
                  <span><i className="bg-[#98d4b4]" />{todayApts.filter((a) => a.status === "Completed").length} completed</span>
                  <span><i className="bg-[#e1c27f]" />{dueFollowUps.length} follow-ups</span>
                </div>
              </div>
            </section>

            <section className="xl:col-span-4 glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-on-surface">Specialist Suites</h2>
                <button type="button" onClick={() => onNavigate("doctors")} className="text-label-md text-light-primary hover:underline">Manage</button>
              </div>
              <div className="flex flex-col gap-2.5">
                {doctors.map((d) => (
                  <div key={d.id} className="flex items-center justify-between gap-3 p-2.5 rounded-md bg-light-surface-container-low/80 border border-light-outline-variant/70">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar name={d.name} src={d.image} className="w-10 h-10 rounded-full object-cover border border-light-outline-variant shrink-0" />
                      <div className="min-w-0">
                        <div className="text-label-md text-light-on-surface truncate">{d.name}</div>
                        <div className="text-body-sm text-light-on-surface-variant truncate">{d.room}</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full glossy-btn-secondary border border-light-outline-variant text-label-sm text-light-primary whitespace-nowrap shrink-0">
                      {d.liveStatus}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Asymmetrical Row 2: 7-col Consultation Queue + 5-col Glossy KPIs & Chart */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
            <section className="xl:col-span-7 glossy-card border border-light-outline-variant/80 rounded-lg overflow-hidden">
              <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant/70 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">Today's Consultation Queue</h2>
                  <p className="text-body-sm text-light-on-surface-variant">Select any patient for dossier or advance visit status</p>
                </div>
                <div className="inline-flex rounded-full bg-light-surface-container-low p-1 border border-light-outline-variant/70">
                  {["All", "Active", "Completed"].map((t) => (
                    <button key={t} type="button" onClick={() => setQueueFilter(t)} className={`px-3.5 py-1 rounded-full text-label-sm transition-all ${queueFilter === t ? "glossy-active-nav" : "text-light-on-surface-variant"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divide-y divide-light-outline-variant/60">
                {visibleQueue.map((apt) => {
                  const pt = getPatient(apt.patientId);
                  const doc = getDoctor(apt.doctorId);
                  return (
                    <div key={apt.id} className="px-gutter-lg py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-light-surface-container-low/50 transition-colors">
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-mono text-mono-sm px-2.5 py-1.5 rounded glossy-btn-secondary border border-light-outline-variant text-light-primary tabular-nums shrink-0">{apt.time}</span>
                        <div className="min-w-0">
                          <button type="button" onClick={() => onOpenPatient(pt.id)} className="text-title-md text-light-on-surface hover:text-light-primary text-left truncate block">{pt.name}</button>
                          <div className="text-body-sm text-light-on-surface-variant truncate">{apt.treatment} · {doc.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <StatusPill status={apt.status} />
                        {apt.status !== "Completed" && (
                          <button type="button" onClick={() => advanceStatus(apt)} className="px-3.5 py-1 rounded-full glossy-btn-secondary border border-light-outline-variant text-label-sm text-light-primary">
                            Advance
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="xl:col-span-5 flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-2 gap-gutter-md">
                {[
                  { label: "Total Patients", value: patients.length, sub: "+4 this week", icon: "users", nav: "patients" },
                  { label: "Today's Visits", value: todayApts.length, sub: `${todayApts.filter(a=>a.status==="Completed").length} completed`, icon: "calendar-check", nav: "appointments" },
                  { label: "Follow-ups Due", value: dueFollowUps.length, sub: "Ready for outreach", icon: "repeat", nav: "followups" },
                  { label: "Dec Revenue", value: "₹5,70,000", sub: "+14.2% vs Nov", icon: "indian-rupee", nav: "billing" }
                ].map((m) => (
                  <button key={m.label} type="button" onClick={() => onNavigate(m.nav)} className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-md text-left hover:border-light-primary transition-all flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <span className="text-label-md text-light-on-surface-variant min-w-0">{m.label}</span>
                      <span className="w-8 h-8 rounded-full glossy-icon-badge text-light-primary flex items-center justify-center shrink-0">
                        <Icon name={m.icon} className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="font-headline text-headline-md text-light-on-surface tabular-nums">{m.value}</div>
                    <div className="text-body-sm text-light-on-surface-variant">{m.sub}</div>
                  </button>
                ))}
              </div>

              <section className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg">
                <div className="mb-3">
                  <h2 className="font-headline text-headline-md text-light-on-surface">Weekly Appointment Flow</h2>
                  <p className="text-body-sm text-light-on-surface-variant">Completed vs pending consultations</p>
                </div>
                <div className="h-52 w-full">
                  {ResponsiveContainer && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={WEEKLY_STATS}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8E5" vertical={false} />
                        <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#444D4A" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 12, fill: "#444D4A" }} axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                        <Bar dataKey="Completed" fill="#0D443E" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Pending" fill="#81542B" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      );
    }

    // ==================== SECONDARY VIEWS ====================
    function SimpleAppointments({ appointments, setAppointments, getPatient, getDoctor, onBook, showToast }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between"><h1 className="font-headline text-headline-lg">Appointments</h1><button type="button" onClick={onBook} className="px-4 py-2 rounded-full glossy-btn-primary text-label-md">+ Book Appointment</button></div>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant"><tr><th className="px-gutter-md py-3 text-label-md">Time</th><th className="px-gutter-md py-3 text-label-md">Patient</th><th className="px-gutter-md py-3 text-label-md">Doctor</th><th className="px-gutter-md py-3 text-label-md">Treatment</th><th className="px-gutter-md py-3 text-label-md">Status</th></tr></thead>
              <tbody className="divide-y divide-light-outline-variant/60">
                {appointments.map(a => (
                  <tr key={a.id}><td className="px-gutter-md py-3 font-mono text-mono-sm">{a.date} · {a.time}</td><td className="px-gutter-md py-3 font-bold">{getPatient(a.patientId).name}</td><td className="px-gutter-md py-3 text-body-sm">{getDoctor(a.doctorId).name}</td><td className="px-gutter-md py-3 text-body-sm">{a.treatment}</td><td className="px-gutter-md py-3"><select value={a.status} onChange={(e) => { setAppointments(appointments.map(x => x.id === a.id ? { ...x, status: e.target.value } : x)); showToast("Status updated."); }} className="rounded-full border-light-outline-variant text-body-sm py-1">{["Scheduled", "Confirmed", "Checked In", "In Consultation", "Completed", "Cancelled"].map(s => <option key={s}>{s}</option>)}</select></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    function SimpleCalendar({ appointments, getPatient, getDoctor, onBook }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between"><h1 className="font-headline text-headline-lg">Clinic Calendar — December 2026</h1><button type="button" onClick={onBook} className="px-4 py-2 rounded-full glossy-btn-primary text-label-md">+ Book Slot</button></div>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col gap-3">
            {appointments.map(a => <div key={a.id} className="p-3 rounded-md bg-light-surface-container-low flex justify-between items-center"><span><strong className="font-mono">{a.date} {a.time}</strong> — {getPatient(a.patientId).name} ({a.treatment}) · {getDoctor(a.doctorId).name}</span><StatusPill status={a.status} /></div>)}
          </div>
        </div>
      );
    }

    function SimplePatients({ patients, selectedPatientId, setSelectedPatientId, globalSearch, getDoctor, onAddPatient }) {
      const pt = patients.find(p => p.id === selectedPatientId);
      const filtered = patients.filter(p => !globalSearch || p.name.toLowerCase().includes(globalSearch.toLowerCase()) || p.id.toLowerCase().includes(globalSearch.toLowerCase()));
      if (pt) {
        return (
          <div className="flex flex-col gap-gutter-lg">
            <button type="button" onClick={() => setSelectedPatientId(null)} className="text-label-lg text-light-primary hover:underline w-fit">← Back to Directory</button>
            <div className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-xl">
              <h1 className="font-headline text-headline-lg">{pt.name} ({pt.id})</h1>
              <p className="text-body-md text-light-on-surface-variant mt-1">{pt.age}y · {pt.gender} · {pt.phone} · Assigned: {getDoctor(pt.doctorId).name}</p>
              <p className="text-body-md mt-4">{pt.notes}</p>
            </div>
          </div>
        );
      }
      return (
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between"><h1 className="font-headline text-headline-lg">Patient Directory ({filtered.length})</h1><button type="button" onClick={onAddPatient} className="px-4 py-2 rounded-full glossy-btn-primary text-label-md">+ Add Patient</button></div>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant"><tr><th className="px-gutter-md py-3 text-label-md">ID</th><th className="px-gutter-md py-3 text-label-md">Patient</th><th className="px-gutter-md py-3 text-label-md">Doctor</th><th className="px-gutter-md py-3 text-label-md">Status</th></tr></thead>
              <tbody className="divide-y divide-light-outline-variant/60">
                {filtered.map(p => <tr key={p.id} onClick={() => setSelectedPatientId(p.id)} className="hover:bg-light-surface-container-low/50 cursor-pointer"><td className="px-gutter-md py-3 font-mono text-mono-sm">{p.id}</td><td className="px-gutter-md py-3 font-bold text-light-primary">{p.name}</td><td className="px-gutter-md py-3 text-body-sm">{getDoctor(p.doctorId).name}</td><td className="px-gutter-md py-3"><StatusPill status={p.status} /></td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    function SimpleDoctors({ doctors, appointments, patients }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-headline-lg">Doctors &amp; Specialist Suites</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {doctors.map(d => (
              <div key={d.id} className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex items-center gap-4">
                <Avatar name={d.name} src={d.image} className="w-20 h-20 rounded-lg object-cover border border-light-outline-variant shrink-0" />
                <div>
                  <h2 className="font-headline text-headline-md">{d.name}</h2>
                  <div className="text-body-sm font-bold text-light-primary">{d.qualifications}</div>
                  <div className="text-body-sm text-light-on-surface-variant">{d.specialisation} · {d.branch}</div>
                  <div className="text-body-sm text-light-on-surface-variant mt-1">{patients.filter(p => p.doctorId === d.id).length} Patients · {appointments.filter(a => a.doctorId === d.id).length} Visits</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    function SimplePrescriptions({ patients, doctors, getPatient, getDoctor, showToast }) {
      const [patientId, setPatientId] = useState(patients[0].id);
      const [doctorId, setDoctorId] = useState(doctors[0].id);
      const [diagnosis, setDiagnosis] = useState("Androgenetic Alopecia Grade II");
      const [meds, setMeds] = useState([MEDICINE_CATALOG[0]]);
      const pt = getPatient(patientId);
      const doc = getDoctor(doctorId);
      return (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
          <div className="xl:col-span-6 glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col gap-4 no-print">
            <h1 className="font-headline text-headline-lg">Digital Prescription</h1>
            <select value={patientId} onChange={(e) => setPatientId(e.target.value)} className="rounded border-light-outline-variant">{patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
            <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="rounded border-light-outline-variant">{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
            <input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} className="rounded border-light-outline-variant" />
            <div className="flex flex-wrap gap-2">{MEDICINE_CATALOG.map(m => <button key={m.name} type="button" onClick={() => setMeds([...meds, m])} className="px-3 py-1 rounded-full glossy-btn-secondary border border-light-outline-variant text-body-sm">+ {m.name}</button>)}</div>
            <div className="flex gap-2"><button type="button" onClick={() => showToast("Prescription saved.")} className="px-4 py-2 rounded-full glossy-btn-primary text-label-md">Save Rx</button><button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-full glossy-btn-secondary border border-light-outline-variant text-label-md">Print</button></div>
          </div>
          <div className="xl:col-span-6 glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-xl flex flex-col gap-4">
            <div className="border-b-2 border-light-primary pb-3 flex justify-between items-center"><img src={IMG1} alt="Genesis Hair &amp; Skin" className="h-9 w-auto" /><div className="text-right text-body-sm"><strong>{doc.name}</strong><div>{doc.qualifications}</div></div></div>
            <div className="text-body-sm"><strong>Patient:</strong> {pt.name} ({pt.id}) · <strong>Diagnosis:</strong> {diagnosis}</div>
            {meds.map((m, i) => <div key={i} className="py-2 border-b border-light-outline-variant/60 text-body-sm"><strong>{m.name}</strong> ({m.strength}) — {m.defaultFreq}, {m.defaultDuration}</div>)}
          </div>
        </div>
      );
    }

    function SimpleTreatments({ treatments, setTreatments, getPatient, getDoctor, showToast }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-headline-lg">Treatment Plans</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {treatments.map(t => (
              <div key={t.id} className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col gap-3">
                <div className="flex justify-between"><div><span className="text-label-sm text-light-primary uppercase">{t.category}</span><h2 className="font-headline text-headline-md">{t.name}</h2><div className="text-body-sm text-light-on-surface-variant">{getPatient(t.patientId).name} · {getDoctor(t.doctorId).name}</div></div><StatusPill status={t.status} /></div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden"><div className="h-full bg-light-primary" style={{ width: `${(t.done/t.total)*100}%` }} /></div>
                <div className="flex justify-between items-center text-body-sm"><span>{t.done} / {t.total} sessions</span><button type="button" onClick={() => { setTreatments(treatments.map(x => x.id === t.id ? { ...x, done: Math.min(x.total, x.done + 1) } : x)); showToast("Session logged."); }} className="px-3 py-1 rounded-full glossy-btn-secondary border border-light-outline-variant text-label-sm">Log Session +1</button></div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    function SimpleFollowUps({ followUps, setFollowUps, getPatient, getDoctor, showToast }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-headline-lg">Smart Follow-up Management</h1>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant"><tr><th className="px-gutter-md py-3 text-label-md">Patient</th><th className="px-gutter-md py-3 text-label-md">Reason</th><th className="px-gutter-md py-3 text-label-md">Due</th><th className="px-gutter-md py-3 text-label-md">Status</th><th className="px-gutter-md py-3 text-label-md">Action</th></tr></thead>
              <tbody className="divide-y divide-light-outline-variant/60">
                {followUps.map(f => <tr key={f.id}><td className="px-gutter-md py-3 font-bold">{getPatient(f.patientId).name}</td><td className="px-gutter-md py-3 text-body-sm">{f.reason}</td><td className="px-gutter-md py-3 font-mono text-mono-sm">{f.dueDate}</td><td className="px-gutter-md py-3"><StatusPill status={f.status} /></td><td className="px-gutter-md py-3"><button type="button" onClick={() => { setFollowUps(followUps.map(x => x.id === f.id ? { ...x, status: "Completed" } : x)); showToast("Marked done."); }} className="px-3 py-1 rounded-full glossy-btn-primary text-label-sm">Done</button></td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    function SimpleComms({ patients, getPatient, showToast }) {
      const [id, setId] = useState(patients[0].id);
      return (
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex justify-between items-center"><h1 className="font-headline text-headline-lg">Simulated Communication &amp; Medicine Reminders</h1><span className="px-3 py-1 rounded-full bg-warning-container text-on-warning-container text-label-md">Simulated Demo</span></div>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col gap-4">
            <select value={id} onChange={(e) => setId(e.target.value)} className="rounded border-light-outline-variant">{patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
            <p className="p-3 rounded bg-light-surface-container-low text-body-md">Hello {getPatient(id).name}, this is a friendly reminder from Genesis Hair &amp; Skin regarding your consultation with Dr. Raj Mishra.</p>
            <button type="button" onClick={() => showToast(`Simulated WhatsApp reminder sent to ${getPatient(id).name}.`)} className="w-fit px-4 py-2 rounded-full glossy-btn-primary text-label-md">Simulate Send</button>
          </div>
        </div>
      );
    }

    function SimpleBilling({ invoices, setInvoices, getPatient, showToast }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-headline-lg">Billing &amp; Payments (₹ INR)</h1>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant"><tr><th className="px-gutter-md py-3 text-label-md">Invoice</th><th className="px-gutter-md py-3 text-label-md">Patient</th><th className="px-gutter-md py-3 text-label-md">Total</th><th className="px-gutter-md py-3 text-label-md">Paid</th><th className="px-gutter-md py-3 text-label-md">Status</th><th className="px-gutter-md py-3 text-label-md">Action</th></tr></thead>
              <tbody className="divide-y divide-light-outline-variant/60">
                {invoices.map(i => <tr key={i.id}><td className="px-gutter-md py-3 font-mono text-mono-sm">{i.id}</td><td className="px-gutter-md py-3 font-bold">{getPatient(i.patientId).name}</td><td className="px-gutter-md py-3 tabular-nums">{formatINR(i.total)}</td><td className="px-gutter-md py-3 tabular-nums text-success">{formatINR(i.paid)}</td><td className="px-gutter-md py-3"><StatusPill status={i.status} /></td><td className="px-gutter-md py-3">{i.paid < i.total && <button type="button" onClick={() => { setInvoices(invoices.map(x => x.id === i.id ? { ...x, paid: x.total, status: "Paid" } : x)); showToast("Payment recorded."); }} className="px-3 py-1 rounded-full glossy-btn-primary text-label-sm">Record Payment</button>}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    function SimpleAnalytics({ showToast }) {
      const [pdfDownloadUrl, setPdfDownloadUrl] = useState("");
      const [pdfLoadFailed, setPdfLoadFailed] = useState(false);
      const completedVisits = WEEKLY_STATS.reduce((sum, day) => sum + day.Completed, 0);
      const pendingVisits = WEEKLY_STATS.reduce((sum, day) => sum + day.Pending, 0);
      const december = REVENUE_DATA.at(-1);
      const decemberRevenue = december.Consultation + december.Treatment;

      useEffect(() => {
        let active = true;
        let objectUrl = "";
        Promise.all([import("jspdf"), assetToDataUrl(IMG1)])
          .then(([{ jsPDF }, logoData]) => {
            const pdfBlob = createSamplePracticeReportPdf(jsPDF, logoData);
            objectUrl = URL.createObjectURL(pdfBlob);
            if (active) {
              setPdfDownloadUrl(objectUrl);
            } else {
              URL.revokeObjectURL(objectUrl);
            }
          })
          .catch(() => {
            if (active) setPdfLoadFailed(true);
          });
        return () => {
          active = false;
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
      }, []);

      const handleDownload = () => showToast("Sample PDF report downloaded.");

      const metrics = [
        { label: "Gross revenue", value: formatINR(decemberRevenue), detail: "+14.2% vs November", tone: "emerald" },
        { label: "Completed visits", value: completedVisits, detail: "Across six clinic days", tone: "ivory" },
        { label: "Completion rate", value: `${Math.round((completedVisits / (completedVisits + pendingVisits)) * 100)}%`, detail: `${pendingVisits} visits pending`, tone: "ivory" },
        { label: "Average revisit", value: "86%", detail: "+3.1% this quarter", tone: "gold" }
      ];

      return (
        <div className="reports-page">
          <header className="reports-header">
            <div>
              <p className="section-kicker">Practice intelligence</p>
              <h1>Reports &amp; Analytics</h1>
              <p>Track performance across both clinics and share a polished, aggregate leadership report.</p>
            </div>
            {pdfDownloadUrl ? (
              <a href={pdfDownloadUrl} download="Genesis-Practice-Report-December-2026.pdf" onClick={handleDownload} className="report-download-primary">
                <Icon name="download" className="w-4 h-4" />
                <span>Download sample PDF</span>
              </a>
            ) : (
              <button type="button" disabled className="report-download-primary">
                <Icon name="download" className="w-4 h-4" />
                <span>{pdfLoadFailed ? "PDF unavailable" : "Preparing PDF…"}</span>
              </button>
            )}
          </header>

          <section className="report-kpi-grid" aria-label="December practice summary">
            {metrics.map((metric) => (
              <article key={metric.label} className={`report-kpi report-kpi--${metric.tone}`}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.detail}</small>
              </article>
            ))}
          </section>

          <div className="reports-content-grid">
            <section className="report-chart-card glossy-card">
              <div className="report-card-heading">
                <div>
                  <p className="section-kicker">Revenue performance</p>
                  <h2>Six-month growth</h2>
                  <span>Consultation and treatment revenue</span>
                </div>
                <div className="report-chart-total">
                  <small>December total</small>
                  <strong>{formatINR(decemberRevenue)}</strong>
                </div>
              </div>
              <div className="report-chart-area">
                {ResponsiveContainer && (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA} margin={{ top: 14, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="treatmentReportFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#303936" stopOpacity={0.24} />
                          <stop offset="100%" stopColor="#303936" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="consultationReportFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#B58A48" stopOpacity={0.26} />
                          <stop offset="100%" stopColor="#B58A48" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 5" stroke="#E4DED4" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6E746F" }} axisLine={false} tickLine={false} />
                      <YAxis tickFormatter={v => `₹${v/1000}k`} tick={{ fontSize: 10, fill: "#8A8E89" }} axisLine={false} tickLine={false} width={52} />
                      <Tooltip formatter={v => formatINR(v)} contentStyle={{ borderRadius: 12, border: "1px solid #DED8CD", boxShadow: "0 12px 28px rgba(29, 34, 31, .1)" }} />
                      <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "12px" }} />
                      <Area type="monotone" dataKey="Treatment" stroke="#303936" strokeWidth={2.4} fill="url(#treatmentReportFill)" />
                      <Area type="monotone" dataKey="Consultation" stroke="#B58A48" strokeWidth={2.4} fill="url(#consultationReportFill)" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="report-insight-row">
                <span className="report-insight-icon"><Icon name="sparkles" className="w-4 h-4" /></span>
                <div>
                  <strong>Treatment revenue is leading growth</strong>
                  <p>December treatment revenue is 18.1% above October, while consultation income remains steady.</p>
                </div>
              </div>
            </section>

            <aside className="report-export-card">
              <div className="report-export-card__heading">
                <div>
                  <p className="section-kicker">Branded export</p>
                  <h2>Report preview</h2>
                </div>
                <span>PDF</span>
              </div>

              <div className="report-paper" aria-label="Sample PDF report preview">
                <div className="report-paper__header">
                  <img src={IMG1} alt="Genesis Hair & Skin" />
                  <div>
                    <strong>Practice performance</strong>
                    <small>December 2026 · Sample</small>
                  </div>
                </div>
                <div className="report-paper__rule" />
                <p className="report-paper__eyebrow">Leadership summary</p>
                <h3>A clear view of clinic performance.</h3>
                <div className="report-paper__metrics">
                  <div><span>Revenue</span><strong>₹5.70L</strong></div>
                  <div><span>Visits</span><strong>{completedVisits + pendingVisits}</strong></div>
                  <div><span>Revisit</span><strong>86%</strong></div>
                </div>
                <div className="report-paper__chart" aria-hidden="true">
                  {REVENUE_DATA.map((entry) => {
                    const total = entry.Consultation + entry.Treatment;
                    return (
                      <div key={entry.month} className="report-paper__bar-column">
                        <span style={{ height: `${Math.round((total / decemberRevenue) * 100)}%` }} />
                        <small>{entry.month}</small>
                      </div>
                    );
                  })}
                </div>
                <div className="report-paper__note">
                  <strong>Monthly note</strong>
                  <p>Growth is led by treatment revenue. Maintain follow-up consistency across both branches.</p>
                </div>
                <footer>Genesis Clinical Intelligence Suite · Aggregate demo data</footer>
              </div>

              {pdfDownloadUrl ? (
                <a href={pdfDownloadUrl} download="Genesis-Practice-Report-December-2026.pdf" onClick={handleDownload} className="report-export-download">
                  <span className="report-export-download__icon"><Icon name="download" className="w-4 h-4" /></span>
                  <span>
                    <strong>Download sample report</strong>
                    <small>Branded A4 PDF · aggregate demo data</small>
                  </span>
                </a>
              ) : (
                <button type="button" disabled className="report-export-download">
                  <span className="report-export-download__icon"><Icon name="download" className="w-4 h-4" /></span>
                  <span>
                    <strong>{pdfLoadFailed ? "PDF tools unavailable" : "Preparing sample report…"}</strong>
                    <small>Branded A4 PDF · aggregate demo data</small>
                  </span>
                </button>
              )}
              <p className="report-export-privacy">The sample contains no patient-identifiable information.</p>
            </aside>
          </div>
        </div>
      );
    }

    function SimpleSettings({ showToast }) {
      return (
        <div className="flex flex-col gap-gutter-lg">
          <h1 className="font-headline text-headline-lg">Clinic Settings &amp; Roles</h1>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-lg flex flex-col gap-3">
            <div className="text-title-md">Active Lead Physician: Dr. Raj Mishra (MD Dermatology, Founder &amp; CEO)</div>
            <div className="text-body-md text-light-on-surface-variant">Branches: Patia (Bhubaneswar) &amp; Budharaja (Sambalpur)</div>
            <button type="button" onClick={() => showToast("Clinic settings saved.")} className="w-fit px-4 py-2 rounded-full glossy-btn-primary text-label-md">Save Preferences</button>
          </div>
        </div>
      );
    }

    function SimplePortal({ patients, appointments, treatments, getDoctor }) {
      const [id, setId] = useState(patients[0].id);
      const pt = patients.find(p => p.id === id) || patients[0];
      return (
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex justify-between items-center"><h1 className="font-headline text-headline-lg">Patient Portal Preview (Simulated)</h1><select value={id} onChange={(e) => setId(e.target.value)} className="rounded-full border-light-outline-variant">{patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div className="glossy-card border border-light-outline-variant/80 rounded-lg p-gutter-xl">
            <h2 className="font-headline text-headline-md">Hello, {pt.name}</h2>
            <p className="text-body-md text-light-on-surface-variant mt-1">Primary Doctor: {getDoctor(pt.doctorId).name} · Next Follow-up: {pt.nextFollowUp}</p>
          </div>
        </div>
      );
    }

    function BookModal({ patients, doctors, appointments, onClose, onSave }) {
      const [patientId, setPatientId] = useState(patients[0].id);
      const [doctorId, setDoctorId] = useState(doctors[0].id);
      const [date, setDate] = useState("2026-12-13");
      const [time, setTime] = useState("04:30 PM");
      const [treatment, setTreatment] = useState("Dermatology Consultation");
      return (
        <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
          <form onSubmit={(e) => { e.preventDefault(); onSave({ id: `APT-${530+appointments.length}`, patientId, doctorId, date, time, duration: 30, type: "Consultation", treatment, room: "Chief Suite 101", source: "Desk", paymentStatus: "Pending", status: "Scheduled" }); }} className="glossy-card rounded-lg p-gutter-lg max-w-md w-full flex flex-col gap-3">
            <h2 className="font-headline text-headline-md">Book Appointment</h2>
            <select value={patientId} onChange={(e) => setPatientId(e.target.value)} className="rounded border-light-outline-variant">{patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
            <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="rounded border-light-outline-variant">{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
            <div className="grid grid-cols-2 gap-2"><input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded border-light-outline-variant" /><input value={time} onChange={(e) => setTime(e.target.value)} className="rounded border-light-outline-variant" /></div>
            <input value={treatment} onChange={(e) => setTreatment(e.target.value)} className="rounded border-light-outline-variant" />
            <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="px-4 py-2 rounded-full glossy-btn-secondary border border-light-outline-variant">Cancel</button><button type="submit" className="px-4 py-2 rounded-full glossy-btn-primary">Book</button></div>
          </form>
        </div>
      );
    }

    function AddPatientModal({ doctors, onClose, onSave }) {
      const [name, setName] = useState("");
      const [phone, setPhone] = useState("+91 ");
      const [doctorId, setDoctorId] = useState(doctors[0].id);
      return (
        <div className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; onSave({ id: `PT-${Math.floor(1031+Math.random()*800)}`, name, phone, age: 30, gender: "Female", doctorId, branch: "Patia, Bhubaneswar", registrationDate: "2026-12-13", lastConsultation: "2026-12-13", nextFollowUp: "2026-12-27", status: "New", allergies: "None", conditions: "General Intake", notes: "Registered today." }); }} className="glossy-card rounded-lg p-gutter-lg max-w-md w-full flex flex-col gap-3">
            <h2 className="font-headline text-headline-md">Register New Patient</h2>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="rounded border-light-outline-variant" />
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 Mobile" className="rounded border-light-outline-variant" />
            <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="rounded border-light-outline-variant">{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
            <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="px-4 py-2 rounded-full glossy-btn-secondary border border-light-outline-variant">Cancel</button><button type="submit" className="px-4 py-2 rounded-full glossy-btn-primary">Register</button></div>
          </form>
        </div>
      );
    }

export default App;
