import type { Dictionary } from "./ja";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
/** Tên khai báo một chỗ, dùng lại ở nhiều màn. */
const LEVEL = { caution: "Caution", priority: "Priority" };
const METRIC = {
  overall: "Overall condition",
  heartBeat: "Pulse",
  breath: "Respiration",
  fatigue: "Fatigue",
  drowsiness: "Drowsiness",
  stress: "Stress",
  envRisk: "Environmental risk",
  heatRisk: "Heat risk",
};
const people = (n: number) => (n === 1 ? "person" : "people");

/** Từ điển tiếng Anh. Câu hướng dẫn y tế (`recommendation`) là bản dịch đề xuất, cần khách hàng duyệt. */
export const en: Dictionary = {
  app: {
    title: "VITAL BELT Admin View",
    subtitle: "Admin View",
    language: "Language",
    separator: " · ",
    gap: " · ",
    loading: "Loading…",
    loadingData: "Loading data…",
    disclaimer: "Screens, values and comments are display examples. Each index is calculated with our own evidence-based evaluation method.",
  },

  category: { priority: LEVEL.priority, caution: LEVEL.caution, normal: "Stable" },
  level: LEVEL,
  kpi: {
    measuring: "Monitoring",
    connected: "All devices connected",
    stopped: "Updates stopped",
    unit: people,
    priority: { title: LEVEL.priority, note: "Check these first" },
    caution: { title: LEVEL.caution, note: "Review changes" },
    normal: { title: "Normal", note: "No check needed" },
  },
  response: { unhandled: "Not started", inProgress: "In progress", confirmed: "Confirmed" },

  posture: {
    undetermined: "Undetermined",
    standing: "Upright",
    supine: "Face up",
    prone: "Face down",
    left: "Left side",
    right: "Right side",
    inverted: "Upside down",
  },
  sensor: { notWorn: "Not worn", moving: "Moving" },
  reason: {
    signalLost: { high: "Sensor data lost", low: "Sensor data lost" },
    notWorn: { high: "Belt not worn", low: "Belt not worn" },
    heatRisk: { high: "Heat risk index rising", low: "Heat risk index rising" },
    envRisk: { high: "Environmental risk rising", low: "Environmental risk rising" },
    heartBeat: { high: "Pulse rising", low: "Pulse dropping" },
    breath: { high: "Respiration rate rising", low: "Respiration rate dropping" },
    fatigue: { high: "Fatigue rising", low: "Fatigue rising" },
    drowsiness: { high: "Drowsiness rising", low: "Drowsiness rising" },
    stress: { high: "Stress rising", low: "Stress rising" },
    overall: { high: "Overall condition declining", low: "Overall condition declining" },
  },
  pulseComment: { stable: "Pulse is stable.", unstable: "Pulse is irregular." },
  breathComment: { stable: "Breathing is stable.", unstable: "Breathing is irregular." },

  metric: METRIC,

  time: {
    secondsAgo: (n) => `${n} sec ago`,
    minutesAgo: (n) => `${n} min ago`,
    hoursAgo: (n) => `${n} hr ago`,
    date: (d) => `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
    weekdays: WEEKDAYS,
    weekdaysShort: WEEKDAYS_SHORT,
  },

  location: {
    udp: "belt GPS",
    device: "phone GPS",
    none: "No GPS position",
    updated: (ago, source) => `GPS updated ${ago}${source ? ` · ${source}` : ""}`,
    unknown: (areaCode) => `Location unknown · last seen ${areaCode}`,
  },

  header: {
    denied: "No view permission",
    error: "Connection error",
    connecting: "Connecting…",
    stopped: (ago) => `Updates stopped · ${ago}`,
    live: "● Live",
    temperature: "Temp",
    humidity: "Humidity",
    weather: "Weather",
    settings: "Settings",
    logout: "Log out",
  },

  empty: {
    connecting: "Connecting to sensor data…",
    live: "No sensor data yet",
    cached: "Connecting to sensor data…",
    noData: "No sensor data yet",
    denied: "This account does not have permission to view the data",
    error: "Cannot connect to the data. Please check your network",
  },

  ui: {
    priorityTag: LEVEL.priority,
    demo: "Demo",
    demoTitle: "Shown for demo purposes",
    open: "Expand",
    close: "Collapse",
  },

  map: {
    title: "Member locations",
    expand: "Enlarge",
    shrink: "Shrink",
    gps: "GPS position",
    legend: "┄ Dashed: last known position",
  },

  weather: { sunny: "Sunny", cloudy: "Cloudy", rainy: "Rainy", snowy: "Snowy" },

  areas: {
    code: (no) => `Area ${no}`,
    title: "People by area",
    subtitle: "Who is where now? GPS matched against registered areas",
    waiting: (n) => `${n} awaiting location check`,
    waitingTitle: "Awaiting location check",
    detected: (n) => `${n} detected`,
    none: "No one detected",
    count: (label, n) => `${label} ${n}`,
    note: "Please check when each location was updated and how accurate it is",
  },

  banner: {
    detected: (ago) => `Detected ${ago}`,
    openSupport: "Location & response support →",
    reason: (reason, area) => `${reason}${area ? ` (${area})` : ""}. `,
    instruction: "Please check on the person's condition and arrange an on-site check.",
  },

  members: {
    title: "Members",
    order: "By priority",
    all: "All",
    member: "Member / location",
    status: "Status",
    overall: "Overall",
    posture: "Posture",
    updated: (ago) => `Last updated ${ago}`,
  },

  support: {
    title: "Response support",
    recommended: "Recommended response",
    nothing: (label) => `Currently shown as ${label}. No response is recommended.`,
    unknownPlace: "unknown",
    helpers: "People you can ask to check",
    noHelpers: "No one available in the same area.",
    sameArea: (name, areaCode) => `${name} · also in ${areaCode}`,
    helperNote: "Shown as stable. The administrator should confirm they are able to respond.",
    statusLabel: "Response status",
    reset: "Reset response record",
    showContact: "Review what to ask",
    contactTarget: (name, areaCode) => `Person: ${name} (${areaCode})`,
    contactCheck: (detail) => `To check: ${detail}`,
    contactStatus: (status) => `Status: ${status}`,
    recorded: "Your check has been recorded. Risk assessment continues.",
    recordedAt: (ago) => `(${ago})`,
    note: "Suggested responses are based on estimated indicators and area information. On-site procedures and the person's condition take precedence.",
  },

  detail: {
    connected: "Connected",
    breakdown: "Condition breakdown",
    change24h: "Last 24 hours",
    now: "Now",
    body: "Body status",
    mind: "Mind status",
    environment: METRIC.envRisk,
    bmeOpen: "Show body, mind & environment",
    bmeClose: "Hide body, mind & environment",
    pulseOpen: "Show pulse & respiration",
    pulseClose: "Hide pulse & respiration",
    daily: "Daily",
    weekly: "Weekly",
    items: {
      activity: { label: "Activity", note: "Amount of movement" },
      fatigue: { label: METRIC.fatigue, note: "Assessed from activity and physical changes" },
      concentration: { label: "Concentration", note: "Attention and focus" },
      drowsiness: { label: METRIC.drowsiness, note: "Tendency to be sleepy or unfocused" },
      mindMargin: { label: "Mental reserve", note: "Tendency to be calm or irritated" },
      comfort: { label: "Comfort", note: "Combines mood and environment" },
      relaxation: { label: "Relaxation", note: "Tendency to be calm and rested" },
      stress: { label: METRIC.stress, note: "Tendency to be tense or under strain" },
      heat: { label: METRIC.heatRisk, note: "Heat caution based on WBGT and other data" },
      discomfort: { label: "Discomfort", note: "Combines temperature, humidity and condition" },
    },
  },

  chart: {
    overall: "Overall",
    overall24h: "Overall condition over the last 24 hours",
    yesterday: (time) => `Yest. ${time}`,
    seconds: (n) => `${n}s`,
    dayStart: "6:00",
    dayMid: "18:00",
    dayEnd: "6:00 +1d",
    range: (min, max) => `${min}–${max}`,
    wave: (metric) => `${metric} waveform`,
    daily: (unit) => `Daily ${unit}`,
    weekly: (unit) => `Weekly ${unit}`,
  },

  recommendation: {
    heat: {
      title: "First, check the person's condition",
      summary: (area) => `A rise in the heat risk index was detected. GPS location: ${area}. No symptoms have been confirmed yet.`,
      steps: [
        { title: "Contact the person and arrange an on-site check", detail: "Check for dizziness, headache, nausea or similar symptoms, and whether they respond when spoken to." },
        { title: "Stop work if there are symptoms", detail: "Move them to a cool place and cool their body. On-site staff should stay with them." },
        { title: "Decide the next step based on their condition", detail: "Give fluids if they can drink unaided. If they do not improve, take them to a medical facility." },
      ],
      warning: "If they respond abnormally or cannot drink unaided, call 119 (ambulance). Do not force them to drink.",
      source: "Reference: Ministry of the Environment (Japan), Heat Illness Prevention Information",
    },
    general: {
      title: "First, check the person's condition",
      summary: (area) => `A change in condition was detected. GPS location: ${area}. No symptoms have been confirmed yet.`,
      steps: [
        { title: "Contact the person and arrange an on-site check", detail: "Check for any change or abnormality in their condition, and whether they respond when spoken to." },
        { title: "Stop work if there are symptoms", detail: "Have them rest in a safe place. On-site staff should stay with them." },
        { title: "Decide the next step based on their condition", detail: "If they do not improve, take them to a medical facility." },
      ],
      warning: "If they respond abnormally, call 119 (ambulance).",
      source: "",
    },
    signalLost: {
      title: "First, contact the person",
      summary: (area) => `Sensor data has stopped arriving. Last known location: ${area}.`,
      steps: [
        { title: "Contact the person", detail: "Check that the device is being worn and how they are feeling." },
        { title: "If you cannot reach them, arrange an on-site check", detail: "Check around the last known location." },
        { title: "Decide the next step based on their condition", detail: "If anything is abnormal, stop work and take them to a medical facility." },
      ],
      warning: "If they have collapsed or do not respond, call 119 (ambulance).",
      source: "",
    },
    notWorn: {
      title: "First, check that the belt is being worn",
      summary: (area) => `The belt is not being worn. GPS location: ${area}.`,
      steps: [
        { title: "Contact the person", detail: "Check whether they are wearing the belt, why it was removed, and how they are feeling." },
        { title: "If you cannot reach them, arrange an on-site check", detail: "Check the person and the belt around the current location." },
        { title: "Resume wearing the belt", detail: "If it was removed for a break, have them put it back on when work resumes." },
      ],
      warning: "If they have collapsed or do not respond, call 119 (ambulance).",
      source: "",
    },
  },

  login: {
    email: "Email address",
    password: "Password",
    submit: "Log in",
    pending: "Logging in…",
    demo: "Log in with demo account (dev only)",
    forgot: "Forgot your password?",
    resetSent: "If this address is registered, a reset email has been sent.",
    errors: {
      invalidCredential: "Incorrect email address or password",
      tooManyRequests: "Too many attempts. Please wait a while and try again",
      network: "Cannot connect to the network",
      unknown: "Could not log in. Please try again later",
      emailRequired: "Please enter your email address",
    },
  },

  settings: {
    back: "← Back to dashboard",
    title: "Alert thresholds",
    description: "If any metric passes its “Priority” value, the person is classified as Priority; if it passes its “Caution” value, as Caution.",
    lastUpdated: (text) => `Last updated: ${text}`,
    initial: "Default values",
    admin: "Administrator",
    metric: "Metric",
    direction: "Direction",
    directions: { high: "Higher is worse", low: "Lower is worse", both: "Both high and low" },
    upper: "upper limit",
    lower: "lower limit",
    durationTitle: "Time settings",
    durations: {
      sustainSec: { label: "Sustained time", note: "Level changes only after lasting at least this long" },
      locationStaleMin: { label: "Location outdated", note: "Shows the time of the last update" },
      locationUnknownMin: { label: "Location unknown", note: "Moves to “Awaiting location check”" },
      signalLostCautionSec: { label: "Data lost (Caution)", note: "Time without sensor data" },
      signalLostPrioritySec: { label: "Data lost (Priority)", note: "Time without sensor data" },
    },
    seconds: "sec",
    minutes: "min",
    save: "Save",
    cancel: "Cancel",
    restore: "Restore defaults",
    checkInput: "Please check your input",
    history: "Change history",
    saved: "Thresholds saved",
    errors: {
      range: (min, max) => `Enter a value from ${min} to ${max}`,
      stricter: "Priority must be stricter than Caution",
      upperAboveLower: "The upper limit must be greater than the lower limit",
      positive: "Enter a value greater than 0",
      longerThanStale: "Must be longer than “Location outdated”",
      longerThanCaution: "Must be longer than the Caution time",
    },
  },
};
