import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, Download, Plus, Zap, ArrowUpRight, ClipboardCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { ReportsTable } from "@/components/dashboard/ReportsTable";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { RiskCharts } from "@/components/dashboard/RiskCharts";
import { useState } from "react";
import { CheckCircle2, X, Send, User, MapPin, Wrench, ShieldCheck, ChevronRight, ChevronLeft } from "lucide-react";

function ManualReportModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    supervisor: "",
    location: "",
    jobDescription: "",
    crewMembers: "",
    safetyConfirmed: false
  });

  if (!isOpen) return null;

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);
  const handleSubmit = () => {
    // Simulate submission
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 bg-primary text-white px-6 py-3 rounded-xl shadow-2xl z-[100] animate-in fade-in slide-in-from-bottom-4';
    toast.innerText = 'Manual report collected successfully!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
    onClose();
    setStep(1);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-lg glass-card overflow-hidden shadow-2xl"
      >
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-border/30 pb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Wrench className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">Field Data Collection</h2>
                <p className="text-xs text-muted-foreground">Step {step} of 3</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted/30 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="min-h-[240px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Supervisor Name</label>
                    <div className="glass-card px-4 py-3 flex items-center gap-3 bg-muted/5">
                      <User className="h-4 w-4 text-primary/50" />
                      <input
                        className="bg-transparent border-none outline-none text-sm w-full"
                        placeholder="Who is heading the job?"
                        value={formData.supervisor}
                        onChange={e => setFormData({ ...formData, supervisor: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Location / Site</label>
                    <div className="glass-card px-4 py-3 flex items-center gap-3 bg-muted/5">
                      <MapPin className="h-4 w-4 text-primary/50" />
                      <input
                        className="bg-transparent border-none outline-none text-sm w-full"
                        placeholder="Where is the site?"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Job Description</label>
                    <textarea
                      className="glass-card px-4 py-3 bg-muted/5 border-none outline-none text-sm w-full min-h-[100px] resize-none"
                      placeholder="Describe the maintenance/work..."
                      value={formData.jobDescription}
                      onChange={e => setFormData({ ...formData, jobDescription: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Crew Members</label>
                    <input
                      className="glass-card px-4 py-3 bg-muted/5 border-none outline-none text-sm w-full"
                      placeholder="e.g. John, Sarah, George"
                      value={formData.crewMembers}
                      onChange={e => setFormData({ ...formData, crewMembers: e.target.value })}
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-4 border-l-4 border-l-primary bg-primary/5 space-y-3">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-primary" />
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">Safety Verification</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Please confirm that all site safety protocols have been briefed and verified with the crew members listed.</p>
                    <button
                      onClick={() => setFormData({ ...formData, safetyConfirmed: !formData.safetyConfirmed })}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${formData.safetyConfirmed ? "border-success bg-success/10 text-success" : "border-border/50 bg-muted/5 text-muted-foreground"}`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest">Protocol Confirmed</span>
                      {formData.safetyConfirmed && <CheckCircle2 className="h-4 w-4" />}
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-dashed border-border/50 text-center">
                    <p className="text-[11px] text-muted-foreground">By submitting, you certify this manual collection as official record.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-3 pt-4 border-t border-border/30">
            {step > 1 && (
              <button
                onClick={handlePrev}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border/30 text-sm font-bold text-foreground hover:bg-muted/30 transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={handleNext}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                Next Step
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!formData.safetyConfirmed || !formData.supervisor}
                className="flex-1 flex items-center justify-center gap-2 bg-success text-white py-3 rounded-xl font-bold shadow-lg shadow-success/20 hover:bg-success/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                Submit Report
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="space-y-8 pb-10">
      <ManualReportModal isOpen={isManualModalOpen} onClose={() => setIsManualModalOpen(false)} />
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            <span className="text-primary">Dashboard</span>
          </h1>
          <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <span>{today}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span>Real-time</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/30" />
            <span>All Sites</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-primary/10 transition-colors">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={() => setIsManualModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            New Report
          </button>
        </div>
      </header>

      {/* Top Stats Row */}
      <StatsGrid />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Reports & Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <ReportsTable />

          {/* Redesigned Quick Actions as Bold Action Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-border/30 pb-4">
              <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                <Zap className="h-3 w-3 text-primary" />
                Quick Access Hub
              </h2>
              <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">Frequently Used</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/voice-health-check" className="group relative overflow-hidden glass-card p-5 hover:bg-primary/10 border-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <span className="text-sm font-black text-foreground group-hover:text-primary transition-colors">Check Live Calls</span>
                  <p className="text-[10px] text-muted-foreground line-clamp-1">Monitor real-time field safety</p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-3 w-3 text-primary" />
                </div>
              </Link>

              <Link to="/compliance" className="group relative overflow-hidden glass-card p-5 hover:bg-blue-500/10 border-blue-500/10 hover:border-blue-500/30 transition-all duration-300 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                  <BarChart3 className="h-5 w-5 text-blue-400" />
                </div>
                <div className="space-y-1">
                  <span className="text-sm font-black text-foreground group-hover:text-blue-400 transition-colors">Compliance Hub</span>
                  <p className="text-[10px] text-muted-foreground line-clamp-1">Safety & regulatory metrics</p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-3 w-3 text-blue-400" />
                </div>
              </Link>

              <Link to="/health-reports" className="group relative overflow-hidden glass-card p-5 hover:bg-success/10 border-success/10 hover:border-success/30 transition-all duration-300 flex flex-col gap-4">
                <div className="h-10 w-10 rounded-xl bg-success/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                  <ClipboardCheck className="h-5 w-5 text-success" />
                </div>
                <div className="space-y-1">
                  <span className="text-sm font-black text-foreground group-hover:text-success transition-colors">Latest Reports</span>
                  <p className="text-[10px] text-muted-foreground line-clamp-1">Review verified field data</p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="h-3 w-3 text-success" />
                </div>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Risks & Activity */}
        <div className="space-y-6">
          {/* Risk Report moved to Above */}
          <RiskCharts />

          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
