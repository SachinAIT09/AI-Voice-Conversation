import { motion } from "framer-motion";

const categories = [
    { label: "Electrical", percentage: 72, color: "bg-red-500" },
    { label: "Height", percentage: 58, color: "bg-blue-500" },
    { label: "Chemical", percentage: 24, color: "bg-white/40" },
    { label: "Machinery", percentage: 45, color: "bg-white/40" },
    { label: "Weather", percentage: 38, color: "bg-white/40" },
];

export function RiskCharts() {
    return (
        <div className="glass-card overflow-hidden">
            <header className="px-6 py-4 border-b border-border/50">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Risk Categories Today</span>
            </header>
            <div className="p-6 space-y-6">
                {categories.map((cat, i) => (
                    <div key={cat.label} className="space-y-1.5">
                        <div className="flex justify-between items-end">
                            <span className="text-[11px] font-medium text-muted-foreground tracking-wide uppercase">{cat.label}</span>
                            <span className="text-[11px] font-bold text-foreground/80">{cat.percentage}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-muted/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${cat.percentage}%` }}
                                transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                                className={`h-full rounded-full shadow-lg ${cat.color}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
