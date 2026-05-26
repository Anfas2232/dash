import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  Bell,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  FilePlus2,
  FileText,
  LayoutDashboard,
  MessageSquare,
  PenTool,
  Search,
  Send,
  Settings,
  UserCircle2,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: BookOpen, badge: 6 },
  { label: "New Submission", icon: FilePlus2 },
  { label: "Messages", icon: MessageSquare, badge: 3 },
  { label: "Notifications", icon: Bell, badge: 5, badgeColor: "red" },
  { label: "Invoices", icon: CircleDollarSign },
  { label: "Profile Settings", icon: Settings },
];

const stats = [
  { label: "Total Projects", value: 6, icon: FileText },
  { label: "In Progress", value: 3, icon: Send },
  { label: "Under Review", value: 2, icon: Search },
  { label: "Completed", value: 12, icon: CheckCircle2 },
];

const projects = [
  {
    title: "Efficacy of metformin in type 2 diabetic cohorts — systematic review",
    type: "Systematic Review",
    journal: "Target Journal: Diabetes Care",
    status: "Under Review",
    progress: 82,
    deadline: "Jun 2",
    started: "May 6",
    words: "6,800",
    writersAssigned: 2,
    team: ["AR", "SK"],
  },
  {
    title: "Neuroimaging biomarkers in early Alzheimer's — case-control study",
    type: "Case-Control Study",
    journal: "Target Journal: Brain",
    status: "In Progress",
    progress: 55,
    deadline: "Jun 18",
    started: "May 14",
    words: "5,200",
    writersAssigned: 3,
    team: ["KM", "LS", "DP"],
  },
  {
    title: "Post-COVID pulmonary fibrosis — clinical outcomes meta-analysis",
    type: "Meta-Analysis",
    journal: "Target Journal: The Lancet Respiratory Medicine",
    status: "Revision",
    progress: 70,
    deadline: "May 30",
    started: "Apr 29",
    words: "7,450",
    writersAssigned: 2,
    team: ["HN", "RM"],
  },
];

const upcomingDeadlines = [
  {
    project: "Post-COVID pulmonary fibrosis — clinical outcomes meta-analysis",
    date: "May 30",
    urgency: "Urgent",
    tone: "red",
  },
  {
    project: "Efficacy of metformin in type 2 diabetic cohorts — systematic review",
    date: "Jun 2",
    urgency: "Urgent",
    tone: "red",
  },
  {
    project: "Gut microbiome signatures in inflammatory bowel disease",
    date: "Jun 8",
    urgency: "Moderate",
    tone: "amber",
  },
  {
    project: "Neuroimaging biomarkers in early Alzheimer's — case-control study",
    date: "Jun 18",
    urgency: "On Track",
    tone: "green",
  },
];

const recentUpdates = [
  {
    text: "Reviewer comments received for metformin systematic review.",
    time: "Today, 10:24 AM",
    tone: "blue",
  },
  {
    text: "Revision requested for post-COVID pulmonary fibrosis manuscript.",
    time: "Today, 8:12 AM",
    tone: "amber",
  },
  {
    text: "Methods section approved for neuroimaging biomarkers study.",
    time: "Yesterday, 6:41 PM",
    tone: "green",
  },
  {
    text: "New message from your assigned scientific writing team.",
    time: "Yesterday, 2:03 PM",
    tone: "purple",
  },
];

const statusStyles = {
  "Under Review": "bg-blue-50 text-blue-700 border border-blue-100",
  "In Progress": "bg-green-50 text-green-700 border border-green-100",
  Revision: "bg-amber-50 text-amber-700 border border-amber-100",
  Submitted: "bg-purple-50 text-purple-700 border border-purple-100",
  Completed: "bg-teal-50 text-teal-700 border border-teal-100",
  Delivered: "bg-gray-100 text-gray-700 border border-gray-200",
};

const urgencyStyles = {
  red: {
    dot: "bg-red-500",
    pill: "bg-red-50 text-red-700 border border-red-100",
  },
  amber: {
    dot: "bg-amber-500",
    pill: "bg-amber-50 text-amber-700 border border-amber-100",
  },
  green: {
    dot: "bg-green-500",
    pill: "bg-green-50 text-green-700 border border-green-100",
  },
};

const updateStyles = {
  blue: "bg-blue-50 text-blue-700 border border-blue-100",
  amber: "bg-amber-50 text-amber-700 border border-amber-100",
  green: "bg-green-50 text-green-700 border border-green-100",
  purple: "bg-purple-50 text-purple-700 border border-purple-100",
};

function IWriteDashboard() {
  const [activeNav, setActiveNav] = useState("Projects");

  return (
    <div className="min-w-[1280px] h-screen bg-[#F7F7F7] text-[#111110] antialiased">
      <div className="flex h-full">
        <aside className="w-[220px] bg-[#111110] text-white flex flex-col justify-between p-5">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                <PenTool size={18} />
              </div>
              <div>
                <p className="text-lg font-semibold tracking-tight">iWrite</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/65">
                  Scientific Writing
                </p>
              </div>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveNav(item.label)}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={16} />
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span
                        className={`min-w-5 h-5 px-1 rounded-full text-[11px] font-medium flex items-center justify-center ${
                          item.badgeColor === "red"
                            ? "bg-red-600 text-white"
                            : "bg-white/20 text-white"
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 p-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-semibold">
                DR
              </div>
              <div>
                <p className="text-sm font-medium">Dr. R. Mehta</p>
                <p className="text-xs text-white/70">Principal Investigator</p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-[60px] bg-white border-b border-gray-100 px-8 flex items-center justify-between">
            <div className="w-[460px] relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                placeholder="Search projects, manuscript IDs, journals..."
                className="w-full h-10 rounded-xl bg-gray-100 border border-gray-100 pl-9 pr-3 text-sm placeholder:text-gray-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button className="h-9 w-9 rounded-xl border border-gray-100 bg-white flex items-center justify-center relative">
                <Bell size={16} className="text-gray-700" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>
              <button className="h-9 w-9 rounded-xl border border-gray-100 bg-white flex items-center justify-center">
                <MessageSquare size={16} className="text-gray-700" />
              </button>
              <div className="flex items-center gap-2 rounded-xl border border-gray-100 px-2.5 py-1.5 bg-white">
                <div className="h-7 w-7 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-700">
                  DR
                </div>
                <span className="text-sm font-medium">Dr. Mehta</span>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-8 py-7">
            <section className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                  Project dashboard
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Track manuscripts, deadlines, revisions, and team progress in
                  one workspace.
                </p>
              </div>
              <button className="h-10 px-4 rounded-xl bg-[#111110] text-white text-sm font-medium">
                New submission
              </button>
            </section>

            <section className="grid grid-cols-4 gap-4 mb-6">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl bg-white border border-gray-100 p-4"
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-sm text-gray-600">{item.label}</p>
                      <span className="h-8 w-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center">
                        <Icon size={15} className="text-gray-700" />
                      </span>
                    </div>
                    <p className="text-3xl font-semibold mt-3 leading-none">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </section>

            <section className="grid grid-cols-[minmax(0,1fr)_340px] gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Active Projects</h2>
                  <span className="text-sm text-gray-500">
                    {projects.length} active records
                  </span>
                </div>

                {projects.map((project) => (
                  <article
                    key={project.title}
                    className="rounded-xl bg-white border border-gray-100 p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold leading-6">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {project.type} • {project.journal}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${
                          statusStyles[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                      <div className="rounded-lg bg-gray-50 border border-gray-100 p-2.5">
                        <p className="text-gray-500">Deadline</p>
                        <p className="font-medium mt-0.5">{project.deadline}</p>
                      </div>
                      <div className="rounded-lg bg-gray-50 border border-gray-100 p-2.5">
                        <p className="text-gray-500">Started</p>
                        <p className="font-medium mt-0.5">{project.started}</p>
                      </div>
                      <div className="rounded-lg bg-gray-50 border border-gray-100 p-2.5">
                        <p className="text-gray-500">Word count</p>
                        <p className="font-medium mt-0.5">{project.words}</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <p className="text-gray-600">Progress</p>
                        <p className="font-medium">{project.progress}%</p>
                      </div>
                      <div className="h-2.5 rounded-full bg-gray-100 border border-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#111110]"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                          {project.team.map((member) => (
                            <div
                              key={member}
                              className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white text-[11px] font-semibold text-gray-700 flex items-center justify-center"
                            >
                              {member}
                            </div>
                          ))}
                        </div>
                        <p className="text-sm text-gray-600">
                          {project.writersAssigned} writers assigned
                        </p>
                      </div>

                      <button className="h-9 px-3.5 rounded-xl border border-gray-100 text-sm font-medium bg-white">
                        View details
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="space-y-4">
                <section className="rounded-xl bg-white border border-gray-100 p-4">
                  <h3 className="text-base font-semibold mb-3">
                    Upcoming Deadlines
                  </h3>
                  <div className="space-y-3">
                    {upcomingDeadlines.map((item) => (
                      <div
                        key={`${item.project}-${item.date}`}
                        className="rounded-xl border border-gray-100 p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-2.5 w-2.5 rounded-full ${
                                  urgencyStyles[item.tone].dot
                                }`}
                              />
                              <p className="text-sm font-medium truncate">
                                {item.project}
                              </p>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                              Due: {item.date}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-[11px] font-medium px-2 py-1 rounded-full ${
                              urgencyStyles[item.tone].pill
                            }`}
                          >
                            {item.urgency}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-xl bg-white border border-gray-100 p-4">
                  <h3 className="text-base font-semibold mb-3">Recent Updates</h3>
                  <div className="space-y-3">
                    {recentUpdates.map((update) => (
                      <div
                        key={`${update.text}-${update.time}`}
                        className="flex items-start gap-3"
                      >
                        <div
                          className={`h-9 w-9 rounded-lg flex items-center justify-center ${updateStyles[update.tone]}`}
                        >
                          <UserCircle2 size={16} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm leading-5">{update.text}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {update.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <IWriteDashboard />
  </StrictMode>
);
