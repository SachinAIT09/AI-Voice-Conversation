import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Bot, Send, Edit2, Save, Users, MapPin, Zap, Clock, ShieldCheck, ChevronRight, X, ArrowUpRight, Wrench, Shield, ClipboardCheck } from "lucide-react";
import { toast } from "sonner";

import { useLocation } from "react-router-dom";

interface RiskItem {
  level: 'LOW' | 'MED' | 'HIGH';
  label: string;
  description: string;
}

interface Report {
  id: string;
  supervisor: string;
  badgeNumber: string;
  location: string;
  jobDescription: string;
  crewMembers: string;
  crewCount: string;
  medicalStatus: string;
  primaryHazards: string[];
  ppeAssigned: string[];
  evacuationRoute: string;
  riskMatrix: RiskItem[];
  confidenceScore: number;
  safetyConfirmed: boolean;
  timestamp: string;
  status: string;
}

const MOCK_REPORTS: Report[] = [
  {
    id: "REP-001",
    supervisor: "Mike Darren",
    badgeNumber: "SV-2241",
    location: "Eastfield Substation, Block 4-C",
    jobDescription: "Electrical Maintenance on primary relays",
    crewMembers: "Mike, Steve, John, Dave, Alan, Paul",
    crewCount: "6 Workers — All Verified Present",
    medicalStatus: "All Clear — No Illness or Injury Reported",
    primaryHazards: ["Working at height (>3m)", "Live electrical panels", "Slippery surfaces", "Overhead crane zone"],
    ppeAssigned: ["Hard hats", "Insulated gloves", "Safety harnesses", "Hi-vis vests", "Steel-toe boots"],
    evacuationRoute: "Confirmed — North Gate via Assembly Point B",
    riskMatrix: [
      { level: 'LOW', label: 'Slip/Trip', description: 'Environmental' },
      { level: 'MED', label: 'Fall from Height', description: 'Structural' },
      { level: 'HIGH', label: 'Electrical Hazard', description: 'Operational' },
      { level: 'MED', label: 'Crane Proximity', description: 'Mechanical' },
    ],
    confidenceScore: 0.96,
    safetyConfirmed: true,
    timestamp: "March 2, 2026 — 06:44 AM",
    status: "Verified"
  },
  {
    id: "REP-002",
    supervisor: "Sarah Okonkwo",
    badgeNumber: "SV-1102",
    location: "Northgate Pipeline",
    jobDescription: "Pipe Inspection & Ultrasonic Testing",
    crewMembers: "Sarah, John, Maged",
    crewCount: "3 Workers",
    medicalStatus: "All Clear",
    primaryHazards: ["Confined space", "Pressurized lines"],
    ppeAssigned: ["Hard hats", "Gas monitors", "Gloves"],
    evacuationRoute: "Main Entry Road",
    riskMatrix: [
      { level: 'LOW', label: 'Noise', description: 'Auditory' },
      { level: 'HIGH', label: 'Gas Leak', description: 'Chemical' },
    ],
    confidenceScore: 0.92,
    safetyConfirmed: true,
    timestamp: "March 2, 2026 — 07:12 AM",
    status: "Verified"
  },
  {
    id: "REP-003",
    supervisor: "Leon Cartier",
    badgeNumber: "SV-3398",
    location: "South Depot",
    jobDescription: "Logistics / Crane Operation",
    crewMembers: "Leon, Maged",
    crewCount: "2 Workers",
    medicalStatus: "All Clear",
    primaryHazards: ["Suspended loads"],
    ppeAssigned: ["Hard hats", "Radios"],
    evacuationRoute: "West Gate",
    riskMatrix: [
      { level: 'HIGH', label: 'Crush Hazard', description: 'Mechanical' },
    ],
    confidenceScore: 0.88,
    safetyConfirmed: false,
    timestamp: "March 2, 2026 — 08:10 AM",
    status: "Pending Review"
  },
];

export default function HealthReports() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const location = useLocation();

  const totalPages = Math.ceil(reports.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReports = reports.slice(startIndex, startIndex + itemsPerPage);

  useEffect(() => {
    const state = location.state as { supervisor?: string };
    if (state?.supervisor) {
      const report = reports.find(r => r.supervisor === state.supervisor);
      if (report) {
        setSelectedReport(report);
      }
    }
  }, [location.state, reports]);

  const stats = [
    { label: "Total Reports", value: reports.length, icon: ShieldCheck, color: "text-primary" },
    { label: "Verified Today", value: "2", icon: Zap, color: "text-success" },
    { label: "Pending Review", value: "1", icon: Clock, color: "text-warning" },
    { label: "Active Crews", value: "4", icon: Users, color: "text-blue-400" },
  ];

  const handleOpenReport = (report: Report) => {
    setSelectedReport(report);
    setIsEditing(false);
  };

  const handleSave = () => {
    if (selectedReport) {
      setReports(prev => prev.map(r => r.id === selectedReport.id ? selectedReport : r));
      setIsEditing(false);
      toast.success("Report updated successfully!");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Health & Safety Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">Consolidated reports from all field service personnel</p>
        </div>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-4 flex items-center gap-4"
          >
            <div className={`h-10 w-10 rounded-lg bg-muted/20 flex items-center justify-center ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{stat.label}</p>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Reports Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border/30 bg-muted/5 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">Field Reports Registry</h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Page {currentPage} of {totalPages}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/5 border-b border-border/30">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Report ID</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Supervisor</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Location</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {paginatedReports.map((report) => (
                <tr key={report.id} className="hover:bg-primary/5 transition-colors cursor-pointer group" onClick={() => handleOpenReport(report)}>
                  <td className="px-6 py-4 text-sm font-mono text-primary">{report.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-7 w-7 rounded-full bg-muted/30 flex items-center justify-center text-[10px] font-bold text-foreground">
                        {report.supervisor.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium text-foreground">{report.supervisor}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-foreground">{report.location}</span>
                      <span className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" />
                        {report.timestamp}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-tighter ${report.status === "Verified" ? "bg-success/20 text-success border border-success/30" : "bg-warning/20 text-warning border border-warning/30"
                      }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="h-8 w-8 rounded-lg bg-muted/20 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-border/30 bg-muted/5 flex items-center justify-between">
          <p className="text-xs text-muted-foreground italic">
            Showing <span className="text-foreground font-medium">{startIndex + 1}</span> to <span className="text-foreground font-medium">{Math.min(startIndex + itemsPerPage, reports.length)}</span> of <span className="text-foreground font-medium">{reports.length}</span> entries
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentPage(p => Math.max(1, p - 1)); }}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-border/30 text-xs font-medium text-foreground disabled:opacity-30 hover:bg-muted/30 transition-colors"
            >
              Previous
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-7 w-7 rounded-lg text-xs font-medium transition-all ${currentPage === i + 1 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "hover:bg-muted/30 text-muted-foreground"
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); setCurrentPage(p => Math.min(totalPages, p + 1)); }}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-border/30 text-xs font-medium text-foreground disabled:opacity-30 hover:bg-muted/30 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Report Detail Overlay/Modal */}
      <AnimatePresence>
        {selectedReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReport(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl glass-card overflow-hidden shadow-2xl overflow-y-auto max-h-[95vh] border-primary/20"
            >
              <div className="p-8 space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-inner">
                      <Bot className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
                        Auto-Populated <span className="text-primary italic">Health Form</span>
                      </h2>
                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground font-bold uppercase tracking-widest mt-1">
                        <span>{selectedReport.location}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{selectedReport.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20 text-success text-[10px] font-bold tracking-widest uppercase">
                      <CheckCircle2 className="h-3 w-3" />
                      AI Auto-Filled
                    </div>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="p-3 rounded-xl bg-muted/10 hover:bg-muted/20 text-foreground transition-all border border-border/30 shadow-lg"
                    >
                      {isEditing ? <Save className="h-5 w-5" /> : <Edit2 className="h-5 w-5" />}
                    </button>
                    <button
                      onClick={() => setSelectedReport(null)}
                      className="p-3 rounded-xl bg-muted/10 hover:bg-muted/20 text-foreground transition-all border border-border/30 shadow-lg"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <ReportFormField
                    label="Site Location"
                    value={selectedReport.location}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, location: v } : null)}
                  />
                  <ReportFormField
                    label="Supervisor Name"
                    value={selectedReport.supervisor + (selectedReport.badgeNumber ? ` • Badge #${selectedReport.badgeNumber}` : "")}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, supervisor: v.split(" • ")[0] } : null)}
                  />
                  <ReportFormField
                    label="Crew Count"
                    value={selectedReport.crewCount}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, crewCount: v } : null)}
                  />
                  <ReportFormField
                    label="Medical Fitness Status"
                    value={selectedReport.medicalStatus}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, medicalStatus: v } : null)}
                  />
                </div>

                <ReportFormField
                  label="Primary Hazards Identified"
                  value={selectedReport.primaryHazards.join(", ")}
                  isEditing={isEditing}
                  onChange={(v) => setSelectedReport(p => p ? { ...p, primaryHazards: v.split(", ") } : null)}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <ReportFormField
                    label="PPE Assigned"
                    value={selectedReport.ppeAssigned.join(", ")}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, ppeAssigned: v.split(", ") } : null)}
                  />
                  <ReportFormField
                    label="Evacuation Route"
                    value={selectedReport.evacuationRoute}
                    isEditing={isEditing}
                    onChange={(v) => setSelectedReport(p => p ? { ...p, evacuationRoute: v } : null)}
                  />
                </div>

                {/* Risk Assessment Matrix */}
                <div className="space-y-4">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">Risk Assessment Matrix</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {selectedReport.riskMatrix.map((risk, i) => (
                      <div key={i} className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all ${risk.level === 'HIGH' ? 'bg-red-500/5 border-red-500/30' :
                          risk.level === 'MED' ? 'bg-blue-500/5 border-blue-500/30' :
                            'bg-green-500/5 border-green-500/30'
                        }`}>
                        <span className={`text-xs font-black tracking-widest uppercase ${risk.level === 'HIGH' ? 'text-red-500' :
                            risk.level === 'MED' ? 'text-blue-400' :
                              'text-green-500'
                          }`}>{risk.level}</span>
                        <span className="text-[11px] font-bold text-foreground">{risk.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Confidence */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">AI Confidence Score</label>
                    <span className="text-xs font-bold text-primary italic">{(selectedReport.confidenceScore * 100).toFixed(0)}% confident</span>
                  </div>
                  <div className="h-2 w-full bg-muted/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedReport.confidenceScore * 100}%` }}
                      className="h-full bg-primary shadow-[0_0_20px_rgba(var(--primary-rgb),0.5)]"
                    />
                  </div>
                </div>

                {/* Voice Verification Signature */}
                <div className="pt-6 border-t border-dashed border-border/50">
                  <div className="glass-card p-6 bg-muted/5 flex flex-col items-center justify-center gap-4 text-center border-border/30">
                    <div className="h-10 w-10 rounded-full bg-success/20 flex items-center justify-center border border-success/30">
                      <CheckCircle2 className="h-6 w-6 text-success" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-foreground">Supervisor E-Signature (Voice-Verified)</h4>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Voice signature captured & verified • Print matched • Timestamp: {selectedReport.timestamp.split(" — ")[1]}</p>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex gap-4 pt-4">
                  {isEditing ? (
                    <button
                      onClick={handleSave}
                      className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-primary/20"
                    >
                      <Save className="h-5 w-5" />
                      Save Final Report
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          toast.success("Report filed successfully!");
                          setSelectedReport(null);
                        }}
                        className="flex-1 flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest text-xs py-4 rounded-2xl transition-all shadow-2xl shadow-primary/30"
                      >
                        <Send className="h-4 w-4" />
                        File Report
                      </button>
                      <button
                        onClick={() => setSelectedReport(null)}
                        className="flex-1 flex items-center justify-center gap-2 bg-muted/10 hover:bg-muted/20 text-foreground font-bold py-4 rounded-2xl transition-all border border-border/30"
                      >
                        Close Preview
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ReportFormField({ label, value, isEditing, onChange }: { label: string; value: string; isEditing: boolean; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground ml-1">{label}</label>
      <div className={`group glass-card transition-all duration-300 flex items-center gap-3 min-h-[52px] ${isEditing ? "bg-muted/10 border-primary/40 ring-1 ring-primary/20" : "bg-muted/5 border-border/30 shadow-sm"
        }`}>
        <div className="ml-4 h-2 w-2 rounded-full bg-success animate-pulse shrink-0" />
        {isEditing ? (
          <textarea
            autoFocus
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-[13px] font-medium text-foreground py-3 pr-4 resize-none min-h-[52px]"
          />
        ) : (
          <span className="text-[13px] font-semibold text-foreground py-3 pr-4">{value}</span>
        )}
      </div>
    </div>
  );
}
