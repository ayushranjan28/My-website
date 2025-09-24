"use client";
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b dark:bg-gray-950/70">
      <nav className="container-section flex items-center justify-between h-16">
        <Link href="#home" className="font-bold text-brand-700 dark:text-brand-400">Ayush Ranjan</Link>
        <ul className="hidden md:flex gap-6 text-sm">
          {sections.map(s => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="hover:text-brand-600 dark:hover:text-brand-400">{s.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

