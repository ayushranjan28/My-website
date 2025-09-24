export type Skill = { name: string };
export type Project = { title: string; stack: string; description: string };
export type Education = { title: string; institution: string; year: string };
export type Experience = { title: string; org: string; year: string };

import { headers } from 'next/headers';

function resolveBaseUrl(): string | undefined {
  // Prefer explicit environment override
  if (process.env.NEXT_PUBLIC_API_BASE && process.env.NEXT_PUBLIC_API_BASE.trim()) {
    return process.env.NEXT_PUBLIC_API_BASE;
  }
  // On the server, derive from incoming request headers (works on Vercel and dev)
  try {
    const hdrs = headers();
    const host = hdrs.get('x-forwarded-host') || hdrs.get('host');
    const proto = hdrs.get('x-forwarded-proto') || 'http';
    if (host) return `${proto}://${host}`;
  } catch {
    // headers() throws on the client; fall through
  }
  // In the browser, relative URL is fine
  return undefined;
}

async function getJson<T>(path: string): Promise<T> {
  const base = resolveBaseUrl();
  const url = base ? `${base}/api${path}` : `/api${path}`;
  const res = await fetch(url, process.env.NODE_ENV === 'development'
    ? { cache: 'no-store' }
    : { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error('Failed to fetch ' + path);
  return res.json();
}

export const fetchSkills = () => getJson<Skill[]>('/skills');
export const fetchProjects = () => getJson<Project[]>('/projects');
export const fetchEducation = () => getJson<Education[]>('/education');
export const fetchExperience = () => getJson<Experience[]>('/experience');

