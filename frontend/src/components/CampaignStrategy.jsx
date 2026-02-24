import { Megaphone, MessageCircle, Send, Zap } from "lucide-react";

export default function CampaignStrategy({ strategy }) {
    if (!strategy) return null;

    const steps = [
        {
            label: "Primary Channel",
            value: strategy.channel,
            icon: <Send className="w-5 h-5 text-indigo-400" />,
            bg: "bg-indigo-500/10",
            border: "border-indigo-500/20"
        },
        {
            label: "Core Message",
            value: strategy.message,
            icon: <MessageCircle className="w-5 h-5 text-purple-400" />,
            bg: "bg-purple-500/10",
            border: "border-purple-500/20"
        },
        {
            label: "Outreach Tactic",
            value: strategy.tactic,
            icon: <Zap className="w-5 h-5 text-amber-400" />,
            bg: "bg-amber-500/10",
            border: "border-amber-500/20"
        }
    ];

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm mt-8">
            <div className="flex items-center gap-3 mb-8">
                <Megaphone className="text-indigo-400" />
                <h2 className="text-xl font-semibold text-white">Targeted Campaign Strategy</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {steps.map((step, i) => (
                    <div key={i} className={`p-5 rounded-xl border ${step.border} ${step.bg} shadow-lg shadow-black/20`}>
                        <div className="flex items-center gap-3 mb-3">
                            {step.icon}
                            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{step.label}</span>
                        </div>
                        <p className="text-white font-medium leading-relaxed">
                            {step.value}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
