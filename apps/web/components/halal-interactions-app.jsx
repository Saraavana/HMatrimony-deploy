"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const oS = useState;
const oE = useEffect;
const oR = useRef;
const pS = useState;
const nS = useState;
const nE = useEffect;
const dS = useState;
const dE = useEffect;
const uS = useState;
const uE = useEffect;
const uCB = useCallback;

const Icon = ({ d, size = 18, stroke = 1.5, fill = "none", style, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    {...rest}
  >
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

const I = {
  arrow: (props) => <Icon {...props} d="M5 12h14M13 6l6 6-6 6" />,
  arrowL: (props) => <Icon {...props} d="M19 12H5M11 6l-6 6 6 6" />,
  check: (props) => <Icon {...props} d="M4 12l5 5L20 6" />,
  x: (props) => <Icon {...props} d="M6 6l12 12M18 6L6 18" />,
  plus: (props) => <Icon {...props} d="M12 5v14M5 12h14" />,
  shield: (props) => <Icon {...props} d="M12 3l8 3v6c0 4.5-3.4 8.4-8 9-4.6-.6-8-4.5-8-9V6l8-3z" />,
  user: (props) => <Icon {...props} d="M4 20c1.5-3 4.5-5 8-5s6.5 2 8 5M12 12a4 4 0 100-8 4 4 0 000 8z" />,
  users: (props) => <Icon {...props} d="M3 20c1-2.5 3.3-4 6-4s5 1.5 6 4M19 20c.7-1.7 2-2.7 3-3M9 12a4 4 0 100-8 4 4 0 000 8zM17 13a3 3 0 100-6 3 3 0 000 6z" />,
  home: (props) => <Icon {...props} d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1v-9z" />,
  heart: (props) => <Icon {...props} d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z" />,
  message: (props) => <Icon {...props} d="M21 12a8 8 0 01-11.7 7L4 20l1.1-4.5A8 8 0 1121 12z" />,
  star: (props) => <Icon {...props} d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.7 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3z" />,
  bell: (props) => <Icon {...props} d="M6 16V11a6 6 0 1112 0v5l1.5 2H4.5L6 16zM10 21a2 2 0 004 0" />,
  phone: (props) => <Icon {...props} d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z" />,
  lock: (props) => <Icon {...props} d="M6 11V8a6 6 0 1112 0v3M5 11h14v9H5z" />,
  eye: (props) => <Icon {...props} d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z" />,
  eyeOff: (props) => <Icon {...props} d="M3 3l18 18M10.6 6.1A10 10 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3 3.7M6.5 6.5C3.6 8.4 2 12 2 12s3.5 7 10 7c1.7 0 3.2-.3 4.5-.9M9.5 9.5a3 3 0 004.1 4.1" />,
  camera: (props) => <Icon {...props} d="M5 8h3l1.5-2h5L16 8h3v11H5V8zM12 16a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />,
  mosque: (props) => <Icon {...props} d="M3 21V12a4 4 0 014-4M21 21V12a4 4 0 00-4-4M3 21h18M9 21v-5a3 3 0 016 0v5M12 4a3 3 0 100 5M12 4V2" />,
  chev: (props) => <Icon {...props} d="M9 6l6 6-6 6" />,
  chevD: (props) => <Icon {...props} d="M6 9l6 6 6-6" />,
  search: (props) => <Icon {...props} d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.4-4.4" />,
  filter: (props) => <Icon {...props} d="M3 5h18l-7 9v6l-4-2v-4L3 5z" />,
  settings: (props) => <Icon {...props} d="M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.6 1.7 1.7 0 00-1.8.3l-.1.1A2 2 0 113.3 16.7l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H2a2 2 0 110-4h.1a1.7 1.7 0 001.6-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1A2 2 0 117.1 3.9l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V2a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1A2 2 0 1120.7 7l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H22a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" />,
  spark: (props) => <Icon {...props} d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />,
  globe: (props) => <Icon {...props} d="M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />,
  book: (props) => <Icon {...props} d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4V4zM20 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8V4z" />,
  clock: (props) => <Icon {...props} d="M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2" />,
  doc: (props) => <Icon {...props} d="M14 3H6v18h12V7l-4-4zM14 3v4h4M8 12h8M8 16h6M8 8h3" />,
  briefcase: (props) => <Icon {...props} d="M3 8h18v12H3zM9 8V5h6v3" />,
  pin: (props) => <Icon {...props} d="M12 21s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z" />,
  edit: (props) => <Icon {...props} d="M4 20h4l11-11-4-4L4 16v4zM14 5l4 4" />,
};

const Crescent = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M16.5 3a9 9 0 100 18 7 7 0 010-14 9 9 0 010-4z" fill={color} />
  </svg>
);

const Star8 = ({ size = 28, color = "currentColor", stroke = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth={stroke}>
    <path d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z" />
    <path d="M5 5 L16 9 L27 5 L23 16 L27 27 L16 23 L5 27 L9 16 Z" />
  </svg>
);

const Logo = ({ size = 22, label = "Halal Interactions" }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      fontFamily: "var(--serif)",
      fontSize: size * 0.95,
      letterSpacing: "-0.02em",
      color: "var(--ink)",
    }}
  >
    <span
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999,
        background: "var(--teal)",
        color: "var(--cream)",
      }}
    >
      <Crescent size={size * 0.6} />
    </span>
    {label}
  </span>
);

const Ornament = ({ width = 120, color = "var(--line-2)" }) => (
  <svg width={width} height="14" viewBox="0 0 120 14" fill="none">
    <line x1="0" y1="7" x2="44" y2="7" stroke={color} strokeWidth="1" />
    <line x1="76" y1="7" x2="120" y2="7" stroke={color} strokeWidth="1" />
    <path d="M60 1 L65 7 L60 13 L55 7 Z" stroke={color} strokeWidth="1" fill="none" />
    <circle cx="48" cy="7" r="1" fill={color} />
    <circle cx="72" cy="7" r="1" fill={color} />
  </svg>
);

const Ring = ({ value = 0, size = 64, stroke = 6, color = "var(--teal)", track = "var(--line)" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * value;

  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={`${dash} ${circumference}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dasharray .6s cubic-bezier(.2,.7,.2,1)" }}
      />
    </svg>
  );
};

const Avatar = ({ name = ".", size = 40, blurred = false, tone = "teal" }) => {
  const initial = name.trim().charAt(0).toUpperCase() || ".";
  const tones = {
    teal: { bg: "var(--teal-soft)", fg: "var(--teal)" },
    sand: { bg: "var(--sand-soft)", fg: "#835520" },
    sage: { bg: "var(--sage-soft)", fg: "#4a5c44" },
    cream: { bg: "var(--cream-2)", fg: "var(--ink-2)" },
  };
  const palette = tones[tone] || tones.teal;

  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.bg,
        color: palette.fg,
        fontFamily: "var(--serif)",
        fontSize: size * 0.42,
        letterSpacing: "-0.02em",
        filter: blurred ? "blur(8px)" : "none",
        flex: "none",
        border: "1px solid rgba(0,0,0,0.04)",
      }}
    >
      {initial}
    </span>
  );
};

const PhotoSlot = ({ name = "", aspect = "3 / 4", blurred = false, label, style }) => (
  <div
    style={{
      aspectRatio: aspect,
      background: blurred ? "var(--cream-2)" : "linear-gradient(135deg, var(--teal-soft) 0%, var(--sage-soft) 100%)",
      borderRadius: "var(--r)",
      position: "relative",
      overflow: "hidden",
      border: "1px solid var(--line)",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: blurred
          ? "repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 6px, transparent 6px 12px)"
          : "none",
        filter: blurred ? "blur(2px)" : "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <Avatar name={name} size={48} tone="teal" blurred={blurred} />
      {label ? (
        <span
          style={{
            fontSize: 11,
            fontFamily: "var(--mono)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  </div>
);

const STORAGE_KEY = "mehr_state_v1";

const defaultState = {
  pov: "sister",
  step: "landing",
  auth: { phone: "", phoneE164: "", otp: "", session: "", tokens: null, verified: false },
  kycChosen: null,
  intent: { ready: "", revert: false },
  wali: { invited: false, name: "", phone: "", relation: "Father" },
  biodata: {
    dob: "1998-03-14",
    gender: "",
    marital: "Never married",
    country: "India",
    city: "Hyderabad",
    height: "5'6\"",
    weight: "58 kg",
    education: "B.Tech, CSE",
    profession: "Product Designer",
    income: "INR 12 LPA",
    languages: ["English", "Urdu", "Hindi"],
    mother: "Urdu",
    community: "Sunni - Hanafi",
  },
  islamic: { prayer: "5x daily", madhab: "Hanafi", diet: "Strict halal", hijab: "Always" },
  goals: { marryOpen: ["Never married"], children: "Want, inshaAllah", timeline: "6-12 months", relocate: "Within India" },
  dealbreakers: ["Must pray 5x daily", "Must not smoke", "Monogamy only"],
  photos: [false, false, false],
  personality: { answers: {}, qIndex: 0, type: null, scores: null },
  discovery: { interestSent: [], dailyCount: 0, viewedId: null },
  completion: 0,
};

function useStore() {
  const [state, setState] = uS(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultState, ...JSON.parse(raw) };
      }
    } catch {}

    return defaultState;
  });

  uE(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const set = uCB((patch) => {
    setState((previous) => (typeof patch === "function" ? patch(previous) : { ...previous, ...patch }));
  }, []);

  return [state, set];
}

function applyPov(state) {
  const gender = state.pov === "sister" ? state.biodata.gender || "Sister (female)" : "Brother (male)";

  if (state.biodata.gender === gender) {
    return state;
  }

  return {
    ...state,
    biodata: {
      ...state.biodata,
      gender,
    },
  };
}

const NAV = [
  { id: "discovery", label: "Today", icon: "home" },
  { id: "profile-hub", label: "My Profile", icon: "user" },
  { id: "personality-intro", label: "Personality", icon: "spark" },
  { id: "messages", label: "Conversations", icon: "message", badge: 3, locked: true },
  { id: "wali", label: "Wali", icon: "users", locked: true },
];

function Sidebar({ state, set, completion }) {
  return (
    <aside
      className="mehr-side"
      style={{
        width: 252,
        background: "var(--cream)",
        borderRight: "1px solid var(--line)",
        display: "flex",
        flexDirection: "column",
        padding: "20px 14px",
        flex: "none",
        position: "sticky",
        top: 0,
        height: "100vh",
      }}
    >
      <div style={{ padding: "4px 8px 18px" }}>
        <Logo />
      </div>

      <div
        style={{
          padding: "10px 12px 16px",
          borderRadius: "var(--r)",
          background: "var(--paper)",
          border: "1px solid var(--line)",
          marginBottom: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ring value={completion} size={36} stroke={4} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{Math.round(completion * 100)}% complete</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              {completion >= 0.8 ? "Discoverable" : "Reach 80% to discover"}
            </div>
          </div>
        </div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map((item) => {
          const active =
            state.step === item.id ||
            (item.id === "profile-hub" && ["biodata", "islamic", "goals", "dealbreakers", "photos"].includes(state.step)) ||
            (item.id === "personality-intro" && ["personality-q", "personality-result"].includes(state.step)) ||
            (item.id === "discovery" && ["profile-read", "compatibility"].includes(state.step));

          return (
            <button
              key={item.id}
              onClick={() => !item.locked && set({ step: item.id })}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 12px",
                borderRadius: "var(--r)",
                textAlign: "left",
                background: active ? "var(--teal-soft)" : "transparent",
                color: active ? "var(--teal)" : "var(--ink-2)",
                opacity: item.locked ? 0.45 : 1,
                cursor: item.locked ? "not-allowed" : "pointer",
                fontSize: 14,
                fontWeight: active ? 500 : 400,
                transition: "background .12s ease",
              }}
            >
              {React.createElement(I[item.icon], { size: 17, stroke: 1.6 })}
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && !item.locked ? (
                <span className="chip chip-teal" style={{ height: 20, padding: "0 8px", fontSize: 11 }}>
                  {item.badge}
                </span>
              ) : null}
              {item.locked ? <I.lock size={13} stroke={1.5} style={{ color: "var(--muted-2)" }} /> : null}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto", padding: "12px", borderTop: "1px solid var(--line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar name={state.pov === "sister" ? "Aisha" : "Omar"} size={32} tone="sand" />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{state.pov === "sister" ? "Aisha" : "Omar"}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              {state.pov === "sister" ? "Female user" : "Male user"} · {state.biodata.city}
            </div>
          </div>
          <button
            className="btn btn-quiet btn-sm"
            style={{ padding: 6 }}
            onClick={() => set({ pov: state.pov === "sister" ? "brother" : "sister" })}
            aria-label="Switch point of view"
          >
            <I.settings size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}

function AuthShell({ children, eyebrow, title, sub, step, total }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "var(--paper)",
      }}
    >
      <aside
        style={{
          background: "var(--teal)",
          color: "var(--cream)",
          padding: "44px 56px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -100, right: -100, opacity: 0.08 }}>
          <Star8 size={420} color="var(--cream)" stroke={0.5} />
        </div>
        <Logo label="Halal Interactions" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Ornament color="rgba(246,241,231,0.4)" />
          <div style={{ marginTop: 16, fontFamily: "var(--serif)", fontSize: 38, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            Marriage,
            <br />
            with madhab.
          </div>
          <p style={{ marginTop: 16, color: "rgba(246,241,231,0.75)", maxWidth: 420, fontSize: 15 }}>
            A trustworthy matrimonial platform built on Islamic values, not dating tropes. Anonymised previews, family-first,
            no endless swipe.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 18, color: "rgba(246,241,231,0.6)", fontSize: 12 }}>
            <span>EN</span>
            <span>Hindi</span>
            <span>Urdu</span>
          </div>
        </div>
        <div
          style={{
            fontSize: 11,
            color: "rgba(246,241,231,0.5)",
            fontFamily: "var(--mono)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Privacy-first - DPDPA compliant
        </div>
      </aside>

      <main style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "44px 32px" }}>
        <div style={{ width: "100%", maxWidth: 440 }} className="fade-up">
          {step ? (
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              Step {step} of {total}
            </div>
          ) : null}
          {eyebrow ? (
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              {eyebrow}
            </div>
          ) : null}
          {title ? (
            <h2 className="serif" style={{ fontSize: 32, marginBottom: 8 }}>
              {title}
            </h2>
          ) : null}
          {sub ? <p style={{ marginBottom: 24, color: "var(--muted)" }}>{sub}</p> : null}
          {children}
        </div>
      </main>
    </div>
  );
}

function AppHeader({ title, eyebrow, back, right }) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 32px",
        borderBottom: "1px solid var(--line)",
        background: "rgba(251,247,238,0.85)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {back ? (
          <button className="btn btn-quiet btn-sm" onClick={back} style={{ padding: 8 }}>
            <I.arrowL size={16} /> Back
          </button>
        ) : null}
        <div>
          {eyebrow ? (
            <div className="eyebrow" style={{ marginBottom: 2 }}>
              {eyebrow}
            </div>
          ) : null}
          <h3 className="serif" style={{ fontSize: 22 }}>
            {title}
          </h3>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>{right}</div>
    </header>
  );
}

const SECTIONS = [
  { id: "biodata", t: "Basic biodata", s: "Age, city, education, profession", w: 0.2, key: "biodata" },
  { id: "islamic", t: "Islamic profile", s: "Prayer, madhab, diet, hijab/beard", w: 0.2, key: "islamic" },
  { id: "goals", t: "Goals and marriage prefs", s: "Children, timeline, lifestyle", w: 0.18, key: "goals" },
  { id: "dealbreakers", t: "Deal breakers", s: "Hard filters - never surfaced if violated", w: 0.12, key: "dealbreakers" },
  { id: "photos", t: "Photos", s: "Watermarked, blurred to opposite gender", w: 0.2, key: "photos" },
  { id: "personality-intro", t: "Personality (optional)", s: "60 questions - soft signal - never a filter", w: 0.1, key: "personality" },
];

function sectionDone(state, key) {
  if (key === "biodata") return state.biodata.education && state.biodata.profession;
  if (key === "islamic") return !!state.islamic.prayer;
  if (key === "goals") return !!state.goals.timeline && !!state.goals.children;
  if (key === "dealbreakers") return state.dealbreakers.length > 0;
  if (key === "photos") return state.photos.filter(Boolean).length >= 2;
  if (key === "personality") return !!state.personality.type;
  return false;
}

function computeCompletion(state) {
  let total = 0;

  for (const section of SECTIONS) {
    const done = sectionDone(state, section.key);
    total += done ? section.w : state[section.key === "personality" ? "personality" : section.key] ? section.w * 0.4 : 0;
  }

  return Math.min(1, total);
}

function Landing({ set }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--paper)" }}>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "rgba(251,247,238,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <Logo />
          <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="hide-sm">
            <a href="#values" style={{ color: "var(--ink-2)", fontSize: 14, textDecoration: "none" }}>
              Values
            </a>
            <a href="#how" style={{ color: "var(--ink-2)", fontSize: 14, textDecoration: "none" }}>
              How it works
            </a>
            <a href="#preview" style={{ color: "var(--ink-2)", fontSize: 14, textDecoration: "none" }}>
              Preview
            </a>
            <a href="#wali" style={{ color: "var(--ink-2)", fontSize: 14, textDecoration: "none" }}>
              For walis
            </a>
            <button className="btn btn-ghost btn-sm" onClick={() => set({ step: "signup" })}>
              Sign in
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => set({ step: "signup" })}>
              Begin
            </button>
          </nav>
        </div>
      </header>

      <section style={{ position: "relative", overflow: "hidden", padding: "100px 0 60px" }}>
        <div style={{ position: "absolute", top: -180, right: -120, opacity: 0.06, pointerEvents: "none" }}>
          <Star8 size={620} color="var(--teal)" stroke={0.4} />
        </div>
        <div
          className="container resp-2"
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div className="hero-copy">
            <div className="eyebrow" style={{ marginBottom: 18 }}>Marriage with madhab</div>
            <h1 className="serif" style={{ fontSize: "clamp(44px, 6.5vw, 84px)", letterSpacing: "-0.025em" }}>
              Find a spouse,
              <br />
              <em style={{ fontStyle: "italic", color: "var(--teal)" }}>not a swipe.</em>
            </h1>
            <p style={{ marginTop: 22, fontSize: 18, color: "var(--ink-2)", maxWidth: 540 }}>
              A matrimonial platform built on Islamic values: anonymised previews, family-first wali tools, structured conversations,
              and a 10-profile-a-day cap that respects your time.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <button className="btn btn-primary btn-lg" onClick={() => set({ step: "signup" })}>
                Continue with phone <I.arrow size={16} />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={() => set({ step: "signup" })}>
                I&apos;m a wali / guardian
              </button>
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 22, color: "var(--muted)", fontSize: 13, flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <I.shield size={14} /> ID-verified members
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <I.users size={14} /> Wali-included
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <I.lock size={14} /> Photos blurred by default
              </span>
            </div>
          </div>

          <div style={{ position: "relative", height: 460 }}>
            <PreviewCard
              style={{ position: "absolute", top: 0, right: 0, width: "78%", transform: "rotate(2deg)", zIndex: 2 }}
              name="Aisha"
              age={26}
              city="Hyderabad"
              tag="Hanafi - 5x prayer"
              match="88%"
            />
            <PreviewCard
              style={{ position: "absolute", top: 80, left: 0, width: "70%", transform: "rotate(-3deg)", zIndex: 1, opacity: 0.92 }}
              name="Fatima"
              age={28}
              city="Bangalore"
              tag="Shafi'i - Most prayers"
              match="76%"
            />
            <PreviewCard
              style={{ position: "absolute", bottom: 0, right: 30, width: "62%", transform: "rotate(4deg)", zIndex: 0, opacity: 0.7 }}
              name="Maryam"
              age={24}
              city="Mumbai"
              tag="Hanafi - Strict halal"
              match="71%"
            />
            <div
              style={{
                position: "absolute",
                bottom: -10,
                left: 10,
                fontFamily: "var(--mono)",
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Anonymised preview - learn before you ask
            </div>
          </div>
        </div>
      </section>

      <section id="values" style={{ padding: "80px 0", borderTop: "1px solid var(--line)", background: "var(--cream)" }}>
        <div className="container">
          <div className="eyebrow">Our values</div>
          <h2 className="serif" style={{ marginTop: 8, marginBottom: 12, maxWidth: 720 }}>
            Built around what halal matrimony <em style={{ color: "var(--teal)" }}>actually requires.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20, marginTop: 40 }}>
            {[
              { icon: "shield", title: "Identity verified", body: "Government ID + liveness. Verified profiles get more responses." },
              { icon: "users", title: "Wali, included", body: "Your guardian gets visibility - never surveillance. Weekly summaries, not transcripts." },
              { icon: "eye", title: "Photos protected", body: "Watermarked, blurred to opposite gender by default. Mutual reveal at 7 days." },
              { icon: "clock", title: "Quality over volume", body: "10 curated profiles a day. 2-minute read. 30-second pause before sending interest." },
              { icon: "message", title: "Guided conversations", body: "First five exchanges are structured prompts. No small talk, real questions." },
              { icon: "spark", title: "Personality as lens", body: "Optional MBTI, soft signal only. Never a filter, never blocks a match." },
            ].map((value) => (
              <div key={value.title} className="card" style={{ padding: 22 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "var(--teal-soft)",
                    color: "var(--teal)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                  }}
                >
                  {React.createElement(I[value.icon], { size: 18 })}
                </div>
                <div className="serif" style={{ fontSize: 20, marginBottom: 6 }}>
                  {value.title}
                </div>
                <p style={{ fontSize: 14, color: "var(--ink-2)" }}>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" style={{ padding: "80px 0", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="eyebrow">How it works</div>
          <h2 className="serif" style={{ marginTop: 8, marginBottom: 32, maxWidth: 640 }}>
            Six steps to your first conversation.
          </h2>
          <ol
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 1,
              background: "var(--line)",
              border: "1px solid var(--line)",
              borderRadius: "var(--r-lg)",
              overflow: "hidden",
            }}
          >
            {[
              ["01", "Create account", "Phone OTP. Optional ID verification."],
              ["02", "Build profile", "Biodata, deen, goals. Auto-saves."],
              ["03", "Invite wali", "SMS link. Family-first by design."],
              ["04", "Daily drop", "10 curated matches a day. No swipe."],
              ["05", "Express interest", "Guided 50-word message. 7-day window."],
              ["06", "Chaperoned chat", "Five structured prompts to start."],
            ].map(([n, title, description]) => (
              <li key={n} style={{ background: "var(--paper)", padding: "26px 22px" }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--sand)", marginBottom: 14 }}>
                  {n}
                </div>
                <div className="serif" style={{ fontSize: 19, marginBottom: 6 }}>
                  {title}
                </div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{description}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={{ padding: "100px 0", borderTop: "1px solid var(--line)", background: "var(--cream)" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
          <Ornament width={140} />
          <h2 className="serif" style={{ marginTop: 18, fontSize: 44 }}>
            Begin with sincerity, inshaAllah.
          </h2>
          <p style={{ marginTop: 14, color: "var(--ink-2)", fontSize: 17 }}>
            Sign up takes two minutes. Profile completion is gradual - discoverability unlocks at 80%.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-lg" onClick={() => set({ step: "signup" })}>
              Begin
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => set({ step: "signup" })}>
              Read the FAQ
            </button>
          </div>
        </div>
      </section>

      <footer style={{ padding: "32px 0", fontSize: 12, color: "var(--muted)", borderTop: "1px solid var(--line)" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span>Copyright Halal Interactions - A matrimonial platform - Not a dating app</span>
          <span>Privacy - Terms - Grievance Officer</span>
        </div>
      </footer>
    </div>
  );
}

function PreviewCard({ name, age, city, tag, match, style }) {
  return (
    <div className="card" style={{ padding: 16, boxShadow: "var(--shadow)", background: "var(--paper)", ...style }}>
      <PhotoSlot name={name} aspect="4 / 5" blurred label="anonymised" />
      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="serif" style={{ fontSize: 18, lineHeight: 1.1 }}>
            {name[0]}..... - {age}
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>
            {city} - {tag}
          </div>
        </div>
        <span className="chip chip-teal" style={{ fontWeight: 500 }}>
          {match}
        </span>
      </div>
    </div>
  );
}

function Signup({ state, set }) {
  const [phone, setPhone] = oS(state.auth.phone || "");
  const [country, setCountry] = oS("+91");
  const [loading, setLoading] = oS(false);
  const [error, setError] = oS("");
  const valid = phone.replace(/\D/g, "").length >= 8;

  const sendCode = async () => {
    if (!valid || loading) {
      return;
    }

    const phoneE164 = normalizePhoneNumber(country, phone);
    setLoading(true);
    setError("");

    try {
      const result = await startCustomAuth(phoneE164);
      set({
        auth: {
          ...state.auth,
          phone: `${country} ${phone}`,
          phoneE164,
          session: result.Session || "",
          otp: "",
          tokens: null,
          verified: false,
        },
        step: "otp",
      });
    } catch (requestError) {
      setError(requestError.message || "Could not send OTP. Check Cognito and Twilio configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell step={1} total={6} title="Your phone number" sub="We&apos;ll send you a 6-digit code, or use a social account.">
      <button className="btn btn-quiet btn-sm" style={{ marginBottom: 18, padding: "6px 0" }} onClick={() => set({ step: "landing" })}>
        <I.arrowL size={14} /> Back to home
      </button>

      <div className="label">Joining as</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
        {[
          { id: "sister", label: "Sister" },
          { id: "brother", label: "Brother" },
        ].map((option) => (
          <button
            key={option.id}
            className={`option${state.pov === option.id ? " selected" : ""}`}
            onClick={() => set({ pov: option.id })}
          >
            {option.label}
            <span className="check" />
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 8 }}>
        <select className="select" value={country} onChange={(event) => setCountry(event.target.value)}>
          <option>+91</option>
          <option>+65</option>
          <option>+966</option>
          <option>+971</option>
          <option>+1</option>
          <option>+44</option>
          <option>+62</option>
        </select>
        <input
          className="input"
          placeholder="98765 43210"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/[^0-9 ]/g, ""))}
          inputMode="numeric"
        />
      </div>

      <button
        className="btn btn-primary btn-lg"
        style={{ width: "100%", marginTop: 18 }}
        disabled={!valid || loading}
        onClick={sendCode}
      >
        {loading ? "Sending..." : "Send code"} <I.arrow size={16} />
      </button>

      {error ? (
        <p style={{ fontSize: 12, color: "#a33a2a", marginTop: 12 }}>
          {error}
        </p>
      ) : null}

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 18px", color: "var(--muted)" }}>
        <hr className="divider" style={{ flex: 1 }} />
        <span style={{ fontSize: 12, fontFamily: "var(--mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Or continue with
        </span>
        <hr className="divider" style={{ flex: 1 }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {["Google", "Apple", "LinkedIn"].map((provider) => (
          <button key={provider} className="btn btn-ghost" style={{ height: 46 }}>
            {provider}
          </button>
        ))}
      </div>

      <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 18 }}>
        Social accounts must be at least 6 months old. By continuing you accept our Terms and Privacy Policy.
      </p>
    </AuthShell>
  );
}

function Otp({ state, set }) {
  const [code, setCode] = oS(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = oS(42);
  const [loading, setLoading] = oS(false);
  const [error, setError] = oS("");
  const refs = oR([]);

  oE(() => {
    const timer = setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  oE(() => {
    refs.current[0]?.focus();
  }, []);

  const verifyCode = async (nextCode) => {
    if (loading) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await respondToCustomChallenge(
        state.auth.phoneE164 || state.auth.phone,
        state.auth.session,
        nextCode,
      );

      if (!result.AuthenticationResult) {
        throw new Error("OTP was not accepted. Please check the code and try again.");
      }

      set({
        auth: {
          ...state.auth,
          otp: nextCode,
          tokens: result.AuthenticationResult,
          verified: true,
          session: "",
        },
        step: "kyc",
      });
    } catch (requestError) {
      setError(requestError.message || "Could not verify OTP. Please try again.");
      setCode(["", "", "", "", "", ""]);
      refs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const onChange = (index, value) => {
    const char = value.replace(/\D/g, "").slice(-1);
    const next = [...code];
    next[index] = char;
    setCode(next);

    if (char && index < 5) {
      refs.current[index + 1]?.focus();
    }

    if (next.join("").length === 6) {
      verifyCode(next.join(""));
    }
  };

  const onKey = (index, event) => {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <AuthShell step={1} total={6} title="Enter the 6-digit code" sub={`Sent to ${state.auth.phone || "+91 ... .. ...."}`}>
      <button className="btn btn-quiet btn-sm" style={{ marginBottom: 18, padding: "6px 0" }} onClick={() => set({ step: "signup" })}>
        <I.arrowL size={14} /> Change number
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
        {code.map((char, index) => (
          <input
            key={index}
            ref={(element) => {
              refs.current[index] = element;
            }}
            className="input"
            style={{ height: 64, textAlign: "center", fontSize: 24, fontFamily: "var(--serif)", letterSpacing: "-0.02em" }}
            value={char}
            onChange={(event) => onChange(index, event.target.value)}
            onKeyDown={(event) => onKey(index, event)}
            inputMode="numeric"
            maxLength="1"
            disabled={loading}
          />
        ))}
      </div>

      {loading ? (
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 12 }}>
          Verifying code...
        </p>
      ) : null}

      {error ? (
        <p style={{ fontSize: 12, color: "#a33a2a", marginTop: 12 }}>
          {error}
        </p>
      ) : null}

      <div style={{ marginTop: 18, fontSize: 13, color: "var(--muted)" }}>
        {seconds > 0 ? (
          <>Resend in 0:{String(seconds).padStart(2, "0")}</>
        ) : (
          <button
            className="btn btn-quiet btn-sm"
            style={{ padding: 0, color: "var(--teal)" }}
            onClick={() => set({ step: "signup" })}
          >
            Resend code
          </button>
        )}
      </div>
    </AuthShell>
  );
}

function Kyc({ set }) {
  const docs = [
    { id: "aadhaar", t: "Aadhaar", s: "via DigiLocker - most trusted", icon: "shield" },
    { id: "pan", t: "PAN card", s: "Quick verify, ~30s", icon: "doc" },
    { id: "passport", t: "Passport", s: "International members", icon: "globe" },
    { id: "voter", t: "Voter ID", s: "Indian residents", icon: "doc" },
    { id: "dl", t: "Driving Licence", s: "Photo + DOB", icon: "doc" },
  ];

  return (
    <AuthShell
      step={2}
      total={6}
      eyebrow="Optional - skippable"
      title="Verify your identity"
      sub="Verified profiles get 3x more responses. You can skip and verify later - verified badge is withheld until you do."
    >
      <div style={{ display: "grid", gap: 8 }}>
        {docs.map((doc) => (
          <button
            key={doc.id}
            className="option"
            onClick={() => {
              set({ kycChosen: doc.id, step: "intent" });
            }}
            style={{ padding: 16, alignItems: "flex-start" }}
          >
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "var(--r)",
                  background: "var(--cream-2)",
                  color: "var(--teal)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {React.createElement(I[doc.icon], { size: 18 })}
              </div>
              <div>
                <div style={{ fontWeight: 500 }}>{doc.t}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{doc.s}</div>
              </div>
            </div>
            <I.chev size={16} style={{ color: "var(--muted)" }} />
          </button>
        ))}
      </div>

      <button className="btn btn-quiet" style={{ marginTop: 18, color: "var(--muted)" }} onClick={() => set({ step: "intent" })}>
        Skip - verify later
      </button>
    </AuthShell>
  );
}

function Intent({ state, set }) {
  const [value, setValue] = oS({
    ready: state.intent.ready,
    revert: state.intent.revert,
  });
  const ready = value.ready;

  return (
    <AuthShell
      step={3}
      total={6}
      eyebrow="Mandatory - not casual"
      title="Your intent"
      sub="This isn't a dating app. We ask everyone the same. Your answers are private and time-stamped for our integrity audit."
    >
      <div className="label">Are you actively seeking marriage?</div>
      <div style={{ display: "grid", gap: 8, marginBottom: 22 }}>
        {["Yes - within 6-12 months", "Yes - within 1-2 years", "Exploring, prayerfully"].map((option) => (
          <button
            key={option}
            className={`option${value.ready === option ? " selected" : ""}`}
            onClick={() => setValue({ ...value, ready: option })}
          >
            {option}
            <span className="check" />
          </button>
        ))}
      </div>

      <label style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 0", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={value.revert}
          onChange={(event) => setValue({ ...value, revert: event.target.checked })}
          style={{ accentColor: "var(--teal)", marginTop: 2 }}
        />
        <span style={{ fontSize: 14, color: "var(--ink-2)" }}>
          I&apos;m a revert without a Muslim family network - show me the Digital Wali path.
        </span>
      </label>

      <button
        className="btn btn-primary btn-lg"
        style={{ width: "100%", marginTop: 18 }}
        disabled={!ready}
        onClick={() => set({ intent: value, step: "wali" })}
      >
        Continue <I.arrow size={16} />
      </button>
    </AuthShell>
  );
}

function Wali({ state, set }) {
  const [value, setValue] = oS({ name: state.wali.name, phone: state.wali.phone, relation: state.wali.relation });
  const valid = value.name.length > 1 && value.phone.replace(/\D/g, "").length >= 8;

  return (
    <AuthShell
      step={4}
      total={6}
      eyebrow="Family-first architecture"
      title="Invite your wali"
      sub="Your guardian will get visibility - not your messages. They can flag concerns; only you accept or decline."
    >
      <div className="label">Wali&apos;s name</div>
      <input
        className="input"
        placeholder="e.g. Mohammed Ibrahim"
        value={value.name}
        onChange={(event) => setValue({ ...value, name: event.target.value })}
        style={{ marginBottom: 14 }}
      />

      <div className="label">Relationship</div>
      <select
        className="select"
        value={value.relation}
        onChange={(event) => setValue({ ...value, relation: event.target.value })}
        style={{ marginBottom: 14 }}
      >
        {["Father", "Brother", "Uncle", "Grandfather", "Digital wali (scholar)"].map((relation) => (
          <option key={relation}>{relation}</option>
        ))}
      </select>

      <div className="label">Wali&apos;s phone</div>
      <input
        className="input"
        placeholder="+91 98765 12345"
        value={value.phone}
        onChange={(event) => setValue({ ...value, phone: event.target.value })}
        style={{ marginBottom: 14 }}
      />

      <div className="stack-sm" style={{ display: "flex", gap: 10, marginTop: 18 }}>
        <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => set({ step: "profile-hub" })}>
          Invite later
        </button>
        <button
          className="btn btn-primary"
          style={{ flex: 1 }}
          disabled={!valid}
          onClick={() => set({ wali: { ...value, invited: true }, step: "profile-hub" })}
        >
          Send invite <I.arrow size={16} />
        </button>
      </div>

      <div style={{ marginTop: 22, padding: 14, background: "var(--cream-2)", borderRadius: "var(--r)", fontSize: 13, color: "var(--ink-2)" }}>
        <div style={{ fontWeight: 500, marginBottom: 6 }}>While you wait, you can:</div>
        <div style={{ display: "grid", gap: 6 }}>
          <span>
            <I.check size={13} stroke={2} style={{ color: "var(--teal)" }} /> Build your profile
          </span>
          <span>
            <I.check size={13} stroke={2} style={{ color: "var(--teal)" }} /> See anonymised matches
          </span>
          <span style={{ color: "var(--muted)" }}>
            <I.x size={13} stroke={2} /> Send Expression of Interest
          </span>
        </div>
      </div>
    </AuthShell>
  );
}

function ProfileHub({ state, set }) {
  const completion = computeCompletion(state);
  const remaining = Math.max(0, 0.8 - completion);

  return (
    <>
      <AppHeader eyebrow="Your profile" title="Where you are" right={<span className="chip chip-line"><I.lock size={12} /> Auto-saving</span>} />

      <div style={{ padding: "32px", maxWidth: 980 }}>
        <div className="card resp-3" style={{ padding: 28, display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 28, alignItems: "center" }}>
          <Ring value={completion} size={88} stroke={8} />
          <div>
            <div className="eyebrow">{Math.round(completion * 100)}% complete</div>
            <div className="serif" style={{ fontSize: 28, marginTop: 6, marginBottom: 6, letterSpacing: "-0.02em" }}>
              {completion >= 0.8 ? "You are discoverable. Alhamdulillah." : "Reach 80% to appear in discovery."}
            </div>
            <p style={{ color: "var(--muted)", fontSize: 14 }}>
              {completion >= 0.8
                ? "You can be matched to others on the daily drop. Keep refining as you go."
                : `${Math.round(remaining * 100)}% to go. Your work auto-saves between sessions.`}
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => {
              const next = SECTIONS.find((section) => !sectionDone(state, section.key));
              if (next) {
                set({ step: next.id });
              }
            }}
          >
            Continue building <I.arrow size={16} />
          </button>
        </div>

        <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14 }}>
          {SECTIONS.map((section) => {
            const done = sectionDone(state, section.key);

            return (
              <button key={section.id} className="card card-hover" onClick={() => set({ step: section.id })} style={{ padding: 20, textAlign: "left" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div className="serif" style={{ fontSize: 19 }}>
                    {section.t}
                  </div>
                  {done ? (
                    <span className="chip chip-teal">
                      <I.check size={12} stroke={2.5} /> Done
                    </span>
                  ) : (
                    <span className="chip chip-line">To do</span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{section.s}</p>
                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                  <I.arrow size={16} style={{ color: "var(--muted)" }} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="card stack-sm" style={{ marginTop: 24, padding: 20, display: "flex", gap: 16, alignItems: "center", background: "var(--cream)" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: "var(--sand-soft)",
              color: "#835520",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <I.users size={20} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500 }}>Wali&apos;s section - {state.wali.invited ? "Invite sent" : "Not invited"}</div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>
              {state.wali.invited
                ? `Waiting on ${state.wali.name || "your wali"} to fill family background. They have their own login.`
                : "Your guardian fills this separately."}
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => set({ step: "wali" })}>
            {state.wali.invited ? "Resend invite" : "Invite wali"}
          </button>
        </div>
      </div>
    </>
  );
}

function Biodata({ state, set }) {
  const [value, setValue] = pS(state.biodata);
  const save = () => set({ biodata: value, step: "profile-hub" });
  const update = (key) => (event) => setValue({ ...value, [key]: event.target.value });

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 1 of 5"
        title="Basic biodata"
        right={<button className="btn btn-primary btn-sm" onClick={save}>Save and continue</button>}
      />
      <div style={{ padding: "32px", maxWidth: 760 }}>
        <FormGrid>
          <Field label="Date of birth">
            <input className="input" type="date" value={value.dob} onChange={update("dob")} />
          </Field>
          <Field label="Marital status">
            <select className="select" value={value.marital} onChange={update("marital")}>
              {["Never married", "Divorced", "Annulled", "Widowed"].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field label="Country">
            <select className="select" value={value.country} onChange={update("country")}>
              {["India", "UAE", "UK", "USA", "Indonesia", "Pakistan", "Other"].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field label="City">
            <input className="input" value={value.city} onChange={update("city")} />
          </Field>
          <Field label="Height">
            <input className="input" value={value.height} onChange={update("height")} />
          </Field>
          <Field label="Weight">
            <input className="input" value={value.weight} onChange={update("weight")} />
          </Field>
          <Field label="Education" wide>
            <input className="input" value={value.education} onChange={update("education")} />
          </Field>
          <Field label="Profession" wide>
            <input className="input" value={value.profession} onChange={update("profession")} />
          </Field>
          <Field label="Annual income">
            <input className="input" value={value.income} onChange={update("income")} />
          </Field>
          <Field label="Mother tongue">
            <input className="input" value={value.mother} onChange={update("mother")} />
          </Field>
          <Field label="Community / madhab" wide>
            <input className="input" value={value.community} onChange={update("community")} />
          </Field>
        </FormGrid>

        <div
          style={{
            marginTop: 22,
            padding: 14,
            background: "var(--cream-2)",
            borderRadius: "var(--r)",
            fontSize: 13,
            color: "var(--ink-2)",
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
          }}
        >
          <I.shield size={16} style={{ color: "var(--teal)", marginTop: 2 }} />
          <span>This is your factual biodata. Tone is plain - keep your personal story for the next sections.</span>
        </div>
      </div>
    </>
  );
}

const FormGrid = ({ children }) => (
  <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}>
    {children}
  </div>
);

const Field = ({ label, children, wide }) => (
  <div style={{ gridColumn: wide ? "span 2" : "auto" }}>
    <div className="label">{label}</div>
    {children}
  </div>
);

function IslamicProfile({ state, set }) {
  const [value, setValue] = pS(state.islamic);
  const save = () => set({ islamic: value, step: "goals" });

  const Group = ({ label, options, keyName }) => (
    <div style={{ marginBottom: 26 }}>
      <div className="label">{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((option) => (
          <button
            key={option}
            className={`option${value[keyName] === option ? " selected" : ""}`}
            onClick={() => setValue({ ...value, [keyName]: option })}
            style={{ width: "auto", padding: "10px 16px" }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 2 of 5"
        title="Your practice"
        right={<button className="btn btn-primary btn-sm" onClick={save}>Save and continue</button>}
      />
      <div style={{ padding: "32px", maxWidth: 760 }}>
        <p style={{ marginBottom: 28, color: "var(--muted)" }}>
          No judgement - used for compatibility only. Be honest; it helps match you with someone on a similar path.
        </p>

        <Group label="Prayer" keyName="prayer" options={["5x daily", "Most prayers", "Occasionally", "Rarely"]} />
        <Group label="Madhab" keyName="madhab" options={["Hanafi", "Shafi'i", "Maliki", "Hanbali", "Just Sunni", "Shia", "Other", "Open"]} />
        <Group label="Dietary" keyName="diet" options={["Strict halal", "Halal-conscious", "Lenient"]} />
        <Group label={state.pov === "sister" ? "Hijab" : "Beard"} keyName="hijab" options={["Always", "Sometimes", "No"]} />
      </div>
    </>
  );
}

function Goals({ state, set }) {
  const [value, setValue] = pS(state.goals);
  const save = () => set({ goals: value, step: "dealbreakers" });

  const Group = ({ label, options, keyName, multi }) => (
    <div style={{ marginBottom: 26 }}>
      <div className="label">{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map((option) => {
          const current = value[keyName];
          const selected = multi ? (current || []).includes(option) : current === option;

          return (
            <button
              key={option}
              className={`option${selected ? " selected" : ""}`}
              onClick={() => {
                if (multi) {
                  const list = current || [];
                  setValue({
                    ...value,
                    [keyName]: list.includes(option) ? list.filter((entry) => entry !== option) : [...list, option],
                  });
                } else {
                  setValue({ ...value, [keyName]: option });
                }
              }}
              style={{ width: "auto", padding: "10px 16px" }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 3 of 5"
        title="Goals & marriage preferences"
        right={<button className="btn btn-primary btn-sm" onClick={save}>Save and continue</button>}
      />
      <div style={{ padding: "32px", maxWidth: 760 }}>
        <Group label="Open to marrying" keyName="marryOpen" multi options={["Never married", "Divorced", "Annulled", "Widowed"]} />
        <Group label="Children" keyName="children" options={["Want, inshaAllah", "Open either way", "Do not want", "Already a parent"]} />
        <Group label="Timeline" keyName="timeline" options={["Ready now", "6-12 months", "1-2 years", "2+ years"]} />
        <Group label="Open to relocate" keyName="relocate" options={["Within India", "Internationally", "Prefer not to", "Spouse-led"]} />
      </div>
    </>
  );
}

function DealBreakers({ state, set }) {
  const [list, setList] = pS(state.dealbreakers);
  const all = [
    "Must pray 5x daily",
    "Must not smoke",
    "Must not drink",
    "Monogamy only",
    "Must be willing to relocate",
    "Must be Sunni Hanafi",
    "Must wear hijab",
    "Must keep beard",
    "No previous marriage",
    "Must want children",
    "Must accept my children",
  ];
  const toggle = (option) => setList(list.includes(option) ? list.filter((entry) => entry !== option) : [...list, option]);
  const pool = Math.max(40, 600 - list.length * 60);

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 4 of 5"
        title="Deal breakers"
        right={<button className="btn btn-primary btn-sm" onClick={() => set({ dealbreakers: list, step: "photos" })}>Save and continue</button>}
      />
      <div style={{ padding: "32px", maxWidth: 760 }}>
        <div className="card" style={{ padding: 18, background: "var(--cream-2)", marginBottom: 22, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <I.shield size={18} style={{ color: "var(--rose)", marginTop: 2 }} />
          <div style={{ fontSize: 14, color: "var(--ink-2)" }}>
            <strong>Hard filters.</strong> Profiles violating these are <em>never</em> shown to you. Choose carefully - every selection shrinks your pool.
          </div>
        </div>

        <div style={{ display: "grid", gap: 8 }}>
          {all.map((option) => {
            const on = list.includes(option);

            return (
              <button key={option} className={`option${on ? " selected" : ""}`} onClick={() => toggle(option)}>
                {option}
                <span className="check" />
              </button>
            );
          })}
        </div>

        <div
          className="stack-sm"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 22,
            padding: 14,
            background: "var(--paper)",
            border: "1px solid var(--line)",
            borderRadius: "var(--r)",
          }}
        >
          <div>
            <div className="eyebrow">Estimated discoverable pool</div>
            <div className="serif" style={{ fontSize: 26 }}>
              ~{pool}
              <span style={{ fontSize: 14, color: "var(--muted)", marginLeft: 6 }}>profiles</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "right", maxWidth: 220 }}>Pool updates as you add or remove filters.</div>
        </div>
      </div>
    </>
  );
}

function Photos({ state, set }) {
  const [photos, setPhotos] = pS(state.photos);
  const togglePhoto = (index) => {
    const next = [...photos];
    next[index] = !next[index];
    setPhotos(next);
  };
  const filled = photos.filter(Boolean).length;

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 5 of 5"
        title="Your photos"
        right={<button className="btn btn-primary btn-sm" onClick={() => set({ photos, step: "profile-hub" })}>Save and finish</button>}
      />
      <div style={{ padding: "32px", maxWidth: 880 }}>
        <p style={{ marginBottom: 22, color: "var(--muted)", maxWidth: 600 }}>
          {state.pov === "sister"
            ? "You see your photos clearly. They appear blurred to male users until 7 days of active conversation + mutual reveal."
            : "Your photos are visible to potential matches. Sisters' photos appear blurred to you by default."}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => togglePhoto(index)}
              style={{
                aspectRatio: "3 / 4",
                borderRadius: "var(--r)",
                border: "1px dashed var(--line-2)",
                background: photo ? "transparent" : "var(--cream)",
                cursor: "pointer",
                padding: 0,
                overflow: "hidden",
                position: "relative",
              }}
            >
              {photo ? (
                <PhotoSlot name={state.pov === "sister" ? "Aisha" : "Omar"} aspect="3 / 4" label={`Photo ${index + 1}`} />
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    gap: 8,
                    color: "var(--muted)",
                  }}
                >
                  <I.plus size={24} />
                  <span style={{ fontSize: 13 }}>Add photo {index + 1}</span>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="card" style={{ marginTop: 24, padding: 18, background: "var(--cream)", display: "flex", gap: 14, alignItems: "flex-start" }}>
          <I.eyeOff size={18} style={{ color: "var(--teal)", marginTop: 2, flex: "none" }} />
          <div style={{ fontSize: 14 }}>
            Every photo carries an invisible viewer-specific watermark. Screenshotting and re-sharing can be traced back to the viewer.
            {state.pov === "sister" ? (
              <>
                {" "}Photos are <strong>blurred to men</strong> until 7-day active chat and mutual reveal.
              </>
            ) : null}
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: 13, color: "var(--muted)" }}>
          {filled} of {photos.length} added
        </div>
      </div>
    </>
  );
}

const QUESTIONS = [
  ["After a long week, I recharge by going out and seeing friends.", "After a long week, I recharge by spending time alone at home.", "EI"],
  ["I'd rather plan a trip in detail before going.", "I'd rather book a flight and figure it out on arrival.", "JP"],
  ["When making decisions, I lead with logic and consistency.", "When making decisions, I lead with how people will feel.", "TF"],
  ["I notice the practical, present details first.", "I notice patterns and possibilities first.", "SN"],
  ["I'm energised by group conversations.", "I'm energised by deep one-on-one conversations.", "EI"],
  ["A spouse's reliability matters more than spontaneity.", "A spouse's spontaneity matters as much as reliability.", "JP"],
  ["When my spouse is upset, I want to solve the problem.", "When my spouse is upset, I want to sit with them in it.", "TF"],
  ["I trust experience and proven methods.", "I trust intuition and new ideas.", "SN"],
  ["I share my thoughts as I'm forming them.", "I share my thoughts only after they're formed.", "EI"],
  ["I prefer firm plans for the weekend.", "I prefer to keep the weekend open.", "JP"],
  ["Truth is more important than tact.", "Tact is more important than truth.", "TF"],
  ["I trust facts I can verify.", "I trust hunches I can't always explain.", "SN"],
];

while (QUESTIONS.length < 60) {
  QUESTIONS.push(QUESTIONS[QUESTIONS.length % 12]);
}

function PersonalityIntro({ state, set }) {
  return (
    <>
      <AppHeader
        eyebrow="Optional"
        title="Personality assessment"
        right={<button className="btn btn-quiet btn-sm" onClick={() => set({ step: "profile-hub" })}>I&apos;ll do this later</button>}
      />
      <div style={{ padding: "48px 32px", maxWidth: 920, margin: "0 auto" }}>
        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <Ornament width={120} />
            <h1 className="serif" style={{ fontSize: 52, marginTop: 16, letterSpacing: "-0.025em" }}>
              How you describe yourself -
              <br />
              <em style={{ color: "var(--teal)" }}>not a verdict.</em>
            </h1>
            <p style={{ marginTop: 18, color: "var(--ink-2)", fontSize: 16, maxWidth: 520 }}>
              Answer 60 quick questions about how you think, decide, and connect. Your result appears on your profile as a way for
              matches to start meaningful conversations - never as a filter.
            </p>
            <div style={{ marginTop: 22, display: "flex", gap: 18, flexWrap: "wrap" }}>
              {[["~10 min", "clock"], ["60 questions", "doc"], ["Save and resume", "check"]].map(([label, icon]) => (
                <span key={label} className="chip chip-line" style={{ height: 32, padding: "0 14px" }}>
                  {React.createElement(I[icon], { size: 13 })} {label}
                </span>
              ))}
            </div>
            <button
              className="btn btn-primary btn-lg"
              style={{ marginTop: 28 }}
              onClick={() => set({ step: "personality-q", personality: { ...state.personality, qIndex: 0 } })}
            >
              Begin assessment <I.arrow size={16} />
            </button>
          </div>

          <div className="card" style={{ padding: 28, position: "relative", overflow: "hidden", background: "var(--cream)" }}>
            <div style={{ position: "absolute", top: -40, right: -40, opacity: 0.1 }}>
              <Star8 size={220} color="var(--teal)" stroke={0.6} />
            </div>
            <div className="eyebrow" style={{ position: "relative" }}>What you&apos;ll get</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0", display: "grid", gap: 16, position: "relative" }}>
              {[
                ["A type", "One of 16 (e.g. INTJ - The Architect)"],
                ["A short, honest summary", "Strengths, growth areas, what you bring to a marriage"],
                ["Conversation starters", "Personalised questions to break the ice with future matches"],
              ].map(([title, description]) => (
                <li key={title}>
                  <div className="serif" style={{ fontSize: 18 }}>{title}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{description}</div>
                </li>
              ))}
            </ul>
            <hr className="divider" style={{ margin: "20px 0" }} />
            <p style={{ fontSize: 13, color: "var(--ink-2)", fontStyle: "italic" }}>
              Result is a lens, not a label. Personality is complex and always growing.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function PersonalityQ({ state, set }) {
  const index = state.personality.qIndex || 0;
  const question = QUESTIONS[index];
  const [picked, setPicked] = nS(null);

  nE(() => {
    setPicked(state.personality.answers[index] || null);
  }, [index, state.personality.answers]);

  const choose = (which) => {
    setPicked(which);
    setTimeout(() => {
      const answers = { ...state.personality.answers, [index]: which };
      const next = index + 1;

      if (next >= QUESTIONS.length) {
        const result = computeMBTI(answers);
        set({ personality: { ...state.personality, answers, qIndex: next, ...result }, step: "personality-result" });
      } else {
        set({ personality: { ...state.personality, answers, qIndex: next } });
      }
    }, 280);
  };

  const progress = index / QUESTIONS.length;

  return (
    <>
      <AppHeader
        back={() => set({ step: "personality-intro" })}
        eyebrow={`Question ${index + 1} of ${QUESTIONS.length}`}
        title="Which feels more true for you?"
        right={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 160, height: 4, background: "var(--line)", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ width: `${progress * 100}%`, height: "100%", background: "var(--teal)", transition: "width .3s ease" }} />
            </div>
            <button className="btn btn-quiet btn-sm" onClick={() => set({ step: "profile-hub" })}>
              Save and exit
            </button>
          </div>
        }
      />
      <div style={{ padding: "48px 32px", maxWidth: 980, margin: "0 auto" }}>
        <div className="resp-3" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 24, alignItems: "stretch" }}>
          <ChoiceCard letter="A" text={question[0]} selected={picked === "A"} onClick={() => choose("A")} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)" }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>or</span>
          </div>
          <ChoiceCard letter="B" text={question[1]} selected={picked === "B"} onClick={() => choose("B")} />
        </div>

        <div style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", display: "flex", justifyContent: "space-between" }}>
          <span>Answer instinctively. There are no perfect answers.</span>
          {picked ? <span style={{ color: "var(--teal)" }}>Saved - advancing...</span> : null}
        </div>
      </div>
    </>
  );
}

function ChoiceCard({ letter, text, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: selected ? "var(--teal-soft)" : "var(--paper)",
        border: `1.5px solid ${selected ? "var(--teal)" : "var(--line)"}`,
        borderRadius: "var(--r-lg)",
        padding: "32px 28px",
        textAlign: "left",
        cursor: "pointer",
        transition: "all .15s ease",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minHeight: 220,
        boxShadow: selected ? "var(--shadow)" : "none",
        transform: selected ? "translateY(-2px)" : "none",
      }}
      onMouseEnter={(event) => {
        if (!selected) {
          event.currentTarget.style.borderColor = "var(--line-2)";
        }
      }}
      onMouseLeave={(event) => {
        if (!selected) {
          event.currentTarget.style.borderColor = "var(--line)";
        }
      }}
    >
      <span
        style={{
          width: 40,
          height: 40,
          borderRadius: 999,
          background: selected ? "var(--teal)" : "var(--cream-2)",
          color: selected ? "var(--cream)" : "var(--ink-2)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--serif)",
          fontSize: 18,
          transition: "all .15s ease",
        }}
      >
        {letter}
      </span>
      <p style={{ fontSize: 18, lineHeight: 1.4, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "-0.01em" }}>{text}</p>
    </button>
  );
}

function computeMBTI(answers) {
  const dims = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  Object.entries(answers).forEach(([index, choice]) => {
    const question = QUESTIONS[Number(index)];
    const dimension = question[2];
    const left = dimension[0];
    const right = dimension[1];
    if (choice === "A") dims[left] += 1;
    else dims[right] += 1;
  });

  const type =
    (dims.E >= dims.I ? "E" : "I") +
    (dims.S >= dims.N ? "S" : "N") +
    (dims.T >= dims.F ? "T" : "F") +
    (dims.J >= dims.P ? "J" : "P");

  const total = (left, right) => dims[left] + dims[right] || 1;
  const scores = {
    EI: { left: "E", right: "I", lp: dims.E / total("E", "I"), rp: dims.I / total("E", "I") },
    SN: { left: "S", right: "N", lp: dims.S / total("S", "N"), rp: dims.N / total("S", "N") },
    TF: { left: "T", right: "F", lp: dims.T / total("T", "F"), rp: dims.F / total("T", "F") },
    JP: { left: "J", right: "P", lp: dims.J / total("J", "P"), rp: dims.P / total("J", "P") },
  };

  return { type, scores };
}

const TYPES = {
  INTJ: {
    name: "The Architect",
    desc: "Strategic, independent, and driven by long-term vision. Values depth over breadth in relationships and takes commitments very seriously.",
    str: ["Strategic thinking", "Deep loyalty", "Honest and direct", "High standards"],
    marriage: "Brings strong vision and reliability. Needs a partner who respects their need for space and appreciates depth over surface.",
    grow: ["Opening up emotionally", "Flexibility with plans", "Patience with different paces"],
  },
  ENFJ: {
    name: "The Protagonist",
    desc: "Warm, principled, and naturally drawn to building people up. Brings emotional intelligence and steady leadership.",
    str: ["Empathy", "Encouragement", "Vision", "Commitment"],
    marriage: "Brings warmth and a sense of mission. Needs a partner who appreciates emotional honesty and shared purpose.",
    grow: ["Holding boundaries", "Resting", "Letting others lead"],
  },
  ENFP: {
    name: "The Campaigner",
    desc: "Enthusiastic, creative, and driven by what could be. Loves deep conversation and meaningful experiences.",
    str: ["Curiosity", "Warmth", "Adaptability", "Honesty"],
    marriage: "Brings energy, novelty, and depth. Needs a partner who can hold steady when life gets unstructured.",
    grow: ["Following through", "Routines", "Sitting with conflict"],
  },
  ISTJ: {
    name: "The Steward",
    desc: "Reliable, principled, and quietly devoted. Acts on duty before words.",
    str: ["Dependability", "Patience", "Discipline", "Quiet loyalty"],
    marriage: "Brings stability and consistency. Needs a partner who values action over flourish.",
    grow: ["Expressing affection", "Embracing the unplanned", "Sharing inner life"],
  },
};

const COGNITO_REGION = process.env.NEXT_PUBLIC_AWS_REGION || "ap-south-1";
const COGNITO_CLIENT_ID = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID || "";
const COGNITO_ENDPOINT = `https://cognito-idp.${COGNITO_REGION}.amazonaws.com/`;

function normalizePhoneNumber(countryCode, phone) {
  const digits = phone.replace(/\D/g, "");
  const country = countryCode.replace(/\D/g, "");
  return `+${country}${digits}`;
}

function randomCognitoPassword() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `Hi-${suffix}aA1!`;
}

function cognitoErrorMessage(payload, fallback = "Cognito request failed.") {
  return payload?.message || payload?.Message || payload?.__type || fallback;
}

async function cognitoRequest(target, payload) {
  if (!COGNITO_CLIENT_ID) {
    throw new Error("Missing NEXT_PUBLIC_COGNITO_CLIENT_ID in apps/web/.env.local.");
  }

  const response = await fetch(COGNITO_ENDPOINT, {
    method: "POST",
    headers: {
      "content-type": "application/x-amz-json-1.1",
      "x-amz-target": `AWSCognitoIdentityProviderService.${target}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(cognitoErrorMessage(data));
    error.code = data.__type?.split("#").pop();
    throw error;
  }

  return data;
}

async function signUpPhoneUser(phoneE164) {
  try {
    await cognitoRequest("SignUp", {
      ClientId: COGNITO_CLIENT_ID,
      Username: phoneE164,
      Password: randomCognitoPassword(),
      UserAttributes: [
        {
          Name: "phone_number",
          Value: phoneE164,
        },
      ],
    });
  } catch (error) {
    if (error.code !== "UsernameExistsException") {
      throw error;
    }
  }
}

async function startCustomAuth(phoneE164) {
  await signUpPhoneUser(phoneE164);
  return cognitoRequest("InitiateAuth", {
    ClientId: COGNITO_CLIENT_ID,
    AuthFlow: "CUSTOM_AUTH",
    AuthParameters: {
      USERNAME: phoneE164,
    },
  });
}

async function respondToCustomChallenge(phoneE164, session, code) {
  return cognitoRequest("RespondToAuthChallenge", {
    ClientId: COGNITO_CLIENT_ID,
    ChallengeName: "CUSTOM_CHALLENGE",
    Session: session,
    ChallengeResponses: {
      USERNAME: phoneE164,
      ANSWER: code,
    },
  });
}

function PersonalityResult({ state, set }) {
  const type = state.personality.type || "INTJ";
  const info = TYPES[type] || TYPES.INTJ;
  const scores =
    state.personality.scores || {
      EI: { lp: 0.27, rp: 0.73, left: "E", right: "I" },
      SN: { lp: 0.2, rp: 0.8, left: "S", right: "N" },
      TF: { lp: 0.67, rp: 0.33, left: "T", right: "F" },
      JP: { lp: 0.6, rp: 0.4, left: "J", right: "P" },
    };

  return (
    <>
      <AppHeader
        eyebrow="Your result"
        title="The lens, not the verdict"
        right={<button className="btn btn-ghost btn-sm" onClick={() => set({ step: "profile-hub" })}>Show on profile <I.check size={14} /></button>}
      />
      <div style={{ padding: "48px 32px", maxWidth: 1080, margin: "0 auto" }}>
        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 36, alignItems: "start" }}>
          <div
            className="card"
            style={{
              padding: 36,
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(140deg, var(--teal) 0%, var(--teal-2) 100%)",
              color: "var(--cream)",
            }}
          >
            <div style={{ position: "absolute", top: -80, right: -80, opacity: 0.12 }}>
              <Star8 size={320} color="var(--cream)" stroke={0.4} />
            </div>
            <div style={{ position: "relative" }}>
              <div className="eyebrow" style={{ color: "rgba(246,241,231,0.7)" }}>Completed today - 11 min</div>
              <div style={{ display: "flex", gap: 6, marginTop: 18, marginBottom: 12 }}>
                {type.split("").map((char, index) => (
                  <span key={index} className="serif" style={{ fontSize: 80, lineHeight: 1, letterSpacing: "-0.04em" }}>
                    {char}
                  </span>
                ))}
              </div>
              <div className="serif" style={{ fontSize: 28, fontStyle: "italic", color: "rgba(246,241,231,0.9)" }}>
                {info.name}
              </div>
              <p style={{ marginTop: 22, fontSize: 15, color: "rgba(246,241,231,0.85)", lineHeight: 1.55 }}>{info.desc}</p>
              <Ornament width={120} color="rgba(246,241,231,0.4)" />
            </div>
          </div>

          <div>
            <div className="eyebrow">How you lean</div>
            <div style={{ marginTop: 14, display: "grid", gap: 18 }}>
              {[
                ["Extraversion", "Introversion", scores.EI, "EI"],
                ["Sensing", "Intuition", scores.SN, "SN"],
                ["Thinking", "Feeling", scores.TF, "TF"],
                ["Judging", "Perceiving", scores.JP, "JP"],
              ].map(([leftLabel, rightLabel, score, key]) => {
                const winnerLeft = score.lp > score.rp;
                const balanced = Math.abs(score.lp - score.rp) < 0.07;

                return (
                  <div key={key}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                      <span style={{ fontWeight: winnerLeft ? 500 : 400, color: winnerLeft ? "var(--ink)" : "var(--muted)" }}>{leftLabel}</span>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--teal)" }}>
                        {balanced ? "balanced" : `${winnerLeft ? score.left : score.right} - ${Math.round(Math.max(score.lp, score.rp) * 100)}%`}
                      </span>
                      <span style={{ fontWeight: !winnerLeft ? 500 : 400, color: !winnerLeft ? "var(--ink)" : "var(--muted)" }}>{rightLabel}</span>
                    </div>
                    <div style={{ position: "relative", height: 8, background: "var(--cream-2)", borderRadius: 999, overflow: "hidden" }}>
                      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
                        <div style={{ width: `${score.lp * 100}%`, background: winnerLeft ? "var(--teal)" : "var(--line-2)", transition: "width .8s cubic-bezier(.2,.7,.2,1)" }} />
                        <div style={{ width: 1, background: "var(--cream)" }} />
                        <div style={{ flex: 1, background: !winnerLeft ? "var(--teal)" : "var(--line-2)" }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card" style={{ marginTop: 26, padding: 18, background: "var(--cream)" }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>In marriage</div>
              <p style={{ fontSize: 14, color: "var(--ink-2)" }}>{info.marriage}</p>
            </div>
          </div>
        </div>

        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 36 }}>
          <div className="card" style={{ padding: 24 }}>
            <div className="eyebrow">Strengths</div>
            <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {info.str.map((strength) => (
                <span key={strength} className="chip chip-sage">
                  {strength}
                </span>
              ))}
            </div>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <div className="eyebrow">Areas to grow</div>
            <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {info.grow.map((growth) => (
                <span key={growth} className="chip chip-sand">
                  {growth}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p style={{ marginTop: 26, fontSize: 13, color: "var(--muted)", fontStyle: "italic", textAlign: "center" }}>
          Personality is one lens. Contributes ~5% to the Character dimension - never blocks a match.
        </p>
      </div>
    </>
  );
}

const PROFILES_FOR_BROTHER = [
  {
    id: "p1",
    name: "Aisha",
    age: 26,
    city: "Hyderabad",
    profession: "Product Designer",
    education: "B.Tech, CSE",
    madhab: "Hanafi",
    prayer: "5x daily",
    diet: "Strict halal",
    hijab: "Always",
    match: 88,
    type: "INTJ",
    about: "I grew up in a joint family, love teaching children Qur'an on weekends, and want a calm home where Qur'an is read daily and voices stay gentle.",
    goals: { children: "Want, inshaAllah", timeline: "6-12 months", relocate: "Within India" },
  },
  {
    id: "p2",
    name: "Fatima",
    age: 28,
    city: "Bangalore",
    profession: "Pediatrician",
    education: "MBBS, MD",
    madhab: "Shafi'i",
    prayer: "Most prayers",
    diet: "Strict halal",
    hijab: "Always",
    match: 76,
    type: "ENFJ",
    about: "Doctor by day, learning Tajweed in evenings. Looking for someone steady, principled, ambitious in deen and dunya.",
    goals: { children: "Want, inshaAllah", timeline: "1-2 years", relocate: "Internationally" },
  },
  {
    id: "p3",
    name: "Maryam",
    age: 24,
    city: "Mumbai",
    profession: "Architect",
    education: "B.Arch",
    madhab: "Hanafi",
    prayer: "5x daily",
    diet: "Halal-conscious",
    hijab: "Sometimes",
    match: 71,
    type: "ENFP",
    about: "I sketch, I read, I host my cousins. Looking for someone curious - about deen, about ideas, about life.",
    goals: { children: "Open either way", timeline: "Ready now", relocate: "Spouse-led" },
  },
];

const PROFILES_FOR_SISTER = [
  {
    id: "p1",
    name: "Omar",
    age: 28,
    city: "Mumbai",
    profession: "Architect",
    education: "M.Arch",
    madhab: "Hanafi",
    prayer: "5x daily",
    diet: "Strict halal",
    hijab: "Beard always",
    match: 88,
    type: "ENFP",
    about: "I helped my younger cousin memorise Juz 'Amma - we'd sit after Maghrib for an hour. Looking for a wife who values calm, family, and the deen.",
    goals: { children: "Want, inshaAllah", timeline: "6-12 months", relocate: "Spouse-led" },
  },
  {
    id: "p2",
    name: "Yusuf",
    age: 30,
    city: "Hyderabad",
    profession: "Cardiologist",
    education: "MBBS, DM",
    madhab: "Hanafi",
    prayer: "Most prayers",
    diet: "Strict halal",
    hijab: "Trimmed beard",
    match: 79,
    type: "ISTJ",
    about: "Steady, patient. I value a wife who is honest, principled, and family-oriented. Open to settling anywhere with deen and amenities.",
    goals: { children: "Want, inshaAllah", timeline: "Ready now", relocate: "Internationally" },
  },
  {
    id: "p3",
    name: "Hamza",
    age: 27,
    city: "Bangalore",
    profession: "Software Engineer",
    education: "B.Tech",
    madhab: "Shafi'i",
    prayer: "5x daily",
    diet: "Strict halal",
    hijab: "Beard always",
    match: 72,
    type: "INTJ",
    about: "Builder, reader, hafiz of Juz 'Amma. Looking for a partner of depth, someone who values prayer and time alone in equal measure.",
    goals: { children: "Want, inshaAllah", timeline: "1-2 years", relocate: "Within India" },
  },
];

function Discovery({ state, set }) {
  const profiles = state.pov === "sister" ? PROFILES_FOR_SISTER : PROFILES_FOR_BROTHER;
  const [filterOpen, setFilterOpen] = dS(false);
  const dayMax = 10;
  const left = Math.max(0, dayMax - state.discovery.dailyCount - 3);

  return (
    <>
      <AppHeader
        eyebrow="Friday drop - Jumu'ah - today"
        title="Today's matches"
        right={
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="chip chip-line" style={{ height: 32, padding: "0 12px" }}>
              <I.spark size={13} /> 3 of {dayMax} today
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => setFilterOpen((current) => !current)}>
              <I.filter size={14} /> Filters
            </button>
          </div>
        }
      />

      <div style={{ padding: "32px", maxWidth: 1180 }}>
        <div className="card stack-sm" style={{ padding: 22, display: "flex", gap: 18, alignItems: "center", background: "var(--cream)", marginBottom: 28 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 999,
              background: "var(--teal)",
              color: "var(--cream)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flex: "none",
            }}
          >
            <I.mosque size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="serif" style={{ fontSize: 22, letterSpacing: "-0.01em" }}>Three profiles, curated for you.</div>
            <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
              No endless scroll. No swipe. Take your time - read carefully, send interest only when sincere. Next drop: Friday after Jumu&apos;ah.
            </p>
          </div>
          <div style={{ textAlign: "right", fontSize: 13, color: "var(--muted)" }}>
            <div className="eyebrow" style={{ color: "var(--sand)" }}>Slots remaining today</div>
            <div className="serif" style={{ fontSize: 28, color: "var(--ink)" }}>{left}</div>
          </div>
        </div>

        {filterOpen ? (
          <div className="card stack-sm" style={{ padding: 16, display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
            <span className="chip chip-teal">Prayer aligned</span>
            <span className="chip chip-sage">Family-first</span>
            <span className="chip chip-line">Location flexible</span>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>Interactive filters are scaffolded here for the later backend pass.</span>
          </div>
        ) : null}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
          {profiles.map((profile) => (
            <button
              key={profile.id}
              className="card card-hover"
              onClick={() => set({ step: "profile-read", discovery: { ...state.discovery, viewedId: profile.id } })}
              style={{ padding: 0, textAlign: "left", overflow: "hidden", background: "var(--paper)" }}
            >
              <div style={{ position: "relative" }}>
                <PhotoSlot
                  name={profile.name}
                  aspect="4 / 3"
                  blurred={state.pov !== "sister"}
                  label={state.pov === "sister" ? null : "blurred until reveal"}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "rgba(28,42,42,0.72)",
                    color: "var(--cream)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 11,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {profile.match}% match
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 12,
                    right: 12,
                    background: "rgba(251,247,238,0.92)",
                    color: "var(--ink-2)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontFamily: "var(--mono)",
                    letterSpacing: "0.06em",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {profile.type}
                </div>
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                  <div className="serif" style={{ fontSize: 22, letterSpacing: "-0.01em" }}>
                    {profile.name[0]}..... - {profile.age}
                  </div>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>
                    <I.pin size={12} /> {profile.city}
                  </span>
                </div>
                <div style={{ marginTop: 6, fontSize: 13, color: "var(--muted)" }}>
                  {profile.profession} - {profile.education}
                </div>
                <div style={{ marginTop: 14, display: "flex", flexWrap: "wrap", gap: 6 }}>
                  <span className="chip chip-teal">{profile.madhab}</span>
                  <span className="chip chip-sage">{profile.prayer}</span>
                  <span className="chip chip-line">{profile.diet}</span>
                </div>
                <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    Tap to read
                  </span>
                  <I.arrow size={16} style={{ color: "var(--teal)" }} />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 36, padding: 24, border: "1px dashed var(--line-2)", borderRadius: "var(--r-lg)", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: 13 }}>
            <I.clock size={14} /> Next drop: Friday, after Jumu&apos;ah
          </div>
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 8 }}>
            Quality over volume. Your daily cap is part of the design - not a paywall.
          </p>
        </div>
      </div>
    </>
  );
}

function ProfileRead({ state, set }) {
  const profiles = state.pov === "sister" ? PROFILES_FOR_SISTER : PROFILES_FOR_BROTHER;
  const profile = profiles.find((entry) => entry.id === state.discovery.viewedId) || profiles[0];
  const [seconds, setSeconds] = dS(0);

  dE(() => {
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const minRead = 120;
  const ready = seconds >= minRead;
  const remaining = Math.max(0, minRead - seconds);
  const mm = String(Math.floor(seconds / 60)).padStart(1, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <>
      <AppHeader
        back={() => set({ step: "discovery" })}
        eyebrow={`${profile.name[0]}..... - ${profile.age}`}
        title="Read carefully"
        right={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 13, color: ready ? "var(--teal)" : "var(--muted)" }}>
              {mm}:{ss} / 2:00
            </span>
            <button className="btn btn-ghost btn-sm" onClick={() => set({ step: "compatibility" })}>
              See compatibility <I.arrow size={14} />
            </button>
          </div>
        }
      />

      <div style={{ padding: "32px", maxWidth: 920, margin: "0 auto" }}>
        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 28, alignItems: "start" }}>
          <div>
            <PhotoSlot
              name={profile.name}
              aspect="4 / 5"
              blurred={state.pov === "brother"}
              label={state.pov === "brother" ? "blurred - day 0 of 7" : null}
            />
            {state.pov === "brother" ? (
              <div style={{ marginTop: 12, padding: 12, background: "var(--cream-2)", borderRadius: "var(--r)", fontSize: 13, color: "var(--ink-2)" }}>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>Photos blurred</div>
                <div style={{ color: "var(--muted)" }}>Sister photos stay blurred until 7-day active chat and mutual reveal.</div>
              </div>
            ) : null}
          </div>

          <div>
            <div className="eyebrow">
              {profile.match}% match - {profile.type} {TYPES[profile.type] ? `- ${TYPES[profile.type].name}` : ""}
            </div>
            <h2 className="serif" style={{ fontSize: 40, marginTop: 8, letterSpacing: "-0.02em" }}>
              {profile.name[0]}....., <em style={{ color: "var(--muted)" }}>{profile.age}</em>
            </h2>
            <div style={{ marginTop: 6, color: "var(--muted)", fontSize: 14 }}>
              <I.pin size={13} /> {profile.city} - {profile.profession} - {profile.education}
            </div>

            <Section title="About">
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-2)" }}>{profile.about}</p>
            </Section>

            <Section title="Deen">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Tag label="Prayer" value={profile.prayer} />
                <Tag label="Madhab" value={profile.madhab} />
                <Tag label="Diet" value={profile.diet} />
                <Tag label={state.pov === "sister" ? "Beard" : "Hijab"} value={profile.hijab} />
              </div>
            </Section>

            <Section title="Goals & timeline">
              <div className="resp-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                <Stat label="Children" value={profile.goals.children} />
                <Stat label="Ready" value={profile.goals.timeline} />
                <Stat label="Relocate" value={profile.goals.relocate} />
              </div>
            </Section>

            <Section title="Personality lens">
              <div style={{ display: "flex", gap: 14, alignItems: "center", padding: 14, background: "var(--cream)", borderRadius: "var(--r)" }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: 26, letterSpacing: "0.04em", color: "var(--teal)" }}>
                  {profile.type.split("").join(" ")}
                </span>
                <div>
                  <div style={{ fontWeight: 500 }}>{TYPES[profile.type]?.name}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>How they describe themselves - not a verdict.</div>
                </div>
              </div>
            </Section>
          </div>
        </div>

        <div
          className="stack-sm"
          style={{
            marginTop: 36,
            padding: 20,
            background: "var(--paper)",
            border: "1px solid var(--line)",
            borderRadius: "var(--r-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            position: "sticky",
            bottom: 16,
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 15 }}>
              {ready ? "Ready when you are." : `Take your time. Send Interest unlocks in 0:${String(remaining).padStart(2, "0")}.`}
            </div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>
              {ready ? "30-second pause-to-reflect will appear before sending." : "We require 2 minutes on the profile plus a brief pause before sending interest."}
            </div>
            <div style={{ marginTop: 8, height: 4, background: "var(--cream-2)", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ width: `${Math.min(100, (seconds / minRead) * 100)}%`, height: "100%", background: ready ? "var(--teal)" : "var(--sand)", transition: "width .8s linear" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-ghost" onClick={() => set({ step: "discovery" })}>
              Decline
            </button>
            <button className="btn btn-primary" disabled={!ready}>
              Send Interest <I.arrow size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

const Section = ({ title, children }) => (
  <div style={{ marginTop: 26 }}>
    <div className="eyebrow" style={{ marginBottom: 10 }}>
      {title}
    </div>
    {children}
  </div>
);

const Tag = ({ label, value }) => (
  <span className="chip chip-line" style={{ height: 30, padding: "0 12px" }}>
    <span
      style={{
        color: "var(--muted)",
        fontSize: 11,
        marginRight: 4,
        fontFamily: "var(--mono)",
        textTransform: "uppercase",
        letterSpacing: "0.08em",
      }}
    >
      {label}
    </span>
    {value}
  </span>
);

const Stat = ({ label, value }) => (
  <div style={{ padding: 12, background: "var(--cream)", borderRadius: "var(--r)" }}>
    <div className="eyebrow" style={{ fontSize: 10 }}>{label}</div>
    <div style={{ marginTop: 4, fontSize: 14, fontWeight: 500 }}>{value}</div>
  </div>
);

function Compatibility({ state, set }) {
  const profiles = state.pov === "sister" ? PROFILES_FOR_SISTER : PROFILES_FOR_BROTHER;
  const profile = profiles.find((entry) => entry.id === state.discovery.viewedId) || profiles[0];
  const dims = [
    { name: "Deen alignment", weight: 30, score: 26, note: "Same prayer cadence, same madhab.", strong: true },
    { name: "Life goals", weight: 25, score: 18, note: "Aligned timeline; relocate prefs differ slightly." },
    { name: "Character", weight: 20, score: 16, note: "Personality contrasts - could be growth." },
    { name: "Practical", weight: 15, score: 8, note: "Age and city both work; education differs.", weak: true },
    { name: "Family and social", weight: 10, score: 7, note: "Both joint-family backgrounds." },
  ];
  const total = dims.reduce((sum, dimension) => sum + dimension.score, 0);
  const max = dims.reduce((sum, dimension) => sum + dimension.weight, 0);
  const pct = Math.round((total / max) * 100);

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-read" })}
        eyebrow={`With ${profile.name[0]}..... - ${profile.age}`}
        title="Compatibility, in full"
        right={<button className="btn btn-ghost btn-sm">How matching works <I.arrow size={14} /></button>}
      />

      <div style={{ padding: "32px", maxWidth: 1080, margin: "0 auto" }}>
        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 28, alignItems: "start" }}>
          <div className="card" style={{ padding: 32, background: "linear-gradient(140deg, var(--cream) 0%, var(--cream-2) 100%)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, opacity: 0.08 }}>
              <Star8 size={260} color="var(--teal)" stroke={0.5} />
            </div>
            <div className="eyebrow" style={{ position: "relative" }}>Honest match</div>
            <div className="serif" style={{ fontSize: 96, letterSpacing: "-0.04em", lineHeight: 1, marginTop: 8, color: "var(--teal)", position: "relative" }}>
              {pct}
              <span style={{ fontSize: 36, marginLeft: 4, color: "var(--muted)" }}>%</span>
            </div>
            <p style={{ marginTop: 14, fontSize: 15, color: "var(--ink-2)", position: "relative" }}>
              <strong>3 areas worth discussing.</strong> 55% would be reframed the same way - we do not say &quot;low&quot;.
            </p>
            <hr className="divider" style={{ margin: "20px 0" }} />
            <div style={{ position: "relative", display: "grid", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "var(--muted)" }}>Strongest</span>
                <span style={{ color: "var(--teal)", fontWeight: 500 }}>Deen alignment</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "var(--muted)" }}>Worth talking about</span>
                <span style={{ color: "var(--sand)", fontWeight: 500 }}>Practical (education)</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "var(--muted)" }}>Confidence</span>
                <span style={{ fontWeight: 500 }}>Profile {state.pov === "sister" ? "78" : "82"}% complete</span>
              </div>
            </div>
          </div>

          <div>
            <div className="eyebrow">Five dimensions</div>
            <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
              {dims.map((dimension) => {
                const fill = dimension.score / dimension.weight;
                return (
                  <div key={dimension.name} className="card" style={{ padding: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 15 }}>{dimension.name}</div>
                        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{dimension.note}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--ink)" }}>
                          {dimension.score}/{dimension.weight}
                        </span>
                        <div style={{ fontSize: 11, color: "var(--muted)" }}>{dimension.weight}% weight</div>
                      </div>
                    </div>
                    <div style={{ height: 8, background: "var(--cream-2)", borderRadius: 999, overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${fill * 100}%`,
                          height: "100%",
                          background: dimension.strong ? "var(--teal)" : dimension.weak ? "var(--sand)" : "var(--sage)",
                          transition: "width .9s cubic-bezier(.2,.7,.2,1)",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: 28, padding: 28 }}>
          <div className="eyebrow">Personality lens - soft signal</div>
          <div className="resp-3" style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", letterSpacing: "0.14em" }}>YOU</div>
              <div className="serif" style={{ fontSize: 36, color: "var(--teal)", marginTop: 6, letterSpacing: "0.06em" }}>
                {(state.personality.type || "INTJ").split("").join(" ")}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4 }}>{TYPES[state.personality.type || "INTJ"]?.name}</div>
            </div>
            <div style={{ textAlign: "center", color: "var(--muted)", fontSize: 24, fontFamily: "var(--serif)" }}>+</div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", letterSpacing: "0.14em" }}>{profile.name.toUpperCase()}</div>
              <div className="serif" style={{ fontSize: 36, color: "var(--sand)", marginTop: 6, letterSpacing: "0.06em" }}>
                {profile.type.split("").join(" ")}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 4 }}>{TYPES[profile.type]?.name}</div>
            </div>
          </div>
          <hr className="divider" style={{ margin: "22px 0" }} />
          <p style={{ fontSize: 15, color: "var(--ink-2)", maxWidth: 720 }}>
            <strong>A starting point - not a verdict.</strong> You bring depth and structure. {profile.name} brings warmth and energy.
            Different in three of four dimensions - the kind of pairing that grows when both actively value the other&apos;s approach.
          </p>
          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
            <Talkable label="Where you'll naturally agree" value="Big-picture thinking - both N" tone="sage" />
            <Talkable label="How you each recharge" value="I vs E" tone="sand" />
            <Talkable label="Logic vs feelings in decisions" value="T vs F" tone="sand" />
            <Talkable label="Plan vs flow" value="J vs P" tone="sand" />
          </div>
          <p style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", fontStyle: "italic" }}>
            Personality contributes about 5% to Character (20%), which becomes about 1% of total. Floor of 25 - never zero, never blocks a match.
          </p>
        </div>

        <div className="stack-sm" style={{ marginTop: 28, padding: 20, background: "var(--cream)", border: "1px solid var(--line)", borderRadius: "var(--r-lg)", display: "flex", alignItems: "center", gap: 18 }}>
          <I.shield size={18} style={{ color: "var(--teal)", flex: "none" }} />
          <div style={{ flex: 1, fontSize: 13, color: "var(--ink-2)" }}>
            Hard blockers come first: polygyny conflict, children conflict, your declared deal-breakers. None triggered for this match.
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => set({ step: "profile-read" })}>
            Back to profile
          </button>
        </div>
      </div>
    </>
  );
}

const Talkable = ({ label, value, tone }) => (
  <div style={{ padding: 12, background: tone === "sage" ? "var(--sage-soft)" : "var(--sand-soft)", borderRadius: "var(--r)" }}>
    <div className="eyebrow" style={{ fontSize: 10, color: tone === "sage" ? "#4a5c44" : "#835520" }}>{label}</div>
    <div style={{ marginTop: 4, fontSize: 14, fontWeight: 500 }}>{value}</div>
  </div>
);

const PRE_AUTH = ["landing", "signup", "otp", "kyc", "intent", "wali"];

export default function HalalInteractionsApp() {
  const [rawState, set] = useStore();
  const state = applyPov(rawState);
  const completion = computeCompletion(state);
  const isAuth = !PRE_AUTH.includes(state.step);

  const renderStep = () => {
    switch (state.step) {
      case "landing":
        return <Landing set={set} />;
      case "signup":
        return <Signup state={state} set={set} />;
      case "otp":
        return <Otp state={state} set={set} />;
      case "kyc":
        return <Kyc set={set} />;
      case "intent":
        return <Intent state={state} set={set} />;
      case "wali":
        return <Wali state={state} set={set} />;
      case "profile-hub":
        return <ProfileHub state={state} set={set} />;
      case "biodata":
        return <Biodata state={state} set={set} />;
      case "islamic":
        return <IslamicProfile state={state} set={set} />;
      case "goals":
        return <Goals state={state} set={set} />;
      case "dealbreakers":
        return <DealBreakers state={state} set={set} />;
      case "photos":
        return <Photos state={state} set={set} />;
      case "personality-intro":
        return <PersonalityIntro state={state} set={set} />;
      case "personality-q":
        return <PersonalityQ state={state} set={set} />;
      case "personality-result":
        return <PersonalityResult state={state} set={set} />;
      case "discovery":
        return <Discovery state={state} set={set} />;
      case "profile-read":
        return <ProfileRead state={state} set={set} />;
      case "compatibility":
        return <Compatibility state={state} set={set} />;
      default:
        return <Landing set={set} />;
    }
  };

  return isAuth ? (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--paper)" }} className="app-shell">
      <Sidebar state={state} set={set} completion={completion} />
      <main style={{ flex: 1, minWidth: 0 }}>{renderStep()}</main>
    </div>
  ) : (
    renderStep()
  );
}
