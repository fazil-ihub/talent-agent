import AccountTable from "../components/AccountTable";
import FullReport from "../components/FullReport";
import { LayoutDashboard, Users, Target, BarChart3, RefreshCw, Layers, ArrowLeft } from "lucide-react";

export default function Dashboard({ data, onReset }) {
    return (
        <div className="min-h-screen bg-slate-950 p-8 text-slate-200">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3 tracking-tight">
                            <Layers className="text-indigo-500 w-8 h-8" />
                            Intelligence Dashboard
                        </h1>
                        <p className="text-slate-400 mt-1 max-w-xl">
                            Advanced ICP analysis and organization-specific outreach hooks based on your problem statement.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onReset}
                            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors text-slate-300 font-medium"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Setup
                        </button>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-indigo-600 hover:bg-indigo-500 border border-indigo-500/50 rounded-xl px-4 py-2 flex items-center gap-2 transition-colors text-white font-medium shadow-lg shadow-indigo-900/30"
                        >
                            <RefreshCw className="w-4 h-4" />
                            New Analysis
                        </button>
                        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-2 hidden sm:flex items-center gap-2 shadow-lg shadow-indigo-500/5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-sm text-indigo-300 font-bold uppercase tracking-wider">AI Live</span>
                        </div>
                    </div>
                </header>

                {/* Full AI Report */}
                {data.full_report && (
                    <FullReport report={data.full_report} />
                )}

                {/* Targeted Segments Section (Formerly Accounts) */}
                <section className="space-y-6 pt-8 border-t border-white/10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500/10 rounded-lg">
                                <Target className="text-emerald-400 w-5 h-5" />
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-wide">Target Company Segments</h2>
                        </div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                            {data.accounts.length} Mid-Tier Companies
                        </span>
                    </div>

                    <AccountTable accounts={data.accounts} />
                </section>
            </div>
        </div>
    );
}
