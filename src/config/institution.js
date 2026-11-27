// Centralized Institution & Marketplace Branding Configuration
// To rebrand this marketplace for any college or university, simply edit this configuration file.

export const INSTITUTION = {
  // Core Identity
  name: "Apex Institute of Technology",
  shortName: "Apex Tech",
  acronym: "AIT",
  marketplaceName: "Apex Campus Marketplace",
  tagline: "Official Peer-to-Peer Student Exchange & Marketplace",
  subTagline: "Buy, sell, rent, and exchange textbooks, electronics, cycles, and lab gear directly with verified campus peers.",
  domain: "apex.edu",
  emailPlaceholder: "student.id@apex.edu",
  supportEmail: "campusmarket@apex.edu",

  // Theme & Visual Identity
  theme: {
    primaryNavy: "#0a0f1d",
    secondaryNavy: "#0f172a",
    slateCard: "#1e293b",
    electricCyan: "#06b6d4",
    cyanGlow: "#22d3ee",
    cyanHover: "#0891b2",
    accentGradient: "from-cyan-500 to-blue-600",
    navyGradient: "from-slate-950 via-slate-900 to-slate-950",
  },

  // Predefined Campus Locations (available in listing autocomplete & filters)
  locations: [
    "Central Library",
    "Tech Innovation Park",
    "Main Academic Block (MAB)",
    "Student Activity Center (SAC)",
    "Hostel Block A (Aryabhata)",
    "Hostel Block B (Bhaskara)",
    "Hostel Block C (Ramanujan)",
    "Hostel Block D (Kalpana Chawla)",
    "Hostel Block E (Gargi)",
    "Campus Cafeteria & Food Court",
    "Sports Complex & Gymnasium",
    "Main Gate Security Plaza",
  ],

  // Academic Departments
  departments: [
    "Computer Science & Engineering",
    "Information Technology",
    "Artificial Intelligence & Data Science",
    "Electronics & Communication Engineering",
    "Electrical & Electronics Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Chemical & Materials Engineering",
    "Biotechnology & Biomedical",
    "School of Management & Business",
    "Design & Creative Media",
    "Pure & Applied Sciences",
  ],

  // Student Hostels / Residence Halls
  hostels: [
    "Block A - Aryabhata Hall",
    "Block B - Bhaskara Hall",
    "Block C - Ramanujan Hall",
    "Block D - Kalpana Chawla Hall",
    "Block E - Gargi Hall",
    "Postgraduate Tech Quarters",
    "Day Scholar / Off-Campus",
  ],

  // Trust Badges & Metrics
  highlights: [
    { label: "Verified Students", value: "100%", desc: "Campus email authentication" },
    { label: "Zero Commission", value: "0%", desc: "100% peer-to-peer exchange" },
    { label: "Safe Meetups", value: "Campus", desc: "Designated university landmarks" },
    { label: "Instant Chat", value: "Live", desc: "Real-time socket messaging" },
  ],
};

export default INSTITUTION;
