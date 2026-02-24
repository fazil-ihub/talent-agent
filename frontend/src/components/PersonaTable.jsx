export default function PersonaTable({ personas }) {
  return (
    <div className="overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/10">
            <th className="pb-4 text-slate-400 font-medium text-sm">Persona Strategy</th>
            <th className="pb-4 text-slate-400 font-medium text-sm text-right">Match Score</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {personas.map((p, i) => (
            <tr key={i} className="group hover:bg-white/5 transition-colors">
              <td className="py-4 pr-4">
                <div className="text-white font-medium group-hover:text-blue-400 transition-colors">
                  {p.persona}
                </div>
              </td>
              <td className="py-4 text-right">
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {p.score}%
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
