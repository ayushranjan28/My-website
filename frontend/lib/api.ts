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

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const base = resolveBaseUrl();
    const url = base ? `${base}/api${path}` : `/api${path}`;
    const res = await fetch(url, process.env.NODE_ENV === 'development'
      ? { cache: 'no-store' }
      : { next: { revalidate: 60 } }
    );
    if (!res.ok) return fallback;
    return res.json();
  } catch (error) {
    console.warn(`Failed to fetch ${path}, using fallback data:`, error);
    return fallback;
  }
}

// Fallback data
const fallbackSkills: Skill[] = [
  { name: 'JavaScript' },
  { name: 'TypeScript' },
  { name: 'React' },
  { name: 'Next.js' },
  { name: 'Node.js' },
  { name: 'Python' },
  { name: 'HTML/CSS' },
  { name: 'Git' }
];

const fallbackProjects: Project[] = [
  {
    title: 'Portfolio Website',
    stack: 'Next.js, TypeScript, Tailwind CSS',
    description: 'A modern portfolio website showcasing my projects and skills.'
  },
  {
    title: 'Task Management App',
    stack: 'React, Node.js, MongoDB',
    description: 'A full-stack web application for managing tasks and projects.'
  }
];

const fallbackEducation: Education[] = [
  {
    title: 'Bachelor of Technology',
    institution: 'University Name',
    year: '2020-2024'
  }
];

const fallbackExperience: Experience[] = [
  {
    title: 'Frontend Developer Intern',
    org: 'Tech Company',
    year: '2023'
  }
];

export const fetchSkills = () => getJson<Skill[]>('/skills', fallbackSkills);
export const fetchProjects = () => getJson<Project[]>('/projects', fallbackProjects);
export const fetchEducation = () => getJson<Education[]>('/education', fallbackEducation);
export const fetchExperience = () => getJson<Experience[]>('/experience', fallbackExperience);

