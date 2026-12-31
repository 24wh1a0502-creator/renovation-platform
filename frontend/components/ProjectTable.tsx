import { Project } from "@/lib/types";

const statuses = ["draft", "in_progress", "on_hold", "completed"];

type Props = {
  projects: Project[];
  onStatusChange?: (id: number, status: string) => void;
};

export default function ProjectTable({ projects, onStatusChange }: Props) {
  if (!projects.length) return <p className="rounded-xl bg-white p-6 text-slate-500">No projects yet.</p>;

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            {["Project", "City", "Budget", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3 font-medium">{p.name}</td>
              <td className="p-3">{p.city || "-"}</td>
              <td className="p-3">{p.budget ? `₹${Number(p.budget).toLocaleString("en-IN")}` : "-"}</td>
              <td className="p-3">
                {onStatusChange ? (
                  <select aria-label="Status" value={p.status} onChange={(e) => onStatusChange(p.id, e.target.value)} className="rounded border p-1">
                    {statuses.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                  </select>
                ) : (
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-indigo-700">{p.status.replace("_", " ")}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}