import Nav from '@/components/Nav'
import Section from '@/components/Section'
import { fetchSkills, fetchProjects, fetchEducation, fetchExperience } from '@/lib/api'
import Hero from '@/components/Hero'

export default async function Page() {
  const [skills, projects, education, experience] = await Promise.all([
    fetchSkills(),
    fetchProjects(),
    fetchEducation(),
    fetchExperience(),
  ]);

  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Section id="about" title="About">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2 text-gray-700 dark:text-gray-300">
              <p>
                Motivated and detail-oriented student aiming to leverage AI, software, and electronics knowledge
                to solve real-world problems. Eager to contribute to innovative projects and collaborate in dynamic teams.
              </p>
            </div>
            <div className="flex md:block items-center justify-center">
              <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-brand-300 to-brand-500 p-1 hover:scale-105 transition">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-900" />
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="flex flex-wrap gap-3">
            {skills.map(s => (
              <span
                key={s.name}
                className="px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-sm border border-brand-200 dark:bg-brand-900/30 dark:text-brand-200 dark:border-brand-800 transform transition hover:-translate-y-0.5 hover:shadow"
              >
                {s.name}
              </span>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map(p => (
              <div key={p.title} className="border rounded-lg overflow-hidden bg-white dark:bg-gray-900 transition transform hover:-translate-y-1 hover:shadow-lg">
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700" />
                <div className="p-4">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{p.stack}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">{p.description}</p>
                  <div className="mt-3 flex gap-2">
                    <a className="text-sm px-3 py-1 rounded border hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-900" href="#">View More</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <ol className="relative border-s border-gray-200 dark:border-gray-800">
            {education.map(e => (
              <li key={e.title + e.year} className="ms-6 mb-6">
                <span className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full bg-brand-500 shadow-[0_0_0_3px] shadow-brand-200/50" />
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-gray-600">{e.institution} • {e.year}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" title="Experience,Hackathons & Workshops">
          <ul className="space-y-3">
            {experience
              .filter((item, index, self) =>
                index === self.findIndex(e => e.title === item.title && e.org === item.org && e.year === item.year)
              )
              .map((x, index) => (
                <li key={`${x.title}-${x.org}-${x.year}-${index}`} className="border rounded p-3 bg-white dark:bg-gray-900">
                  <div className="font-semibold">{x.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{x.org} • {x.year}</div>
                </li>
              ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <div>
              <span className="font-semibold">Phone:</span> <a className="text-brand-700 dark:text-brand-400" href="tel:+919999999999">+91 99999 99999</a>
            </div>
            <div>
              <span className="font-semibold">Email:</span> <a className="text-brand-700 dark:text-brand-400" href="mailto:ayush.ranjan@example.com">ayush.ranjan@example.com</a>
            </div>
            <div>
              <span className="font-semibold">GitHub:</span> <a className="text-brand-700 dark:text-brand-400" href="https://github.com/your-github" target="_blank" rel="noreferrer">github.com/your-github</a>
            </div>
          </div>
        </Section>
      </main>
    </>
  )
}

