/**
 * Job Hunt Portal — Universal Config
 * ─────────────────────────────────────────────────────────────
 * Edit this file once. Both portal.html and index.html will
 * automatically pick up these defaults on load.
 *
 * Alternate accepted values are listed in inline comments.
 * Fields marked TODO need you to fill them in.
 */
window.USER_CONFIG = {

  /* ── Personal Info ──────────────────────────────────────── */
  firstName: "Piyush",
  lastName: "Atri",
  name: "Piyush Atri",           // full name (firstName + " " + lastName)
  email: "Piyushatri7@gmail.com",
  phone: "+91-7669103305",
  altPhone: "",                       // TODO: e.g. "+91-9876543210"
  linkedin: "linkedin.com/in/piyush-atri",
  website: "",                       // TODO: e.g. "https://piyushatri.dev"
  resumePath: "/Users/piyush/IdeaProjects/LiquidTextClone/Piyush_Atri_Resume_Mar26.pdf",

/* ── Location & Address ─────────────────────────────────── */
  address: {
    street: "",                        // TODO: e.g. "42, 3rd Cross, Koramangala"
    city: "Bengaluru",               // alt: "Mumbai" | "Hyderabad" | "Pune" | "Delhi"
    state: "Karnataka",               // alt: "Maharashtra" | "Telangana" | "Tamil Nadu"
    country: "India",                   // alt: "United States" | "United Kingdom" | "Canada"
    zip: "560035",                  // alt: your actual postal/PIN code
  },

  /* ── Professional Overview ──────────────────────────────── */
  yoe: "3-4",               // alt: "1-2" | "5-7"
  education: "masters",           // alt: "bachelors" | "phd"
  currentCompany: "Oracle",            // alt: your current/most recent employer name
  currentTitle: "Senior Member of Technical Staff",// alt: "Software Engineer" | "SDE II" | "Staff Engineer"

  /* ── Compliance ─────────────────────────────────────────── */
  workAuth: "Yes",                  // alt: "No"
  sponsorship: "No",                   // alt: "Yes"
  prevEmployed: false,                 // alt: true  — previously employed at target company?
  jobSource: "LinkedIn",             // alt: "Indeed" | "Glassdoor" | "Careers Website" |
  //      "Professional Referral" | "Current/Former Employee" |
  //      "Fairygodboss" | "Future Now" | "Gradcracker" |
  //      "Boyd Initiative" | "Other"

  /* ── EEO / Voluntary Disclosures ───────────────────────── */
  eeo: {
    gender: "male",          // alt: "female" | "decline"
    veteranStatus: "not",           // alt: "yes"  (i.e. protected veteran)
    disabilityStatus: "no",            // alt: "yes"
  },

  /* ── Search Defaults ────────────────────────────────────── */
  search: {
    location: "Remote,Bengaluru, Noida, Gurgaon, Hyderabad,India",// alt: "Mumbai, India" | "Remote" | "San Francisco, CA"
    recency: "3 days",          // alt: "1 day" | "1 week" | "2 weeks" | "1 month"
    targetOpenings: 5,                 // alt: any integer 1–50
    maxPages: 1,                 // alt: 2 | 3  — pagination depth per company
    department: "Engineering",   // alt: "Product" | "Design" | "Sales"
    designations: ["Software Engineer, software development engineer, member of technical staff, Associate engineer"], // alt: ["SDE II", "Backend Engineer", "AI Engineer"]
    companies: [],                // pre-fill with company names, e.g. ["Flipkart", "Stripe"]
  },
};
