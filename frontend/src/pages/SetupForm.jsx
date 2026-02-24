import { useState } from "react";
import { generateAgent } from "../api";
import { Rocket, Globe, Briefcase, MapPin, MessageSquare, Target } from "lucide-react";

export default function SetupForm({ onResult }) {
    const [form, setForm] = useState({
        website_url: "",
        product_name: "",
        description: "",
        problem_statement: "", // Added
        campaign_goal: "Lead generation", // Default
        geography: ""
    });
    const [loading, setLoading] = useState(false);

    const submit = async () => {
        setLoading(true);
        try {
            const result = await generateAgent(form);
            onResult(result);
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setLoading(false);
        }
    };

    const campaignGoals = [
        "Brand awareness",
        "Website visits",
        "Lead generation",
        "Engagement"
    ];

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-black">
            <div className="w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 mb-4 shadow-lg shadow-indigo-500/20">
                        <Target className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-slate-400 mb-2">
                        Campaign Research Agent
                    </h1>
                    <p className="text-slate-400">Generate LinkedIn-ready audience and strategy with minimal inputs.</p>
                </div>

                <div className="space-y-5">

                    {/* Website URL (Optional) */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Globe className="w-4 h-4" /> Website URL (Optional)
                        </label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all hover:bg-white/10"
                            placeholder="https://example.com"
                            value={form.website_url}
                            onChange={(e) => setForm({ ...form, website_url: e.target.value })}
                        />
                    </div>

                    {/* Product / Service Name */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Briefcase className="w-4 h-4" /> Product / Service Name
                        </label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all hover:bg-white/10"
                            placeholder="e.g. Acme Analytics or HR Consult Pro"
                            value={form.product_name}
                            onChange={(e) => setForm({ ...form, product_name: e.target.value })}
                        />
                    </div>

                    {/* Geography */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <MapPin className="w-4 h-4" /> Target Geography
                        </label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all hover:bg-white/10"
                            placeholder="e.g. North America, UK, India"
                            value={form.geography}
                            onChange={(e) => setForm({ ...form, geography: e.target.value })}
                        />
                    </div>

                    {/* Campaign Goal */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Target className="w-4 h-4" /> Campaign Goal
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {campaignGoals.map(goal => (
                                <button
                                    key={goal}
                                    onClick={() => setForm({ ...form, campaign_goal: goal })}
                                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left border ${form.campaign_goal === goal
                                        ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-900/20"
                                        : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                                        }`}
                                >
                                    {goal}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" /> Short Description (2-3 lines)
                        </label>
                        <textarea
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all hover:bg-white/10 min-h-[80px] resize-none"
                            placeholder="Briefly describe what you offer..."
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                    </div>

                    {/* Problem Statement */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                            <Briefcase className="w-4 h-4" /> Problem Statement (Who suffers and why)
                        </label>
                        <textarea
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all hover:bg-white/10 min-h-[80px] resize-none"
                            placeholder="e.g. CMOs struggle to prove ROI from organic content..."
                            value={form.problem_statement}
                            onChange={(e) => setForm({ ...form, problem_statement: e.target.value })}
                        />
                    </div>

                    <button
                        onClick={submit}
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-4 rounded-xl shadow-xl shadow-indigo-900/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group mt-6 font-bold tracking-wide"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Generate Campaign Strategy
                                <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
