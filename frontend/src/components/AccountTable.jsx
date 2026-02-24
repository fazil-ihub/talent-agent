import { ExternalLink, Linkedin, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function AccountTable({ accounts }) {
    const [showAll, setShowAll] = useState(false);
    const [expandedSectors, setExpandedSectors] = useState({});

    // Helper to group by a key
    const groupBy = (array, key) => {
        return array.reduce((result, currentValue) => {
            (result[currentValue[key]] = result[currentValue[key]] || []).push(currentValue);
            return result;
        }, {});
    };

    // Toggle sector accordion
    const toggleSector = (sector) => {
        setExpandedSectors(prev => ({
            ...prev,
            [sector]: !prev[sector]
        }));
    };

    // Group by Sector first
    const accountsBySector = groupBy(accounts, 'sector');

    // Priority Order for sorting
    const getPriorityRank = (p) => {
        if (!p) return 4;
        if (p.toUpperCase().includes("TOP")) return 1;
        if (p.toUpperCase().includes("MID")) return 2;
        if (p.toUpperCase().includes("LOW")) return 3;
        return 4;
    };

    // Determine how many to show
    const displayLimit = 10;
    const shouldShowButton = accounts.length > displayLimit;
    const displayAccounts = showAll ? accounts : accounts.slice(0, displayLimit);
    const displayAccountsBySector = groupBy(displayAccounts, 'sector');

    // Auto-expand first sector
    if (Object.keys(expandedSectors).length === 0 && Object.keys(displayAccountsBySector).length > 0) {
        const firstSector = Object.keys(displayAccountsBySector)[0];
        expandedSectors[firstSector] = true;
    }

    return (
        <div className="space-y-4">
            {Object.entries(displayAccountsBySector).map(([sector, sectorAccounts]) => {
                const isExpanded = expandedSectors[sector];

                // Within each sector, group by Priority
                const accountsByPriority = groupBy(sectorAccounts, 'priority');

                // Sort priorities
                const sortedPriorities = Object.keys(accountsByPriority).sort((a, b) =>
                    getPriorityRank(a) - getPriorityRank(b)
                );

                return (
                    <div key={sector} className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]">
                        {/* Sector Header - Accordion Toggle */}
                        <button
                            onClick={() => toggleSector(sector)}
                            className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/[0.08] transition-colors border-b border-white/10"
                        >
                            <div className="flex items-center gap-3">
                                <h2 className="text-lg font-bold text-white tracking-wide uppercase">
                                    SECTOR: <span className="text-indigo-400">{sector}</span>
                                </h2>
                                <span className="text-xs font-bold text-slate-500 bg-white/10 px-2 py-1 rounded-full">
                                    {sectorAccounts.length} companies
                                </span>
                            </div>
                            {isExpanded ? (
                                <ChevronUp className="w-5 h-5 text-indigo-400" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400" />
                            )}
                        </button>

                        {/* Sector Content - Collapsible */}
                        {isExpanded && (
                            <div className="p-6 space-y-6">
                                {sortedPriorities.map((priority) => (
                                    <div key={priority} className="space-y-3">
                                        {/* Priority Header */}
                                        <h3 className={`text-sm font-bold uppercase tracking-widest ${getPriorityRank(priority) === 1 ? 'text-emerald-400' :
                                            getPriorityRank(priority) === 2 ? 'text-yellow-400' : 'text-slate-400'
                                            }`}>
                                            {priority}
                                        </h3>

                                        {/* Table Structure */}
                                        <div className="overflow-x-auto rounded-lg border border-white/5 bg-white/[0.02]">
                                            <table className="w-full text-left border-collapse">
                                                <thead>
                                                    <tr className="bg-white/5 text-xs text-slate-400 uppercase tracking-wider border-b border-white/5">
                                                        <th className="p-3 font-medium">Company</th>
                                                        <th className="p-3 font-medium">Score</th>
                                                        <th className="p-3 font-medium">Links</th>
                                                        <th className="p-3 font-medium w-1/3">Reason</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-white/5">
                                                    {accountsByPriority[priority].map((a, i) => (
                                                        <tr key={i} className="hover:bg-white/5 transition-colors">
                                                            <td className="p-3 text-sm text-white font-semibold">
                                                                {a.company}
                                                            </td>
                                                            <td className="p-3">
                                                                <div className="flex flex-col gap-1">
                                                                    <span className={`font-bold text-sm ${a.score >= 80 ? 'text-emerald-400' : a.score >= 60 ? 'text-yellow-400' : 'text-slate-400'}`}>
                                                                        {a.score}
                                                                    </span>
                                                                    {a.score_reason && (
                                                                        <span className="text-[10px] text-slate-500 italic">
                                                                            {a.score_reason}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </td>

                                                            <td className="p-3 text-xs">
                                                                <div className="flex gap-2">
                                                                    {a.website && (
                                                                        <a href={a.website} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300" title="Website">
                                                                            <ExternalLink size={14} />
                                                                        </a>
                                                                    )}
                                                                    {a.linkedin && (
                                                                        <a href={a.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300" title="LinkedIn">
                                                                            <Linkedin size={14} />
                                                                        </a>
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="p-3 text-xs text-slate-400 italic leading-relaxed">
                                                                {a.reason || a.fit_reason}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Show More Button */}
            {shouldShowButton && !showAll && (
                <div className="flex justify-center pt-6">
                    <button
                        onClick={() => setShowAll(true)}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-900/40 flex items-center gap-2 group"
                    >
                        Show More Companies ({accounts.length - displayLimit} remaining)
                        <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </button>
                </div>
            )}

            {/* Fallback if no groups (e.g., initial or error state) */}
            {Object.keys(displayAccountsBySector).length === 0 && (
                <div className="text-center text-slate-500 py-8">
                    No target segments generated.
                </div>
            )}
        </div>
    );
}
