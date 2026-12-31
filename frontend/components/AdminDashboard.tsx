"use client";

import { FormEvent, useEffect, useState } from "react";
import ProjectTable from "@/components/ProjectTable";
import { api } from "@/lib/api";
import { Project, User } from "@/lib/types";

const input = "w-full rounded-lg border border-slate-300 px-3 py-2";
const button = "rounded-lg bg-indigo-600 px-4 py-2 text-white";
const json = (method: string, body: object) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export default function AdminDashboard() {
  const [customers, setCustomers] = useState<User[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [message, setMessage] = useState("");

  function load() {
    Promise.all([api("/customers"), api("/projects")])
      .then(([c, p]) => {
        setCustomers(c);
        setProjects(p);
      })
      .catch((err) => setMessage(err.message));
  }

  useEffect(load, []);

  async function submit(e: FormEvent<HTMLFormElement>, path: "/customers" | "/projects") {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(
      Array.from(new FormData(form)).filter(([, v]) => v !== "")
    );
    try {
      const data = await api(path, json("POST", values));
      setMessage(
        path === "/customers"
          ? `Customer created. Temporary password (shown once): ${data.temporary_password}`
          : "Project created."
      );
      form.reset();
      load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  async function changeStatus(id: number, status: string) {
    try {
      await api(`/projects/${id}`, json("PATCH", { status }));
      load();
    } catch (err) {
      setMessage((err as Error).message);
    }
  }

  const stats = [
    ["Customers", customers.length],
    ["Projects", projects.length],
    ["In progress", projects.filter((p) => p.status === "in_progress").length],
    ["Completed", projects.filter((p) => p.status === "completed").length],
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      {message && <p role="status" className="rounded-lg bg-amber-100 p-3">{message}</p>}

      <div className="grid gap-6 md:grid-cols-2">
        <form onSubmit={(e) => submit(e, "/customers")} className="space-y-3 rounded-xl bg-white p-5 shadow">
          <h2 className="font-semibold">New customer</h2>
          <input className={input} name="full_name" placeholder="Full name" required minLength={2} />
          <input className={input} name="email" type="email" placeholder="Email" required />
          <input className={input} name="phone" placeholder="Phone (optional)" />
          <button className={button}>Create customer</button>
        </form>

        <form onSubmit={(e) => submit(e, "/projects")} className="space-y-3 rounded-xl bg-white p-5 shadow">
          <h2 className="font-semibold">New project</h2>
          <input className={input} name="name" placeholder="Project name" required minLength={2} />
          <select className={input} name="customer_id" required aria-label="Customer">
            <option value="">Select customer</option>
            {customers.map((c) => <option key={c.id} value={c.id}>{c.full_name} ({c.email})</option>)}
          </select>
          <input className={input} name="state" placeholder="State" />
          <input className={input} name="city" placeholder="City" />
          <input className={input} name="budget" type="number" min="0" placeholder="Budget in ₹ (optional)" />
          <button className={button}>Create project</button>
        </form>
      </div>

      <ProjectTable projects={projects} onStatusChange={changeStatus} />
    </div>
  );
}