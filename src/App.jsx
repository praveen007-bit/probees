import { useState, useRef, useEffect, useCallback } from "react";
import {
  Briefcase, User, MessageSquare, Star, DollarSign, Shield, ChevronRight,
  X, Check, Bell, Home, LogOut, Clock, MapPin, TrendingUp, Users, FileText,
  AlertTriangle, Send, ArrowLeft, Plus, BarChart2, Award, Zap, Eye,
  RefreshCw, Menu, CheckCircle, XCircle, Filter, Search, Building,
  CreditCard, Wallet, Timer, BookOpen, Heart, ChevronDown, ChevronUp,
  Activity, Flag, Ban, Settings, Phone, Mail, Hash
} from "lucide-react";

// ─── SEED DATA ──────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: "event", label: "Event Support", icon: "🎪" },
  { id: "companion", label: "Companion Support", icon: "🤝" },
  { id: "fitness", label: "Fitness & Lifestyle", icon: "💪" },
  { id: "tutoring", label: "Tutoring & Skills", icon: "📚" },
  { id: "travel", label: "Travel & Local Guide", icon: "🗺️" },
  { id: "study", label: "Study & Accountability", icon: "⏱️" },
  { id: "elder", label: "Elder Support", icon: "❤️" },
];

const MOCK_JOBS = [
  { id: 1, title: "Event Coordinator Assistant", category: "event", rate: 450, location: "Bengaluru", area: "UB City", lat: 12.9716, lng: 77.5946, duration: "4 hrs", postedBy: "h1", company: "Nexus Events Co.", rules: "Professional attire, arrive 30 min early", status: "approved", description: "Help manage guest registrations and logistics for a corporate product launch event.", swipedBy: [] },
  { id: 2, title: "Personal Shopping Companion", category: "companion", rate: 350, location: "Koramangala", area: "Koramangala", lat: 12.9352, lng: 77.6245, duration: "3 hrs", postedBy: "h2", company: "LuxeStyle Inc.", rules: "Dress smart-casual, good fashion sense preferred", status: "approved", description: "Assist a busy executive with selecting professional wardrobe for upcoming board meetings.", swipedBy: [] },
  { id: 3, title: "Yoga Session Facilitator", category: "fitness", rate: 600, location: "Indiranagar", area: "Indiranagar", lat: 12.9784, lng: 77.6408, duration: "1.5 hrs", postedBy: "h3", company: "ZenCorp Wellness", rules: "Certified instructor preferred", status: "approved", description: "Lead a beginner-friendly morning yoga session for our office team of 15 people.", swipedBy: [] },
  { id: 4, title: "Python Tutor - Data Science", category: "tutoring", rate: 800, location: "Online", area: "Online", lat: null, lng: null, duration: "2 hrs", postedBy: "h4", company: "TechLearn Hub", rules: "Must have industry experience", status: "approved", description: "Teach pandas and matplotlib to a marketing analyst transitioning to data roles.", swipedBy: [] },
  { id: 5, title: "Airport & City Tour Guide", category: "travel", rate: 500, location: "Bengaluru", area: "Kempegowda Airport", lat: 13.1979, lng: 77.7063, duration: "6 hrs", postedBy: "h5", company: "GlobalBiz Travel", rules: "English + Hindi preferred, driver optional", status: "approved", description: "Guide international client through Bangalore - UB City, Cubbon Park, local cuisine tour.", swipedBy: [] },
  { id: 6, title: "Study Accountability Partner", category: "study", rate: 200, location: "Online", area: "Online", lat: null, lng: null, duration: "2 hrs daily", postedBy: "h6", company: "FinPrep Academy", rules: "CA student or graduate preferred", status: "approved", description: "Join Pomodoro study sessions and help keep a CA aspirant on track with their schedule.", swipedBy: [] },
  { id: 7, title: "Elder Care Companion", category: "elder", rate: 400, location: "Whitefield", area: "Whitefield", lat: 12.9698, lng: 77.7499, duration: "4 hrs", postedBy: "h7", company: "CareFirst Solutions", rules: "Background check required, first aid cert preferred", status: "approved", description: "Spend quality time with an 80-year-old retired professor — reading, walks, conversation.", swipedBy: [] },
  { id: 8, title: "Product Launch Event Staff", category: "event", rate: 380, location: "Electronic City", area: "Electronic City", lat: 12.8456, lng: 77.6603, duration: "8 hrs", postedBy: "h1", company: "Nexus Events Co.", rules: "Smart formals, energetic personality", status: "approved", description: "Registration desk, goody bag distribution, and guest guidance for tech product launch.", swipedBy: [] },
  { id: 9, title: "Corporate Fitness Trainer", category: "fitness", rate: 700, location: "HSR Layout", area: "HSR Layout", lat: 12.9116, lng: 77.6389, duration: "1 hr", postedBy: "h3", company: "FitWorks India", rules: "Certified trainer, own equipment preferred", status: "approved", description: "Lead a high-energy 1-hour HIIT session for a startup team of 20. Morning slot, fully equipped gym.", swipedBy: [] },
  { id: 10, title: "IELTS Speaking Coach", category: "tutoring", rate: 650, location: "Jayanagar", area: "Jayanagar", lat: 12.9256, lng: 77.5834, duration: "2 hrs", postedBy: "h4", company: "Global Academy", rules: "Certified IELTS trainer preferred, 3+ yrs exp", status: "approved", description: "Prepare a student for the IELTS speaking module. Focus on Band 7+ communication techniques.", swipedBy: [] },
  { id: 11, title: "Retirement Party Coordinator", category: "event", rate: 500, location: "Sadashivanagar", area: "Sadashivanagar", lat: 13.0068, lng: 77.5815, duration: "6 hrs", postedBy: "h1", company: "Celebrations Co.", rules: "Creative, organized, experience with 50+ guests", status: "approved", description: "Organise a warm retirement party for a senior executive. Venue pre-booked, need planning & execution support.", swipedBy: [] },
  { id: 12, title: "Night Elder Care Support", category: "elder", rate: 550, location: "Jayanagar", area: "Jayanagar", lat: 12.9256, lng: 77.5834, duration: "8 hrs", postedBy: "h7", company: "Family Care Solutions", rules: "Female carer preferred, first aid mandatory", status: "approved", description: "Overnight care for a 75-year-old post-surgery patient. Tasks: medication reminders, safety checks, light meals.", swipedBy: [] },
  { id: 13, title: "Local Food Tour Guide", category: "travel", rate: 450, location: "Malleshwaram", area: "Malleshwaram", lat: 13.0035, lng: 77.5680, duration: "3 hrs", postedBy: "h5", company: "TasteBengaluru", rules: "Deep knowledge of local cuisine & markets", status: "approved", description: "Lead a group of 6 international guests through Malleshwaram's iconic street food and traditional eateries.", swipedBy: [] },
  { id: 14, title: "UPSC Study Partner", category: "study", rate: 150, location: "Rajajinagar", area: "Rajajinagar", lat: 12.9914, lng: 77.5513, duration: "4 hrs", postedBy: "h6", company: "IAS Prep Circle", rules: "Prelims cleared or serious aspirant", status: "approved", description: "Daily 4-hour structured study session with a UPSC aspirant targeting 2025 mains. Focus on GS Paper 2.", swipedBy: [] },
];


const MOCK_SEEKERS = [
  { id: "s1", name: "Arjun Mehta", category: "event", skills: ["Event Management", "Guest Relations", "MS Excel", "Logistics"], experience: "3 years in hospitality", rate: 400, location: "Indiranagar", area: "Indiranagar", lat: 12.9784, lng: 77.6408, languages: ["English", "Hindi", "Kannada"], availability: "Weekends & Evenings", rating: 4.8, jobs: 47, bio: "Experienced event coordinator with a background in 5-star hospitality. Managed 50+ corporate events.", verified: true, swipedBy: [] },
  { id: "s2", name: "Priya Nair", category: "companion", skills: ["Personal Styling", "Fashion Retail", "Communication", "Wardrobe Planning"], experience: "5 years in luxury retail", rate: 500, location: "Koramangala", area: "Koramangala", lat: 12.9352, lng: 77.6245, languages: ["English", "Malayalam", "Hindi"], availability: "Flexible", rating: 4.9, jobs: 62, bio: "Former buyer at Lifestyle Stores, passionate about helping professionals look their best.", verified: true, swipedBy: [] },
  { id: "s3", name: "Karthik Rao", category: "fitness", skills: ["Yoga (200-hr RYT)", "Meditation", "Nutrition Basics", "HIIT"], experience: "4 years teaching", rate: 700, location: "Jayanagar", area: "Jayanagar", lat: 12.9256, lng: 77.5834, languages: ["English", "Kannada"], availability: "Mornings", rating: 4.7, jobs: 89, bio: "RYT-200 certified yoga instructor specializing in corporate wellness programs.", verified: true, swipedBy: [] },
  { id: "s4", name: "Sneha Iyer", category: "tutoring", skills: ["Python", "Data Science", "Machine Learning", "SQL", "Pandas"], experience: "Data Scientist @ Infosys 4 yrs", rate: 900, location: "Online", area: "Online", lat: null, lng: null, languages: ["English", "Tamil"], availability: "Evenings & Weekends", rating: 4.9, jobs: 34, bio: "Senior Data Scientist offering practical, project-based tutoring for working professionals.", verified: true, swipedBy: [] },
  { id: "s5", name: "Rohan Sharma", category: "travel", skills: ["City Navigation", "Travel Planning", "Multi-lingual", "Culinary Tours"], experience: "6 years professional guiding", rate: 550, location: "Sadashivanagar", area: "Sadashivanagar", lat: 13.0068, lng: 77.5815, languages: ["English", "Hindi", "Kannada", "French"], availability: "Any time", rating: 5.0, jobs: 120, bio: "Licensed tour guide with deep knowledge of Bengaluru's culture, food, and business districts.", verified: true, swipedBy: [] },
  { id: "s6", name: "Anjali Verma", category: "study", skills: ["CA Inter", "Structured Study", "Pomodoro Technique", "UPSC GS"], experience: "2 years as accountability coach", rate: 250, location: "Online", area: "Online", lat: null, lng: null, languages: ["English", "Hindi"], availability: "Daily 6–10 PM", rating: 4.6, jobs: 18, bio: "Helping UPSC/CA/GATE aspirants stay consistent. I study alongside you and keep you focused.", verified: false, swipedBy: [] },
  { id: "s7", name: "Meena Krishnamurthy", category: "elder", skills: ["Elder Care", "First Aid", "Companionship", "Kannada Storytelling", "Medication Management"], experience: "8 years elder care professional", rate: 450, location: "Rajajinagar", area: "Rajajinagar", lat: 12.9914, lng: 77.5513, languages: ["English", "Kannada", "Tamil"], availability: "Day shifts", rating: 4.9, jobs: 203, bio: "Trained caregiver and companion for senior citizens. Patient, warm, and background-verified.", verified: true, swipedBy: [] },
  { id: "s8", name: "Rahul Bhatia", category: "event", skills: ["Photography", "Event Decor", "Vendor Coordination", "AV Setup"], experience: "4 years freelance event tech", rate: 600, location: "HSR Layout", area: "HSR Layout", lat: 12.9116, lng: 77.6389, languages: ["English", "Hindi", "Punjabi"], availability: "Weekends", rating: 4.7, jobs: 55, bio: "Freelance event photographer and AV technician. Covered 100+ corporate and social events.", verified: true, swipedBy: [] },
  { id: "s9", name: "Divya Subramanian", category: "tutoring", skills: ["IELTS Coaching", "Public Speaking", "Business English", "Interview Prep"], experience: "Cambridge CELTA certified, 6 yrs", rate: 750, location: "Malleshwaram", area: "Malleshwaram", lat: 13.0035, lng: 77.5680, languages: ["English", "Tamil", "Telugu"], availability: "Mornings & Evenings", rating: 4.8, jobs: 41, bio: "CELTA-certified English trainer. Helped 200+ students crack IELTS Band 7+ and ace corporate interviews.", verified: true, swipedBy: [] },
  { id: "s10", name: "Suresh Gowda", category: "elder", skills: ["Elder Care", "Physiotherapy Assist", "Kannada", "Night Duty", "Medication Reminders"], experience: "10 years geriatric care", rate: 500, location: "Whitefield", area: "Whitefield", lat: 12.9698, lng: 77.7499, languages: ["Kannada", "English", "Telugu"], availability: "Night shifts", rating: 4.9, jobs: 176, bio: "Specialized in post-surgery and dementia care. Calm, reliable, background-verified with police certificate.", verified: true, swipedBy: [] },
  { id: "s11", name: "Nisha Patel", category: "fitness", skills: ["Zumba", "Aerobics", "Dance Fitness", "Weight Loss Coaching"], experience: "5 years group fitness", rate: 650, location: "Electronic City", area: "Electronic City", lat: 12.8456, lng: 77.6603, languages: ["English", "Gujarati", "Hindi"], availability: "Mornings & Evenings", rating: 4.8, jobs: 67, bio: "Certified Zumba and Aerobics instructor. High-energy classes for offices, societies, and private groups.", verified: true, swipedBy: [] },
  { id: "s12", name: "Vikrant Joshi", category: "travel", skills: ["Trekking Guide", "Coorg Expert", "Road Trips", "Wildlife Photography"], experience: "7 years adventure tourism", rate: 700, location: "Bengaluru", area: "MG Road", lat: 12.9756, lng: 77.6097, languages: ["English", "Hindi", "Marathi"], availability: "Weekends", rating: 4.9, jobs: 93, bio: "Adventure travel guide specializing in day treks from Bengaluru — Nandi Hills, Coorg, Kudremukh.", verified: true, swipedBy: [] },
];


const MOCK_HIRERS = [
  { id: "h1", name: "Vikram Shetty", company: "Nexus Events Co.", phone: "9876543210" },
  { id: "h2", name: "Ritika Gupta", company: "LuxeStyle Inc.", phone: "9123456789" },
];

const MOCK_MESSAGES = {
  "match-s1-h1": [
    { from: "h1", text: "Hi Arjun! Excited to have you on board for the event Saturday.", time: "10:02 AM" },
    { from: "s1", text: "Thank you! I'll be there by 8:30 AM. Should I bring my laptop for registrations?", time: "10:15 AM" },
    { from: "h1", text: "Yes please! We'll have a backup tablet too. See you Saturday!", time: "10:17 AM" },
  ],
};

// ─── DEMO PRESETS ────────────────────────────────────────────────────────────
const DEMO_USERS = {
  hirer: { id: "demo-hirer", name: "Vikram Shetty", role: "hirer", phone: "9876543210", company: "Nexus Events Co.", isDemo: true },
  seeker: { id: "demo-seeker", name: "Arjun Mehta", role: "seeker", phone: "9123456789", isDemo: true },
};

const DEMO_MATCHES_HIRER = [
  { id: "dm1", job: "Event Coordinator Assistant", rate: 450, category: "event", seekerId: "s1", seekerName: "Arjun Mehta", hirerId: "demo-hirer", hirerName: "Vikram Shetty", time: "Today, 10:00 AM" },
  { id: "dm2", job: "Yoga Session Facilitator", rate: 600, category: "fitness", seekerId: "s3", seekerName: "Karthik Rao", hirerId: "demo-hirer", hirerName: "Vikram Shetty", time: "Yesterday" },
];

const DEMO_MATCHES_SEEKER = [
  { id: "dm3", job: "Event Coordinator Assistant", rate: 450, category: "event", seekerId: "demo-seeker", seekerName: "Arjun Mehta", hirerId: "h1", hirerName: "Nexus Events Co.", time: "Today, 10:00 AM" },
  { id: "dm4", job: "Product Launch Event Staff", rate: 380, category: "event", seekerId: "demo-seeker", seekerName: "Arjun Mehta", hirerId: "h1", hirerName: "Nexus Events Co.", time: "Yesterday" },
];

const DEMO_APPLIED_JOBS = [MOCK_JOBS[0], MOCK_JOBS[2], MOCK_JOBS[3]];

const DEMO_MESSAGES_DATA = {
  "dm3": [
    { from: "h1", text: "Hi Arjun! We loved your profile. Are you available this Saturday for our event?", time: "10:02 AM" },
    { from: "demo-seeker", text: "Hi! Yes, I'm available Saturday. What time should I arrive?", time: "10:10 AM" },
    { from: "h1", text: "Please be there by 8:30 AM. Corporate product launch at UB City.", time: "10:12 AM" },
    { from: "demo-seeker", text: "Perfect! Should I bring my laptop for guest registrations?", time: "10:15 AM" },
    { from: "h1", text: "Yes please! We'll also have a backup tablet. Smart formals 🙌", time: "10:17 AM" },
  ],
  "dm1": [
    { from: "demo-hirer", text: "Hi Arjun! Your profile looks great. Available this weekend?", time: "9:00 AM" },
    { from: "s1", text: "Hi! Yes, completely free Saturday and Sunday. What's the event?", time: "9:15 AM" },
    { from: "demo-hirer", text: "Corporate product launch at UB City. 4 hours, ₹450/hr. Interested?", time: "9:20 AM" },
    { from: "s1", text: "Absolutely! I'll confirm my slot. Please send the brief when ready.", time: "9:22 AM" },
  ],
};

// ─── COLOUR PALETTE & HELPERS ────────────────────────────────────────────────
const COLOR = {
  navy: "#0A0F1E",
  navyLight: "#111827",
  blue: "#2563EB",
  blueLight: "#3B82F6",
  cyan: "#06B6D4",
  green: "#10B981",
  red: "#EF4444",
  amber: "#F59E0B",
  surface: "#1E293B",
  border: "#334155",
  text: "#F1F5F9",
  muted: "#94A3B8",
};

function Avatar({ name, size = 10, color = "#2563EB" }) {
  const initials = name?.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const sz = `w-${size} h-${size}`;
  return (
    <div className={`${sz} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
      style={{ background: color }}>
      {initials}
    </div>
  );
}

function Badge({ label, color = "blue" }) {
  const colors = {
    blue: "bg-blue-900 text-blue-300 border-blue-700",
    green: "bg-green-900 text-green-300 border-green-700",
    amber: "bg-amber-900 text-amber-300 border-amber-700",
    red: "bg-red-900 text-red-300 border-red-700",
    cyan: "bg-cyan-900 text-cyan-300 border-cyan-700",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colors[color]}`}>
      {label}
    </span>
  );
}

function StatCard({ label, value, icon: Icon, color = "#2563EB" }) {
  return (
    <div className="rounded-2xl p-4 border border-slate-700" style={{ background: COLOR.surface }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</span>
        <Icon size={16} style={{ color }} />
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}

// ─── SWIPE CARD ENGINE ────────────────────────────────────────────────────────
function SwipeCardStack({ cards, onSwipe, renderCard }) {
  const [current, setCurrent] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [decision, setDecision] = useState(null); // 'left' | 'right'
  const [animOut, setAnimOut] = useState(null);
  const startPos = useRef({ x: 0, y: 0 });
  const cardRef = useRef();

  const handleStart = (clientX, clientY) => {
    startPos.current = { x: clientX, y: clientY };
    setDrag({ x: 0, y: 0, active: true });
  };
  const handleMove = (clientX, clientY) => {
    if (!drag.active) return;
    const dx = clientX - startPos.current.x;
    const dy = clientY - startPos.current.y;
    setDrag(d => ({ ...d, x: dx, y: dy }));
    if (dx > 50) setDecision("right");
    else if (dx < -50) setDecision("left");
    else setDecision(null);
  };
  const handleEnd = () => {
    if (Math.abs(drag.x) > 100) {
      const dir = drag.x > 0 ? "right" : "left";
      setAnimOut(dir);
      setTimeout(() => {
        onSwipe(cards[current], dir);
        setCurrent(c => c + 1);
        setAnimOut(null);
        setDrag({ x: 0, y: 0, active: false });
        setDecision(null);
      }, 350);
    } else {
      setDrag({ x: 0, y: 0, active: false });
      setDecision(null);
    }
  };

  const triggerSwipe = (dir) => {
    setAnimOut(dir);
    setDecision(dir);
    setTimeout(() => {
      onSwipe(cards[current], dir);
      setCurrent(c => c + 1);
      setAnimOut(null);
      setDrag({ x: 0, y: 0, active: false });
      setDecision(null);
    }, 350);
  };

  if (current >= cards.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <RefreshCw size={48} className="text-slate-600 mb-4" />
        <p className="text-xl font-bold text-white mb-2">You've seen them all!</p>
        <p className="text-slate-400">Check back later for new opportunities.</p>
      </div>
    );
  }

  const rot = (drag.x / 300) * 12;
  const tx = animOut === "right" ? 600 : animOut === "left" ? -600 : drag.x;
  const ty = drag.y * 0.3;
  const opacity = animOut ? 0 : 1;

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Decision overlays */}
      <div className="relative" style={{ width: 340, height: 480 }}>
        {/* Stack preview */}
        {cards.slice(current + 1, current + 3).reverse().map((card, i) => (
          <div key={card.id} className="absolute inset-0 rounded-3xl border border-slate-700"
            style={{
              background: COLOR.surface,
              transform: `scale(${0.94 + i * 0.03}) translateY(${(1 - i) * 8}px)`,
              zIndex: i,
            }} />
        ))}
        {/* Top card */}
        <div
          ref={cardRef}
          className="absolute inset-0 rounded-3xl border border-slate-600 overflow-hidden cursor-grab active:cursor-grabbing"
          style={{
            background: COLOR.surface,
            transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
            transition: animOut ? "all 0.35s cubic-bezier(.4,0,.2,1)" : drag.active ? "none" : "transform 0.2s",
            opacity: animOut ? 0 : 1,
            zIndex: 10,
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
          onMouseDown={e => handleStart(e.clientX, e.clientY)}
          onMouseMove={e => drag.active && handleMove(e.clientX, e.clientY)}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={e => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchMove={e => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={handleEnd}
        >
          {/* Decision badges */}
          {decision === "right" && (
            <div className="absolute top-6 left-6 z-20 bg-green-500 text-white font-black text-lg px-4 py-1 rounded-xl border-2 border-green-300 rotate-[-12deg]">
              ✓ INTERESTED
            </div>
          )}
          {decision === "left" && (
            <div className="absolute top-6 right-6 z-20 bg-red-500 text-white font-black text-lg px-4 py-1 rounded-xl border-2 border-red-300 rotate-[12deg]">
              ✗ SKIP
            </div>
          )}
          <div className="h-full overflow-y-auto">{renderCard(cards[current])}</div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-6 mt-8">
        <button onClick={() => triggerSwipe("left")}
          className="w-16 h-16 rounded-full border-2 border-red-500 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all hover:scale-110">
          <X size={28} />
        </button>
        <button className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-400 transition-all">
          <RefreshCw size={16} />
        </button>
        <button onClick={() => triggerSwipe("right")}
          className="w-16 h-16 rounded-full border-2 border-green-500 flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-all hover:scale-110">
          <Check size={28} />
        </button>
      </div>
      <p className="text-xs text-slate-500 mt-3">Drag or use buttons • {cards.length - current} remaining</p>
    </div>
  );
}

// ─── DEMO BANNER ─────────────────────────────────────────────────────────────
function DemoBanner({ onExit }) {
  return (
    <div className="flex items-center justify-between px-5 py-2.5 text-sm font-medium"
      style={{ background: "linear-gradient(90deg, #92400e, #78350f)", borderBottom: "1px solid #d97706" }}>
      <div className="flex items-center gap-2 text-amber-200">
        <Zap size={14} className="text-amber-400" />
        <span>You're exploring Probees in <strong>Demo Mode</strong> — all data is simulated. No account needed.</span>
      </div>
      <button onClick={onExit}
        className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-700 hover:bg-amber-600 text-amber-100 text-xs font-semibold transition-all">
        <X size={12} /> Exit Demo
      </button>
    </div>
  );
}

// ─── DEMO CHOOSER ─────────────────────────────────────────────────────────────
function DemoChooser({ onSelectDemo, onBack }) {
  const [hoveredRole, setHoveredRole] = useState(null);

  const roles = [
    {
      key: "hirer",
      icon: "🏢",
      title: "Demo as Hirer",
      name: "Vikram Shetty",
      company: "Nexus Events Co.",
      description: "Post jobs, swipe through professional profiles, view your matches, manage bookings and access the admin panel.",
      features: ["2 pre-loaded matches", "Swipe candidate profiles", "Post & manage jobs", "Full admin panel", "Pre-filled chat history"],
      color: COLOR.blue,
      accent: "#1E3A5F",
    },
    {
      key: "seeker",
      icon: "👷",
      title: "Demo as Professional",
      name: "Arjun Mehta",
      company: "Event Specialist · 4.8★",
      description: "Browse job posts with swipe UI, view your matches, check earnings dashboard and see how sessions & chat work.",
      features: ["3 pre-applied jobs", "Swipe through job cards", "2 live match chats", "Earnings dashboard", "Session timer & SOS"],
      color: COLOR.cyan,
      accent: "#0C3A4A",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12" style={{ background: COLOR.navy }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: COLOR.blue }}>
          <Briefcase size={20} className="text-white" />
        </div>
        <span className="text-2xl font-black text-white tracking-tight">Probees</span>
      </div>
      <div className="inline-flex items-center gap-2 bg-amber-900 border border-amber-700 rounded-full px-4 py-1.5 mb-8">
        <Zap size={13} className="text-amber-400" />
        <span className="text-sm text-amber-200 font-medium">Interactive Demo — No signup needed</span>
      </div>

      <h1 className="text-4xl font-black text-white text-center mb-3">Choose your demo experience</h1>
      <p className="text-slate-400 text-center mb-12 max-w-lg">
        Explore Probees from both sides of the marketplace. Switch roles anytime inside the app.
      </p>

      <div className="grid grid-cols-2 gap-6 max-w-3xl w-full mb-10">
        {roles.map(r => (
          <button key={r.key}
            onClick={() => onSelectDemo(r.key)}
            onMouseEnter={() => setHoveredRole(r.key)}
            onMouseLeave={() => setHoveredRole(null)}
            className="rounded-3xl border-2 p-7 text-left transition-all duration-200 group"
            style={{
              background: hoveredRole === r.key ? r.accent : COLOR.surface,
              borderColor: hoveredRole === r.key ? r.color : "#334155",
              transform: hoveredRole === r.key ? "translateY(-4px)" : "none",
              boxShadow: hoveredRole === r.key ? `0 20px 40px rgba(0,0,0,0.4)` : "none",
            }}>
            <div className="text-5xl mb-4">{r.icon}</div>
            <div className="text-xl font-black text-white mb-1">{r.title}</div>
            <div className="text-sm font-semibold mb-1" style={{ color: r.color }}>{r.name}</div>
            <div className="text-xs text-slate-400 mb-4">{r.company}</div>
            <p className="text-sm text-slate-300 mb-5 leading-relaxed">{r.description}</p>
            <div className="space-y-2">
              {r.features.map(f => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle size={13} style={{ color: r.color }} className="flex-shrink-0" />
                  <span className="text-xs text-slate-300">{f}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 w-full py-3 rounded-xl font-bold text-white text-sm text-center transition-all"
              style={{ background: r.color }}>
              Enter as {r.key === "hirer" ? "Hirer" : "Professional"} →
            </div>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 w-full max-w-3xl mb-8">
        <div className="flex-1 h-px bg-slate-800" />
        <span className="text-xs text-slate-500 font-medium">OR</span>
        <div className="flex-1 h-px bg-slate-800" />
      </div>

      <div className="flex items-center gap-4">
        <button onClick={onBack}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-600 text-slate-300 hover:border-slate-400 hover:text-white text-sm font-semibold transition-all">
          <ArrowLeft size={15} /> Back to Home
        </button>
        <button onClick={() => onSelectDemo("signup")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: COLOR.blue }}>
          Create Real Account <ChevronRight size={15} />
        </button>
      </div>

      <p className="text-xs text-slate-600 mt-8 text-center max-w-md">
        Demo data is pre-filled for exploration only. No personal data is stored or transmitted.
        Probees is a professional hiring platform — not a dating app.
      </p>
    </div>
  );
}

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function LandingPage({ onGetStarted, onTryDemo }) {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: COLOR.navy }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: COLOR.blue }}>
            <Briefcase size={18} className="text-white" />
          </div>
          <span className="text-xl font-black text-white tracking-tight">Probees</span>
          <span className="text-xs bg-blue-900 text-blue-300 px-2 py-0.5 rounded-full border border-blue-700 font-medium">BY PROBEES</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-white text-sm transition-colors">For Hirers</button>
          <button className="text-slate-400 hover:text-white text-sm transition-colors">For Professionals</button>
          <button onClick={onTryDemo}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-amber-600 text-amber-400 hover:bg-amber-900 transition-all">
            <Zap size={13} /> Try Demo
          </button>
          <button onClick={onGetStarted} className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: COLOR.blue }}>Get Started →</button>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 mb-8">
          <Zap size={14} className="text-amber-400" />
          <span className="text-sm text-slate-300">India's First Swipe-Based Hourly Hiring Marketplace — by Probees</span>
        </div>
        <h1 className="text-6xl font-black text-white mb-6 leading-tight tracking-tight">
          Hire Top Professionals<br />
          <span style={{ color: COLOR.blueLight }}>by the Hour</span>
        </h1>
        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
          Discover skilled local professionals across event support, tutoring, fitness, elder care and more.
          Match, chat, book — all in minutes.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button onClick={onTryDemo}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg, #d97706, #92400e)", color: "white" }}>
            <Zap size={20} /> Try Live Demo — No Signup
          </button>
          <button onClick={onGetStarted} className="px-8 py-4 rounded-2xl text-lg font-bold text-white transition-all hover:scale-105 hover:opacity-90"
            style={{ background: COLOR.blue }}>
            Create Account →
          </button>
        </div>

        {/* Demo nudge */}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="flex -space-x-2">
            {["VS", "PM", "KR", "SI"].map(i => (
              <div key={i} className="w-7 h-7 rounded-full border-2 border-slate-900 bg-blue-700 flex items-center justify-center text-xs font-bold text-white">{i}</div>
            ))}
          </div>
          <span className="text-sm text-slate-400">240+ people explored the demo this week</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mt-20">
          {[
            { v: "12,400+", l: "Active Professionals" },
            { v: "3,800+", l: "Jobs Completed" },
            { v: "4.8★", l: "Average Rating" },
            { v: "₹ Escrow", l: "Secure Payments" },
          ].map(s => (
            <div key={s.l} className="rounded-2xl p-6 border border-slate-800" style={{ background: COLOR.surface }}>
              <div className="text-3xl font-black text-white mb-1">{s.v}</div>
              <div className="text-sm text-slate-400">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-8 pb-20">
        <h2 className="text-3xl font-black text-white mb-2 text-center">7 Job Categories</h2>
        <p className="text-slate-400 text-center mb-10">Professional, platonic, skill-based work only</p>
        <div className="grid grid-cols-7 gap-3">
          {CATEGORIES.map(c => (
            <div key={c.id} className="rounded-2xl p-4 border border-slate-700 text-center hover:border-blue-600 transition-all cursor-pointer group"
              style={{ background: COLOR.surface }}>
              <div className="text-3xl mb-2">{c.icon}</div>
              <div className="text-xs text-slate-300 font-medium group-hover:text-white transition-colors">{c.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-6xl mx-auto px-8 pb-24">
        <h2 className="text-3xl font-black text-white mb-12 text-center">How Probees Works</h2>
        <div className="grid grid-cols-2 gap-8">
          {[
            {
              role: "For Hirers", color: COLOR.blue,
              steps: ["1. Post your job with details & budget", "2. Swipe through matched professional profiles", "3. Mutual interest = MATCH", "4. Chat, book & pay via escrow"]
            },
            {
              role: "For Professionals", color: COLOR.cyan,
              steps: ["1. Create your professional profile", "2. Swipe through relevant job posts", "3. Mutual match unlocks chat", "4. Work, get rated, earn & withdraw"]
            },
          ].map(r => (
            <div key={r.role} className="rounded-3xl p-8 border border-slate-700" style={{ background: COLOR.surface }}>
              <h3 className="text-xl font-bold text-white mb-6" style={{ color: r.color }}>{r.role}</h3>
              {r.steps.map(s => (
                <div key={s} className="flex items-start gap-3 mb-4">
                  <CheckCircle size={18} style={{ color: r.color }} className="mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">{s}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Try Demo CTA Banner */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="rounded-3xl p-10 text-center border border-amber-800 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1c1200, #2d1a00)" }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #d97706 0%, transparent 50%), radial-gradient(circle at 80% 50%, #92400e 0%, transparent 50%)" }} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-amber-900 border border-amber-700 rounded-full px-4 py-1.5 mb-5">
              <Zap size={13} className="text-amber-400" />
              <span className="text-sm text-amber-200 font-medium">Zero commitment · No phone number needed</span>
            </div>
            <h2 className="text-3xl font-black text-white mb-3">See Probees in action right now</h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">Explore the full swipe UI, match system, chat, and earnings dashboard — all with pre-filled demo data. Takes 2 minutes.</p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <button onClick={onTryDemo}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #d97706, #92400e)", color: "white" }}>
                <Zap size={20} /> Try Demo as Hirer
              </button>
              <button onClick={onTryDemo}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl text-lg font-bold border-2 border-cyan-600 text-cyan-400 hover:bg-cyan-900 transition-all">
                Try Demo as Professional
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        © 2024 Probees Technologies Pvt. Ltd. · Professional Hourly Hiring Platform · 
        <span className="ml-1">probees.in · No dating. No romance. Pure professional matching.</span>
      </div>
    </div>
  );
}

// ─── AUTH FLOW ────────────────────────────────────────────────────────────────
function AuthFlow({ onLogin }) {
  const [step, setStep] = useState("phone"); // phone | otp | profile
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [role, setRole] = useState("seeker");
  const [name, setName] = useState("");
  const refs = useRef([]);

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp]; next[i] = val;
    setOtp(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleSendOtp = () => {
    if (phone.length >= 10) setStep("otp");
  };
  const handleVerify = () => {
    if (otp.join("").length === 6) setStep("profile");
  };
  const handleComplete = () => {
    if (name.trim()) {
      onLogin({ id: role === "hirer" ? "h-new" : "s-new", name, role, phone });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: COLOR.navy }}>
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 justify-center mb-10">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: COLOR.blue }}>
            <Briefcase size={20} className="text-white" />
          </div>
          <span className="text-2xl font-black text-white tracking-tight">Probees</span>
        </div>
        <div className="rounded-3xl border border-slate-700 p-8" style={{ background: COLOR.surface }}>
          {step === "phone" && (
            <>
              <h2 className="text-2xl font-black text-white mb-2">Sign In / Sign Up</h2>
              <p className="text-slate-400 mb-8">Enter your mobile number to get an OTP</p>
              <div className="flex gap-3 mb-6">
                <div className="flex items-center gap-2 px-3 py-3 rounded-xl border border-slate-600 bg-slate-800 text-white">
                  <span>🇮🇳</span><span className="text-sm">+91</span>
                </div>
                <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="9876543210" maxLength={10}
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-lg tracking-widest" />
              </div>
              <button onClick={handleSendOtp} disabled={phone.length < 10}
                className="w-full py-4 rounded-xl font-bold text-white text-lg disabled:opacity-40 transition-all hover:opacity-90"
                style={{ background: COLOR.blue }}>
                Send OTP
              </button>
              <p className="text-xs text-slate-500 text-center mt-4">By continuing, you agree to our Terms of Service & Community Guidelines</p>
            </>
          )}
          {step === "otp" && (
            <>
              <button onClick={() => setStep("phone")} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 text-sm">
                <ArrowLeft size={16} /> Back
              </button>
              <h2 className="text-2xl font-black text-white mb-2">Enter OTP</h2>
              <p className="text-slate-400 mb-8">Sent to +91 {phone}</p>
              <div className="flex gap-2 mb-6 justify-center">
                {otp.map((d, i) => (
                  <input key={i} ref={el => refs.current[i] = el} value={d}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => e.key === "Backspace" && !d && i > 0 && refs.current[i - 1]?.focus()}
                    maxLength={1} className="w-12 h-14 text-center text-2xl font-bold rounded-xl border border-slate-600 bg-slate-800 text-white focus:outline-none focus:border-blue-500" />
                ))}
              </div>
              <div className="bg-amber-900 border border-amber-700 rounded-xl px-4 py-2 mb-6 text-center">
                <span className="text-amber-300 text-sm">Probees Demo — OTP is </span>
                <span className="text-amber-200 font-bold">123456</span>
              </div>
              <button onClick={handleVerify} disabled={otp.join("").length !== 6}
                className="w-full py-4 rounded-xl font-bold text-white text-lg disabled:opacity-40"
                style={{ background: COLOR.blue }}>
                Verify & Continue
              </button>
            </>
          )}
          {step === "profile" && (
            <>
              <h2 className="text-2xl font-black text-white mb-2">Create Your Profile</h2>
              <p className="text-slate-400 mb-8">Just a few details to get started</p>
              <div className="mb-5">
                <label className="block text-sm text-slate-400 mb-2 font-medium">Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" />
              </div>
              <div className="mb-8">
                <label className="block text-sm text-slate-400 mb-3 font-medium">I want to…</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { v: "hirer", l: "Hire Professionals", icon: Building, desc: "Post jobs & find talent" },
                    { v: "seeker", l: "Find Work", icon: Briefcase, desc: "Browse jobs & get hired" },
                  ].map(r => (
                    <button key={r.v} onClick={() => setRole(r.v)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${role === r.v ? "border-blue-500 bg-blue-900/30" : "border-slate-600 hover:border-slate-500"}`}>
                      <r.icon size={24} className={role === r.v ? "text-blue-400" : "text-slate-400"} />
                      <div className="text-sm font-bold text-white mt-2">{r.l}</div>
                      <div className="text-xs text-slate-400 mt-1">{r.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleComplete} disabled={!name.trim()}
                className="w-full py-4 rounded-xl font-bold text-white text-lg disabled:opacity-40"
                style={{ background: COLOR.blue }}>
                Enter Probees →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SHELL / LAYOUT ───────────────────────────────────────────────────────────
function Shell({ user, view, setView, onLogout, badge = {}, onExitDemo, children }) {
  const isHirer = user.role === "hirer";
  const navItems = isHirer
    ? [
      { id: "home", icon: Home, label: "Home" },
      { id: "swipe", icon: Users, label: "Find Talent" },
      { id: "matches", icon: CheckCircle, label: "Matches" },
      { id: "chat", icon: MessageSquare, label: "Chat" },
      { id: "jobs", icon: FileText, label: "My Jobs" },
    ]
    : [
      { id: "home", icon: Home, label: "Home" },
      { id: "swipe", icon: Briefcase, label: "Browse Jobs" },
      { id: "matches", icon: CheckCircle, label: "Matches" },
      { id: "chat", icon: MessageSquare, label: "Chat" },
      { id: "earnings", icon: DollarSign, label: "Earnings" },
    ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: COLOR.navy }}>
      {user?.isDemo && <DemoBanner onExit={onExitDemo} />}
      <div className="flex flex-1 min-h-0">
      {/* Sidebar */}
      <div className="w-64 flex flex-col border-r border-slate-800 flex-shrink-0" style={{ background: COLOR.navyLight }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: COLOR.blue }}>
            <Briefcase size={16} className="text-white" />
          </div>
          <span className="text-lg font-black text-white tracking-tight">Probees</span>
        </div>
        {/* Role badge */}
        <div className="px-4 py-3 border-b border-slate-800">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: isHirer ? "#1E3A5F" : "#064E3B" }}>
            <Avatar name={user.name} size={7} color={isHirer ? COLOR.blue : COLOR.green} />
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">{user.name}</div>
              <div className="text-xs" style={{ color: isHirer ? COLOR.blueLight : COLOR.green }}>
                {isHirer ? "Hirer Account" : "Professional"}
              </div>
            </div>
          </div>
        </div>
        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(n => (
            <button key={n.id} onClick={() => setView(n.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${view === n.id ? "text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
              style={view === n.id ? { background: COLOR.blue } : {}}>
              <n.icon size={18} />
              <span>{n.label}</span>
              {badge[n.id] > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {badge[n.id]}
                </span>
              )}
            </button>
          ))}
          {user.role === "hirer" && (
            <button onClick={() => setView("admin")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${view === "admin" ? "text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
              style={view === "admin" ? { background: COLOR.blue } : {}}>
              <Shield size={18} /><span>Admin Panel</span>
            </button>
          )}
        </nav>
        {/* Bottom */}
        <div className="px-3 pb-4 border-t border-slate-800 pt-3 space-y-1">
          {user?.isDemo && (
            <button onClick={onExitDemo}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium bg-amber-900 text-amber-300 border border-amber-700 hover:bg-amber-800 transition-all">
              <RefreshCw size={16} /><span>Switch Demo Role</span>
            </button>
          )}
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-all">
            <LogOut size={18} /><span>{user?.isDemo ? "Exit Demo" : "Sign Out"}</span>
          </button>
        </div>
      </div>
      {/* Main */}
      <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );
}

// ─── HIRER HOME ───────────────────────────────────────────────────────────────
function HirerHome({ user, jobs, matches, setView }) {
  const myJobs = jobs.filter(j => j.postedBy === user.id);
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Welcome back, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-slate-400 mt-1">Here's your hiring overview</p>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Active Jobs" value={myJobs.filter(j => j.status === "approved").length} icon={FileText} color={COLOR.blue} />
        <StatCard label="Total Matches" value={matches.length} icon={CheckCircle} color={COLOR.green} />
        <StatCard label="Profiles Reviewed" value={24} icon={Users} color={COLOR.cyan} />
        <StatCard label="Sessions Booked" value={3} icon={Clock} color={COLOR.amber} />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">My Job Posts</h3>
            <button onClick={() => setView("jobs")} className="text-xs text-blue-400 hover:text-blue-300">View all →</button>
          </div>
          {myJobs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-400 mb-4">No jobs posted yet</p>
              <button onClick={() => setView("jobs")} className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>Post Your First Job</button>
            </div>
          ) : myJobs.slice(0, 3).map(j => (
            <div key={j.id} className="flex items-center gap-3 mb-3 p-3 rounded-xl hover:bg-slate-700 transition-all">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: "#1E3A5F" }}>
                {CATEGORIES.find(c => c.id === j.category)?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{j.title}</div>
                <div className="text-xs text-slate-400">₹{j.rate}/hr · {j.duration}</div>
              </div>
              <Badge label={j.status === "approved" ? "Live" : "Pending"} color={j.status === "approved" ? "green" : "amber"} />
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Recent Matches</h3>
            <button onClick={() => setView("matches")} className="text-xs text-blue-400 hover:text-blue-300">View all →</button>
          </div>
          {matches.length === 0 ? (
            <div className="text-center py-8">
              <Users size={36} className="text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">No matches yet. Start swiping profiles!</p>
              <button onClick={() => setView("swipe")} className="mt-3 px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>Browse Talent</button>
            </div>
          ) : matches.slice(0, 3).map(m => (
            <div key={m.id} className="flex items-center gap-3 mb-3">
              <Avatar name={m.seekerName} size={10} color={COLOR.green} />
              <div>
                <div className="text-sm font-semibold text-white">{m.seekerName}</div>
                <div className="text-xs text-slate-400">Matched · {m.job}</div>
              </div>
              <Badge label="Matched" color="green" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── POST JOB / MY JOBS ───────────────────────────────────────────────────────
function HirerJobs({ user, jobs, setJobs }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", category: "", rate: "", location: "", duration: "", rules: "", description: "" });

  const myJobs = jobs.filter(j => j.postedBy === user.id);
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.title || !form.category || !form.rate) return;
    const newJob = {
      id: Date.now(), ...form, rate: parseInt(form.rate),
      postedBy: user.id, company: user.name, status: "pending", swipedBy: []
    };
    setJobs(prev => [...prev, newJob]);
    setForm({ title: "", category: "", rate: "", location: "", duration: "", rules: "", description: "" });
    setShowForm(false);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">My Job Posts</h1>
          <p className="text-slate-400 mt-1">{myJobs.length} posts · {myJobs.filter(j => j.status === "approved").length} live</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90"
          style={{ background: COLOR.blue }}>
          <Plus size={18} /> Post New Job
        </button>
      </div>

      {showForm && (
        <div className="rounded-3xl border border-blue-700 p-6 mb-8" style={{ background: "#0F1F3D" }}>
          <h3 className="text-lg font-bold text-white mb-5">Create Job Post</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Job Title *</label>
              <input value={form.title} onChange={e => upd("title", e.target.value)} placeholder="e.g. Event Support Staff"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Category *</label>
              <select value={form.category} onChange={e => upd("category", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white text-sm focus:outline-none focus:border-blue-500">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Hourly Rate (₹) *</label>
              <input value={form.rate} onChange={e => upd("rate", e.target.value)} placeholder="450" type="number"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Location</label>
              <input value={form.location} onChange={e => upd("location", e.target.value)} placeholder="Bengaluru / Online"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Duration</label>
              <input value={form.duration} onChange={e => upd("duration", e.target.value)} placeholder="4 hours"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Rules & Boundaries</label>
              <input value={form.rules} onChange={e => upd("rules", e.target.value)} placeholder="e.g. Professional attire required"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-xs text-slate-400 mb-1.5 font-medium">Description</label>
              <textarea value={form.description} onChange={e => upd("description", e.target.value)} placeholder="Describe the job in detail..." rows={3}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 resize-none" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSubmit} className="px-5 py-2.5 rounded-xl font-semibold text-white text-sm" style={{ background: COLOR.blue }}>
              Submit for Review
            </button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl font-semibold text-slate-300 text-sm border border-slate-600 hover:border-slate-400">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {myJobs.length === 0 && !showForm && (
          <div className="text-center py-16 rounded-3xl border border-dashed border-slate-700">
            <FileText size={48} className="text-slate-600 mx-auto mb-4" />
            <p className="text-white font-semibold mb-2">No jobs posted yet</p>
            <p className="text-slate-400 text-sm mb-4">Post your first job to start receiving applications</p>
            <button onClick={() => setShowForm(true)} className="px-5 py-2.5 rounded-xl font-semibold text-white text-sm" style={{ background: COLOR.blue }}>
              Post a Job
            </button>
          </div>
        )}
        {myJobs.map(j => (
          <div key={j.id} className="rounded-2xl border border-slate-700 p-5 flex items-start gap-4" style={{ background: COLOR.surface }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "#1E293B" }}>
              {CATEGORIES.find(c => c.id === j.category)?.icon || "💼"}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white">{j.title}</h3>
                  <p className="text-sm text-slate-400 mt-0.5">{j.description}</p>
                </div>
                <Badge label={j.status === "approved" ? "Live" : "Pending Review"} color={j.status === "approved" ? "green" : "amber"} />
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm text-slate-400">
                <span className="flex items-center gap-1"><DollarSign size={13} />₹{j.rate}/hr</span>
                {j.location && <span className="flex items-center gap-1"><MapPin size={13} />{j.location}</span>}
                {j.duration && <span className="flex items-center gap-1"><Clock size={13} />{j.duration}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SEEKER HOME ──────────────────────────────────────────────────────────────
function SeekerHome({ user, matches, appliedJobs, setView }) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Hello, {user.name.split(" ")[0]} 👋</h1>
        <p className="text-slate-400 mt-1">Your professional dashboard</p>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Applied Jobs" value={appliedJobs.length} icon={Briefcase} color={COLOR.blue} />
        <StatCard label="Matches" value={matches.length} icon={CheckCircle} color={COLOR.green} />
        <StatCard label="Completed Sessions" value={7} icon={Clock} color={COLOR.cyan} />
        <StatCard label="Total Earned" value="₹12,400" icon={TrendingUp} color={COLOR.amber} />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Applied Jobs</h3>
            <button onClick={() => setView("swipe")} className="text-xs text-blue-400">Browse more →</button>
          </div>
          {appliedJobs.length === 0 ? (
            <div className="text-center py-8">
              <Briefcase size={36} className="text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 text-sm mb-3">No applications yet</p>
              <button onClick={() => setView("swipe")} className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>
                Start Swiping Jobs
              </button>
            </div>
          ) : appliedJobs.slice(0, 4).map(j => (
            <div key={j.id} className="flex items-center gap-3 mb-3 p-3 rounded-xl hover:bg-slate-700 transition-all">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: "#1E293B" }}>
                {CATEGORIES.find(c => c.id === j.category)?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{j.title}</div>
                <div className="text-xs text-slate-400">₹{j.rate}/hr</div>
              </div>
              <Badge label="Applied" color="blue" />
            </div>
          ))}
        </div>
        <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Your Matches</h3>
            <button onClick={() => setView("matches")} className="text-xs text-blue-400">View all →</button>
          </div>
          {matches.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle size={36} className="text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">Matches appear when a hirer also swipes right on you!</p>
            </div>
          ) : matches.slice(0, 3).map(m => (
            <div key={m.id} className="flex items-center gap-3 mb-3">
              <Avatar name={m.hirerName || "Hirer"} size={10} color={COLOR.blue} />
              <div className="flex-1">
                <div className="text-sm font-semibold text-white">{m.job}</div>
                <div className="text-xs text-slate-400">{m.hirerName}</div>
              </div>
              <Badge label="Chat" color="green" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HAVERSINE DISTANCE UTILITY ───────────────────────────────────────────────
function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function distanceLabel(km) {
  if (km < 1) return `${Math.round(km * 1000)}m away`;
  return `${km.toFixed(1)} km away`;
}

// ─── SEARCH & FILTER PANEL ────────────────────────────────────────────────────
const RADIUS_OPTIONS = [
  { label: "1 km", value: 1 },
  { label: "2 km", value: 2 },
  { label: "5 km", value: 5 },
  { label: "10 km", value: 10 },
  { label: "Any distance", value: 9999 },
];

function SearchJobs({ user, jobs, onSwipe }) {
  const [query, setQuery] = useState("");
  const [selectedCats, setSelectedCats] = useState([]);
  const [radius, setRadius] = useState(5);
  const [maxRate, setMaxRate] = useState(1200);
  const [includeOnline, setIncludeOnline] = useState(true);
  const [sortBy, setSortBy] = useState("relevance"); // relevance | rate_asc | rate_desc | distance
  const [viewMode, setViewMode] = useState("swipe"); // swipe | list
  const [userLocation, setUserLocation] = useState(null);
  const [locStatus, setLocStatus] = useState("idle"); // idle | loading | granted | denied
  const [showFilters, setShowFilters] = useState(true);
  const [swipeKey, setSwipeKey] = useState(0); // reset swipe stack when filters change

  // Geolocation
  const requestLocation = () => {
    setLocStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocStatus("granted");
      },
      () => setLocStatus("denied"),
      { timeout: 8000 }
    );
  };

  const toggleCat = (id) => {
    setSelectedCats(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
    setSwipeKey(k => k + 1);
  };

  // ── Filter pipeline ─────────────────────────────────────────────────────────
  const filteredJobs = jobs
    .filter(j => j.status === "approved")
    .filter(j => !j.swipedBy?.includes(user.id))
    .filter(j => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        (j.area || "").toLowerCase().includes(q) ||
        CATEGORIES.find(c => c.id === j.category)?.label.toLowerCase().includes(q);
    })
    .filter(j => selectedCats.length === 0 || selectedCats.includes(j.category))
    .filter(j => j.rate <= maxRate)
    .filter(j => {
      if (j.lat === null) return includeOnline; // Online jobs
      if (!userLocation || locStatus !== "granted") return true; // no GPS yet — show all
      const km = haversineKm(userLocation.lat, userLocation.lng, j.lat, j.lng);
      return km <= radius;
    })
    .map(j => ({
      ...j,
      _distance: (j.lat && userLocation && locStatus === "granted")
        ? haversineKm(userLocation.lat, userLocation.lng, j.lat, j.lng)
        : null,
    }))
    .sort((a, b) => {
      if (sortBy === "rate_asc") return a.rate - b.rate;
      if (sortBy === "rate_desc") return b.rate - a.rate;
      if (sortBy === "distance") {
        if (a._distance === null && b._distance === null) return 0;
        if (a._distance === null) return 1;
        if (b._distance === null) return -1;
        return a._distance - b._distance;
      }
      return 0; // relevance — keep original order
    });

  const onlineCount = filteredJobs.filter(j => j.lat === null).length;
  const nearbyCount = filteredJobs.filter(j => j.lat !== null).length;

  const renderJobCard = (job) => (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <Badge label="PROBEES" color="blue" />
        <Badge label={CATEGORIES.find(c => c.id === job.category)?.label || job.category} color="cyan" />
        {job._distance !== null && (
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-green-900 text-green-300 border border-green-700 flex items-center gap-1">
            <MapPin size={10} /> {distanceLabel(job._distance)}
          </span>
        )}
        {job.lat === null && (
          <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-purple-900 text-purple-300 border border-purple-700">🌐 Online</span>
        )}
      </div>
      <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-3" style={{ background: COLOR.navyLight }}>
        {CATEGORIES.find(c => c.id === job.category)?.icon || "💼"}
      </div>
      <h2 className="text-xl font-black text-white mb-1">{job.title}</h2>
      <p className="text-sm text-blue-400 font-semibold mb-3">{job.company}</p>
      <p className="text-sm text-slate-300 flex-1 leading-relaxed">{job.description}</p>
      <div className="mt-4 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center justify-between p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
            <span className="text-xs text-slate-400">Rate</span>
            <span className="text-sm font-bold text-green-400">₹{job.rate}/hr</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
            <span className="text-xs text-slate-400">Duration</span>
            <span className="text-xs font-bold text-white">{job.duration || "Flexible"}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
          <MapPin size={13} className="text-slate-400 flex-shrink-0" />
          <span className="text-xs text-white font-medium">{job.area || job.location}</span>
          {job._distance !== null && (
            <span className="ml-auto text-xs text-green-400 font-bold">{distanceLabel(job._distance)}</span>
          )}
        </div>
        {job.rules && (
          <div className="p-2.5 rounded-xl" style={{ background: "#1a1a2e" }}>
            <span className="text-xs text-amber-400 font-medium">📋 </span>
            <span className="text-xs text-slate-300">{job.rules}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-full min-h-screen" style={{ background: COLOR.navy }}>
      {/* ── Left Filter Panel ─────────────────────────────── */}
      <div className={`${showFilters ? "w-72" : "w-0 overflow-hidden"} transition-all duration-300 flex-shrink-0 border-r border-slate-800 flex flex-col`}
        style={{ background: COLOR.navyLight }}>
        <div className="p-5 flex-1 overflow-y-auto">
          {/* Search bar */}
          <div className="relative mb-5">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setSwipeKey(k => k + 1); }}
              placeholder="Search jobs, skills, companies…"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500"
            />
            {query && (
              <button onClick={() => { setQuery(""); setSwipeKey(k => k + 1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category filter */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Category</span>
              {selectedCats.length > 0 && (
                <button onClick={() => { setSelectedCats([]); setSwipeKey(k => k + 1); }}
                  className="text-xs text-blue-400 hover:text-blue-300">Clear</button>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => toggleCat(c.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left ${selectedCats.includes(c.id) ? "text-white border border-blue-500" : "text-slate-400 hover:text-white hover:bg-slate-700 border border-transparent"}`}
                  style={selectedCats.includes(c.id) ? { background: "#1E3A5F" } : {}}>
                  <span className="text-base">{c.icon}</span>
                  <span className="flex-1">{c.label}</span>
                  {selectedCats.includes(c.id) && <CheckCircle size={14} className="text-blue-400 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Location / Distance */}
          <div className="mb-5">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-3">Location Radius</span>

            {/* GPS status */}
            {locStatus === "idle" && (
              <button onClick={requestLocation}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-blue-600 text-blue-400 text-sm hover:bg-blue-900/30 transition-all mb-3">
                <MapPin size={15} /> Detect my location
              </button>
            )}
            {locStatus === "loading" && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-slate-400 text-sm mb-3">
                <RefreshCw size={14} className="animate-spin" /> Detecting…
              </div>
            )}
            {locStatus === "granted" && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-green-900/40 border border-green-700 text-green-300 text-xs mb-3">
                <CheckCircle size={13} /> Location detected
                <button onClick={() => { setUserLocation(null); setLocStatus("idle"); }}
                  className="ml-auto text-slate-400 hover:text-white"><X size={12} /></button>
              </div>
            )}
            {locStatus === "denied" && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-900/40 border border-red-700 text-red-300 text-xs mb-3">
                <AlertTriangle size={13} /> Location access denied
              </div>
            )}

            {/* Demo location picker */}
            {locStatus !== "granted" && (
              <div className="mb-3">
                <p className="text-xs text-slate-500 mb-2">Or pick a demo location:</p>
                <div className="flex flex-col gap-1">
                  {[
                    { label: "Koramangala", lat: 12.9352, lng: 77.6245 },
                    { label: "Indiranagar", lat: 12.9784, lng: 77.6408 },
                    { label: "Jayanagar", lat: 12.9256, lng: 77.5834 },
                    { label: "Whitefield", lat: 12.9698, lng: 77.7499 },
                  ].map(loc => (
                    <button key={loc.label} onClick={() => { setUserLocation({ lat: loc.lat, lng: loc.lng }); setLocStatus("granted"); }}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-700 transition-all text-left border border-transparent hover:border-slate-600">
                      <MapPin size={11} className="text-blue-400" /> {loc.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Radius chips */}
            <div className="grid grid-cols-3 gap-1.5">
              {RADIUS_OPTIONS.map(r => (
                <button key={r.value} onClick={() => { setRadius(r.value); setSwipeKey(k => k + 1); }}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all ${radius === r.value ? "text-white" : "text-slate-400 bg-slate-800 hover:text-white"}`}
                  style={radius === r.value ? { background: COLOR.blue } : {}}>
                  {r.label}
                </button>
              ))}
            </div>

            {/* Include online toggle */}
            <button onClick={() => { setIncludeOnline(v => !v); setSwipeKey(k => k + 1); }}
              className={`mt-2 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${includeOnline ? "bg-purple-900/40 border border-purple-700 text-purple-300" : "bg-slate-800 border border-slate-600 text-slate-400"}`}>
              <span>🌐</span>
              <span>Include Remote/Online jobs</span>
              <div className={`ml-auto w-8 h-4 rounded-full transition-all relative ${includeOnline ? "bg-purple-500" : "bg-slate-600"}`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${includeOnline ? "left-4" : "left-0.5"}`} />
              </div>
            </button>
          </div>

          {/* Rate range */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Max Rate</span>
              <span className="text-sm font-bold text-green-400">₹{maxRate}/hr</span>
            </div>
            <input type="range" min={100} max={1200} step={50} value={maxRate}
              onChange={e => { setMaxRate(Number(e.target.value)); setSwipeKey(k => k + 1); }}
              className="w-full accent-blue-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>₹100</span><span>₹1,200</span>
            </div>
          </div>

          {/* Sort */}
          <div className="mb-2">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-2">Sort by</span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { v: "relevance", l: "Relevance" },
                { v: "rate_desc", l: "Highest Pay" },
                { v: "rate_asc", l: "Lowest Pay" },
                { v: "distance", l: "Nearest First" },
              ].map(s => (
                <button key={s.v} onClick={() => { setSortBy(s.v); setSwipeKey(k => k + 1); }}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all ${sortBy === s.v ? "text-white" : "text-slate-400 bg-slate-800 hover:text-white"}`}
                  style={sortBy === s.v ? { background: COLOR.blue } : {}}>
                  {s.l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Results ───────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-800 flex-shrink-0" style={{ background: COLOR.navyLight }}>
          <button onClick={() => setShowFilters(v => !v)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-600 text-slate-300 hover:text-white hover:border-slate-400 text-sm transition-all">
            <Filter size={15} /> {showFilters ? "Hide" : "Show"} Filters
          </button>

          <div className="flex-1">
            <span className="text-sm font-bold text-white">{filteredJobs.length} jobs found</span>
            {userLocation && locStatus === "granted" && (
              <span className="text-xs text-slate-400 ml-2">· {nearbyCount} nearby · {onlineCount} online</span>
            )}
            {selectedCats.length > 0 && (
              <span className="text-xs text-blue-400 ml-2">· {selectedCats.length} category filter{selectedCats.length > 1 ? "s" : ""}</span>
            )}
          </div>

          {/* Active filter chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {selectedCats.map(id => {
              const cat = CATEGORIES.find(c => c.id === id);
              return (
                <span key={id} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blue-900 text-blue-300 border border-blue-700">
                  {cat?.icon} {cat?.label}
                  <button onClick={() => toggleCat(id)} className="ml-0.5 hover:text-white"><X size={10} /></button>
                </span>
              );
            })}
            {userLocation && locStatus === "granted" && radius < 9999 && (
              <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-900 text-green-300 border border-green-700">
                <MapPin size={10} /> Within {radius}km
              </span>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-700 bg-slate-800">
            <button onClick={() => setViewMode("swipe")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "swipe" ? "text-white" : "text-slate-400 hover:text-white"}`}
              style={viewMode === "swipe" ? { background: COLOR.blue } : {}}>
              <RefreshCw size={12} /> Swipe
            </button>
            <button onClick={() => setViewMode("list")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "list" ? "text-white" : "text-slate-400 hover:text-white"}`}
              style={viewMode === "list" ? { background: COLOR.blue } : {}}>
              <FileText size={12} /> List
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-auto">
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center px-8">
              <Search size={56} className="text-slate-700 mb-4" />
              <p className="text-xl font-bold text-white mb-2">No jobs match your filters</p>
              <p className="text-slate-400 mb-6 max-w-sm">Try expanding your radius, clearing category filters, or including online jobs.</p>
              <div className="flex gap-3">
                <button onClick={() => { setSelectedCats([]); setRadius(9999); setQuery(""); setSwipeKey(k => k + 1); }}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>
                  Clear All Filters
                </button>
                {locStatus !== "granted" && (
                  <button onClick={requestLocation}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-green-600 text-green-400 hover:bg-green-900 transition-all">
                    Enable Location
                  </button>
                )}
              </div>
            </div>
          ) : viewMode === "swipe" ? (
            <div className="py-8 px-6 flex justify-center">
              <SwipeCardStack key={swipeKey} cards={filteredJobs} onSwipe={onSwipe} renderCard={renderJobCard} />
            </div>
          ) : (
            /* ── List View ── */
            <div className="p-6 grid grid-cols-2 gap-4">
              {filteredJobs.map(job => (
                <div key={job.id} className="rounded-2xl border border-slate-700 p-5 hover:border-slate-500 transition-all group cursor-pointer"
                  style={{ background: COLOR.surface }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xl">{CATEGORIES.find(c => c.id === job.category)?.icon}</span>
                      <Badge label={CATEGORIES.find(c => c.id === job.category)?.label || job.category} color="cyan" />
                      {job.lat === null && <Badge label="Remote" color="blue" />}
                    </div>
                    {job._distance !== null ? (
                      <span className="text-xs font-bold text-green-400 flex items-center gap-1 flex-shrink-0">
                        <MapPin size={11} />{distanceLabel(job._distance)}
                      </span>
                    ) : job.lat === null ? (
                      <span className="text-xs text-purple-400 flex items-center gap-1">🌐 Online</span>
                    ) : (
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin size={11} />{job.area || job.location}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-white text-base mb-1 group-hover:text-blue-300 transition-colors">{job.title}</h3>
                  <p className="text-xs text-blue-400 font-medium mb-2">{job.company}</p>
                  <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">{job.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1"><Clock size={11} />{job.duration}</span>
                      <span className="flex items-center gap-1"><MapPin size={11} />{job.area || job.location}</span>
                    </div>
                    <span className="text-base font-black text-green-400">₹{job.rate}<span className="text-xs font-normal text-slate-400">/hr</span></span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => onSwipe(job, "right")}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
                      style={{ background: COLOR.green }}>
                      <Check size={13} /> Apply
                    </button>
                    <button onClick={() => onSwipe(job, "left")}
                      className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-600 text-slate-400 hover:border-red-600 hover:text-red-400 transition-all">
                      <X size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SWIPE JOBS (SEEKER) ──────────────────────────────────────────────────────
function SwipeJobs({ user, jobs, onSwipe }) {
  return <SearchJobs user={user} jobs={jobs} onSwipe={onSwipe} />;
}


// ─── SEARCH CANDIDATES (HIRER) ────────────────────────────────────────────────
const AVAILABILITY_OPTIONS = ["Any", "Mornings", "Evenings", "Weekends", "Flexible", "Night shifts", "Day shifts"];
const LANGUAGE_OPTIONS = ["Any", "English", "Hindi", "Kannada", "Tamil", "Telugu", "Malayalam", "French"];

function SearchCandidates({ user, seekers, onSwipe }) {
  const [query, setQuery] = useState("");
  const [selectedCats, setSelectedCats] = useState([]);
  const [radius, setRadius] = useState(5);
  const [maxRate, setMaxRate] = useState(1200);
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [availability, setAvailability] = useState("Any");
  const [language, setLanguage] = useState("Any");
  const [includeRemote, setIncludeRemote] = useState(true);
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState("swipe");
  const [userLocation, setUserLocation] = useState(null);
  const [locStatus, setLocStatus] = useState("idle");
  const [showFilters, setShowFilters] = useState(true);
  const [swipeKey, setSwipeKey] = useState(0);

  const rekey = () => setSwipeKey(k => k + 1);

  const requestLocation = () => {
    setLocStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => { setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setLocStatus("granted"); },
      () => setLocStatus("denied"),
      { timeout: 8000 }
    );
  };

  const toggleCat = (id) => { setSelectedCats(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]); rekey(); };

  // ── Collect all unique skills across seekers for skill cloud ─────────────
  const allSkills = [...new Set(seekers.flatMap(s => s.skills))].sort();
  const [selectedSkills, setSelectedSkills] = useState([]);
  const toggleSkill = (sk) => { setSelectedSkills(prev => prev.includes(sk) ? prev.filter(s => s !== sk) : [...prev, sk]); rekey(); };

  // ── Filter pipeline ──────────────────────────────────────────────────────
  const filtered = seekers
    .filter(s => !s.swipedBy?.includes(user.id))
    .filter(s => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return s.name.toLowerCase().includes(q) ||
        s.bio.toLowerCase().includes(q) ||
        s.experience.toLowerCase().includes(q) ||
        (s.area || s.location || "").toLowerCase().includes(q) ||
        s.skills.some(sk => sk.toLowerCase().includes(q)) ||
        s.languages.some(l => l.toLowerCase().includes(q));
    })
    .filter(s => selectedCats.length === 0 || selectedCats.includes(s.category))
    .filter(s => selectedSkills.length === 0 || selectedSkills.every(sk => s.skills.includes(sk)))
    .filter(s => s.rate <= maxRate)
    .filter(s => s.rating >= minRating)
    .filter(s => !verifiedOnly || s.verified)
    .filter(s => availability === "Any" || s.availability.toLowerCase().includes(availability.toLowerCase()))
    .filter(s => language === "Any" || s.languages.includes(language))
    .filter(s => {
      if (s.lat === null) return includeRemote;
      if (!userLocation || locStatus !== "granted") return true;
      return haversineKm(userLocation.lat, userLocation.lng, s.lat, s.lng) <= radius;
    })
    .map(s => ({
      ...s,
      _distance: (s.lat && userLocation && locStatus === "granted")
        ? haversineKm(userLocation.lat, userLocation.lng, s.lat, s.lng)
        : null,
    }))
    .sort((a, b) => {
      if (sortBy === "rate_asc") return a.rate - b.rate;
      if (sortBy === "rate_desc") return b.rate - a.rate;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "jobs") return b.jobs - a.jobs;
      if (sortBy === "distance") {
        if (a._distance === null && b._distance === null) return 0;
        if (a._distance === null) return 1;
        if (b._distance === null) return -1;
        return a._distance - b._distance;
      }
      return 0;
    });

  const nearbyCount = filtered.filter(s => s.lat !== null).length;
  const remoteCount = filtered.filter(s => s.lat === null).length;
  const verifiedCount = filtered.filter(s => s.verified).length;

  const activeFiltersCount = [
    selectedCats.length > 0,
    selectedSkills.length > 0,
    maxRate < 1200,
    minRating > 0,
    verifiedOnly,
    availability !== "Any",
    language !== "Any",
    locStatus === "granted",
  ].filter(Boolean).length;

  const clearAll = () => {
    setQuery(""); setSelectedCats([]); setSelectedSkills([]);
    setMaxRate(1200); setMinRating(0); setVerifiedOnly(false);
    setAvailability("Any"); setLanguage("Any");
    rekey();
  };

  // ── Swipe card renderer ──────────────────────────────────────────────────
  const renderSeekerCard = (seeker) => (
    <div className="p-5 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        {seeker.verified
          ? <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-green-900 text-green-300 border border-green-700 flex items-center gap-1"><CheckCircle size={10} /> Police Verified</span>
          : <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-amber-900 text-amber-300 border border-amber-700">Pending Verification</span>
        }
        <Badge label={CATEGORIES.find(c => c.id === seeker.category)?.label || seeker.category} color="cyan" />
        {seeker._distance !== null && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-900 text-green-300 border border-green-700 flex items-center gap-1 font-medium">
            <MapPin size={10} />{distanceLabel(seeker._distance)}
          </span>
        )}
        {seeker.lat === null && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-purple-900 text-purple-300 border border-purple-700 font-medium">🌐 Remote</span>
        )}
      </div>
      <div className="flex items-center gap-3 mb-3">
        <Avatar name={seeker.name} size={14} color={COLOR.blue} />
        <div>
          <h2 className="text-lg font-black text-white leading-tight">{seeker.name}</h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={11} fill={i <= Math.round(seeker.rating) ? "currentColor" : "none"} />
              ))}
            </div>
            <span className="text-sm font-bold text-amber-300">{seeker.rating}</span>
            <span className="text-slate-500 text-xs">·</span>
            <span className="text-xs text-slate-400">{seeker.jobs} sessions</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-slate-300 mb-3 leading-relaxed flex-1">{seeker.bio}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {seeker.skills.slice(0, 5).map(sk => (
          <span key={sk}
            className={`text-xs px-2 py-0.5 rounded-lg font-medium transition-colors ${selectedSkills.includes(sk) ? "bg-blue-800 text-blue-200 border border-blue-500" : "bg-slate-700 text-slate-300"}`}>
            {sk}
          </span>
        ))}
        {seeker.skills.length > 5 && <span className="text-xs text-slate-500 px-1">+{seeker.skills.length - 5} more</span>}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
          <div className="text-xs text-slate-400 mb-0.5">Rate</div>
          <div className="text-sm font-black text-green-400">₹{seeker.rate}/hr</div>
        </div>
        <div className="p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
          <div className="text-xs text-slate-400 mb-0.5">Availability</div>
          <div className="text-xs font-bold text-white truncate">{seeker.availability}</div>
        </div>
        <div className="p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
          <div className="text-xs text-slate-400 mb-0.5">Location</div>
          <div className="text-xs font-bold text-white truncate">{seeker.area || seeker.location}</div>
        </div>
        <div className="p-2.5 rounded-xl" style={{ background: COLOR.navyLight }}>
          <div className="text-xs text-slate-400 mb-0.5">Languages</div>
          <div className="text-xs font-bold text-white truncate">{seeker.languages.slice(0, 2).join(", ")}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full min-h-screen" style={{ background: COLOR.navy }}>

      {/* ── Left Filter Panel ─────────────────────────────────────────── */}
      <div className={`${showFilters ? "w-72" : "w-0 overflow-hidden"} transition-all duration-300 flex-shrink-0 border-r border-slate-800 flex flex-col`}
        style={{ background: COLOR.navyLight }}>
        <div className="p-5 flex-1 overflow-y-auto space-y-5">

          {/* Search */}
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={e => { setQuery(e.target.value); rekey(); }}
              placeholder="Name, skill, area, language…"
              className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
            {query && (
              <button onClick={() => { setQuery(""); rekey(); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"><X size={13} /></button>
            )}
          </div>

          {/* Category */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Profession</span>
              {selectedCats.length > 0 && <button onClick={() => { setSelectedCats([]); rekey(); }} className="text-xs text-blue-400 hover:text-blue-300">Clear</button>}
            </div>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => toggleCat(c.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all text-left border ${selectedCats.includes(c.id) ? "border-blue-500 text-white" : "border-transparent text-slate-400 hover:text-white hover:bg-slate-700"}`}
                  style={selectedCats.includes(c.id) ? { background: "#1E3A5F" } : {}}>
                  <span>{c.icon}</span>
                  <span className="flex-1">{c.label}</span>
                  {selectedCats.includes(c.id) && <CheckCircle size={13} className="text-blue-400" />}
                </button>
              ))}
            </div>
          </div>

          {/* Skills cloud */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Skills</span>
              {selectedSkills.length > 0 && <button onClick={() => { setSelectedSkills([]); rekey(); }} className="text-xs text-blue-400 hover:text-blue-300">Clear ({selectedSkills.length})</button>}
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
              {allSkills.map(sk => (
                <button key={sk} onClick={() => toggleSkill(sk)}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${selectedSkills.includes(sk) ? "text-white border border-blue-500" : "bg-slate-700 text-slate-400 hover:text-white hover:bg-slate-600"}`}
                  style={selectedSkills.includes(sk) ? { background: "#1E3A5F" } : {}}>
                  {sk}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-2.5">Distance from You</span>
            {locStatus === "idle" && (
              <button onClick={requestLocation}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-dashed border-blue-600 text-blue-400 text-sm hover:bg-blue-900/30 transition-all mb-2">
                <MapPin size={14} /> Detect my location
              </button>
            )}
            {locStatus === "loading" && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 text-slate-400 text-sm mb-2">
                <RefreshCw size={13} className="animate-spin" /> Detecting…
              </div>
            )}
            {locStatus === "granted" && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-green-900/40 border border-green-700 text-green-300 text-xs mb-2">
                <CheckCircle size={12} /> Location active
                <button onClick={() => { setUserLocation(null); setLocStatus("idle"); rekey(); }} className="ml-auto text-slate-400 hover:text-white"><X size={11} /></button>
              </div>
            )}
            {locStatus === "denied" && (
              <div className="px-3 py-2 rounded-xl bg-red-900/40 border border-red-700 text-red-300 text-xs mb-2 flex items-center gap-2">
                <AlertTriangle size={12} /> Location denied
              </div>
            )}
            {locStatus !== "granted" && (
              <div className="mb-2">
                <p className="text-xs text-slate-500 mb-1.5">Demo location:</p>
                <div className="flex flex-col gap-1">
                  {[
                    { label: "Koramangala", lat: 12.9352, lng: 77.6245 },
                    { label: "Indiranagar", lat: 12.9784, lng: 77.6408 },
                    { label: "Jayanagar", lat: 12.9256, lng: 77.5834 },
                    { label: "MG Road", lat: 12.9756, lng: 77.6097 },
                  ].map(loc => (
                    <button key={loc.label} onClick={() => { setUserLocation({ lat: loc.lat, lng: loc.lng }); setLocStatus("granted"); rekey(); }}
                      className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-700 transition-all text-left">
                      <MapPin size={10} className="text-blue-400" />{loc.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="grid grid-cols-3 gap-1">
              {RADIUS_OPTIONS.map(r => (
                <button key={r.value} onClick={() => { setRadius(r.value); rekey(); }}
                  className={`px-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${radius === r.value ? "text-white" : "text-slate-400 bg-slate-800 hover:text-white"}`}
                  style={radius === r.value ? { background: COLOR.blue } : {}}>
                  {r.label}
                </button>
              ))}
            </div>
            <button onClick={() => { setIncludeRemote(v => !v); rekey(); }}
              className={`mt-2 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${includeRemote ? "bg-purple-900/40 border border-purple-700 text-purple-300" : "bg-slate-800 border border-slate-600 text-slate-400"}`}>
              <span>🌐</span><span>Include Remote professionals</span>
              <div className={`ml-auto w-7 h-4 rounded-full transition-all relative ${includeRemote ? "bg-purple-500" : "bg-slate-600"}`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${includeRemote ? "left-3.5" : "left-0.5"}`} />
              </div>
            </button>
          </div>

          {/* Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Max Hourly Rate</span>
              <span className="text-sm font-bold text-green-400">₹{maxRate}/hr</span>
            </div>
            <input type="range" min={100} max={1200} step={50} value={maxRate}
              onChange={e => { setMaxRate(Number(e.target.value)); rekey(); }}
              className="w-full accent-blue-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1"><span>₹100</span><span>₹1,200</span></div>
          </div>

          {/* Min Rating */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">Min Rating</span>
              <span className="text-sm font-bold text-amber-400">{minRating > 0 ? `${minRating}★+` : "Any"}</span>
            </div>
            <div className="flex gap-1.5">
              {[0, 4.0, 4.5, 4.8].map(r => (
                <button key={r} onClick={() => { setMinRating(r); rekey(); }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${minRating === r ? "text-white" : "text-slate-400 bg-slate-800 hover:text-white"}`}
                  style={minRating === r ? { background: COLOR.amber } : {}}>
                  {r === 0 ? "All" : `${r}★`}
                </button>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-2">Availability</span>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABILITY_OPTIONS.map(a => (
                <button key={a} onClick={() => { setAvailability(a); rekey(); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${availability === a ? "text-white" : "text-slate-400 bg-slate-700 hover:text-white"}`}
                  style={availability === a ? { background: COLOR.blue } : {}}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-2">Language</span>
            <div className="flex flex-wrap gap-1.5">
              {LANGUAGE_OPTIONS.map(l => (
                <button key={l} onClick={() => { setLanguage(l); rekey(); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${language === l ? "text-white" : "text-slate-400 bg-slate-700 hover:text-white"}`}
                  style={language === l ? { background: COLOR.blue } : {}}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Verified only */}
          <button onClick={() => { setVerifiedOnly(v => !v); rekey(); }}
            className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all border ${verifiedOnly ? "bg-green-900/40 border-green-700 text-green-300" : "border-slate-600 text-slate-400 hover:border-slate-500 hover:text-white"}`}>
            <Shield size={15} />
            <span>Verified professionals only</span>
            <div className={`ml-auto w-8 h-4 rounded-full relative transition-all ${verifiedOnly ? "bg-green-500" : "bg-slate-600"}`}>
              <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${verifiedOnly ? "left-4" : "left-0.5"}`} />
            </div>
          </button>

          {/* Sort */}
          <div>
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wide block mb-2">Sort by</span>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { v: "relevance", l: "Relevance" },
                { v: "rating", l: "Top Rated" },
                { v: "rate_asc", l: "Lowest Rate" },
                { v: "rate_desc", l: "Highest Rate" },
                { v: "jobs", l: "Most Sessions" },
                { v: "distance", l: "Nearest" },
              ].map(s => (
                <button key={s.v} onClick={() => { setSortBy(s.v); rekey(); }}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold transition-all ${sortBy === s.v ? "text-white" : "text-slate-400 bg-slate-800 hover:text-white"}`}
                  style={sortBy === s.v ? { background: COLOR.blue } : {}}>
                  {s.l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Right: Results ─────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-800 flex-shrink-0 flex-wrap" style={{ background: COLOR.navyLight }}>
          <button onClick={() => setShowFilters(v => !v)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-600 text-slate-300 hover:text-white hover:border-slate-400 text-sm transition-all flex-shrink-0">
            <Filter size={14} />
            {showFilters ? "Hide" : "Filters"}
            {activeFiltersCount > 0 && (
              <span className="bg-blue-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">{activeFiltersCount}</span>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <span className="text-sm font-bold text-white">{filtered.length} professionals found</span>
            <span className="text-xs text-slate-400 ml-2">
              {locStatus === "granted" ? `· ${nearbyCount} nearby` : ""} · {remoteCount} remote · {verifiedCount} verified
            </span>
          </div>

          {/* Active filter chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {selectedCats.map(id => {
              const cat = CATEGORIES.find(c => c.id === id);
              return (
                <span key={id} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-blue-900 text-blue-300 border border-blue-700">
                  {cat?.icon} {cat?.label}
                  <button onClick={() => toggleCat(id)}><X size={10} /></button>
                </span>
              );
            })}
            {selectedSkills.map(sk => (
              <span key={sk} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-cyan-900 text-cyan-300 border border-cyan-700">
                {sk}<button onClick={() => toggleSkill(sk)}><X size={10} /></button>
              </span>
            ))}
            {verifiedOnly && (
              <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-900 text-green-300 border border-green-700">
                <Shield size={10} /> Verified only <button onClick={() => { setVerifiedOnly(false); rekey(); }}><X size={10} /></button>
              </span>
            )}
            {locStatus === "granted" && radius < 9999 && (
              <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-900 text-green-300 border border-green-700">
                <MapPin size={10} /> {radius}km
              </span>
            )}
            {activeFiltersCount > 1 && (
              <button onClick={clearAll} className="text-xs px-2 py-1 rounded-full border border-slate-600 text-slate-400 hover:text-red-400 hover:border-red-600 transition-all">
                Clear all
              </button>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl border border-slate-700 bg-slate-800 flex-shrink-0">
            <button onClick={() => setViewMode("swipe")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "swipe" ? "text-white" : "text-slate-400 hover:text-white"}`}
              style={viewMode === "swipe" ? { background: COLOR.blue } : {}}>
              <RefreshCw size={11} /> Swipe
            </button>
            <button onClick={() => setViewMode("list")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewMode === "list" ? "text-white" : "text-slate-400 hover:text-white"}`}
              style={viewMode === "list" ? { background: COLOR.blue } : {}}>
              <Users size={11} /> Grid
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center px-8">
              <Users size={56} className="text-slate-700 mb-4" />
              <p className="text-xl font-bold text-white mb-2">No professionals match your filters</p>
              <p className="text-slate-400 mb-6 max-w-sm">Try expanding your radius, removing skill filters, or turning off verified-only.</p>
              <button onClick={clearAll} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>
                Clear All Filters
              </button>
            </div>
          ) : viewMode === "swipe" ? (
            <div className="py-8 px-6 flex justify-center">
              <SwipeCardStack key={swipeKey} cards={filtered} onSwipe={onSwipe} renderCard={renderSeekerCard} />
            </div>
          ) : (
            /* ── Grid / List View ── */
            <div className="p-6 grid grid-cols-2 gap-4">
              {filtered.map(seeker => (
                <div key={seeker.id} className="rounded-2xl border border-slate-700 p-5 hover:border-slate-500 transition-all group"
                  style={{ background: COLOR.surface }}>
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar name={seeker.name} size={11} color={COLOR.blue} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-white group-hover:text-blue-300 transition-colors">{seeker.name}</h3>
                        {seeker.verified && <span className="text-xs px-1.5 py-0.5 rounded bg-green-900 text-green-300 flex items-center gap-0.5 font-medium"><CheckCircle size={9} /> Verified</span>}
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={11} className="text-amber-400" fill="currentColor" />
                        <span className="text-xs font-bold text-amber-300">{seeker.rating}</span>
                        <span className="text-xs text-slate-500">· {seeker.jobs} sessions</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-base font-black text-green-400">₹{seeker.rate}</div>
                      <div className="text-xs text-slate-400">/hr</div>
                    </div>
                  </div>

                  {/* Category + distance */}
                  <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                    <Badge label={CATEGORIES.find(c => c.id === seeker.category)?.label || seeker.category} color="cyan" />
                    {seeker._distance !== null
                      ? <span className="text-xs text-green-400 flex items-center gap-0.5 font-medium"><MapPin size={10} />{distanceLabel(seeker._distance)}</span>
                      : seeker.lat === null
                        ? <span className="text-xs text-purple-400">🌐 Remote</span>
                        : <span className="text-xs text-slate-400 flex items-center gap-0.5"><MapPin size={10} />{seeker.area}</span>
                    }
                  </div>

                  <p className="text-xs text-slate-400 mb-3 line-clamp-2 leading-relaxed">{seeker.bio}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {seeker.skills.slice(0, 4).map(sk => (
                      <span key={sk} className={`text-xs px-2 py-0.5 rounded font-medium ${selectedSkills.includes(sk) ? "bg-blue-800 text-blue-200" : "bg-slate-700 text-slate-300"}`}>{sk}</span>
                    ))}
                  </div>

                  {/* Meta row */}
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
                    <span className="flex items-center gap-1"><Clock size={10} />{seeker.availability}</span>
                    <span className="flex items-center gap-1">💬 {seeker.languages[0]}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button onClick={() => onSwipe(seeker, "right")}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90"
                      style={{ background: COLOR.blue }}>
                      <Check size={13} /> Shortlist
                    </button>
                    <button onClick={() => onSwipe(seeker, "left")}
                      className="px-3 py-2 rounded-xl text-xs font-bold border border-slate-600 text-slate-400 hover:border-red-600 hover:text-red-400 transition-all">
                      <X size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── SWIPE CANDIDATES (HIRER) ─────────────────────────────────────────────────
function SwipeCandidates({ user, seekers, onSwipe }) {
  return <SearchCandidates user={user} seekers={seekers} onSwipe={onSwipe} />;
}


// ─── MATCHES VIEW ─────────────────────────────────────────────────────────────
function MatchesView({ user, matches, setView, setActiveChat }) {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Your Matches</h1>
        <p className="text-slate-400 mt-1">{matches.length} mutual matches · chat is now unlocked</p>
      </div>
      {matches.length === 0 ? (
        <div className="text-center py-24">
          <CheckCircle size={64} className="text-slate-700 mx-auto mb-4" />
          <p className="text-white text-xl font-bold mb-2">No matches yet</p>
          <p className="text-slate-400 mb-6">Matches appear when both parties swipe right</p>
          <button onClick={() => setView("swipe")} className="px-6 py-3 rounded-xl font-semibold text-white" style={{ background: COLOR.blue }}>
            Start Swiping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {matches.map(m => (
            <div key={m.id} className="rounded-3xl border border-green-800 p-5" style={{ background: "#0D2A1A" }}>
              <div className="flex items-center justify-between mb-4">
                <Badge label="✓ MATCHED" color="green" />
                <span className="text-xs text-slate-500">{m.time || "Today"}</span>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Avatar name={user.role === "hirer" ? m.seekerName : m.hirerName} size={12} color={COLOR.green} />
                <div>
                  <div className="font-bold text-white">{user.role === "hirer" ? m.seekerName : m.hirerName}</div>
                  <div className="text-sm text-slate-400">{m.job}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="text-center p-2 rounded-xl bg-slate-800">
                  <div className="text-xs text-slate-400">Rate</div>
                  <div className="text-sm font-bold text-green-400">₹{m.rate}/hr</div>
                </div>
                <div className="text-center p-2 rounded-xl bg-slate-800">
                  <div className="text-xs text-slate-400">Category</div>
                  <div className="text-sm font-bold text-white">{m.category}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setActiveChat(m); setView("chat"); }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.blue }}>
                  <MessageSquare size={15} /> Chat
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border border-green-700 text-green-400 hover:bg-green-900 transition-all">
                  <Clock size={15} /> Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── CHAT ─────────────────────────────────────────────────────────────────────
function ChatView({ user, matches, activeChat, setActiveChat, chatMessages, setChatMessages }) {
  const [localMessages, setLocalMessages] = useState(chatMessages || MOCK_MESSAGES);
  const messages = chatMessages || localMessages;
  const setMessages = (updater) => {
    if (setChatMessages) setChatMessages(updater);
    else setLocalMessages(updater);
  };
  const [input, setInput] = useState("");
  const bottomRef = useRef();

  const chatKey = activeChat ? (activeChat.id.startsWith("dm") ? activeChat.id : `match-${activeChat.seekerId || "s1"}-${activeChat.hirerId || "h1"}`) : null;
  const currentMessages = chatKey ? (messages[chatKey] || []) : [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages]);

  const sendMessage = () => {
    if (!input.trim() || !chatKey) return;
    const newMsg = { from: user.id, text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => ({ ...prev, [chatKey]: [...(prev[chatKey] || []), newMsg] }));
    setInput("");
  };

  return (
    <div className="h-screen flex" style={{ background: COLOR.navy }}>
      {/* Sidebar */}
      <div className="w-72 border-r border-slate-800 flex flex-col" style={{ background: COLOR.navyLight }}>
        <div className="p-4 border-b border-slate-800">
          <h2 className="font-bold text-white mb-3">Messages</h2>
          <p className="text-xs text-slate-500">Chat unlocked after mutual match only</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {matches.length === 0 ? (
            <div className="p-6 text-center">
              <MessageSquare size={32} className="text-slate-600 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">No chats yet. Match first!</p>
            </div>
          ) : matches.map(m => (
            <button key={m.id} onClick={() => setActiveChat(m)}
              className={`w-full flex items-center gap-3 p-4 text-left border-b border-slate-800 hover:bg-slate-800 transition-all ${activeChat?.id === m.id ? "bg-slate-800" : ""}`}>
              <Avatar name={user.role === "hirer" ? m.seekerName : m.hirerName} size={10} color={COLOR.blue} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{user.role === "hirer" ? m.seekerName : m.hirerName}</div>
                <div className="text-xs text-slate-400 truncate">{m.job}</div>
              </div>
              <Badge label="Live" color="green" />
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {!activeChat ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <MessageSquare size={64} className="text-slate-700 mx-auto mb-4" />
            <p className="text-white font-bold text-xl mb-2">Select a conversation</p>
            <p className="text-slate-400">Choose a match from the left to start chatting</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex items-center gap-4 p-4 border-b border-slate-800" style={{ background: COLOR.navyLight }}>
            <Avatar name={user.role === "hirer" ? activeChat.seekerName : activeChat.hirerName} size={10} color={COLOR.blue} />
            <div>
              <div className="font-bold text-white">{user.role === "hirer" ? activeChat.seekerName : activeChat.hirerName}</div>
              <div className="text-xs text-green-400">● Online · Matched for: {activeChat.job}</div>
            </div>
            <div className="ml-auto flex gap-2">
              <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-blue-600 text-blue-400 hover:bg-blue-900 transition-all">
                Book Session
              </button>
              <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-600 text-slate-400 hover:border-red-600 hover:text-red-400 transition-all">
                Report
              </button>
            </div>
          </div>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="text-center">
              <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-full">🎉 You matched! Professional chat enabled.</span>
            </div>
            {currentMessages.map((msg, i) => {
              const isMe = msg.from === user.id;
              return (
                <div key={i} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs px-4 py-3 rounded-2xl text-sm ${isMe ? "text-white" : "bg-slate-700 text-white"}`}
                    style={isMe ? { background: COLOR.blue } : {}}>
                    <p>{msg.text}</p>
                    <p className={`text-xs mt-1 ${isMe ? "text-blue-200" : "text-slate-400"}`}>{msg.time}</p>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
          {/* Input */}
          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-3">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type a professional message..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-600 bg-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500" />
              <button onClick={sendMessage} className="w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all hover:opacity-90"
                style={{ background: COLOR.blue }}>
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── EARNINGS DASHBOARD ───────────────────────────────────────────────────────
function EarningsDashboard({ user }) {
  const earnings = [
    { date: "Feb 18", job: "Event Coordinator Help", hours: 4, rate: 400, total: 1600, status: "paid", client: "Nexus Events" },
    { date: "Feb 14", job: "Study Accountability Partner", hours: 6, rate: 200, total: 1200, status: "paid", client: "Self-Study Group" },
    { date: "Feb 10", job: "Yoga Session", hours: 1.5, rate: 600, total: 900, status: "paid", client: "ZenCorp Wellness" },
    { date: "Feb 5", job: "City Tour Guide", hours: 5, rate: 500, total: 2500, status: "pending", client: "GlobalBiz Travel" },
    { date: "Jan 28", job: "Python Tutoring", hours: 2, rate: 800, total: 1600, status: "paid", client: "TechLearn Hub" },
  ];
  const totalEarned = earnings.filter(e => e.status === "paid").reduce((acc, e) => acc + e.total, 0);
  const pending = earnings.filter(e => e.status === "pending").reduce((acc, e) => acc + e.total, 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">Earnings Dashboard</h1>
        <p className="text-slate-400 mt-1">Track your income and manage withdrawals</p>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Earned" value={`₹${totalEarned.toLocaleString()}`} icon={TrendingUp} color={COLOR.green} />
        <StatCard label="Pending (Escrow)" value={`₹${pending.toLocaleString()}`} icon={Clock} color={COLOR.amber} />
        <StatCard label="Available to Withdraw" value={`₹${(totalEarned * 0.8).toLocaleString()}`} icon={Wallet} color={COLOR.blue} />
        <StatCard label="Platform Commission" value="20%" icon={DollarSign} color={COLOR.muted} />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white">Session History</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border border-slate-600 text-slate-300 hover:border-slate-400">
              <Filter size={12} /> Filter
            </button>
          </div>
          <div className="space-y-3">
            {earnings.map((e, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-700 transition-all">
                <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <Briefcase size={16} className="text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{e.job}</div>
                  <div className="text-xs text-slate-400">{e.client} · {e.date}</div>
                </div>
                <div className="text-xs text-slate-400">{e.hours}hr × ₹{e.rate}</div>
                <div className="text-sm font-bold text-white">₹{e.total.toLocaleString()}</div>
                <Badge label={e.status === "paid" ? "Paid" : "Pending"} color={e.status === "paid" ? "green" : "amber"} />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-700 p-5" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-4">Withdraw Earnings</h3>
            <div className="bg-slate-800 rounded-xl p-4 mb-4 text-center">
              <div className="text-xs text-slate-400 mb-1">Available Balance</div>
              <div className="text-2xl font-black text-green-400">₹{(totalEarned * 0.8).toLocaleString()}</div>
            </div>
            <div className="space-y-2 mb-4">
              {["UPI", "Bank Transfer", "Wallet"].map(m => (
                <button key={m} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-600 hover:border-blue-500 transition-all text-left">
                  <Wallet size={15} className="text-slate-400" />
                  <span className="text-sm text-slate-300">{m}</span>
                </button>
              ))}
            </div>
            <button className="w-full py-3 rounded-xl font-bold text-white text-sm" style={{ background: COLOR.green }}>
              Withdraw Now
            </button>
          </div>
          <div className="rounded-3xl border border-slate-700 p-5" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-3">Active Session Timer</h3>
            <div className="text-center">
              <div className="text-4xl font-black text-white mb-2 font-mono">00:47:23</div>
              <div className="text-xs text-slate-400 mb-4">Event Support · Nexus Events</div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg text-xs font-bold bg-red-900 text-red-300 border border-red-700 hover:bg-red-800">
                  🆘 SOS
                </button>
                <button className="flex-1 py-2 rounded-lg text-xs font-bold bg-green-900 text-green-300 border border-green-700">
                  End Session
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
function AdminPanel({ jobs, setJobs, seekers, setSeekers }) {
  const [tab, setTab] = useState("overview");
  const pendingJobs = jobs.filter(j => j.status === "pending");
  const pendingProfiles = seekers.filter(s => !s.verified);

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <Shield size={28} className="text-blue-400" />
        <div>
          <h1 className="text-3xl font-black text-white">Admin Panel</h1>
          <p className="text-slate-400">Content moderation & platform management</p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 mb-8">
        <StatCard label="Total Jobs" value={jobs.length} icon={FileText} color={COLOR.blue} />
        <StatCard label="Pending Review" value={pendingJobs.length} icon={Clock} color={COLOR.amber} />
        <StatCard label="Active Users" value={142} icon={Users} color={COLOR.green} />
        <StatCard label="Reports" value={3} icon={AlertTriangle} color={COLOR.red} />
        <StatCard label="Banned Accounts" value={2} icon={Ban} color={COLOR.muted} />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: "overview", l: "Overview" },
          { id: "jobs", l: `Job Reviews (${pendingJobs.length})` },
          { id: "profiles", l: `Profile Reviews (${pendingProfiles.length})` },
          { id: "reports", l: "Reports" },
          { id: "moderation", l: "AI Moderation" },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${tab === t.id ? "text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
            style={tab === t.id ? { background: COLOR.blue } : {}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-5">Platform Health</h3>
            {[
              { label: "Job Approval Rate", value: "94%", color: COLOR.green },
              { label: "Profile Verification Rate", value: "87%", color: COLOR.blue },
              { label: "Match Success Rate", value: "62%", color: COLOR.cyan },
              { label: "Dispute Resolution", value: "98%", color: COLOR.amber },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between mb-4">
                <span className="text-sm text-slate-300">{m.label}</span>
                <span className="font-bold text-sm" style={{ color: m.color }}>{m.value}</span>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-5">AI Moderation Status</h3>
            <div className="space-y-3">
              {[
                { label: "Keyword Scanner", status: "Active", icon: "🛡️" },
                { label: "Romance/Dating Filter", status: "Blocking", icon: "🚫" },
                { label: "ID Verification System", status: "Active", icon: "✅" },
                { label: "Profanity Filter", status: "Active", icon: "🔒" },
                { label: "Image Content Scanner", status: "Active", icon: "👁️" },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-3 p-3 rounded-xl bg-slate-700">
                  <span>{s.icon}</span>
                  <span className="text-sm text-slate-200 flex-1">{s.label}</span>
                  <Badge label={s.status} color={s.status === "Blocking" ? "red" : "green"} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "jobs" && (
        <div className="space-y-4">
          {pendingJobs.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <CheckCircle size={48} className="mx-auto mb-3 text-green-600" />
              All job posts have been reviewed!
            </div>
          )}
          {pendingJobs.map(j => (
            <div key={j.id} className="rounded-2xl border border-amber-800 p-5 flex items-start gap-4" style={{ background: "#1A1200" }}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-white">{j.title}</h3>
                  <Badge label="Pending Review" color="amber" />
                </div>
                <p className="text-sm text-slate-400 mb-2">{j.description}</p>
                <div className="text-xs text-slate-500">₹{j.rate}/hr · {j.location} · Posted by {j.company}</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => setJobs(prev => prev.map(x => x.id === j.id ? { ...x, status: "approved" } : x))}
                  className="px-3 py-2 rounded-xl text-sm font-semibold bg-green-900 text-green-300 border border-green-700 hover:bg-green-800 flex items-center gap-1">
                  <CheckCircle size={14} /> Approve
                </button>
                <button onClick={() => setJobs(prev => prev.filter(x => x.id !== j.id))}
                  className="px-3 py-2 rounded-xl text-sm font-semibold bg-red-900 text-red-300 border border-red-700 hover:bg-red-800 flex items-center gap-1">
                  <XCircle size={14} /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "profiles" && (
        <div className="space-y-4">
          {pendingProfiles.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <CheckCircle size={48} className="mx-auto mb-3 text-green-600" />
              All profiles have been reviewed!
            </div>
          )}
          {pendingProfiles.map(s => (
            <div key={s.id} className="rounded-2xl border border-slate-700 p-5 flex items-center gap-4" style={{ background: COLOR.surface }}>
              <Avatar name={s.name} size={12} color={COLOR.blue} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white">{s.name}</h3>
                  <Badge label="Unverified" color="amber" />
                </div>
                <p className="text-xs text-slate-400">{s.experience} · ₹{s.rate}/hr</p>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {s.skills.slice(0, 3).map(sk => <span key={sk} className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{sk}</span>)}
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSeekers(prev => prev.map(x => x.id === s.id ? { ...x, verified: true } : x))}
                  className="px-3 py-2 rounded-xl text-sm font-semibold bg-green-900 text-green-300 border border-green-700 hover:bg-green-800">
                  Verify
                </button>
                <button className="px-3 py-2 rounded-xl text-sm font-semibold bg-red-900 text-red-300 border border-red-700 hover:bg-red-800">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "reports" && (
        <div className="space-y-4">
          {[
            { user: "Unknown User #44", reason: "Attempted to arrange personal meeting outside platform", severity: "High", date: "Today" },
            { user: "Job Post #39", reason: "Vague description flagged by AI — potential policy violation", severity: "Medium", date: "Yesterday" },
            { user: "Unknown User #71", reason: "Used inappropriate language in chat", severity: "Low", date: "2 days ago" },
          ].map((r, i) => (
            <div key={i} className="rounded-2xl border border-red-900 p-5" style={{ background: "#1A0A0A" }}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Flag size={14} className="text-red-400" />
                    <span className="font-bold text-white">{r.user}</span>
                    <Badge label={r.severity} color={r.severity === "High" ? "red" : r.severity === "Medium" ? "amber" : "cyan"} />
                  </div>
                  <p className="text-sm text-slate-300 mb-1">{r.reason}</p>
                  <p className="text-xs text-slate-500">{r.date}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-900 text-red-300 border border-red-700">Ban User</button>
                  <button className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-600 text-slate-400">Dismiss</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "moderation" && (
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-4">Blocked Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {["escort", "date", "romance", "girlfriend", "boyfriend", "relationship", "hookup", "NSA", "personal", "intimate", "massage (sexual)"].map(kw => (
                <span key={kw} className="text-xs px-2.5 py-1 rounded-lg bg-red-900 text-red-300 border border-red-700 font-mono">{kw}</span>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input placeholder="Add keyword..." className="flex-1 px-3 py-2 rounded-xl border border-slate-600 bg-slate-800 text-white text-sm focus:outline-none" />
              <button className="px-3 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: COLOR.red }}>
                <Plus size={14} />
              </button>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700 p-6" style={{ background: COLOR.surface }}>
            <h3 className="font-bold text-white mb-4">AI Moderation Log</h3>
            <div className="space-y-3 text-xs font-mono">
              {[
                { time: "14:23", action: "BLOCKED", detail: "Job post #52 — keyword 'escort' detected" },
                { time: "13:10", action: "WARNED", detail: "Profile #89 — photo content review flagged" },
                { time: "11:45", action: "APPROVED", detail: "Job post #51 — content clean" },
                { time: "10:30", action: "BLOCKED", detail: "Chat msg — attempted external contact sharing" },
                { time: "09:15", action: "APPROVED", detail: "Profile #88 — ID verified successfully" },
              ].map((l, i) => (
                <div key={i} className={`flex items-start gap-2 p-2 rounded-lg ${l.action === "BLOCKED" ? "bg-red-900/30 text-red-300" : l.action === "APPROVED" ? "bg-green-900/30 text-green-300" : "bg-amber-900/30 text-amber-300"}`}>
                  <span className="text-slate-500">{l.time}</span>
                  <span className="font-bold">[{l.action}]</span>
                  <span className="text-slate-300">{l.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MATCH MODAL ──────────────────────────────────────────────────────────────
function MatchModal({ match, onClose, onChat }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.85)" }}>
      <div className="rounded-3xl border-2 border-green-500 p-8 text-center max-w-sm w-full mx-4" style={{ background: COLOR.navy }}>
        <div className="text-6xl mb-4">🎉</div>
        <div className="text-green-400 font-black text-2xl mb-2">It's a Match!</div>
        <p className="text-slate-300 mb-2">Both parties are interested!</p>
        <p className="text-sm text-slate-400 mb-6">Chat is now unlocked. Start a professional conversation to discuss the opportunity.</p>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full border-2 border-green-500 flex items-center justify-center text-2xl" style={{ background: COLOR.surface }}>👤</div>
          <div className="text-green-400 font-black text-2xl">⟷</div>
          <div className="w-16 h-16 rounded-full border-2 border-blue-500 flex items-center justify-center text-2xl" style={{ background: COLOR.surface }}>💼</div>
        </div>
        <div className="flex gap-3">
          <button onClick={onChat} className="flex-1 py-3 rounded-xl font-bold text-white text-sm" style={{ background: COLOR.blue }}>
            Open Chat
          </button>
          <button onClick={onClose} className="flex-1 py-3 rounded-xl font-bold text-slate-300 text-sm border border-slate-600 hover:border-slate-400">
            Continue Swiping
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function Probees() {
  const [screen, setScreen] = useState("landing"); // landing | demo-chooser | auth | app
  const [user, setUser] = useState(null);
  const [view, setView] = useState("home");
  const [jobs, setJobs] = useState(MOCK_JOBS);
  const [seekers, setSeekers] = useState(MOCK_SEEKERS);
  const [matches, setMatches] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [matchModal, setMatchModal] = useState(null);
  const [activeChat, setActiveChat] = useState(null);
  const [chatMessages, setChatMessages] = useState(MOCK_MESSAGES);

  const handleLogin = (userData) => {
    setUser(userData);
    setScreen("app");
    setView("home");
    setMatches([]);
    setAppliedJobs([]);
  };

  // ── Demo entry ──────────────────────────────────────────────────────────────
  const handleSelectDemo = (role) => {
    if (role === "signup") { setScreen("auth"); return; }
    const demoUser = DEMO_USERS[role];
    setUser(demoUser);
    // Pre-load demo state
    if (role === "hirer") {
      setMatches(DEMO_MATCHES_HIRER);
      setAppliedJobs([]);
    } else {
      setMatches(DEMO_MATCHES_SEEKER);
      setAppliedJobs(DEMO_APPLIED_JOBS);
    }
    setChatMessages({ ...MOCK_MESSAGES, ...DEMO_MESSAGES_DATA });
    setScreen("app");
    setView("home");
  };

  const handleExitDemo = () => {
    setUser(null);
    setMatches([]);
    setAppliedJobs([]);
    setChatMessages(MOCK_MESSAGES);
    setScreen("demo-chooser");
  };

  const handleLogout = () => {
    setUser(null);
    setMatches([]);
    setAppliedJobs([]);
    setChatMessages(MOCK_MESSAGES);
    setScreen("landing");
    setView("home");
  };

  // Seeker swipes on a job
  const handleJobSwipe = (job, dir) => {
    setJobs(prev => prev.map(j => j.id === job.id ? { ...j, swipedBy: [...(j.swipedBy || []), user.id] } : j));
    if (dir === "right") {
      setAppliedJobs(prev => [...prev, job]);
      if (Math.random() < 0.4) {
        const newMatch = {
          id: `m-${Date.now()}`, job: job.title, rate: job.rate, category: job.category,
          seekerId: user.id, seekerName: user.name, hirerId: job.postedBy, hirerName: job.company,
          time: "Just now",
        };
        setMatches(prev => [...prev, newMatch]);
        setMatchModal(newMatch);
      }
    }
  };

  // Hirer swipes on a candidate
  const handleCandidateSwipe = (seeker, dir) => {
    setSeekers(prev => prev.map(s => s.id === seeker.id ? { ...s, swipedBy: [...(s.swipedBy || []), user.id] } : s));
    if (dir === "right") {
      if (Math.random() < 0.3) {
        const newMatch = {
          id: `m-${Date.now()}`, job: "Your recent job post", rate: seeker.rate, category: "Various",
          seekerId: seeker.id, seekerName: seeker.name, hirerId: user.id, hirerName: user.name,
          time: "Just now",
        };
        setMatches(prev => [...prev, newMatch]);
        setMatchModal(newMatch);
      }
    }
  };

  const handleCloseMatchModal = () => setMatchModal(null);
  const handleOpenChat = () => { setActiveChat(matchModal); setMatchModal(null); setView("chat"); };

  const badge = {
    chat: matches.length > 0 ? Math.min(matches.length, 9) : 0,
    matches: matches.length,
  };

  if (screen === "landing") {
    return <LandingPage onGetStarted={() => setScreen("auth")} onTryDemo={() => setScreen("demo-chooser")} />;
  }
  if (screen === "demo-chooser") {
    return <DemoChooser onSelectDemo={handleSelectDemo} onBack={() => setScreen("landing")} />;
  }
  if (screen === "auth") {
    return <AuthFlow onLogin={handleLogin} />;
  }

  const renderView = () => {
    if (!user) return null;
    switch (view) {
      case "home":
        return user.role === "hirer"
          ? <HirerHome user={user} jobs={jobs} matches={matches} setView={setView} />
          : <SeekerHome user={user} matches={matches} appliedJobs={appliedJobs} setView={setView} />;
      case "swipe":
        return user.role === "hirer"
          ? <SwipeCandidates user={user} seekers={seekers} onSwipe={handleCandidateSwipe} />
          : <SwipeJobs user={user} jobs={jobs} onSwipe={handleJobSwipe} />;
      case "matches":
        return <MatchesView user={user} matches={matches} setView={setView} setActiveChat={setActiveChat} />;
      case "chat":
        return <ChatView user={user} matches={matches} activeChat={activeChat} setActiveChat={setActiveChat} chatMessages={chatMessages} setChatMessages={setChatMessages} />;
      case "jobs":
        return <HirerJobs user={user} jobs={jobs} setJobs={setJobs} />;
      case "earnings":
        return <EarningsDashboard user={user} />;
      case "admin":
        return <AdminPanel jobs={jobs} setJobs={setJobs} seekers={seekers} setSeekers={setSeekers} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <Shell user={user} view={view} setView={setView} onLogout={handleLogout} badge={badge} onExitDemo={handleExitDemo}>
        {renderView()}
      </Shell>
      {matchModal && (
        <MatchModal match={matchModal} onClose={handleCloseMatchModal} onChat={handleOpenChat} />
      )}
    </div>
  );
}