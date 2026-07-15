import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Brain,
  Calendar,
  Code2,
  Contact,
  FileText,
  Flame,
  FolderKanban,
  GraduationCap,
  Home,
  LayoutDashboard,
  Map,
  MessageSquare,
  NotebookPen,
  Route,
  Settings,
  Sparkles,
  Target,
  Terminal,
  Timer,
  Trophy,
  UserRound,
  Wand2,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const mainNav: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { title: "Home", href: "/", icon: Home, description: "Landing & quick links" },
      {
        title: "Portfolio",
        href: "/portfolio/",
        icon: Sparkles,
        description: "Projects & case studies",
      },
    ],
  },
  {
    label: "Learning Hub",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard/",
        icon: LayoutDashboard,
        description: "Study overview",
      },
      {
        title: "Mentor",
        href: "/mentor/",
        icon: UserRound,
        description: "Interactive TA mentor",
      },
      { title: "Roadmap", href: "/roadmap/", icon: Route, description: "52-week plan" },
      {
        title: "Syllabus",
        href: "/syllabus/",
        icon: BookMarked,
        description: "Study-book TOC & chapters",
      },
      { title: "Courses", href: "/courses/", icon: GraduationCap, description: "Course viewer" },
      { title: "Learn", href: "/learn/", icon: BookOpen, description: "Timer & tasks" },
      {
        title: "Journal",
        href: "/journal/",
        icon: NotebookPen,
        description: "Daily learning journal",
      },
    ],
  },
  {
    label: "Practice Labs",
    items: [
      {
        title: "Practice Hub",
        href: "/practice/",
        icon: Code2,
        description: "Shader & Python labs",
      },
      {
        title: "Shader Lab",
        href: "/shader-lab/",
        icon: Wand2,
        description: "Live GLSL playground",
      },
      {
        title: "Python Lab",
        href: "/python-lab/",
        icon: Terminal,
        description: "Browser Python drills",
      },
    ],
  },
  {
    label: "Knowledge",
    items: [
      { title: "Notes", href: "/notes/", icon: BookMarked, description: "Knowledge base" },
      { title: "Flashcards", href: "/flashcards/", icon: Brain, description: "Spaced repetition" },
      { title: "Quiz", href: "/quiz/", icon: Target, description: "Practice quizzes" },
    ],
  },
  {
    label: "Career",
    items: [
      {
        title: "Interview Prep",
        href: "/interview/",
        icon: MessageSquare,
        description: "Mock interviews",
      },
      {
        title: "Challenges",
        href: "/challenges/",
        icon: Code2,
        description: "Coding & engine challenges",
      },
      {
        title: "Projects",
        href: "/projects/",
        icon: FolderKanban,
        description: "Kanban tracker",
      },
      {
        title: "Resources",
        href: "/resources/",
        icon: BookMarked,
        description: "Bookmarks & links",
      },
    ],
  },
  {
    label: "Tracking",
    items: [
      { title: "Goals", href: "/goals/", icon: Target, description: "Daily to monthly goals" },
      { title: "Calendar", href: "/calendar/", icon: Calendar, description: "Schedule" },
      { title: "Study Sessions", href: "/sessions/", icon: Timer, description: "Focus time log" },
      { title: "Analytics", href: "/analytics/", icon: BarChart3, description: "Trends & charts" },
      {
        title: "Achievements",
        href: "/achievements/",
        icon: Trophy,
        description: "XP, badges & levels",
      },
    ],
  },
  {
    label: "Public",
    items: [
      { title: "Resume", href: "/resume/", icon: FileText, description: "CV & experience" },
      { title: "Contact", href: "/contact/", icon: Contact, description: "Get in touch" },
    ],
  },
];

export const bottomNav: NavItem[] = [
  { title: "Settings", href: "/settings/", icon: Settings, description: "Preferences & data" },
];

export const quickNavItems: NavItem[] = [
  { title: "Open mentor", href: "/mentor/", icon: UserRound },
  { title: "Shader Lab", href: "/shader-lab/", icon: Wand2 },
  { title: "Python Lab", href: "/python-lab/", icon: Terminal },
  { title: "Start studying", href: "/learn/", icon: Flame },
  { title: "Open syllabus", href: "/syllabus/", icon: BookMarked },
  { title: "Learning journal", href: "/journal/", icon: NotebookPen },
  { title: "Review flashcards", href: "/flashcards/", icon: Brain },
  { title: "Open notes", href: "/notes/", icon: BookMarked },
  { title: "View roadmap", href: "/roadmap/", icon: Map },
];

export const allNavItems: NavItem[] = [
  ...mainNav.flatMap((group) => group.items),
  ...bottomNav,
];
