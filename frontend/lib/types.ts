export type User = { id: number; full_name: string; email: string; role: string };

export type Project = {
  id: number;
  name: string;
  customer_id: number;
  city: string | null;
  budget: string | null;
  status: string;
};