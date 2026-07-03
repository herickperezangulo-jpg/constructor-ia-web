import { Icon } from "@/components/ui/Icon";

export function AdminTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: (React.ReactNode)[][];
}) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
              {columns.map((c) => <th key={c} className="px-5 py-3 font-semibold">{c}</th>)}
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line/60">
            {rows.map((row, i) => (
              <tr key={i} className="transition-colors hover:bg-surface/40">
                {row.map((cell, j) => <td key={j} className="px-5 py-3.5 align-middle">{cell}</td>)}
                <td className="px-5 py-3.5 text-right">
                  <div className="flex justify-end gap-1.5 text-muted">
                    <button className="rounded-md p-1.5 hover:bg-elevated hover:text-cyan" title="Editar"><Icon name="settings" className="h-4 w-4" /></button>
                    <button className="rounded-md p-1.5 hover:bg-elevated hover:text-neon" title="Ver"><Icon name="arrow" className="h-4 w-4" /></button>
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
