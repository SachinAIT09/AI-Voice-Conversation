import { useState, useEffect, useRef, useCallback } from "react";
import { Phone, Mic, Radio, Zap, CheckCircle2, Bot, Edit2, Save, Send, RotateCcw, ArrowRight, User, Wrench, Users, MapPin, ChevronLeft, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useNavigate, useLocation } from "react-router-dom";

const MOCK_ACTIVE_CALLS = [
  {
    id: "CALL-101",
    supervisor: "Hannah Torres",
    location: "Central Hub",
    startTime: "11:08:14 PM",
    duration: "03:45",
    status: "In Progress",
    visibleCount: 3,
    transcript: [
      { speaker: "AI", text: "Welcome back, Hannah. What is today's job?", isAI: true },
      { speaker: "Hannah", text: "Hey, we're here at Central Hub for a general safety audit.", isAI: false },
      { speaker: "AI", text: "Got it. Who is with you today?", isAI: true },
      { speaker: "Hannah", text: "I've got Steve with me.", isAI: false },
      { speaker: "AI", text: "Any safety concerns to report?", isAI: true },
      { speaker: "Hannah", text: "No, all clear. We've done our safety briefing.", isAI: false },
    ],
    extractedData: [
      { icon: User, label: "Supervisor", value: "Hannah Torres" },
      { icon: Wrench, label: "Job Type", value: "Safety Audit" },
      { icon: MapPin, label: "Location", value: "Central Hub" },
      { icon: Users, label: "Crew Members", value: "Hannah, Steve" },
    ]
  },
  {
    id: "CALL-102",
    supervisor: "Mike Darren",
    location: "Eastfield Substation",
    startTime: "11:12:05 PM",
    duration: "01:20",
    status: "In Progress",
    visibleCount: 1,
    transcript: [
      { speaker: "AI", text: "Hello Mike, checking in for Eastfield.", isAI: true },
      { speaker: "Mike", text: "We're doing electrical maintenance on the primary relays.", isAI: false },
      { speaker: "AI", text: "Confirmed. Any hazards identified?", isAI: true },
    ],
    extractedData: [
      { icon: User, label: "Supervisor", value: "Mike Darren" },
      { icon: Wrench, label: "Job Type", value: "Electrical Maint." },
      { icon: MapPin, label: "Location", value: "Eastfield" },
    ]
  }
];

export default function VoiceHealthCheck() {
  const [activeCalls, setActiveCalls] = useState(MOCK_ACTIVE_CALLS);
  const [selectedCallId, setSelectedCallId] = useState(MOCK_ACTIVE_CALLS[0].id);
  const [step, setStep] = useState(1); // Default to Monitoring view
  const [elapsed, setElapsed] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    supervisor: "Hannah Torres",
    location: "Central Hub",
    jobDescription: "Safety Audit",
    crewMembers: "Hannah, Steve",
    safetyConfirmed: true
  });

  const location = useLocation();
  const navigate = useNavigate();
  const selectedCall = activeCalls.find(c => c.id === selectedCallId) || activeCalls[0];

  useEffect(() => {
    const state = location.state as { supervisor?: string };
    if (state?.supervisor) {
      const call = activeCalls.find(c => c.supervisor === state.supervisor);
      if (call) {
        setSelectedCallId(call.id);
      }
    }
  }, [location.state, activeCalls]);

  // Live Simulation: Increment visibleCount for active calls
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCalls(prev => prev.map(call => {
        if (call.status === "In Progress" && call.visibleCount < call.transcript.length) {
          return { ...call, visibleCount: call.visibleCount + 1 };
        }
        return call;
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);


  const handleSubmit = useCallback(() => {
    setSubmitted(true);
    toast.success("Health & Safety Report submitted successfully!", {
      description: "Report has been filed and sent to compliance.",
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-foreground">Live Calls</h1>
          <div className="flex items-center gap-1.5 bg-[#FF5F38] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg shadow-[#FF5F38]/20">
            <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            2 Active
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="monitoring"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start"
          >
            {/* Call List (Sidebar) */}
            <div className="lg:col-span-1 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-[10px] font-bold text-success uppercase tracking-wider">{activeCalls.length} Active Calls</span>
              </div>
              <div className="space-y-3">
                {activeCalls.map(call => (
                  <div
                    key={call.id}
                    onClick={() => setSelectedCallId(call.id)}
                    className={`glass-card p-4 cursor-pointer transition-all duration-200 hover:bg-muted/10 ${selectedCallId === call.id ? "ring-2 ring-primary bg-primary/[0.03] border-primary/50" : "opacity-80 border-border/40"}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-foreground">{call.supervisor}</p>
                      <span className="text-[9px] font-mono text-muted-foreground">{call.startTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-[10px] text-muted-foreground">{call.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="h-1 w-1 rounded-full bg-success translate-y-[1px]" />
                        <span className="text-[9px] text-success font-medium uppercase tracking-tighter">Live</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Monitoring Panel */}
            <div className="lg:col-span-3 space-y-6">
              <div className="glass-card p-6 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <div className="flex items-center gap-4 text-sm font-mono text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Duration: 00:{selectedCall.duration}
                    </span>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary animate-pulse">
                      <Bot className="h-3 w-3" />
                      Detecting...
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-2">
                  <div className="h-10 w-10 rounded-xl bg-success/20 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">In Progress</h2>
                    <p className="text-xs text-muted-foreground">Monitoring: {selectedCall.supervisor} @ {selectedCall.location}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-card p-4 bg-muted/5 flex items-center gap-3">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-none mb-1">Started At</p>
                      <p className="text-sm font-bold text-foreground leading-none">{selectedCall.startTime}</p>
                    </div>
                  </div>
                  <div className="glass-card p-4 bg-muted/5 flex items-center gap-3">
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-none mb-1">System Type</p>
                      <p className="text-sm font-bold text-foreground leading-none">PowerConnect AI</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Processing Call</h3>
                    </div>
                  </div>

                  <div className="glass-card p-4 bg-muted/[0.02] border-dashed border-border/50 min-h-[300px] flex flex-col">
                    <div className="flex items-center gap-2 mb-4 border-b border-border/20 pb-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Live Transcription</span>
                    </div>

                    <div className="space-y-4 flex-1">
                      <AnimatePresence initial={false}>
                        {selectedCall.transcript.slice(0, selectedCall.visibleCount).map((msg, i) => (
                          <motion.div
                            key={`${selectedCall.id}-msg-${i}`}
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className={`flex gap-3 ${msg.isAI ? "" : "flex-row-reverse text-right"}`}
                          >
                            <div className={`p-3 rounded-2xl text-xs max-w-[80%] ${msg.isAI ? "bg-muted/30 text-foreground border border-border/20" : "bg-primary/10 text-foreground"}`}>
                              <p className="text-[9px] text-muted-foreground font-bold uppercase mb-1 opacity-70">{msg.isAI ? "AI Assistant" : selectedCall.supervisor}</p>
                              {msg.text}
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {selectedCall.visibleCount < selectedCall.transcript.length && (
                        <div className="flex items-center gap-2 p-3 text-xs text-muted-foreground italic">
                          <div className="h-4 w-4 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                          AI is listening...
                        </div>
                      )}
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/20 flex justify-end">
                      <button
                        onClick={() => {
                          setFormData({
                            supervisor: selectedCall.supervisor,
                            location: selectedCall.location,
                            jobDescription: selectedCall.extractedData[1]?.value || "Manual Audit",
                            crewMembers: selectedCall.extractedData[3]?.value || selectedCall.supervisor,
                            safetyConfirmed: true
                          });
                          setStep(3);
                        }}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Call Finished — Submit Report
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-border/20 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      <h3 className="text-xs font-bold text-foreground uppercase tracking-widest">Live Compliance Form</h3>
                    </div>
                    <div className="flex items-center gap-2 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold text-primary">
                      AI GENERATING...
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AnimatePresence initial={false}>
                      {selectedCall.extractedData.slice(0, Math.ceil(selectedCall.visibleCount / 1.5)).map((data, i) => (
                        <motion.div
                          key={`${selectedCall.id}-form-data-${i}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="glass-card px-4 py-3 bg-primary/[0.02] border-l-2 border-l-primary/40"
                        >
                          <label className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold mb-1 block">{data.label}</label>
                          <div className="flex items-center gap-3">
                            <data.icon className="h-3.5 w-3.5 text-primary opacity-70" />
                            <p className="text-sm font-medium text-foreground">{data.value}</p>
                            <CheckCircle2 className="h-3 w-3 text-success ml-auto" />
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {Math.ceil(selectedCall.visibleCount / 1.5) < selectedCall.extractedData.length && (
                      <div className="glass-card px-4 py-3 bg-muted/5 border-dashed border-border/40 flex items-center justify-center gap-3">
                        <div className="h-3 w-3 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                        <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest animate-pulse">Extracting Next Field...</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 3 — Final Report Form (Same as before but linked to selected call) */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Back to Monitoring
            </button>

            <div className="glass-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Final Health & Safety Report</h2>
                <div className="flex items-center gap-2">
                  {!submitted && (
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/30 hover:bg-muted/50 text-xs font-medium text-foreground transition-colors border border-border/30"
                    >
                      {isEditing ? <><Save className="h-4 w-4" /> Save Changes</> : <><Edit2 className="h-4 w-4" /> Edit Fields</>}
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <EditFormField label="Supervisor Name" value={formData.supervisor} isEditing={isEditing} onChange={(v) => setFormData(p => ({ ...p, supervisor: v }))} />
                  <EditFormField label="Location" value={formData.location} isEditing={isEditing} onChange={(v) => setFormData(p => ({ ...p, location: v }))} />
                  <EditFormField label="Job Description" value={formData.jobDescription} isEditing={isEditing} onChange={(v) => setFormData(p => ({ ...p, jobDescription: v }))} />
                </div>
                <div className="space-y-4">
                  <EditFormField label="Crew Members" value={formData.crewMembers} isEditing={isEditing} onChange={(v) => setFormData(p => ({ ...p, crewMembers: v }))} />
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Safety Confirmation</label>
                    <div className={`glass-card px-4 py-3 flex items-center justify-between border-l-4 ${formData.safetyConfirmed ? "border-l-success bg-success/5" : "border-l-warning bg-warning/5"}`}>
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className={`h-5 w-5 ${formData.safetyConfirmed ? "text-success" : "text-muted-foreground"}`} />
                        <span className="text-sm font-medium text-foreground">Safety protocols confirmed by AI</span>
                      </div>
                      {isEditing && (
                        <button onClick={() => setFormData(p => ({ ...p, safetyConfirmed: !p.safetyConfirmed }))} className="h-5 w-5 rounded bg-primary/20 border border-primary/30 flex items-center justify-center">
                          {formData.safetyConfirmed && <CheckCircle2 className="h-3 w-3 text-primary" />}
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="pt-2">
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Signed By</p>
                    <div className="glass-card px-3 py-2 bg-muted/5 flex items-center gap-3 font-mono italic">
                      <Bot className="h-4 w-4 text-primary" />
                      <span className="text-xs">{formData.supervisor} (AI Verified)</span>
                    </div>
                  </div>
                </div>
              </div>

              {!submitted ? (
                <button
                  onClick={handleSubmit}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Submit Official Report
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="glass-card p-4 bg-success/10 border border-success/30 flex items-center justify-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <span className="text-sm font-bold text-success">Compliance Record Filed Successfully</span>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={() => { setStep(1); setSubmitted(false); }} className="flex-1 glass-card py-3 font-semibold hover:bg-muted/10 transition-colors">Monitor More Calls</button>
                    <button onClick={() => navigate("/compliance")} className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold shadow-lg shadow-primary/20">Go to Compliance</button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EditFormField({ label, value, isEditing, onChange }: { label: string; value: string; isEditing: boolean; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">{label}</label>
      <div className={`glass-card transition-all ${isEditing ? "px-3 py-2 ring-1 ring-primary/50" : "px-4 py-3 bg-muted/5"}`}>
        {isEditing ? (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm text-foreground"
          />
        ) : (
          <span className="text-sm text-foreground font-medium">{value}</span>
        )}
      </div>
    </div>
  );
}
