import { Check, Clock, AlertTriangle } from "lucide-react";

const reports = [
    { id: 1, supervisor: "Mike Darren", site: "Eastfield Substation", type: "Electrical Maint.", risk: "HIGH", time: "06:44", status: "Flagged" },
    { id: 2, supervisor: "Sarah Okonkwo", site: "Northgate Pipeline", type: "Pipe Inspection", risk: "MED", time: "07:12", status: "Pending" },
    { id: 3, supervisor: "James Reilly", site: "Riverside Plant", type: "Civil Works", risk: "LOW", time: "07:30", status: "Clear" },
    { id: 4, supervisor: "Priya Mehta", site: "West Tower Site", type: "Scaffolding", risk: "MED", time: "07:55", status: "Clear" },
    { id: 5, supervisor: "Leon Cartier", site: "South Depot", type: "Logistics / Crane", risk: "HIGH", time: "08:10", status: "Flagged" },
    { id: 6, supervisor: "Hannah Torres", site: "Central Hub", type: "General Safety", risk: "LOW", time: "08:22", status: "Clear" },
];

import { useNavigate } from "react-router-dom";

export function ReportsTable() {
    const navigate = useNavigate();
    return (
        <div className="glass-card overflow-hidden">
            <header className="px-6 py-4 border-b border-border/50 flex items-center justify-between">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Submitted Reports</span>
                <span className="text-[10px] font-bold text-primary tracking-widest uppercase">24 Total</span>
            </header>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-border/50">
                            <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Supervisor / Site</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Job Type</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">Risk</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-center">Time</th>
                            <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {reports.map((report) => (
                            <tr
                                key={report.id}
                                onClick={() => navigate("/health-reports", { state: { supervisor: report.supervisor } })}
                                className="hover:bg-muted/5 transition-colors group cursor-pointer"
                            >
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-foreground/90 text-sm group-hover:text-primary transition-colors">{report.supervisor}</div>
                                    <div className="text-[11px] text-muted-foreground">{report.site}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-muted-foreground">{report.type}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`text-[10px] font-bold tracking-widest ${report.risk === 'HIGH' ? 'text-red-500' : report.risk === 'MED' ? 'text-blue-400' : 'text-green-500'
                                        }`}>
                                        {report.risk}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center text-[11px] text-muted-foreground">{report.time}</td>
                                <td className="px-6 py-4 text-right">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-muted/10 border border-border/50 group-hover:border-primary/30 transition-all">
                                        {report.status === 'Flagged' && <AlertTriangle className="w-3 h-3 text-red-500" />}
                                        {report.status === 'Pending' && <Clock className="w-3 h-3 text-yellow-500" />}
                                        {report.status === 'Clear' && <Check className="w-3 h-3 text-green-500" />}
                                        <span className={
                                            report.status === 'Flagged' ? 'text-red-400' :
                                                report.status === 'Pending' ? 'text-yellow-400' : 'text-green-400'
                                        }>{report.status}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
