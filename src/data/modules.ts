export type ModuleCode = "COMP204" | "COMP304" | "COMP314";

export interface ModuleInfo {
  code: ModuleCode;
  fullCode: string;
  name: string;
  color: string;
  lecturer: string;
  email: string;
  website: string;
  dpRequirement: string;
  prescribedText: string;
}

export interface ClassSlot {
  id: string;
  module: ModuleCode;
  day: 1 | 2 | 3 | 4 | 5; // Mon-Fri
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  type: "Lecture" | "Tutorial" | "Practical" | "Consultation";
  venue: string;
  note?: string;
}

export interface KeyDate {
  id: string;
  module: ModuleCode;
  date: string; // YYYY-MM-DD
  time?: string;
  title: string;
  kind: "test" | "makeup" | "deadline" | "exam";
}

export const MODULES: Record<ModuleCode, ModuleInfo> = {
  COMP204: {
    code: "COMP204",
    fullCode: "COMP204P2",
    name: "Computer Organization and Architecture",
    color: "#E8823C", // clay orange
    lecturer: "Dr JV Fonou-Dombeu",
    email: "fonoudombeuj@ukzn.ac.za",
    website: "https://learn2026.ukzn.ac.za/",
    dpRequirement: "2 theory tests (70%) + formative assessments (30%); 40% sub-minimum on DP mark",
    prescribedText: "Stallings, Computer Organization and Architecture, 10th Ed.",
  },
  COMP304: {
    code: "COMP304",
    fullCode: "COMP304P2",
    name: "Artificial Intelligence",
    color: "#3C7A6B", // pitch green
    lecturer: "Raleigh Reddy",
    email: "reddyr@ukzn.ac.za",
    website: "https://learn2026.ukzn.ac.za/",
    dpRequirement: "80% tutorial attendance + class mark of at least 40%",
    prescribedText: "No prescribed book — notes provided (Russell & Norvig recommended)",
  },
  COMP314: {
    code: "COMP314",
    fullCode: "COMP314P",
    name: "Theory of Computation",
    color: "#6E7FE8", // navy-indigo
    lecturer: "Rosanne Els",
    email: "elsr@ukzn.ac.za",
    website: "http://learn2026.ukzn.ac.za/",
    dpRequirement: "80% tutorial attendance + class mark of at least 40%",
    prescribedText: "No prescribed book — online notes provided",
  },
};

// day: 1 = Monday ... 5 = Friday
export const TIMETABLE: ClassSlot[] = [
  // COMP204 - Computer Organization and Architecture
  { id: "c204-lec-mon", module: "COMP204", day: 1, start: "10:30", end: "12:10", type: "Lecture", venue: "Geo L1" },
  { id: "c204-lec-wed", module: "COMP204", day: 3, start: "08:40", end: "09:35", type: "Lecture", venue: "Geo L1" },
  { id: "c204-tut-fri", module: "COMP204", day: 5, start: "14:10", end: "16:45", type: "Tutorial", venue: "G24 labs", note: "Tutorial / Practical / quiz" },
  { id: "c204-cons-mon", module: "COMP204", day: 1, start: "12:10", end: "13:10", type: "Consultation", venue: "F3 - PMB" },
  { id: "c204-cons-wed", module: "COMP204", day: 3, start: "09:35", end: "10:35", type: "Consultation", venue: "F3 - PMB" },

  // COMP304 - Artificial Intelligence
  { id: "c304-lec-tue", module: "COMP304", day: 2, start: "12:20", end: "13:05", type: "Lecture", venue: "Online" },
  { id: "c304-lec-thu", module: "COMP304", day: 4, start: "07:45", end: "08:30", type: "Lecture", venue: "Online" },
  { id: "c304-lec-fri", module: "COMP304", day: 5, start: "08:40", end: "10:20", type: "Lecture", venue: "MSB F8" },
  { id: "c304-prac-mon", module: "COMP304", day: 1, start: "14:10", end: "16:45", type: "Practical", venue: "G24 LAN" },

  // COMP314 - Theory of Computation
  { id: "c314-tut-mon", module: "COMP314", day: 1, start: "10:30", end: "13:05", type: "Tutorial", venue: "G21/G22 or G24" },
  { id: "c314-lec-tue", module: "COMP314", day: 2, start: "07:45", end: "08:30", type: "Lecture", venue: "F8 / online" },
  { id: "c314-lec-wed", module: "COMP314", day: 3, start: "08:30", end: "09:35", type: "Lecture", venue: "F8 / online" },
  { id: "c314-lec-thu", module: "COMP314", day: 4, start: "13:15", end: "14:10", type: "Lecture", venue: "F8 / online" },
];

export const KEY_DATES: KeyDate[] = [
  { id: "c204-test1", module: "COMP204", date: "2026-08-28", time: "14:10", title: "Test 1", kind: "test" },
  { id: "c204-test2", module: "COMP204", date: "2026-10-02", time: "14:10", title: "Test 2", kind: "test" },
  { id: "c204-makeup", module: "COMP204", date: "2026-10-19", title: "Make-up test", kind: "makeup" },
  { id: "c204-dp", module: "COMP204", date: "2026-10-26", title: "DP refusals published", kind: "deadline" },
  { id: "c204-lecend", module: "COMP204", date: "2026-10-27", title: "Lectures end", kind: "deadline" },

  { id: "c304-test1", module: "COMP304", date: "2026-08-20", time: "08:40", title: "Test 1", kind: "test" },
  { id: "c304-test2", module: "COMP304", date: "2026-09-17", time: "08:40", title: "Test 2", kind: "test" },
  { id: "c304-test3", module: "COMP304", date: "2026-10-15", time: "08:40", title: "Test 3 (programming)", kind: "test" },

  { id: "c314-test1", module: "COMP314", date: "2026-09-07", title: "Test 1", kind: "test" },
  { id: "c314-test2", module: "COMP314", date: "2026-10-12", title: "Test 2", kind: "test" },
];

export const DAY_NAMES = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const DAY_SHORT = ["", "Mon", "Tue", "Wed", "Thu", "Fri"];
