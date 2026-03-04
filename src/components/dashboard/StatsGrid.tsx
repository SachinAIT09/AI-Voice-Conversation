import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

interface StatCardProps {
    label: string;
    value: string;
    subtitle?: string;
    color: string;
    trend?: string;
}

function StatCard({ label, value, subtitle, color, trend }: StatCardProps) {
    const colorMap: Record<string, string> = {
        white: "text-white",
        green: "text-[#10B981]",
        yellow: "text-[#F59E0B]",
        red: "text-[#EF4444]",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 backdrop-blur-sm"
        >
            <header className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</span>
            </header>
            <div className="space-y-1">
                <h3 className={`text-4xl font-bold ${colorMap[color] || "text-foreground"}`}>{value}</h3>
                {trend && (
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <ArrowUp className="w-3 h-3 text-muted-foreground/60" />
                        {trend}
                    </p>
                )}
                {subtitle && <p className="text-[11px] text-muted-foreground">{subtitle}</p>}
            </div>
        </motion.div>
    );
}

export function StatsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
                label="Forms Completed Today"
                value="24"
                trend="4 since yesterday"
                color="white"
            />
            <StatCard
                label="All Clear"
                value="19"
                subtitle="79% of submissions"
                color="green"
            />
            <StatCard
                label="Pending Review"
                value="3"
                subtitle="Requires supervisor sign-off"
                color="yellow"
            />
            <StatCard
                label="Flagged / High Risk"
                value="2"
                subtitle="Immediate action required"
                color="red"
            />
        </div>
    );
}
