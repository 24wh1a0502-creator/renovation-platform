"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminDashboard from "@/components/AdminDashboard";
import ProjectTable from "@/components/ProjectTable";
import { api } from "@/lib/api";
import { Project, User } from "@/lib/types";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    api("/auth/me")
      .then(async (me: User) => {
        if (me.role !== "admin") setProjects(await api("/projects"));
        setUser(me);
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  function logout() {
    localStorage.removeItem("token");
    router.replace("/login");
  }

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="flex items-center justify-between bg-slate-900 p-4 text-white">
        <div>
          <p className="font-bold">{user.role === "admin" ? "Admin Portal" : "Customer Portal"}</p>
          <p className="text-sm text-slate-300">{user.full_name}</p>
        </div>
        <button onClick={logout} className="rounded-lg border px-4 py-2">Log out</button>
      </header>
      <main className="mx-auto max-w-6xl p-4 md:p-8">
        {user.role === "admin" ? <AdminDashboard /> : (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">My projects</h1>
            <ProjectTable projects={projects} />
          </div>
        )}
      </main>
    </div>
  );
}