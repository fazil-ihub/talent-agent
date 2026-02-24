import { FileText, Target, MessageSquare, Layers, TrendingUp, MapPin, Briefcase, Info } from "lucide-react";

export default function FullReport({ report }) {
    if (!report) return null;

    return (
        <div className="space-y-8">
            {/* Campaign Summary */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <FileText className="text-indigo-400 w-6 h-6" />
                    <h2 className="text-2xl font-bold text-white">Campaign Executive Summary</h2>
                </div>
                <div className="text-slate-300 leading-relaxed text-base space-y-3">
                    {typeof report.campaign_summary === 'string' ? (
                        <p>{report.campaign_summary}</p>
                    ) : (
                        <>
                            {report.campaign_summary.short_description && (
                                <p className="text-lg text-white/90 leading-relaxed">
                                    {report.campaign_summary.short_description}
                                </p>
                            )}
                            <p><strong className="text-white">Primary Persona:</strong> {report.campaign_summary.primary_persona}</p>
                            {report.campaign_summary.who_suffers && <p><strong className="text-white">Who Suffers:</strong> {report.campaign_summary.who_suffers}</p>}
                        </>
                    )}
                </div>
            </div>

            {/* Target Audience Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="col-span-1 md:col-span-2 lg:col-span-3">
                    <div className="flex items-center gap-3 mb-2">
                        <Target className="text-purple-400 w-6 h-6" />
                        <h2 className="text-xl font-bold text-white">LinkedIn Target Audience</h2>
                    </div>
                </div>

                {/* Job Titles */}
                <AudienceCard
                    title="Job Titles"
                    items={report.target_audience.job_titles}
                    icon={<Briefcase className="w-5 h-5 text-blue-400" />}
                    color="blue"
                />

                {/* Industries */}
                <AudienceCard
                    title="Industries"
                    items={report.target_audience.industries}
                    icon={<Layers className="w-5 h-5 text-purple-400" />}
                    color="purple"
                />

                {/* Geography & Size Analysis Table */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-colors lg:col-span-1 md:col-span-2 col-span-1">
                    <div className="flex flex-col h-full gap-6">
                        {/* Regions Table */}
                        <div>
                            <div className="flex items-center justify-between mb-3 border-b border-emerald-500/20 pb-2">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-emerald-400" />
                                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recommended Regions</h3>
                                </div>
                                <div className="group relative">
                                    <Info className="w-4 h-4 text-slate-500 cursor-help hover:text-indigo-400 transition-colors" />
                                    <div className="absolute right-0 bottom-full mb-2 w-64 p-3 bg-slate-900 border border-white/10 rounded-xl text-[10px] text-slate-300 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-20 shadow-2xl backdrop-blur-xl">
                                        <p className="font-bold text-indigo-400 mb-1">Selection Logic</p>
                                        Regions are selected based on industry hub concentration, commercial headquarters density, and historical engagement data for your specific offering in {report.target_audience?.geography?.[0] || 'the target area'}.
                                    </div>
                                </div>
                            </div>

                            {report.recommended_regions && report.recommended_regions.length > 0 ? (
                                <div className="rounded-lg overflow-hidden border border-white/5 bg-white/[0.02]">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-white/5 text-[10px] text-slate-400 uppercase tracking-widest border-b border-white/5">
                                                <th className="p-2 font-medium">Region</th>
                                                <th className="p-2 font-medium text-center">Score</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {report.recommended_regions.map((reg, i) => (
                                                <tr key={i} className="hover:bg-white/5 transition-colors group/row border-b border-white/[0.02] last:border-0">
                                                    <td className="p-2 py-3">
                                                        <div className="text-xs text-white font-semibold mb-0.5">{reg.region}</div>
                                                        {reg.reason && (
                                                            <div className="text-[10px] text-slate-400 leading-tight group-hover/row:text-slate-300 transition-colors">
                                                                {reg.reason}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="p-2 text-[10px] text-yellow-400 text-center tracking-tighter whitespace-nowrap align-top pt-3">
                                                        {"★".repeat(Math.min(5, Math.max(1, reg.star_rating || 3)))}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-xs text-slate-500 italic">Global / Not specified</div>
                            )}
                        </div>

                        {/* Company Size Breakdown */}
                        <div className="flex-1 flex flex-col justify-end pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                                <Briefcase className="w-4 h-4 text-blue-400" />
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Size Fit</h3>
                            </div>

                            {report.recommended_company_size ? (
                                <div className="bg-white/5 rounded-lg p-3 border border-white/5">
                                    <div className="mb-2">
                                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block mb-0.5">Primary</span>
                                        <span className="text-lg font-bold text-white">{report.recommended_company_size.primary || "All Sizes"}</span>
                                    </div>
                                    {report.recommended_company_size.secondary && (
                                        <div>
                                            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest block mb-0.5">Secondary</span>
                                            <span className="text-sm font-medium text-slate-300">{report.recommended_company_size.secondary}</span>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {(report.target_audience.company_size || []).slice(0, 3).map((size, i) => (
                                        <span key={i} className="px-2 py-1 bg-slate-700/50 border border-slate-600 rounded text-slate-300 text-xs shadow-sm">
                                            {size}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Messaging & Structure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Messaging Angles */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-lg">
                    <div className="flex items-center gap-3 mb-6">
                        <MessageSquare className="text-pink-400 w-6 h-6" />
                        <h2 className="text-xl font-bold text-white">Messaging Angles</h2>
                    </div>
                    <div className="space-y-4">
                        {report.messaging_angles.map((angle, i) => (
                            <div key={i} className="flex flex-col gap-3 p-5 bg-white/5 rounded-xl border border-white/5 hover:border-pink-500/30 transition-all hover:bg-white/[0.07]">
                                <div className="flex items-start gap-3">
                                    <div className="min-w-[28px] h-7 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 text-sm font-bold border border-pink-500/20 shadow-pink-500/10 shadow-sm flex-shrink-0">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-pink-100 text-base leading-tight mb-2">
                                            {typeof angle === 'string' ? `Angle ${i + 1}` : angle.hook}
                                        </h4>
                                        <p className="text-slate-300 text-sm leading-relaxed border-l-2 border-pink-500/20 pl-3">
                                            {typeof angle === 'string' ? angle : angle.core_message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Campaign Structure & Forecast */}
                <div className="space-y-8">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <Layers className="text-amber-400 w-6 h-6" />
                            <h2 className="text-xl font-bold text-white">Campaign Structure</h2>
                        </div>
                        <div className="space-y-6">
                            {typeof report.campaign_structure === 'string' ? (
                                <p className="text-slate-300 whitespace-pre-line leading-relaxed">{report.campaign_structure}</p>
                            ) : (
                                Object.entries(report.campaign_structure).map(([phase, details], i) => (
                                    <div key={i} className="border-l-2 border-amber-500/30 pl-4 relative">
                                        <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-amber-500" />
                                        <h4 className="text-amber-200 font-bold uppercase text-xs mb-1 tracking-wider">{phase.replace(/_/g, " ")}</h4>
                                        <div className="text-xs text-slate-300 space-y-1">
                                            <p><span className="text-slate-500 font-semibold">Goal:</span> {details.goal}</p>
                                            <p><span className="text-slate-500 font-semibold">Audience:</span> {details.audience}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {report.performance_forecast && (
                        <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900/40 border border-indigo-500/30 rounded-3xl p-8 backdrop-blur-md shadow-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <TrendingUp className="text-indigo-400 w-6 h-6" />
                                <h2 className="text-xl font-bold text-white">Performance Forecast</h2>
                            </div>
                            <p className="text-indigo-200 text-base font-medium leading-relaxed italic">
                                {report.performance_forecast}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function AudienceCard({ title, items, icon, color }) {
    const colorClasses = {
        blue: "text-blue-300 bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20",
        purple: "text-purple-300 bg-purple-500/10 border-purple-500/20 hover:bg-purple-500/20",
        emerald: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20",
    };

    return (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] transition-all shadow-lg col-span-1">
            <div className="flex items-center gap-3 mb-4 border-b border-white/5 pb-2">
                {icon}
                <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2 content-start">
                {(items || []).map((item, i) => (
                    <span key={i} className={`px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide transition-colors cursor-default ${colorClasses[color] || colorClasses.blue}`}>
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
