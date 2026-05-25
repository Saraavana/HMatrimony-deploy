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
const SHOW_SOCIAL_SIGNUP = false;
const DEMO_SIGNUP_BYPASS = false;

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
  calendar: (props) => <Icon {...props} d="M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 011 1v14H4V6a1 1 0 011-1z" />,
};

const PHONE_COUNTRIES = [
  { code: "+973", label: "Bahrain", country: "Bahrain" },
  { code: "+673", label: "Brunei", country: "Brunei" },
  { code: "+91", label: "India", country: "India" },
  { code: "+62", label: "Indonesia", country: "Indonesia" },
  { code: "+964", label: "Iraq", country: "Iraq" },
  { code: "+965", label: "Kuwait", country: "Kuwait" },
  { code: "+60", label: "Malaysia", country: "Malaysia" },
  { code: "+968", label: "Oman", country: "Oman" },
  { code: "+974", label: "Qatar", country: "Qatar" },
  { code: "+966", label: "Saudi", country: "Saudi Arabia" },
  { code: "+65", label: "Singapore", country: "Singapore" },
  { code: "+971", label: "UAE", country: "United Arab Emirates" },
  { code: "+44", label: "UK", country: "United Kingdom" },
  { code: "+1", label: "US", country: "United States" },
];

const COUNTRY_CITIES = {
  Bahrain: ["Al Hidd", "Isa Town", "Manama", "Muharraq", "Riffa", "Sitra"],
  Brunei: ["Bandar Seri Begawan", "Kuala Belait", "Seria", "Tutong"],
  India: [
    "Agra",
    "Ahmedabad",
    "Ajmer",
    "Aligarh",
    "Ambur",
    "Amritsar",
    "Aurangabad",
    "Bengaluru",
    "Bhopal",
    "Bhubaneswar",
    "Chandigarh",
    "Chennai",
    "Chidambaram",
    "Coimbatore",
    "Cuddalore",
    "Dehradun",
    "Delhi",
    "Dindigul",
    "Erode",
    "Faridabad",
    "Ghaziabad",
    "Gorakhpur",
    "Guwahati",
    "Gwalior",
    "Hyderabad",
    "Indore",
    "Jaipur",
    "Jamshedpur",
    "Jodhpur",
    "Kanpur",
    "Kochi",
    "Kolkata",
    "Kozhikode",
    "Lucknow",
    "Ludhiana",
    "Madurai",
    "Mangalore",
    "Meerut",
    "Mumbai",
    "Mysuru",
    "Nagpur",
    "Nashik",
    "Noida",
    "Puducherry",
    "Patna",
    "Pune",
    "Raipur",
    "Rajkot",
    "Ranchi",
    "Salem",
    "Srinagar",
    "Surat",
    "Thanjavur",
    "Tiruchirappalli",
    "Tirunelveli",
    "Tiruppur",
    "Tiruvannamalai",
    "Thiruvananthapuram",
    "Vadodara",
    "Varanasi",
    "Vellore",
    "Vijayawada",
    "Viluppuram",
    "Visakhapatnam",
  ],
  Indonesia: [
    "Bandung",
    "Batam",
    "Bekasi",
    "Bogor",
    "Denpasar",
    "Depok",
    "Jakarta",
    "Makassar",
    "Malang",
    "Medan",
    "Palembang",
    "Pekanbaru",
    "Semarang",
    "Surabaya",
    "Tangerang",
    "Yogyakarta",
  ],
  Iraq: ["Baghdad", "Basra", "Erbil", "Fallujah", "Karbala", "Kirkuk", "Mosul", "Najaf", "Sulaymaniyah"],
  Kuwait: ["Al Ahmadi", "Al Farwaniyah", "Hawalli", "Jahra", "Kuwait City", "Salmiya"],
  Malaysia: [
    "George Town",
    "Ipoh",
    "Johor Bahru",
    "Kota Kinabalu",
    "Kuala Lumpur",
    "Kuching",
    "Malacca City",
    "Petaling Jaya",
    "Shah Alam",
    "Subang Jaya",
  ],
  Oman: ["Muscat", "Nizwa", "Salalah", "Seeb", "Sohar", "Sur"],
  Qatar: ["Al Khor", "Al Rayyan", "Al Wakrah", "Doha", "Dukhan", "Lusail"],
  "Saudi Arabia": [
    "Abha",
    "Al Khobar",
    "Dammam",
    "Jeddah",
    "Jubail",
    "Mecca",
    "Medina",
    "Riyadh",
    "Tabuk",
    "Taif",
  ],
  Singapore: ["Singapore"],
  "United Arab Emirates": ["Abu Dhabi", "Ajman", "Al Ain", "Dubai", "Fujairah", "Ras Al Khaimah", "Sharjah", "Umm Al Quwain"],
  "United Kingdom": [
    "Birmingham",
    "Bradford",
    "Bristol",
    "Cardiff",
    "Edinburgh",
    "Glasgow",
    "Leeds",
    "Leicester",
    "Liverpool",
    "London",
    "Manchester",
    "Nottingham",
    "Sheffield",
  ],
  "United States": [
    "Atlanta",
    "Boston",
    "Chicago",
    "Dallas",
    "Detroit",
    "Houston",
    "Los Angeles",
    "Miami",
    "New York",
    "Philadelphia",
    "San Francisco",
    "Seattle",
    "Washington",
  ],
};

const EDUCATION_OPTIONS = ["Higher secondary", "Diploma", "Graduate", "Post Graduate"];
const LANGUAGE_OPTIONS = [
  "Arabic",
  "Bengali",
  "English",
  "Gujarati",
  "Hindi",
  "Kannada",
  "Malay",
  "Malayalam",
  "Punjabi",
  "Tamil",
  "Telugu",
  "Urdu",
];
const CURRENCY_OPTIONS = [
  { value: "INR", label: "INR - Indian Rupee" },
  { value: "AED", label: "AED - UAE Dirham" },
  { value: "BHD", label: "BHD - Bahraini Dinar" },
  { value: "BND", label: "BND - Brunei Dollar" },
  { value: "GBP", label: "GBP - Pound Sterling" },
  { value: "IDR", label: "IDR - Indonesian Rupiah" },
  { value: "IQD", label: "IQD - Iraqi Dinar" },
  { value: "KWD", label: "KWD - Kuwaiti Dinar" },
  { value: "MYR", label: "MYR - Malaysian Ringgit" },
  { value: "OMR", label: "OMR - Omani Rial" },
  { value: "QAR", label: "QAR - Qatari Riyal" },
  { value: "SAR", label: "SAR - Saudi Riyal" },
  { value: "SGD", label: "SGD - Singapore Dollar" },
  { value: "USD", label: "USD - US Dollar" },
];
const WALI_RELATION_OPTIONS = ["Father", "Brother", "Uncle", "Grandfather", "Digital wali (scholar)"];
const PREFERRED_LOCATION_OPTIONS = [
  { group: "India", value: "India - anywhere", label: "India - anywhere" },
  { group: "India", value: "India - North", label: "India - North" },
  { group: "India", value: "India - South", label: "India - South" },
  { group: "India", value: "India - West", label: "India - West" },
  { group: "India", value: "India - East", label: "India - East" },
  { group: "Middle East / GCC", value: "GCC - anywhere", label: "GCC - anywhere" },
  { group: "Middle East / GCC", value: "UAE", label: "UAE" },
  { group: "Middle East / GCC", value: "Saudi Arabia", label: "Saudi Arabia" },
  { group: "Middle East / GCC", value: "Qatar", label: "Qatar" },
  { group: "Middle East / GCC", value: "Kuwait", label: "Kuwait" },
  { group: "Middle East / GCC", value: "Oman", label: "Oman" },
  { group: "Middle East / GCC", value: "Bahrain", label: "Bahrain" },
  { group: "Southeast Asia", value: "Southeast Asia - anywhere", label: "Southeast Asia - anywhere" },
  { group: "Southeast Asia", value: "Malaysia", label: "Malaysia" },
  { group: "Southeast Asia", value: "Singapore", label: "Singapore" },
  { group: "Southeast Asia", value: "Indonesia", label: "Indonesia" },
  { group: "Southeast Asia", value: "Brunei", label: "Brunei" },
  { group: "Europe", value: "Europe - anywhere", label: "Europe - anywhere" },
  { group: "Europe", value: "UK", label: "UK" },
  { group: "Europe", value: "Germany", label: "Germany" },
  { group: "Europe", value: "France", label: "France" },
  { group: "North America", value: "North America - anywhere", label: "North America - anywhere" },
  { group: "North America", value: "USA", label: "USA" },
  { group: "North America", value: "Canada", label: "Canada" },
  { group: "Flexible", value: "Open globally", label: "Open globally" },
  { group: "Flexible", value: "No preference", label: "No preference" },
];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const toDropdownOption = (option) => {
  if (typeof option === "string") {
    return { value: option, label: option };
  }

  return {
    value: option.value ?? option.label,
    label: option.label ?? option.value,
    group: option.group,
  };
};

const sortedText = (entries) => [...entries].sort((left, right) => left.localeCompare(right));

const getCitiesForCountry = (country) => sortedText(COUNTRY_CITIES[country] || []);

const parseDelimitedList = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (!value) {
    return [];
  }

  return String(value)
    .split(/\s*(?:,|\|)\s*/)
    .map((entry) => entry.trim())
    .filter(Boolean);
};

const serializeDelimitedList = (value) => parseDelimitedList(value).join(" | ");

const detectCountryFromAuth = (auth) => {
  const phone = `${auth?.phoneE164 || ""} ${auth?.phone || ""}`.trim();
  const normalized = phone.replace(/[^\d+]/g, "");
  const match = [...PHONE_COUNTRIES]
    .sort((left, right) => right.code.length - left.code.length)
    .find((country) => normalized.startsWith(country.code));

  return match?.country || "";
};

const parseIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }

  return date;
};

const formatIsoDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (value) => {
  const date = parseIsoDate(value);

  if (!date) {
    return "";
  }

  return `${String(date.getDate()).padStart(2, "0")} ${MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
};

const calculateAge = (dob) => {
  const birth = parseIsoDate(dob);

  if (!birth) {
    return "";
  }

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const birthdayThisYear = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());

  if (today < birthdayThisYear) {
    age -= 1;
  }

  return age >= 0 ? String(age) : "";
};

const MINIMUM_AGE_BY_POV = {
  sister: 18,
  brother: 21,
};

const getMinimumAgeForPov = (pov) => MINIMUM_AGE_BY_POV[pov] || MINIMUM_AGE_BY_POV.sister;

const getLatestDobForMinimumAge = (minimumAge) => {
  const today = new Date();
  return new Date(today.getFullYear() - minimumAge, today.getMonth(), today.getDate());
};

const isSameCalendarMonth = (left, right) => left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth();

const isDobAtLeastMinimumAge = (dob, minimumAge) => {
  const age = calculateAge(dob);
  return age !== "" && Number(age) >= minimumAge;
};

const normalizeInteger = (value) => value.replace(/\D/g, "");

const normalizeDecimal = (value) => {
  const clean = value.replace(/[^\d.]/g, "");
  const [head, ...tail] = clean.split(".");

  return tail.length ? `${head}.${tail.join("")}` : head;
};

const clampInches = (value) => {
  const digits = normalizeInteger(value);

  if (!digits) {
    return "";
  }

  return String(Math.min(Number(digits), 11));
};

const needsSpecialization = (education) => ["Diploma", "Graduate", "Post Graduate"].includes(education);

const formatHeightValue = (value) => {
  if (value.heightUnit === "ft") {
    if (!value.heightFeet) {
      return "";
    }

    return `${value.heightFeet}'${value.heightInches || "0"}"`;
  }

  return value.heightCm ? `${value.heightCm} cm` : "";
};

const formatIncomeValue = (value) => {
  if (!value.incomeAmount && !value.incomeCurrency) {
    return "";
  }

  return [value.incomeCurrency, value.incomeAmount].filter(Boolean).join(" ");
};

const normalizeBiodata = (biodata) => {
  const empty = createEmptyProfileState().biodata;
  const merged = { ...empty, ...(biodata || {}) };

  if (!Array.isArray(merged.languages)) {
    merged.languages = [];
  }

  if (merged.weight && /[a-z]/i.test(merged.weight)) {
    merged.weight = "";
  }

  if (!merged.incomeCurrency) {
    merged.incomeCurrency = "INR";
  }

  return merged;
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

const createEmptyProfileState = () => ({
  profileName: "",
  biodata: {
    dob: "",
    gender: "",
    marital: "",
    country: "",
    city: "",
    height: "",
    heightUnit: "cm",
    heightCm: "",
    heightFeet: "",
    heightInches: "",
    weight: "",
    education: "",
    specialization: "",
    profession: "",
    income: "",
    incomeAmount: "",
    incomeCurrency: "INR",
    languages: [],
    mother: "",
    community: "",
  },
  islamic: { prayer: "", fasting: "", madhab: "", hijab: "", pilgrimage: "", finance: "" },
  lifestyle: {
    smoking: "",
    alcohol: "",
    activity: "",
    diet: "",
    fitnessSports: [],
    creative: [],
    intellectual: [],
    socialLeisure: [],
    weekendStyle: "",
  },
  health: {
    share: "",
    types: [],
    description: "",
    impact: "",
    support: [],
    visibility: "",
    partnerPreference: "",
  },
  goals: {
    marryOpen: [],
    children: "",
    timeline: "",
    relocate: "",
    polygamyView: "",
    partnerMaritalStructure: "",
    familyBackground: "",
    preferredAgeMin: "",
    preferredAgeMax: "",
    preferredLocation: [],
    consentShareProfileWithoutPhoto: false,
    consentSharePhoto: false,
    photoVisibility: false,
    hlcMember: false,
    preferenceClarification: "",
  },
  dealbreakers: [],
  photos: [false, false, false],
  personality: { answers: {}, qIndex: 0, type: null, scores: null },
  profileStatus: {
    biodata: false,
    islamic: false,
    lifestyle: false,
    health: false,
    goals: false,
    dealbreakers: false,
    photos: false,
    personality: false,
  },
});

const defaultState = {
  pov: "sister",
  step: "landing",
  auth: { phone: "", phoneE164: "", otp: "", session: "", tokens: null, verified: false, flow: "signup" },
  kycChosen: null,
  kycUpload: null,
  intent: { ready: "", revert: false },
  wali: { invited: false, name: "", phone: "", relation: "Father" },
  ...createEmptyProfileState(),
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

function logout(set) {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}

  set({
    ...defaultState,
    auth: { ...defaultState.auth },
    kycUpload: null,
    intent: { ...defaultState.intent },
    wali: { ...defaultState.wali },
    ...createEmptyProfileState(),
    discovery: { ...defaultState.discovery },
  });
}

function applyPov(state) {
  const gender = state.pov === "sister" ? "Sister (female)" : "Brother (male)";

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

function isNavItemActive(state, item) {
  return (
    state.step === item.id ||
    (item.id === "profile-hub" && ["biodata", "islamic", "lifestyle", "goals", "dealbreakers", "photos", "health", "profile-preview"].includes(state.step)) ||
    (item.id === "personality-intro" && ["personality-q", "personality-result"].includes(state.step)) ||
    (item.id === "discovery" && ["profile-read", "compatibility"].includes(state.step))
  );
}

function Sidebar({ state, set, completion }) {
  const profileName = state.profileName || (state.pov === "sister" ? "Sister" : "Brother");
  const profileRole = state.pov === "sister" ? "Female user" : "Male user";
  const showMobileBrand = state.step === "discovery";

  return (
    <aside
      className={`mehr-side${showMobileBrand ? "" : " mobile-auth-brand-hidden"}`}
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
          const active = isNavItemActive(state, item);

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
          <Avatar name={profileName} size={32} tone="sand" />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{profileName}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>
              {profileRole}{state.biodata.city ? ` · ${state.biodata.city}` : ""}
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
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ width: "100%", marginTop: 12, justifyContent: "center" }}
          onClick={() => logout(set)}
        >
          <I.arrowL size={14} /> Logout
        </button>
      </div>
    </aside>
  );
}

function MobileNav({ state, set }) {
  return (
    <nav className="mobile-tabbar" aria-label="Primary">
      {NAV.map((item) => {
        const active = isNavItemActive(state, item);

        return (
          <button
            key={item.id}
            type="button"
            className={`mobile-tabbar-item${active ? " active" : ""}`}
            onClick={() => !item.locked && set({ step: item.id })}
            disabled={item.locked}
            aria-current={active ? "page" : undefined}
          >
            {React.createElement(I[item.icon], { size: 18, stroke: 1.7 })}
            <span>{item.label}</span>
            {item.badge && !item.locked ? <strong>{item.badge}</strong> : null}
          </button>
        );
      })}
      <button type="button" className="mobile-tabbar-item" onClick={() => logout(set)}>
        <I.arrowL size={18} stroke={1.7} />
        <span>Logout</span>
      </button>
    </nav>
  );
}

function AuthShell({ children, eyebrow, title, sub, step, total }) {
  return (
    <div
      className="auth-shell"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "var(--paper)",
      }}
    >
      <aside
        className="auth-aside"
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

      <main className="auth-main" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "44px 32px" }}>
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
      className="app-header"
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
      <div className="app-header-title" style={{ display: "flex", alignItems: "center", gap: 14 }}>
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
      {right ? <div className="app-header-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>{right}</div> : null}
    </header>
  );
}

const SECTIONS = [
  { id: "biodata", t: "Basic biodata", s: "Age, city, education, profession", w: 0.16, key: "biodata" },
  { id: "islamic", t: "Islamic profile", s: "Prayer, madhab, hijab/beard, worship", w: 0.16, key: "islamic" },
  { id: "lifestyle", t: "Lifestyle", s: "Smoking, alcohol, activity, diet, interests", w: 0.14, key: "lifestyle" },
  { id: "goals", t: "Goals and marriage prefs", s: "Children, timeline, relocation", w: 0.15, key: "goals" },
  { id: "dealbreakers", t: "Deal breakers", s: "Hard filters - never surfaced if violated", w: 0.12, key: "dealbreakers" },
  { id: "photos", t: "Photos", s: "Watermarked, blurred to opposite gender", w: 0.14, key: "photos" },
  { id: "health", t: "Health & Accessibility (Optional)", s: "Private health, accessibility, support, visibility", w: 0.13, key: "health" },
];

function sectionDone(state, key) {
  return !!state.profileStatus?.[key];
}

function computeCompletion(state) {
  let total = 0;

  for (const section of SECTIONS) {
    total += sectionDone(state, section.key) ? section.w : 0;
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
            {!DEMO_SIGNUP_BYPASS ? (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => set({ auth: { ...defaultState.auth, flow: "signin" }, step: "signup" })}>
                Sign in
              </button>
            ) : null}
            <button type="button" className="btn btn-primary btn-sm" onClick={() => set({ auth: { ...defaultState.auth, flow: "signup" }, step: "signup" })}>
              Begin
            </button>
          </nav>
        </div>
      </header>

      <section className="landing-hero" style={{ position: "relative", overflow: "hidden", padding: "100px 0 60px" }}>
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
              <button type="button" className="btn btn-primary btn-lg" onClick={() => set({ auth: { ...defaultState.auth, flow: "signup" }, step: "signup" })}>
                Continue with phone <I.arrow size={16} />
              </button>
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => set({ auth: { ...defaultState.auth, flow: "signup" }, step: "signup" })}>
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

          <div className="hero-card-stack" style={{ position: "relative", height: 460 }}>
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
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 20, marginTop: 40 }}>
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
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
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
            <button type="button" className="btn btn-primary btn-lg" onClick={() => set({ auth: { ...defaultState.auth, flow: "signup" }, step: "signup" })}>
              Begin
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => set({ auth: { ...defaultState.auth, flow: "signup" }, step: "signup" })}>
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
  const authFlow = state.auth.flow === "signin" ? "signin" : "signup";
  const isSignIn = authFlow === "signin";
  const valid = phone.replace(/\D/g, "").length >= 8;

  const sendCode = async () => {
    if ((!valid && !DEMO_SIGNUP_BYPASS) || loading) {
      return;
    }

    const demoPhone = phone || "98765 43210";
    const phoneE164 = normalizePhoneNumber(country, demoPhone);

    if (DEMO_SIGNUP_BYPASS) {
      set({
        auth: {
          ...state.auth,
          phone: `${country} ${demoPhone}`,
          phoneE164,
          session: "",
          otp: "",
          tokens: null,
          verified: true,
        },
        biodata: {
          ...state.biodata,
          country: "India",
        },
        step: "kyc",
      });
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await startCustomAuth(phoneE164, { createIfMissing: !isSignIn });
      set({
        auth: {
          ...state.auth,
          flow: authFlow,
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
      const fallback = isSignIn
        ? "Could not find or sign in this phone number. Check the number or create a new account."
        : "Could not send OTP. Check Cognito and Twilio configuration.";
      setError(requestError.message || fallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      step={1}
      total={4}
      title={isSignIn ? "Sign in with phone" : "Create profile"}
      sub={isSignIn ? "Enter your existing account phone number to receive an OTP." : "Continue as a new user. Country defaults to India for this demo."}
    >
      <button className="btn btn-quiet btn-sm" style={{ marginBottom: 18, padding: "6px 0" }} onClick={() => set({ step: "landing" })}>
        <I.arrowL size={14} /> Back to home
      </button>

      {!isSignIn ? (
        <>
          <div className="label">Joining as</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
            {[
              { id: "sister", label: "Bride" },
              { id: "brother", label: "Groom" },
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
        </>
      ) : null}

      <div className="phone-entry-grid" style={{ display: "grid", gridTemplateColumns: "132px 1fr", gap: 8 }}>
        <CountryCodePicker value={country} onChange={setCountry} />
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
        disabled={(!valid && !DEMO_SIGNUP_BYPASS) || loading}
        onClick={sendCode}
      >
        {loading ? "Sending..." : DEMO_SIGNUP_BYPASS ? "Continue" : isSignIn ? "Sign in" : "Send code"} <I.arrow size={16} />
      </button>

      <button
        className="btn btn-quiet btn-sm"
        style={{ width: "100%", marginTop: 12, justifyContent: "center" }}
        onClick={() => set({ auth: { ...state.auth, flow: isSignIn ? "signup" : "signin" } })}
      >
        {isSignIn ? "Create a new account" : "Already have an account? Sign in"}
      </button>

      {error ? (
        <p style={{ fontSize: 12, color: "#a33a2a", marginTop: 12 }}>
          {error}
        </p>
      ) : null}

      {SHOW_SOCIAL_SIGNUP ? (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "26px 0 18px", color: "var(--muted)" }}>
            <hr className="divider" style={{ flex: 1 }} />
            <span style={{ fontSize: 12, fontFamily: "var(--mono)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Or continue with
            </span>
            <hr className="divider" style={{ flex: 1 }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {["Google", "Apple", "LinkedIn"].map((provider) => (
              <button
                key={provider}
                className="btn btn-ghost"
                disabled
                title="Social signup is disabled for the MVP."
                style={{ height: 46, opacity: 0.45, cursor: "not-allowed" }}
              >
                {provider}
              </button>
            ))}
          </div>

          <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 18 }}>
            Social signup is disabled for the MVP. By continuing you accept our Terms and Privacy Policy.
          </p>
        </>
      ) : null}
    </AuthShell>
  );
}

function CountryCodePicker({ value, onChange }) {
  const [open, setOpen] = oS(false);
  const pickerRef = oR(null);
  const selected = PHONE_COUNTRIES.find((country) => country.code === value) || PHONE_COUNTRIES[0];

  oE(() => {
    if (!open) {
      return undefined;
    }

    const onPointerDown = (event) => {
      if (!pickerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={pickerRef} style={{ position: "relative" }}>
      <button
        type="button"
        className={`country-select${open ? " open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span>
          <span className="country-code">{selected.code}</span>
          <span className="country-label">{selected.label}</span>
        </span>
        <I.chevD size={14} />
      </button>

      {open ? (
        <div className="country-menu" role="listbox">
          {PHONE_COUNTRIES.map((country) => (
            <button
              key={country.code}
              type="button"
              className={`country-option${country.code === value ? " selected" : ""}`}
              role="option"
              aria-selected={country.code === value}
              onClick={() => {
                onChange(country.code);
                setOpen(false);
              }}
            >
              <span>{country.code}</span>
              <small>{country.label}</small>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ThemedSelect({
  value,
  onChange,
  options,
  placeholder = "Select",
  searchable = false,
  multi = false,
  disabled = false,
  className = "",
  menuPlacement = "down",
  allowCustomOption = false,
}) {
  const [open, setOpen] = oS(false);
  const [query, setQuery] = oS("");
  const selectRef = oR(null);
  const normalizedOptions = options.map(toDropdownOption);
  const selectedValues = multi ? (Array.isArray(value) ? value : []) : value ? [value] : [];
  const selectedOptions = selectedValues.map((entry) => normalizedOptions.find((option) => option.value === entry) || { value: entry, label: entry }).filter(Boolean);
  const queryText = query.trim().toLowerCase();
  const matchedOptions = queryText
    ? normalizedOptions.filter((option) => option.label.toLowerCase().includes(queryText) || option.value.toLowerCase().includes(queryText))
    : normalizedOptions;
  const hasExactQueryMatch = normalizedOptions.some((option) => option.label.toLowerCase() === queryText || option.value.toLowerCase() === queryText);
  const customOption = allowCustomOption && query.trim() && !hasExactQueryMatch ? { value: query.trim(), label: `Use "${query.trim()}"` } : null;
  const filteredOptions = customOption ? [customOption, ...matchedOptions] : matchedOptions;

  oE(() => {
    if (!open) {
      return undefined;
    }

    const onPointerDown = (event) => {
      if (!selectRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const setSelection = (option) => {
    if (multi) {
      const next = selectedValues.includes(option.value)
        ? selectedValues.filter((entry) => entry !== option.value)
        : [...selectedValues, option.value];
      onChange(next);
      return;
    }

    onChange(option.value);
    setOpen(false);
    setQuery("");
  };

  let lastGroup = "";

  return (
    <div ref={selectRef} className={`themed-select ${className}${open ? " is-open" : ""}${disabled ? " is-disabled" : ""}${menuPlacement === "up" ? " menu-up" : ""}`}>
      <button
        type="button"
        className={`themed-select-trigger${multi ? " multi" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => {
          if (!disabled) {
            setOpen((current) => !current);
          }
        }}
      >
        {multi ? (
          <span className="themed-select-values">
            {selectedOptions.length ? (
              selectedOptions.map((option) => (
                <span key={option.value} className="themed-select-chip">
                  {option.label}
                </span>
              ))
            ) : (
              <span className="themed-select-placeholder">{placeholder}</span>
            )}
          </span>
        ) : (
          <span className={selectedOptions[0] ? "themed-select-value" : "themed-select-placeholder"}>
            {selectedOptions[0]?.label || placeholder}
          </span>
        )}
        <I.chevD size={14} />
      </button>

      {open ? (
        <div className="themed-select-menu" role="listbox" aria-multiselectable={multi || undefined}>
          {searchable ? (
            <label className="themed-select-search">
              <I.search size={14} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type to search"
                autoFocus
              />
            </label>
          ) : null}

          <div className="themed-select-list">
            {filteredOptions.length ? (
              filteredOptions.map((option) => {
                const selected = selectedValues.includes(option.value);
                const showGroup = option.group && option.group !== lastGroup;
                lastGroup = option.group || lastGroup;

                return (
                  <React.Fragment key={`${option.group || "option"}-${option.value}`}>
                    {showGroup ? <div className="themed-select-group">{option.group}</div> : null}
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`themed-select-option${selected ? " selected" : ""}`}
                      onClick={() => setSelection(option)}
                    >
                      <span>{option.label}</span>
                      {selected ? <I.check size={14} stroke={2.4} /> : null}
                    </button>
                  </React.Fragment>
                );
              })
            ) : (
              <div className="themed-select-empty">No matches</div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ThemedDatePicker({ value, onChange, maxDate }) {
  const [open, setOpen] = oS(false);
  const selectedDate = parseIsoDate(value);
  const today = new Date();
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const maxDateOnly = maxDate ? new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate()) : todayOnly;
  const maxSelectableDate = maxDateOnly < todayOnly ? maxDateOnly : todayOnly;
  const maxSelectableIso = formatIsoDate(maxSelectableDate);
  const minDisplayMonth = new Date(1900, 0, 1);
  const maxDisplayMonth = new Date(maxSelectableDate.getFullYear(), maxSelectableDate.getMonth(), 1);
  const selectedDateAllowed = selectedDate && selectedDate <= maxSelectableDate;
  const initialDate = selectedDateAllowed ? selectedDate : maxSelectableDate;
  const [displayDate, setDisplayDate] = oS(() => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1));
  const pickerRef = oR(null);
  const yearOptions = Array.from({ length: maxSelectableDate.getFullYear() - 1900 + 1 }, (_, index) => String(maxSelectableDate.getFullYear() - index));
  const monthOptions = MONTH_NAMES.map((month, index) => ({ value: String(index), label: month }));
  const firstOfMonth = new Date(displayDate.getFullYear(), displayDate.getMonth(), 1);
  const daysInMonth = new Date(displayDate.getFullYear(), displayDate.getMonth() + 1, 0).getDate();
  const blanks = Array.from({ length: firstOfMonth.getDay() }, (_, index) => `blank-${index}`);
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);
  const canMovePrevious = displayDate > minDisplayMonth;
  const canMoveNext = displayDate < maxDisplayMonth;

  oE(() => {
    const nextDate = selectedDateAllowed ? selectedDate : maxSelectableDate;
    const nextDisplayDate = new Date(nextDate.getFullYear(), nextDate.getMonth(), 1);

    setDisplayDate((current) => (isSameCalendarMonth(current, nextDisplayDate) ? current : nextDisplayDate));
  }, [value, maxSelectableIso]);

  oE(() => {
    if (!open) {
      return undefined;
    }

    const onPointerDown = (event) => {
      if (!pickerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const clampDisplayMonth = (date) => {
    if (date < minDisplayMonth) {
      return minDisplayMonth;
    }

    if (date > maxDisplayMonth) {
      return maxDisplayMonth;
    }

    return date;
  };

  const setCalendarMonth = (year, month) => {
    setDisplayDate(clampDisplayMonth(new Date(year, month, 1)));
  };

  const moveMonth = (delta) => {
    setDisplayDate((current) => clampDisplayMonth(new Date(current.getFullYear(), current.getMonth() + delta, 1)));
  };

  return (
    <div ref={pickerRef} className={`date-picker${open ? " is-open" : ""}`}>
      <button type="button" className="date-trigger" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
        <span className={selectedDateAllowed ? "themed-select-value" : "themed-select-placeholder"}>{selectedDateAllowed ? formatDisplayDate(value) : "Select date"}</span>
        <I.calendar size={15} />
      </button>

      {open ? (
        <div className="date-popover" role="dialog" aria-label="Choose date of birth">
          <div className="date-toolbar">
            <button type="button" className="date-nav" onClick={() => moveMonth(-1)} aria-label="Previous month" disabled={!canMovePrevious}>
              <I.arrowL size={14} />
            </button>
            <div className="date-toolbar-selects">
              <ThemedSelect
                value={String(displayDate.getMonth())}
                onChange={(month) => setCalendarMonth(displayDate.getFullYear(), Number(month))}
                options={monthOptions}
                className="compact"
              />
              <ThemedSelect
                value={String(displayDate.getFullYear())}
                onChange={(year) => setCalendarMonth(Number(year), displayDate.getMonth())}
                options={yearOptions}
                searchable
                className="compact"
              />
            </div>
            <button type="button" className="date-nav" onClick={() => moveMonth(1)} aria-label="Next month" disabled={!canMoveNext}>
              <I.arrow size={14} />
            </button>
          </div>

          <div className="date-weekdays">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="date-grid">
            {blanks.map((blank) => (
              <span key={blank} />
            ))}
            {days.map((day) => {
              const dayDate = new Date(displayDate.getFullYear(), displayDate.getMonth(), day);
              const iso = formatIsoDate(dayDate);
              const selected = selectedDateAllowed && iso === value;
              const disabled = dayDate > maxSelectableDate;

              return (
                <button
                  key={iso}
                  type="button"
                  className={`date-day${selected ? " selected" : ""}`}
                  disabled={disabled}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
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

      const nextState = {
        ...state,
        auth: {
          ...state.auth,
          otp: nextCode,
          tokens: result.AuthenticationResult,
          verified: true,
          session: "",
        },
      };

      await syncUserToAppSync(nextState);
      const isSignIn = nextState.auth.flow === "signin";
      let restoredState = { ...nextState, step: isSignIn ? "discovery" : "kyc" };
      try {
        restoredState = await restoreOnboardingFromAppSync(nextState, { routeToNextStep: !isSignIn });
        if (isSignIn) {
          restoredState = { ...restoredState, step: "discovery" };
        }
      } catch (restoreError) {
        console.warn("AppSync onboarding restore failed", restoreError);
      }
      set({
        ...restoredState,
        auth: nextState.auth,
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
    <AuthShell step={1} total={4} title="Enter the 6-digit code" sub={`Sent to ${state.auth.phone || "+91 ... .. ...."}`}>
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

const KYC_DOCUMENTS = [
  {
    id: "national-id",
    t: "Aadhaar or National-ID",
    icon: "shield",
    uploads: [
      { id: "front", label: "Front side" },
      { id: "back", label: "Back side" },
    ],
  },
  {
    id: "passport",
    t: "Passport",
    icon: "globe",
    uploads: [{ id: "photo-page", label: "Passport photo page" }],
  },
  {
    id: "driving-license",
    t: "Driving License",
    icon: "doc",
    uploads: [
      { id: "front", label: "Front side" },
      { id: "back", label: "Back side" },
    ],
  },
];

const findKycDocument = (id) => KYC_DOCUMENTS.find((doc) => doc.id === id) || KYC_DOCUMENTS[0];

function Kyc({ set }) {
  return (
    <AuthShell
      step={2}
      total={4}
      eyebrow="Optional - skippable"
      title="Verify your identity"
      sub="Verified profiles get 3x more responses. You can skip and verify later - verified badge is withheld until you do."
    >
      <div style={{ display: "grid", gap: 8 }}>
        {KYC_DOCUMENTS.map((doc) => (
          <button
            key={doc.id}
            className="option"
            onClick={() => {
              set({ kycChosen: doc.id, step: "kyc-upload" });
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

function KycUpload({ state, set, kycUploadDrafts, setKycUploadDrafts }) {
  const doc = findKycDocument(state.kycChosen);
  const uploads = kycUploadDrafts[doc.id] || {};
  const complete = doc.uploads.every((slot) => uploads[slot.id]);

  const chooseFile = (slotId, file) => {
    if (!file) return;
    setKycUploadDrafts((current) => ({
      ...current,
      [doc.id]: {
        ...(current[doc.id] || {}),
        [slotId]: {
          name: file.name,
          preview: URL.createObjectURL(file),
        },
      },
    }));
  };

  const submit = () => {
    if (!complete) return;
    set({
      kycUpload: {
        documentType: doc.id,
        documentLabel: doc.t,
        uploadedSlots: doc.uploads.map((slot) => slot.id),
        uploadedFileNames: doc.uploads.reduce((fileNames, slot) => ({ ...fileNames, [slot.id]: uploads[slot.id]?.name || "" }), {}),
        status: "submitted",
        submittedAt: new Date().toISOString(),
      },
      step: "intent",
    });
  };

  return (
    <AuthShell
      step={2}
      total={4}
      eyebrow="Scan and upload"
      title={doc.t}
      sub="Take clear pictures of the required document pages. Keep all corners visible and avoid glare."
    >
      <div style={{ display: "grid", gap: 10 }}>
        {doc.uploads.map((slot) => {
          const selected = uploads[slot.id];
          return (
            <label
              key={slot.id}
              className={`option${selected ? " selected" : ""}`}
              style={{ padding: 16, alignItems: "center", cursor: "pointer" }}
            >
              <div style={{ display: "flex", gap: 14, alignItems: "center", minWidth: 0 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "var(--r)",
                    background: selected ? "rgba(25,80,75,.12)" : "var(--cream-2)",
                    color: "var(--teal)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                    flex: "0 0 auto",
                  }}
                >
                  {selected ? (
                    <span
                      aria-hidden="true"
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "block",
                        backgroundImage: `url(${selected.preview})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  ) : (
                    <I.camera size={22} />
                  )}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 500 }}>{slot.label}</div>
                  <div
                    style={{
                      fontSize: 12,
                      color: selected ? "var(--teal)" : "var(--muted)",
                      marginTop: 2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {selected ? selected.name : "Tap to scan or upload a picture"}
                  </div>
                </div>
              </div>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                style={{ display: "none" }}
                onChange={(event) => chooseFile(slot.id, event.target.files?.[0])}
              />
              {selected ? <I.check size={18} style={{ color: "var(--teal)" }} /> : <I.chev size={16} style={{ color: "var(--muted)" }} />}
            </label>
          );
        })}
      </div>

      <button
        className="btn btn-primary"
        style={{ width: "100%", marginTop: 18 }}
        disabled={!complete}
        onClick={submit}
      >
        Continue <I.arrow size={18} />
      </button>

      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
        <button className="btn btn-quiet" style={{ color: "var(--muted)" }} onClick={() => set({ step: "kyc" })}>
          Back to document options
        </button>
        <button className="btn btn-quiet" style={{ color: "var(--muted)" }} onClick={() => set({ step: "intent" })}>
          Skip - verify later
        </button>
      </div>
    </AuthShell>
  );
}

function Intent({ state, set }) {
  const [value, setValue] = oS({
    ready: state.intent.ready,
  });
  const ready = value.ready;
  const backToKycStep = state.kycChosen ? "kyc-upload" : "kyc";
  const continueToWali = () => {
    set({ intent: value, step: "wali" });
    syncToAppSync("marriage intent", () => syncMarriageIntentToAppSync(state, value));
  };

  return (
    <AuthShell
      step={3}
      total={4}
      eyebrow="Mandatory - not casual"
      title="Your intent"
      sub="This isn't a dating app. We ask everyone the same. Your answers are private and time-stamped for our integrity audit."
    >
      <button className="btn btn-quiet btn-sm" style={{ marginBottom: 18, padding: "6px 0" }} onClick={() => set({ step: backToKycStep })}>
        <I.arrowL size={14} /> Back to identity verification
      </button>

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

      <button
        className="btn btn-primary btn-lg"
        style={{ width: "100%", marginTop: 18 }}
        disabled={!ready}
        onClick={continueToWali}
      >
        Continue <I.arrow size={16} />
      </button>
    </AuthShell>
  );
}

function Wali({ state, set }) {
  const [value, setValue] = oS({ name: state.wali.name, phone: state.wali.phone, relation: state.wali.relation });
  const [notice, setNotice] = oS("");
  const inviteTimer = oR(null);
  const valid = value.name.length > 1 && value.phone.replace(/\D/g, "").length >= 8;

  oE(() => () => {
    if (inviteTimer.current) {
      window.clearTimeout(inviteTimer.current);
    }
  }, []);

  const goToBiodata = (wali) => {
    set({ ...createEmptyProfileState(), wali, step: "profile-name" });
  };

  const sendInvite = () => {
    if (!valid) return;
    setNotice("Invite sent");
    const wali = { ...value, invited: true };
    set({ ...createEmptyProfileState(), wali, step: "profile-name" });
    syncToAppSync("wali invite", () => syncWaliInviteToAppSync(state, wali));

    if (inviteTimer.current) {
      window.clearTimeout(inviteTimer.current);
    }

    inviteTimer.current = window.setTimeout(() => {
      set({ step: "profile-name" });
    }, 900);
  };

  return (
    <AuthShell
      step={4}
      total={4}
      eyebrow="Family-first architecture"
      title="Invite your wali"
      sub="Your guardian will get visibility - not your messages. They can flag concerns; only you accept or decline."
    >
      <button className="btn btn-quiet btn-sm" style={{ marginBottom: 18, padding: "6px 0" }} onClick={() => set({ step: "intent" })}>
        <I.arrowL size={14} /> Back to intent
      </button>

      {notice ? (
        <div
          role="status"
          style={{
            marginBottom: 18,
            padding: "12px 14px",
            borderRadius: "var(--r)",
            background: "rgba(25,80,75,.12)",
            color: "var(--teal)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 500,
          }}
        >
          <I.check size={16} stroke={2.5} /> {notice}
        </div>
      ) : null}

      <div className="label">Wali&apos;s name</div>
      <input
        className="input"
        placeholder="e.g. Mohammed Ibrahim"
        value={value.name}
        onChange={(event) => setValue({ ...value, name: event.target.value })}
        style={{ marginBottom: 14 }}
      />

      <div className="label">Relationship</div>
      <div style={{ marginBottom: 14 }}>
        <ThemedSelect
          value={value.relation}
          onChange={(relation) => setValue({ ...value, relation })}
          options={WALI_RELATION_OPTIONS}
          placeholder="Select relationship"
        />
      </div>

      <div className="label">Wali&apos;s phone</div>
      <input
        className="input"
        placeholder="+91 98765 12345"
        value={value.phone}
        onChange={(event) => setValue({ ...value, phone: event.target.value })}
        style={{ marginBottom: 14 }}
      />

      <div className="wali-actions" style={{ display: "flex", gap: 10, marginTop: 18 }}>
        <button className="btn btn-ghost btn-lg" style={{ flex: 1 }} onClick={() => goToBiodata({ ...value, invited: false })}>
          Invite later
        </button>
        <button
          className="btn btn-primary btn-lg"
          style={{ flex: 1 }}
          disabled={!valid || !!notice}
          onClick={sendInvite}
        >
          {notice ? (
            <>
              Invite sent <I.check size={16} />
            </>
          ) : (
            <>
              Send invite <I.arrow size={16} />
            </>
          )}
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

function ProfileName({ state, set }) {
  const [name, setName] = oS(state.profileName || "");
  const trimmed = name.trim();

  const save = () => {
    if (!trimmed) return;
    set({ profileName: trimmed, step: "biodata" });
    syncToAppSync("profile name", () => syncProfileToAppSync({ ...state, profileName: trimmed }, state.biodata, trimmed));
  };

  return (
    <AuthShell
      step={4}
      total={4}
      eyebrow="Profile identity"
      title="What name should your profile use?"
      sub="This is required before building your profile. You can use your real first name or a family-approved display name."
    >
      <div className="label">Profile name</div>
      <input
        className="input"
        placeholder={state.pov === "sister" ? "e.g. Aisha" : "e.g. Omar"}
        value={name}
        onChange={(event) => setName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") save();
        }}
        style={{ marginBottom: 18 }}
      />

      <button className="btn btn-primary btn-lg" style={{ width: "100%" }} disabled={!trimmed} onClick={save}>
        Continue to biodata <I.arrow size={16} />
      </button>
    </AuthShell>
  );
}

function ProfileHub({ state, set }) {
  const completion = computeCompletion(state);
  const remaining = Math.max(0, 0.8 - completion);

  return (
    <>
      <AppHeader eyebrow="Your profile" title="Where you are" right={<span className="chip chip-line"><I.lock size={12} /> Auto-saving</span>} />

      <div className="page-content" style={{ padding: "32px", maxWidth: 980 }}>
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

        <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 14 }}>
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

function HeightControl({ value, onChange }) {
  const unit = value.heightUnit || "cm";

  return (
    <div className="height-control">
      <div className="segmented-control" role="group" aria-label="Height unit">
        {[
          { id: "cm", label: "cm" },
          { id: "ft", label: "ft / in" },
        ].map((option) => (
          <button
            key={option.id}
            type="button"
            className={unit === option.id ? "active" : ""}
            onClick={() => onChange({ heightUnit: option.id })}
          >
            {option.label}
          </button>
        ))}
      </div>

      {unit === "ft" ? (
        <div className="inline-field-grid height-ft-grid">
          <input
            className="input"
            inputMode="numeric"
            value={value.heightFeet || ""}
            onChange={(event) => onChange({ heightUnit: "ft", heightFeet: normalizeInteger(event.target.value).slice(0, 1) })}
            placeholder="Feet"
          />
          <input
            className="input"
            inputMode="numeric"
            value={value.heightInches || ""}
            onChange={(event) => onChange({ heightUnit: "ft", heightInches: clampInches(event.target.value) })}
            placeholder="Inches"
          />
        </div>
      ) : (
        <input
          className="input"
          inputMode="numeric"
          value={value.heightCm || ""}
          onChange={(event) => onChange({ heightUnit: "cm", heightCm: normalizeInteger(event.target.value).slice(0, 3) })}
          placeholder="e.g. 170"
        />
      )}
    </div>
  );
}

function Biodata({ state, set }) {
  const [value, setValue] = pS(() => normalizeBiodata(state.biodata));
  const [profileName, setProfileName] = pS(state.profileName || "");
  const autosaveReadyRef = oR(false);
  const phoneCountry = detectCountryFromAuth(state.auth);
  const profileCountry = phoneCountry || value.country;
  const cityOptions = getCitiesForCountry(profileCountry);
  const minimumAge = getMinimumAgeForPov(state.pov);
  const latestSelectableDob = getLatestDobForMinimumAge(minimumAge);
  const maritalOptions =
    state.pov === "brother"
      ? ["Never married", "Married", "Divorced", "Annulled", "Widowed"]
      : ["Never married", "Divorced", "Annulled", "Widowed"];
  const age = calculateAge(value.dob);
  const showSpecialization = needsSpecialization(value.education);
  const setPatch = (patch) => setValue((current) => ({ ...current, ...patch }));
  const setHeightPatch = (patch) =>
    setValue((current) => {
      const next = { ...current, ...patch };
      return { ...next, height: formatHeightValue(next) };
    });
  const setIncomePatch = (patch) =>
    setValue((current) => {
      const next = { ...current, ...patch };
      return { ...next, income: formatIncomeValue(next) };
    });
  const update = (key) => (event) => setPatch({ [key]: event.target.value });

  oE(() => {
    setValue((current) => {
      let next = current;

      if (phoneCountry && current.country !== phoneCountry) {
        next = { ...next, country: phoneCountry, city: "" };
      }

      if (next.marital && !maritalOptions.includes(next.marital)) {
        next = { ...next, marital: "" };
      }

      if (next.dob && !isDobAtLeastMinimumAge(next.dob, minimumAge)) {
        next = { ...next, dob: "" };
      }

      return next;
    });
  }, [phoneCountry, state.pov, minimumAge]);

  oE(() => {
    setValue((current) => (current.weight && /[a-z]/i.test(current.weight) ? { ...current, weight: "" } : current));
  }, []);

  const save = () => {
    const trimmedProfileName = profileName.trim();
    if (!trimmedProfileName) return;

    const normalized = {
      ...value,
      dob: value.dob && isDobAtLeastMinimumAge(value.dob, minimumAge) ? value.dob : "",
      country: profileCountry,
      height: formatHeightValue(value),
      weight: normalizeDecimal(value.weight),
      specialization: showSpecialization ? value.specialization : "",
      income: formatIncomeValue(value),
    };

    set({ profileName: trimmedProfileName, biodata: normalized, profileStatus: { ...state.profileStatus, biodata: true } });
    syncToAppSync("profile", () => syncProfileToAppSync({ ...state, profileName: trimmedProfileName }, normalized, trimmedProfileName));
    syncToAppSync("profile biodata", () => syncProfileBiodataToAppSync(state, normalized));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [value, profileName, profileCountry, minimumAge, showSpecialization]);

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 1 of 7"
        title="Basic biodata"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 760 }}>
        <FormGrid>
          <Field label="Profile name" wide>
            <input
              className="input"
              value={profileName}
              onChange={(event) => setProfileName(event.target.value)}
              placeholder={state.pov === "sister" ? "e.g. Aisha" : "e.g. Omar"}
            />
          </Field>
          <Field label="Date of birth">
            <ThemedDatePicker value={value.dob} onChange={(dob) => setPatch({ dob })} maxDate={latestSelectableDob} />
          </Field>
          <Field label="Age">
            <input className="input input-readonly" value={age ? `${age} years` : ""} placeholder="Auto calculated" readOnly />
          </Field>
          <Field label="Marital status">
            <ThemedSelect value={value.marital} onChange={(marital) => setPatch({ marital })} options={maritalOptions} placeholder="Select marital status" />
          </Field>
          <Field label="Country">
            <div className="readonly-control">
              <span>{profileCountry || "Detected after phone login"}</span>
            </div>
          </Field>
          <Field label="City living in">
            <ThemedSelect
              value={value.city}
              onChange={(city) => setPatch({ city })}
              options={cityOptions}
              placeholder={profileCountry ? "Search city" : "Country required"}
              searchable
              allowCustomOption
              disabled={!profileCountry || !cityOptions.length}
            />
          </Field>
          <Field label="Height">
            <HeightControl value={value} onChange={setHeightPatch} />
          </Field>
          <Field label="Weight (KG)">
            <input
              className="input"
              inputMode="decimal"
              value={value.weight}
              onChange={(event) => setPatch({ weight: normalizeDecimal(event.target.value) })}
              placeholder="58"
            />
          </Field>
          <Field label="Education">
            <ThemedSelect
              value={value.education}
              onChange={(education) => setPatch({ education, specialization: needsSpecialization(education) ? value.specialization : "" })}
              options={EDUCATION_OPTIONS}
              placeholder="Select education"
            />
          </Field>
          {showSpecialization ? (
            <Field label="Specialization">
              <input className="input" value={value.specialization} onChange={update("specialization")} placeholder="B.E CSE" />
            </Field>
          ) : null}
          <Field label="Profession" wide={!showSpecialization}>
            <input className="input" value={value.profession} onChange={update("profession")} />
          </Field>
          <Field label="Annual Income" wide>
            <div className="inline-field-grid income-grid">
              <input
                className="input"
                inputMode="decimal"
                value={value.incomeAmount}
                onChange={(event) => setIncomePatch({ incomeAmount: normalizeDecimal(event.target.value) })}
                placeholder="Amount"
              />
              <ThemedSelect
                value={value.incomeCurrency}
                onChange={(incomeCurrency) => setIncomePatch({ incomeCurrency })}
                options={CURRENCY_OPTIONS}
                placeholder="Currency"
                searchable
                className="currency-select"
                menuPlacement="up"
              />
            </div>
          </Field>
          <Field label="Mother tongue">
            <ThemedSelect
              value={value.mother}
              onChange={(mother) => setPatch({ mother })}
              options={LANGUAGE_OPTIONS}
              placeholder="Select mother tongue"
              searchable
            />
          </Field>
          <Field label="Languages spoken" wide>
            <ThemedSelect
              value={value.languages}
              onChange={(languages) => setPatch({ languages })}
              options={LANGUAGE_OPTIONS}
              placeholder="Search and select languages"
              searchable
              multi
            />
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
  <div className="form-grid resp-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}>
    {children}
  </div>
);

const Field = ({ label, children, wide }) => (
  <div className={`form-field${wide ? " field-wide" : ""}`}>
    <div className="label">{label}</div>
    {children}
  </div>
);

function IslamicProfile({ state, set }) {
  const [value, setValue] = pS(state.islamic);
  const autosaveReadyRef = oR(false);
  const save = () => {
    set({ islamic: value, profileStatus: { ...state.profileStatus, islamic: true } });
    syncToAppSync("islamic practice", () => syncIslamicPracticeToAppSync(state, value));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [value]);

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
        eyebrow="Profile - 2 of 7"
        title="Your practice"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 760 }}>
        <p style={{ marginBottom: 28, color: "var(--muted)" }}>
          No judgement - used for compatibility only. Be honest; it helps match you with someone on a similar path.
        </p>

        <Group label="Prayer" keyName="prayer" options={["5x daily", "5x daily + Sunnah", "Most prayers", "Occasionally", "Rarely", "Learning"]} />
        <Group
          label="Fasting"
          keyName="fasting"
          options={["Always (Ramadan + voluntary)", "Regularly (Ramadan only)", "Occasionally", "Rarely"]}
        />
        <Group label="Madhab" keyName="madhab" options={["Hanafi", "Shafi'i", "Maliki", "Hanbali", "Mixed", "Just Sunni", "Sunni Salafi", "Shia"]} />
        <Group
          label={state.pov === "sister" ? "Hijab Practice" : "Beard"}
          keyName="hijab"
          options={
            state.pov === "sister"
              ? [
                  "Always wears hijab",
                  "Sometimes wears hijab",
                  "Wears hijab most of the time",
                  "Planning to start wearing hijab",
                  "Does not wear hijab",
                ]
              : ["Keeps a full beard (religious practice)", "Keeps a beard (style + religious)", "Occasionally keeps beard", "Clean-shaven"]
          }
        />
        <Group
          label="Hajj / Umrah Status"
          keyName="pilgrimage"
          options={["Completed Hajj", "Completed Umrah", "Completed both Hajj & Umrah", "Planning to perform", "Not yet performed"]}
        />
        <Group
          label="Financial Practices (Interest/Riba)"
          keyName="finance"
          options={["Strictly avoids interest (Riba-free)", "Tries to avoid interest", "Not strict about it", "Prefer not to say"]}
        />
      </div>
    </>
  );
}

function LifestyleHabits({ state, set }) {
  const emptyLifestyle = createEmptyProfileState().lifestyle;
  const [value, setValue] = pS({ ...emptyLifestyle, ...(state.lifestyle || {}) });
  const autosaveReadyRef = oR(false);
  const save = () => {
    set({ lifestyle: value, profileStatus: { ...state.profileStatus, lifestyle: true } });
    syncToAppSync("lifestyle", () => syncLifestyleToAppSync(state, value));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [value]);

  const Group = ({ label, options, keyName, multi }) => {
    const list = Array.isArray(value[keyName]) ? value[keyName] : [];

    return (
      <div style={{ marginBottom: 26 }}>
        <div className="label">{label}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {options.map((option) => {
            const selected = multi ? list.includes(option) : value[keyName] === option;

            return (
              <button
                key={option}
                className={`option${selected ? " selected" : ""}`}
                onClick={() => {
                  if (multi) {
                    setValue({
                      ...value,
                      [keyName]: selected ? list.filter((entry) => entry !== option) : [...list, option],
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
  };

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 3 of 7"
        title="Lifestyle"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 820 }}>
        <p style={{ marginBottom: 28, color: "var(--muted)" }}>
          These habits help avoid mismatches early. Answer plainly; sensitive fields are treated as compatibility signals, not public labels.
        </p>

        <Group label="Smoking" keyName="smoking" options={["Never", "Occasionally", "Regularly", "Trying to quit", "Prefer not to say"]} />
        <Group label="Alcohol Consumption" keyName="alcohol" options={["Never", "Occasionally", "Socially", "Regularly", "Prefer not to say"]} />
        <Group label="Activity Level" keyName="activity" options={["Very active", "Active", "Moderately active", "Not very active"]} />
        <Group
          label="Diet Type"
          keyName="diet"
          options={["Strictly halal", "Halal mostly", "Vegetarian", "Vegan", "No specific preference", "Prefer not to say", "Eggetarian"]}
        />
        <Group label="Fitness & Sports" keyName="fitnessSports" multi options={["Gym / Fitness", "Running", "Football", "Cricket", "Swimming", "Yoga"]} />
        <Group label="Creative" keyName="creative" multi options={["Painting", "Photography", "Writing", "Music", "Singing"]} />
        <Group label="Intellectual" keyName="intellectual" multi options={["Reading", "Blogging", "Learning languages", "Technology"]} />
        <Group label="Social & Leisure" keyName="socialLeisure" multi options={["Traveling", "Cooking", "Watching movies", "Gaming", "Volunteering"]} />
        <Group label="Weekend Style" keyName="weekendStyle" options={["Staying at home", "Going out", "Mix of both"]} />
      </div>
    </>
  );
}

function HealthAccessibility({ state, set }) {
  const emptyHealth = createEmptyProfileState().health;
  const [value, setValue] = pS({ ...emptyHealth, ...(state.health || {}) });
  const autosaveReadyRef = oR(false);
  const expanded = value.share === "Yes";

  const save = () => {
    set({ health: value, profileStatus: { ...state.profileStatus, health: true } });
    syncToAppSync("health", () => syncHealthToAppSync(state, value));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [value]);

  const Group = ({ label, options, keyName, multi }) => {
    const list = Array.isArray(value[keyName]) ? value[keyName] : [];

    return (
      <div style={{ marginBottom: 26 }}>
        <div className="label">{label}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {options.map((option) => {
            const selected = multi ? list.includes(option) : value[keyName] === option;

            return (
              <button
                key={option}
                className={`option${selected ? " selected" : ""}`}
                onClick={() => {
                  if (multi) {
                    setValue({
                      ...value,
                      [keyName]: selected ? list.filter((entry) => entry !== option) : [...list, option],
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
  };

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 4 of 7"
        title="Health & Accessibility"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 820 }}>
        <p style={{ marginBottom: 28, color: "var(--muted)" }}>
          This section is optional and privacy-controlled. Share only what you want a potential partner to understand.
        </p>

        <Group
          label="Do you have any health conditions or accessibility needs you'd like to share?"
          keyName="share"
          options={["No", "Yes", "Prefer not to say"]}
        />

        {expanded ? (
          <>
            <Group
              label="Type (optional)"
              keyName="types"
              multi
              options={[
                "Physical condition",
                "Sensory (hearing/vision)",
                "Neurodivergent (e.g., ADHD, autism)",
                "Mental health condition",
                "Chronic illness",
                "Prefer not to categorize",
              ]}
            />

            <div style={{ marginBottom: 26 }}>
              <div className="label">Would you like to share more details? (optional)</div>
              <textarea
                className="input"
                value={value.description}
                onChange={(event) => setValue({ ...value, description: event.target.value })}
                placeholder="Anything you'd like a potential partner to understand..."
                style={{ minHeight: 120, resize: "vertical", paddingTop: 14 }}
              />
            </div>

            <Group
              label="How does this affect your daily life? (optional)"
              keyName="impact"
              options={["Does not affect daily life", "Mild impact", "Moderate impact", "Significant impact", "Prefer not to say"]}
            />

            <Group
              label="Any support or accommodations needed? (optional)"
              keyName="support"
              multi
              options={["Wheelchair accessibility", "Flexible routine", "Medical care considerations", "None", "Prefer not to say"]}
            />

            <Group label="Who can see this information?" keyName="visibility" options={["Only me", "Only matches", "Visible on profile"]} />
          </>
        ) : null}

        <Group
          label="Are you open to matching with someone who has health conditions or accessibility needs?"
          keyName="partnerPreference"
          options={["Yes", "Depends on situation", "Prefer not to say"]}
        />
      </div>
    </>
  );
}

function Goals({ state, set }) {
  const emptyGoals = createEmptyProfileState().goals;
  const [value, setValue] = pS({
    ...emptyGoals,
    ...(state.goals || {}),
    preferredLocation: parseDelimitedList(state.goals?.preferredLocation),
  });
  const autosaveReadyRef = oR(false);
  const save = () => {
    set({ goals: value, profileStatus: { ...state.profileStatus, goals: true } });
    syncToAppSync("goals", () => syncGoalsToAppSync(state, value));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [value]);
  const isGroom = state.pov === "brother";
  const isCurrentlyMarried = state.biodata.marital === "Married";
  const malePolygamyOptions = [
    ...(!isCurrentlyMarried ? ["Prefer monogamous marriage only"] : []),
    "Open to polygamous marriage",
    ...(isCurrentlyMarried ? ["Currently in a monogamous marriage", "Currently in a polygamous marriage"] : []),
    "Unsure / depends on circumstances",
    "Prefer not to say",
  ];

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
  const updateText = (keyName) => (event) => setValue({ ...value, [keyName]: event.target.value });
  const updateNumber = (keyName) => (event) => setValue({ ...value, [keyName]: event.target.value.replace(/\D/g, "") });
  const CheckboxField = ({ label, keyName }) => (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", cursor: "pointer" }}>
      <input
        type="checkbox"
        checked={!!value[keyName]}
        onChange={(event) => setValue({ ...value, [keyName]: event.target.checked })}
        style={{ accentColor: "var(--teal)", marginTop: 2 }}
      />
      <span style={{ fontSize: 14, color: "var(--ink-2)" }}>{label}</span>
    </label>
  );

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 5 of 7"
        title="Goals & marriage preferences"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 760 }}>
        <Group label="Open to marrying" keyName="marryOpen" multi options={["Never married", "Divorced", "Annulled", "Widowed"]} />
        <Group label="Children" keyName="children" options={["Want, inshaAllah", "Open either way", "Do not want", "Already a parent"]} />
        <Group label="Timeline" keyName="timeline" options={["Ready now", "6-12 months", "1-2 years", "2+ years"]} />
        <Group label="Open to relocate" keyName="relocate" options={["Within India", "Internationally", "Prefer not to relocate", "Spouse-led"]} />
        {isGroom ? (
          <Group label="Views on polygamy" keyName="polygamyView" options={malePolygamyOptions} />
        ) : (
          <Group
            label="Preference for partner's marital structure"
            keyName="partnerMaritalStructure"
            options={["Only monogamous marriage", "Open to partner having/considering multiple spouses", "Prefer not to say"]}
          />
        )}

        <div style={{ marginBottom: 26 }}>
          <div className="label">Family Background</div>
          <textarea
            className="input"
            value={value.familyBackground}
            onChange={updateText("familyBackground")}
            placeholder="Share family background, values, languages, and anything important for compatibility..."
            style={{ minHeight: 120, resize: "vertical", paddingTop: 14 }}
          />
        </div>

        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 26 }}>
          <div>
            <div className="label">Preferred Age Min</div>
            <input
              className="input"
              type="number"
              inputMode="numeric"
              min="18"
              max="100"
              value={value.preferredAgeMin}
              onChange={updateNumber("preferredAgeMin")}
              placeholder="e.g. 24"
            />
          </div>
          <div>
            <div className="label">Preferred Age Max</div>
            <input
              className="input"
              type="number"
              inputMode="numeric"
              min="18"
              max="100"
              value={value.preferredAgeMax}
              onChange={updateNumber("preferredAgeMax")}
              placeholder="e.g. 32"
            />
          </div>
        </div>

        <div style={{ marginBottom: 26 }}>
          <div className="label">Preferred Location</div>
          <ThemedSelect
            value={value.preferredLocation}
            onChange={(preferredLocation) => setValue({ ...value, preferredLocation })}
            options={PREFERRED_LOCATION_OPTIONS}
            placeholder="Select countries or regions"
            searchable
            multi
          />
        </div>

        <div className="card" style={{ padding: 16, marginBottom: 26, background: "var(--cream)" }}>
          <div className="label">Profile sharing consent</div>
          <CheckboxField label="Consent to share your profile without photo" keyName="consentShareProfileWithoutPhoto" />
          <CheckboxField label="Consent to share your photo" keyName="consentSharePhoto" />
          <CheckboxField label="Allow unblurred photo visibility after mutual reveal" keyName="photoVisibility" />
          <CheckboxField label="Are you a HLC Member?" keyName="hlcMember" />
        </div>

        <div style={{ marginBottom: 26 }}>
          <div className="label">Anything you&apos;d like to clarify about your preference?</div>
          <textarea
            className="input"
            value={value.preferenceClarification}
            onChange={(event) => setValue({ ...value, preferenceClarification: event.target.value })}
            placeholder="Anything you'd like to clarify about your preference..."
            style={{ minHeight: 120, resize: "vertical", paddingTop: 14 }}
          />
        </div>
      </div>
    </>
  );
}

function DealBreakers({ state, set }) {
  const [list, setList] = pS(state.dealbreakers);
  const autosaveReadyRef = oR(false);
  const must = [
    "Pray 5x daily",
    "Monogamy only",
    "Willing to relocate",
    "Same Madhab",
    state.pov === "brother" ? "Wear hijab" : "Keep beard",
    "Riba Free",
    "Dowry Free",
    "Older than me",
    "Working/earning",
    "Educated",
    "Want children",
    "Accept my children",
  ];
  const mustNot = ["Smoke", "Drink", "Previous marriage"];
  const toggle = (option) => setList(list.includes(option) ? list.filter((entry) => entry !== option) : [...list, option]);
  const save = () => {
    set({ dealbreakers: list, profileStatus: { ...state.profileStatus, dealbreakers: true } });
    syncToAppSync("dealbreakers", () => syncDealbreakersToAppSync(state, list));
  };

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(save, 650);
    return () => window.clearTimeout(timer);
  }, [list]);
  const pool = Math.max(40, 600 - list.length * 60);
  const OptionGroup = ({ title, options }) => (
    <div className="card" style={{ padding: 16 }}>
      <div className="eyebrow" style={{ marginBottom: 10 }}>
        {title}
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {options.map((option) => {
          const on = list.includes(option);

          return (
            <button key={option} className={`option${on ? " selected" : ""}`} onClick={() => toggle(option)}>
              {option}
              <span className="check" />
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
        eyebrow="Profile - 6 of 7"
        title="Deal breakers"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 760 }}>
        <div className="card" style={{ padding: 18, background: "var(--cream-2)", marginBottom: 22, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <I.shield size={18} style={{ color: "var(--rose)", marginTop: 2 }} />
          <div style={{ fontSize: 14, color: "var(--ink-2)" }}>
            <strong>Hard filters.</strong> Profiles violating these are <em>never</em> shown to you. Choose carefully - every selection shrinks your pool.
          </div>
        </div>

        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <OptionGroup title="Must be" options={must} />
          <OptionGroup title="Must not" options={mustNot} />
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
  const autosaveReadyRef = oR(false);
  const togglePhoto = (index) => {
    const next = [...photos];
    next[index] = !next[index];
    setPhotos(next);
  };
  const filled = photos.filter(Boolean).length;

  oE(() => {
    if (!autosaveReadyRef.current) {
      autosaveReadyRef.current = true;
      return undefined;
    }

    const timer = window.setTimeout(() => {
      set({ photos, profileStatus: { ...state.profileStatus, photos: true } });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [photos]);

  return (
    <>
      <AppHeader
        back={() => set({ step: "profile-hub" })}
        eyebrow="Profile - 7 of 7"
        title="Your photos"
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 880 }}>
        <p style={{ marginBottom: 22, color: "var(--muted)", maxWidth: 600 }}>
          {state.pov === "sister"
            ? "You see your photos clearly. They appear blurred to male users unless mutual reveal."
            : "Your photos are visible to potential matches. Sisters' photos appear blurred to you by default."}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 16 }}>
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
                {" "}Photos are <strong>blurred to men</strong> unless mutual reveal.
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

function OwnProfilePreview({ state, set }) {
  const previewName = state.pov === "sister" ? "Bride profile" : "Groom profile";
  const age = calculateAge(state.biodata.dob);
  const location = [state.biodata.city, state.biodata.country].filter(Boolean).join(", ") || "Location not added";
  const visiblePhotos = state.photos.filter(Boolean).length;

  return (
    <>
      <AppHeader
        back={() => set({ step: "photos" })}
        eyebrow="Preview"
        title="How your profile appears"
        right={<button className="btn btn-primary btn-sm" onClick={() => set({ step: "photos" })}>Back to photos</button>}
      />
      <div className="page-content" style={{ padding: "32px", maxWidth: 980, margin: "0 auto" }}>
        <div className="resp-2" style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 28, alignItems: "start" }}>
          <div>
            <PhotoSlot
              name={previewName}
              aspect="4 / 5"
              blurred={state.pov === "sister"}
              label={state.pov === "sister" ? "blurred unless mutual reveal" : `${visiblePhotos} photo${visiblePhotos === 1 ? "" : "s"}`}
            />
            <div style={{ marginTop: 12, padding: 12, background: "var(--cream-2)", borderRadius: "var(--r)", fontSize: 13, color: "var(--ink-2)" }}>
              {state.pov === "sister"
                ? "Photos are blurred to men unless mutual reveal."
                : "Your photos are visible to potential matches."}
            </div>
          </div>

          <div>
            <div className="eyebrow">Profile preview</div>
            <h2 className="serif" style={{ fontSize: 40, marginTop: 8, letterSpacing: "-0.02em" }}>
              {previewName}
              {age ? <em style={{ color: "var(--muted)" }}> - {age}</em> : null}
            </h2>
            <div style={{ marginTop: 6, color: "var(--muted)", fontSize: 14 }}>
              <I.pin size={13} /> {location}
            </div>

            <Section title="Biodata">
              <div className="resp-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                <Stat label="Marital" value={state.biodata.marital || "Not added"} />
                <Stat label="Education" value={state.biodata.education || "Not added"} />
                <Stat label="Profession" value={state.biodata.profession || "Not added"} />
              </div>
            </Section>

            <Section title="Deen">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <Tag label="Prayer" value={state.islamic.prayer || "Not added"} />
                <Tag label="Madhab" value={state.islamic.madhab || "Not added"} />
                <Tag label="Fasting" value={state.islamic.fasting || "Not added"} />
                <Tag label={state.pov === "sister" ? "Hijab" : "Beard"} value={state.islamic.hijab || "Not added"} />
              </div>
            </Section>

            <Section title="Goals & timeline">
              <div className="resp-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                <Stat label="Children" value={state.goals.children || "Not added"} />
                <Stat label="Ready" value={state.goals.timeline || "Not added"} />
                <Stat label="Relocate" value={state.goals.relocate || "Not added"} />
              </div>
            </Section>
          </div>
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
  const answeredCount = Object.keys(state.personality.answers || {}).length;
  const resumeIndex = Math.min(state.personality.qIndex || answeredCount || 0, QUESTIONS.length - 1);
  const hasStarted = answeredCount > 0 || (state.personality.qIndex || 0) > 0;

  return (
    <>
      <AppHeader
        eyebrow="Optional"
        title="Personality assessment"
        right={<button className="btn btn-quiet btn-sm" onClick={() => set({ step: "profile-hub" })}>I&apos;ll do this later</button>}
      />
      <div className="page-content" style={{ padding: "48px 32px", maxWidth: 920, margin: "0 auto" }}>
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
              onClick={() => set({ step: "personality-q", personality: { ...state.personality, qIndex: resumeIndex } })}
            >
              {hasStarted ? "Resume assessment" : "Begin assessment"} <I.arrow size={16} />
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
        const personality = { ...state.personality, answers, qIndex: next, ...result };
        set({
          personality,
          profileStatus: { ...state.profileStatus, personality: true },
          step: "personality-result",
        });
        syncToAppSync("personality", () => syncPersonalityToAppSync(state, personality));
      } else {
        const personality = { ...state.personality, answers, qIndex: next };
        set({ personality });
        syncToAppSync("personality progress", () => syncPersonalityToAppSync(state, personality));
      }
    }, 280);
  };

  const goPrevious = () => {
    if (index <= 0) {
      set({ step: "personality-intro" });
      return;
    }

    set({ personality: { ...state.personality, qIndex: index - 1 } });
  };

  return (
    <>
      <AppHeader
        back={goPrevious}
        eyebrow={`Question ${index + 1} of ${QUESTIONS.length}`}
        title="Which feels more true for you?"
      />
      <div className="page-content" style={{ padding: "48px 32px", maxWidth: 980, margin: "0 auto" }}>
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
      className="choice-card"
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
const DEV_APPSYNC_GRAPHQL_ENDPOINT = "https://ookmovuhongm7hfjpcnosetbr4.appsync-api.ap-south-1.amazonaws.com/graphql";

function getAppSyncGraphqlEndpoint() {
  if (process.env.NEXT_PUBLIC_APPSYNC_GRAPHQL_ENDPOINT) {
    return process.env.NEXT_PUBLIC_APPSYNC_GRAPHQL_ENDPOINT;
  }

  if (typeof window !== "undefined" && window.location.hostname === "dev.halalinteractions.com") {
    return DEV_APPSYNC_GRAPHQL_ENDPOINT;
  }

  return "";
}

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

async function startCustomAuth(phoneE164, { createIfMissing = true } = {}) {
  if (createIfMissing) {
    await signUpPhoneUser(phoneE164);
  }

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

function getAppSyncAuthToken(auth) {
  return auth?.tokens?.IdToken || auth?.tokens?.AccessToken || "";
}

async function appSyncRequest(query, variables, auth) {
  const token = getAppSyncAuthToken(auth);
  const endpoint = getAppSyncGraphqlEndpoint();

  if (!endpoint || !token) {
    return null;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: token,
    },
    body: JSON.stringify({ query, variables }),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.errors?.length) {
    const message = payload.errors?.[0]?.message || "AppSync request failed.";
    throw new Error(message);
  }

  return payload.data;
}

function syncToAppSync(label, task) {
  task().catch((error) => {
    console.warn(`AppSync ${label} sync failed`, error);
  });
}

async function syncUserToAppSync(state) {
  return appSyncRequest(
    `mutation UpsertUser($input: UpsertUserInput!) {
      upsertUser(input: $input) {
        id
      }
    }`,
    {
      input: {
        phoneE164: state.auth.phoneE164 || state.auth.phone,
        phoneCountry: detectCountryFromAuth(state.auth) || null,
        isPhoneVerified: !!state.auth.verified,
      },
    },
    state.auth,
  );
}

async function syncProfileToAppSync(state, biodata = state.biodata, profileName = state.profileName) {
  return appSyncRequest(
    `mutation UpsertProfile($input: UpsertProfileInput!) {
      upsertProfile(input: $input) {
        id
      }
    }`,
    {
      input: {
        profileType: state.pov === "sister" ? "bride" : "groom",
        status: "draft",
        displayName: profileName || null,
        dateOfBirth: biodata.dob || null,
        city: biodata.city || null,
        country: biodata.country || null,
      },
    },
    state.auth,
  );
}

async function fetchProfileWorkspaceFromAppSync(state) {
  return appSyncRequest(
    `query GetProfileWorkspace {
      getProfileWorkspace {
        profile {
          profileType
          displayName
          dateOfBirth
          city
          country
        }
        completion {
          biodata
          islamic
          lifestyle
          health
          goals
          dealbreakers
          photos
          personality
        }
        biodata {
          dateOfBirth
          maritalStatus
          country
          city
          heightUnit
          heightCm
          heightFeet
          heightInches
          weightKg
          education
          specialization
          profession
          incomeAmount
          incomeCurrency
          motherTongue
          languagesSpoken
        }
        islamicPractice {
          prayer
          fasting
          madhab
          hijabOrBeard
          pilgrimage
          financialPractice
        }
        lifestyle {
          smoking
          alcohol
          activityLevel
          diet
          fitnessSports
          creativeInterests
          intellectualInterests
          socialLeisure
          weekendStyle
        }
        health {
          shareHealth
          healthTypes
          description
          dailyImpact
          supportNeeds
          visibility
          partnerPreference
        }
        goals {
          openToMarrying
          childrenPreference
          timeline
          relocationPreference
          polygamyView
          partnerMaritalStructure
          familyBackground
          preferredAgeMin
          preferredAgeMax
          preferredLocation
          consentShareProfileWithoutPhoto
          consentSharePhoto
          photoVisibility
          hlcMember
          preferenceClarification
        }
        dealbreakers {
          category
          code
        }
        photos {
          slotNumber
          status
        }
        personality {
          personalityType
          scores
          answers
        }
      }
    }`,
    {},
    state.auth,
  );
}

async function fetchOnboardingSnapshotFromAppSync(state) {
  return appSyncRequest(
    `query GetOnboardingSnapshot {
      getOnboardingSnapshot {
        user {
          phoneE164
          phoneCountry
          isPhoneVerified
        }
        profile {
          profileType
          displayName
          dateOfBirth
          city
          country
        }
        latestIdentityVerification {
          documentType
          status
          submittedAt
        }
        marriageIntent {
          answer
        }
        latestWaliInvite {
          waliName
          waliPhoneE164
          relation
          status
        }
      }
    }`,
    {},
    state.auth,
  );
}

async function syncProfileBiodataToAppSync(state, biodata) {
  return appSyncRequest(
    `mutation UpsertProfileBiodata($input: UpsertProfileBiodataInput!) {
      upsertProfileBiodata(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        dateOfBirth: biodata.dob || null,
        maritalStatus: biodata.marital || null,
        country: biodata.country || null,
        city: biodata.city || null,
        heightUnit: biodata.heightUnit || null,
        heightCm: biodata.heightCm ? Number(biodata.heightCm) : null,
        heightFeet: biodata.heightFeet ? Number(biodata.heightFeet) : null,
        heightInches: biodata.heightInches ? Number(biodata.heightInches) : null,
        weightKg: biodata.weight ? Number(biodata.weight) : null,
        education: biodata.education || null,
        specialization: biodata.specialization || null,
        profession: biodata.profession || null,
        incomeAmount: biodata.incomeAmount ? Number(biodata.incomeAmount) : null,
        incomeCurrency: biodata.incomeCurrency || null,
        motherTongue: biodata.mother || null,
        languagesSpoken: biodata.languages || [],
      },
    },
    state.auth,
  );
}

async function syncIslamicPracticeToAppSync(state, islamic) {
  return appSyncRequest(
    `mutation UpsertProfileIslamicPractice($input: UpsertProfileIslamicPracticeInput!) {
      upsertProfileIslamicPractice(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        prayer: islamic.prayer || null,
        fasting: islamic.fasting || null,
        madhab: islamic.madhab || null,
        hijabOrBeard: islamic.hijab || null,
        pilgrimage: islamic.pilgrimage || null,
        financialPractice: islamic.finance || null,
      },
    },
    state.auth,
  );
}

async function syncLifestyleToAppSync(state, lifestyle) {
  return appSyncRequest(
    `mutation UpsertProfileLifestyle($input: UpsertProfileLifestyleInput!) {
      upsertProfileLifestyle(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        smoking: lifestyle.smoking || null,
        alcohol: lifestyle.alcohol || null,
        activityLevel: lifestyle.activity || null,
        diet: lifestyle.diet || null,
        fitnessSports: lifestyle.fitnessSports || [],
        creativeInterests: lifestyle.creative || [],
        intellectualInterests: lifestyle.intellectual || [],
        socialLeisure: lifestyle.socialLeisure || [],
        weekendStyle: lifestyle.weekendStyle || null,
      },
    },
    state.auth,
  );
}

async function syncHealthToAppSync(state, health) {
  return appSyncRequest(
    `mutation UpsertProfileHealth($input: UpsertProfileHealthInput!) {
      upsertProfileHealth(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        shareHealth: health.share || null,
        healthTypes: health.types || [],
        description: health.description || null,
        dailyImpact: health.impact || null,
        supportNeeds: health.support || [],
        visibility: health.visibility || null,
        partnerPreference: health.partnerPreference || null,
      },
    },
    state.auth,
  );
}

async function syncGoalsToAppSync(state, goals) {
  return appSyncRequest(
    `mutation UpsertProfileGoals($input: UpsertProfileGoalsInput!) {
      upsertProfileGoals(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        openToMarrying: goals.marryOpen || [],
        childrenPreference: goals.children || null,
        timeline: goals.timeline || null,
        relocationPreference: goals.relocate || null,
        polygamyView: goals.polygamyView || null,
        partnerMaritalStructure: goals.partnerMaritalStructure || null,
        familyBackground: goals.familyBackground || null,
        preferredAgeMin: goals.preferredAgeMin ? Number(goals.preferredAgeMin) : null,
        preferredAgeMax: goals.preferredAgeMax ? Number(goals.preferredAgeMax) : null,
        preferredLocation: serializeDelimitedList(goals.preferredLocation) || null,
        consentShareProfileWithoutPhoto: !!goals.consentShareProfileWithoutPhoto,
        consentSharePhoto: !!goals.consentSharePhoto,
        photoVisibility: !!goals.photoVisibility,
        hlcMember: !!goals.hlcMember,
        preferenceClarification: goals.preferenceClarification || null,
      },
    },
    state.auth,
  );
}

const DEALBREAKER_CODE_MAP = {
  "Pray 5x daily": { category: "must_be", code: "pray_5x_daily" },
  "Monogamy only": { category: "must_be", code: "monogamy_only" },
  "Willing to relocate": { category: "must_be", code: "willing_to_relocate" },
  "Same Madhab": { category: "must_be", code: "same_madhab" },
  "Wear hijab": { category: "must_be", code: "wear_hijab" },
  "Keep beard": { category: "must_be", code: "keep_beard" },
  "Riba Free": { category: "must_be", code: "riba_free" },
  "Dowry Free": { category: "must_be", code: "dowry_free" },
  "Older than me": { category: "must_be", code: "older_than_me" },
  "Working/earning": { category: "must_be", code: "working_or_earning" },
  Educated: { category: "must_be", code: "educated" },
  "Want children": { category: "must_be", code: "wants_children" },
  "Accept my children": { category: "must_be", code: "accepts_my_children" },
  Smoke: { category: "must_not", code: "smokes" },
  Drink: { category: "must_not", code: "drinks_alcohol" },
  "Previous marriage": { category: "must_not", code: "previous_marriage" },
};

const DEALBREAKER_LABEL_BY_CODE = Object.fromEntries(Object.entries(DEALBREAKER_CODE_MAP).map(([label, value]) => [`${value.category}:${value.code}`, label]));

async function syncDealbreakersToAppSync(state, dealbreakers) {
  return appSyncRequest(
    `mutation ReplaceProfileDealbreakers($input: ReplaceProfileDealbreakersInput!) {
      replaceProfileDealbreakers(input: $input) {
        id
      }
    }`,
    {
      input: {
        dealbreakers: dealbreakers.map((label) => DEALBREAKER_CODE_MAP[label]).filter(Boolean),
      },
    },
    state.auth,
  );
}

async function syncPersonalityToAppSync(state, personality) {
  return appSyncRequest(
    `mutation UpsertProfilePersonality($input: UpsertProfilePersonalityInput!) {
      upsertProfilePersonality(input: $input) {
        profileId
      }
    }`,
    {
      input: {
        personalityType: personality.type || null,
        scores: personality.scores ? JSON.stringify(personality.scores) : null,
        answers: personality.answers ? JSON.stringify(personality.answers) : null,
      },
    },
    state.auth,
  );
}

async function syncMarriageIntentToAppSync(state, intent) {
  const answerMap = {
    "Yes - within 6-12 months": "yes_6_12_months",
    "Yes - within 1-2 years": "yes_1_2_years",
    "Exploring, prayerfully": "exploring_prayerfully",
  };

  return appSyncRequest(
    `mutation UpsertMarriageIntent($input: UpsertMarriageIntentInput!) {
      upsertMarriageIntent(input: $input) {
        id
      }
    }`,
    {
      input: {
        answer: answerMap[intent.ready],
      },
    },
    state.auth,
  );
}

const MARRIAGE_INTENT_LABEL_BY_VALUE = {
  yes_6_12_months: "Yes - within 6-12 months",
  yes_1_2_years: "Yes - within 1-2 years",
  exploring_prayerfully: "Exploring, prayerfully",
};

async function syncWaliInviteToAppSync(state, wali) {
  const relationMap = {
    Father: "father",
    Brother: "brother",
    Uncle: "uncle",
    Grandfather: "grandfather",
    "Digital wali (scholar)": "digital_wali_scholar",
  };
  const waliPhoneE164 = wali.phone.trim().startsWith("+") ? wali.phone.trim() : normalizePhoneNumber("+91", wali.phone);

  return appSyncRequest(
    `mutation UpsertWaliInvite($input: UpsertWaliInviteInput!) {
      upsertWaliInvite(input: $input) {
        id
      }
    }`,
    {
      input: {
        waliName: wali.name,
        waliPhoneE164,
        relation: relationMap[wali.relation] || "other",
        status: wali.invited ? "sent" : "draft",
        sentAt: wali.invited ? new Date().toISOString() : null,
      },
    },
    state.auth,
  );
}

const WALI_RELATION_LABEL_BY_VALUE = {
  father: "Father",
  brother: "Brother",
  uncle: "Uncle",
  grandfather: "Grandfather",
  digital_wali_scholar: "Digital wali (scholar)",
  other: "Father",
};

function listValue(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (value?.stringValues) {
    return value.stringValues.filter(Boolean);
  }

  if (value?.arrayValues) {
    return value.arrayValues.map((entry) => entry.stringValue || entry.longValue || entry.doubleValue).filter(Boolean);
  }

  return [];
}

function jsonValue(value, fallback) {
  if (!value) {
    return fallback;
  }

  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  return value;
}

function hydrateProfileWorkspaceState(baseState, workspace) {
  if (!workspace) {
    return baseState;
  }

  const profile = workspace.profile || {};
  const biodataRow = workspace.biodata || {};
  const biodata = normalizeBiodata({
    ...baseState.biodata,
    dob: biodataRow.dateOfBirth || profile.dateOfBirth || baseState.biodata.dob,
    marital: biodataRow.maritalStatus || baseState.biodata.marital,
    country: biodataRow.country || profile.country || baseState.biodata.country,
    city: biodataRow.city || profile.city || baseState.biodata.city,
    heightUnit: biodataRow.heightUnit || baseState.biodata.heightUnit,
    heightCm: biodataRow.heightCm ? String(biodataRow.heightCm) : baseState.biodata.heightCm,
    heightFeet: biodataRow.heightFeet ? String(biodataRow.heightFeet) : baseState.biodata.heightFeet,
    heightInches: biodataRow.heightInches ? String(biodataRow.heightInches) : baseState.biodata.heightInches,
    weight: biodataRow.weightKg ? String(biodataRow.weightKg) : baseState.biodata.weight,
    education: biodataRow.education || baseState.biodata.education,
    specialization: biodataRow.specialization || baseState.biodata.specialization,
    profession: biodataRow.profession || baseState.biodata.profession,
    incomeAmount: biodataRow.incomeAmount ? String(biodataRow.incomeAmount) : baseState.biodata.incomeAmount,
    incomeCurrency: biodataRow.incomeCurrency || baseState.biodata.incomeCurrency,
    mother: biodataRow.motherTongue || baseState.biodata.mother,
    languages: listValue(biodataRow.languagesSpoken).length ? listValue(biodataRow.languagesSpoken) : baseState.biodata.languages,
  });

  const islamicRow = workspace.islamicPractice || {};
  const lifestyleRow = workspace.lifestyle || {};
  const healthRow = workspace.health || {};
  const goalsRow = workspace.goals || {};
  const personalityRow = workspace.personality || {};

  return {
    ...baseState,
    pov: profile.profileType === "groom" ? "brother" : profile.profileType === "bride" ? "sister" : baseState.pov,
    profileName: profile.displayName || baseState.profileName,
    profileStatus: {
      ...baseState.profileStatus,
      ...(workspace.completion || {}),
    },
    biodata: {
      ...biodata,
      height: formatHeightValue(biodata),
      income: formatIncomeValue(biodata),
    },
    islamic: workspace.islamicPractice
      ? {
          ...baseState.islamic,
          prayer: islamicRow.prayer || "",
          fasting: islamicRow.fasting || "",
          madhab: islamicRow.madhab || "",
          hijab: islamicRow.hijabOrBeard || "",
          pilgrimage: islamicRow.pilgrimage || "",
          finance: islamicRow.financialPractice || "",
        }
      : baseState.islamic,
    lifestyle: workspace.lifestyle
      ? {
          ...baseState.lifestyle,
          smoking: lifestyleRow.smoking || "",
          alcohol: lifestyleRow.alcohol || "",
          activity: lifestyleRow.activityLevel || "",
          diet: lifestyleRow.diet || "",
          fitnessSports: listValue(lifestyleRow.fitnessSports),
          creative: listValue(lifestyleRow.creativeInterests),
          intellectual: listValue(lifestyleRow.intellectualInterests),
          socialLeisure: listValue(lifestyleRow.socialLeisure),
          weekendStyle: lifestyleRow.weekendStyle || "",
        }
      : baseState.lifestyle,
    health: workspace.health
      ? {
          ...baseState.health,
          share: healthRow.shareHealth || "",
          types: listValue(healthRow.healthTypes),
          description: healthRow.description || "",
          impact: healthRow.dailyImpact || "",
          support: listValue(healthRow.supportNeeds),
          visibility: healthRow.visibility || "",
          partnerPreference: healthRow.partnerPreference || "",
        }
      : baseState.health,
    goals: workspace.goals
      ? {
          ...baseState.goals,
          marryOpen: listValue(goalsRow.openToMarrying),
          children: goalsRow.childrenPreference || "",
          timeline: goalsRow.timeline || "",
          relocate: goalsRow.relocationPreference || "",
          polygamyView: goalsRow.polygamyView || "",
          partnerMaritalStructure: goalsRow.partnerMaritalStructure || "",
          familyBackground: goalsRow.familyBackground || "",
          preferredAgeMin: goalsRow.preferredAgeMin ? String(goalsRow.preferredAgeMin) : "",
          preferredAgeMax: goalsRow.preferredAgeMax ? String(goalsRow.preferredAgeMax) : "",
          preferredLocation: parseDelimitedList(goalsRow.preferredLocation),
          consentShareProfileWithoutPhoto: !!goalsRow.consentShareProfileWithoutPhoto,
          consentSharePhoto: !!goalsRow.consentSharePhoto,
          photoVisibility: !!goalsRow.photoVisibility,
          hlcMember: !!goalsRow.hlcMember,
          preferenceClarification: goalsRow.preferenceClarification || "",
        }
      : baseState.goals,
    dealbreakers: (workspace.dealbreakers || [])
      .map((entry) => DEALBREAKER_LABEL_BY_CODE[`${entry.category}:${entry.code}`])
      .filter(Boolean),
    photos: workspace.photos?.length ? [1, 2, 3].map((slot) => workspace.photos.some((photo) => Number(photo.slotNumber) === slot)) : baseState.photos,
    personality: workspace.personality
      ? {
          ...baseState.personality,
          type: personalityRow.personalityType || null,
          scores: jsonValue(personalityRow.scores, null),
          answers: jsonValue(personalityRow.answers, {}),
          qIndex: Math.min(Object.keys(jsonValue(personalityRow.answers, {})).length, QUESTIONS.length - 1),
        }
      : baseState.personality,
  };
}

function hydrateOnboardingSnapshotState(baseState, snapshot) {
  if (!snapshot) {
    return baseState;
  }

  const profile = snapshot.profile || {};
  const identity = snapshot.latestIdentityVerification;
  const wali = snapshot.latestWaliInvite;
  const nextBiodata = normalizeBiodata({
    ...baseState.biodata,
    dob: profile.dateOfBirth || baseState.biodata.dob,
    city: profile.city || baseState.biodata.city,
    country: profile.country || baseState.biodata.country,
  });

  return {
    ...baseState,
    pov: profile.profileType === "groom" ? "brother" : profile.profileType === "bride" ? "sister" : baseState.pov,
    profileName: profile.displayName || baseState.profileName,
    biodata: nextBiodata,
    kycChosen: identity?.documentType || baseState.kycChosen,
    kycUpload: identity
      ? {
          documentType: identity.documentType,
          documentLabel: findKycDocument(identity.documentType)?.t || identity.documentType,
          uploadedSlots: [],
          uploadedFileNames: {},
          status: identity.status,
          submittedAt: identity.submittedAt,
        }
      : baseState.kycUpload,
    intent: snapshot.marriageIntent
      ? {
          ...baseState.intent,
          ready: MARRIAGE_INTENT_LABEL_BY_VALUE[snapshot.marriageIntent.answer] || baseState.intent.ready,
        }
      : baseState.intent,
    wali: wali
      ? {
          ...baseState.wali,
          invited: wali.status !== "draft",
          name: wali.waliName || "",
          phone: wali.waliPhoneE164 || "",
          relation: WALI_RELATION_LABEL_BY_VALUE[wali.relation] || baseState.wali.relation,
        }
      : baseState.wali,
  };
}

function nextOnboardingStep(snapshot, state) {
  if (!snapshot?.latestIdentityVerification) {
    return "kyc";
  }

  if (!snapshot?.marriageIntent) {
    return "intent";
  }

  if (!snapshot?.latestWaliInvite) {
    return "wali";
  }

  if (!state.profileName && !snapshot?.profile?.displayName) {
    return "profile-name";
  }

  return "discovery";
}

async function restoreOnboardingFromAppSync(state, { routeToNextStep = false } = {}) {
  const [snapshotData, workspaceData] = await Promise.all([
    fetchOnboardingSnapshotFromAppSync(state),
    fetchProfileWorkspaceFromAppSync(state),
  ]);
  const snapshot = snapshotData?.getOnboardingSnapshot;
  const workspace = workspaceData?.getProfileWorkspace;
  let nextState = hydrateOnboardingSnapshotState(state, snapshot);
  nextState = hydrateProfileWorkspaceState(nextState, workspace);

  if (routeToNextStep) {
    nextState = {
      ...nextState,
      step: nextOnboardingStep(snapshot, nextState),
    };
  }

  return nextState;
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
      <div className="page-content" style={{ padding: "48px 32px", maxWidth: 1080, margin: "0 auto" }}>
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

      <div className="page-content" style={{ padding: "32px", maxWidth: 1180 }}>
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

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 18 }}>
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

      <div className="page-content" style={{ padding: "32px", maxWidth: 920, margin: "0 auto" }}>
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

      <div className="page-content" style={{ padding: "32px", maxWidth: 1080, margin: "0 auto" }}>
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
          <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 10 }}>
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

const PRE_AUTH = ["landing", "signup", "otp", "kyc", "kyc-upload", "intent", "wali", "profile-name"];

export default function HalalInteractionsApp() {
  const [rawState, set] = useStore();
  const [kycUploadDrafts, setKycUploadDrafts] = oS({});
  const workspaceLoadedRef = oR(false);
  const state = applyPov(rawState);
  const completion = computeCompletion(state);
  const isAuth = !PRE_AUTH.includes(state.step);

  oE(() => {
    if (!getAppSyncAuthToken(state.auth) || workspaceLoadedRef.current) {
      return;
    }

    workspaceLoadedRef.current = true;
    restoreOnboardingFromAppSync(state)
      .then((restoredState) => {
        set(restoredState);
      })
      .catch((error) => {
        console.warn("AppSync onboarding restore failed", error);
      });
  }, [state.auth, set]);

  const renderStep = () => {
    if (isAuth && !state.profileName) {
      return <ProfileName state={state} set={set} />;
    }

    switch (state.step) {
      case "landing":
        return <Landing set={set} />;
      case "signup":
        return <Signup state={state} set={set} />;
      case "otp":
        return <Otp state={state} set={set} />;
      case "kyc":
        return <Kyc set={set} />;
      case "kyc-upload":
        return <KycUpload state={state} set={set} kycUploadDrafts={kycUploadDrafts} setKycUploadDrafts={setKycUploadDrafts} />;
      case "intent":
        return <Intent state={state} set={set} />;
      case "wali":
        return <Wali state={state} set={set} />;
      case "profile-name":
        return <ProfileName state={state} set={set} />;
      case "profile-hub":
        return <ProfileHub state={state} set={set} />;
      case "biodata":
        return <Biodata state={state} set={set} />;
      case "islamic":
        return <IslamicProfile state={state} set={set} />;
      case "lifestyle":
        return <LifestyleHabits state={state} set={set} />;
      case "health":
        return <HealthAccessibility state={state} set={set} />;
      case "goals":
        return <Goals state={state} set={set} />;
      case "dealbreakers":
        return <DealBreakers state={state} set={set} />;
      case "photos":
        return <Photos state={state} set={set} />;
      case "profile-preview":
        return <OwnProfilePreview state={state} set={set} />;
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
      <main className="app-main" style={{ flex: 1, minWidth: 0 }}>{renderStep()}</main>
      <MobileNav state={state} set={set} />
    </div>
  ) : (
    renderStep()
  );
}
