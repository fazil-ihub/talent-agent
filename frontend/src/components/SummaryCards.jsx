import { Award, Zap, PieChart } from "lucide-react";

export default function SummaryCards({ summary }) {
  const cards = [
    {
      title: "Top Persona",
      value: summary.best_persona,
      icon: <Award className="w-6 h-6 text-yellow-500" />,
      color: "from-yellow-500/10 to-transparent",
      borderColor: "border-yellow-500/20"
    },
    {
      title: "Confidence Score",
      value: `${summary.confidence_score}%`,
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      color: "from-blue-500/10 to-transparent",
      borderColor: "border-blue-500/20"
    },
    {
      title: "Market Segment",
      value: summary.top_segment,
      icon: <PieChart className="w-6 h-6 text-green-500" />,
      color: "from-green-500/10 to-transparent",
      borderColor: "border-green-500/20"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`bg-gradient-to-br ${card.color} border ${card.borderColor} backdrop-blur-md rounded-2xl p-6 transition-transform hover:scale-[1.02] duration-300`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">{card.title}</span>
            {card.icon}
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{card.value}</div>
        </div>
      ))}
    </div>
  );
}
