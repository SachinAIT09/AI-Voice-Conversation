import { Phone, FileCheck, ShieldAlert, CheckSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

const activities = [
    { id: 1, icon: Phone, title: "New call — Hannah Torres", subtitle: "2 min ago • Central Hub", iconColor: "text-blue-400", bgColor: "bg-blue-400/10" },
    { id: 2, icon: FileCheck, title: "Form submitted — Leon Cartier", subtitle: "14 min ago • South Depot", iconColor: "text-green-400", bgColor: "bg-green-400/10" },
    { id: 3, icon: ShieldAlert, title: "High risk flagged — Mike Darren", subtitle: "32 min ago • Eastfield", iconColor: "text-red-500", bgColor: "bg-red-400/10" },
    { id: 4, icon: CheckSquare, title: "Form approved — Priya Mehta", subtitle: "1h ago • West Tower", iconColor: "text-green-400", bgColor: "bg-green-400/10" },
];

export function ActivityFeed() {
    const navigate = useNavigate();
    return (
        <div className="glass-card overflow-hidden h-full">
            <header className="px-6 py-4 border-b border-border/50">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Live Activity</span>
            </header>
            <div className="p-4 space-y-4">
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        onClick={() => {
                            const name = activity.title.split(" — ")[1] || "";
                            if (activity.title.includes("New call")) {
                                navigate("/voice-health-check", { state: { supervisor: name } });
                            } else {
                                navigate("/health-reports", { state: { supervisor: name } });
                            }
                        }}
                        className="flex gap-4 p-3 rounded-lg hover:bg-muted/10 transition-colors group cursor-pointer"
                    >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 shadow-lg ${activity.bgColor}`}>
                            <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                            <h4 className="text-[13px] font-bold text-foreground/90 group-hover:text-primary transition-colors truncate leading-tight mb-0.5">
                                {activity.title}
                            </h4>
                            <p className="text-[11px] text-muted-foreground truncate">{activity.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
