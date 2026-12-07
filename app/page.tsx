import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import landscapeCollage from "../public/landscape-collage.jpg";
import Bio from "./components/bio";
import { education, experience, headerLinks, notes, openPaperLabUrl, projects, researchNotes } from "./data/portfolio";

const selected = projects.slice(0, 6);
const writingGroups = [
  { title: "Research notes", site: "Open Paper Lab", href: openPaperLabUrl, entries: researchNotes },
  { title: "Articles", site: "Medium", href: "https://yashkhairnar.medium.com", entries: notes },
];

export default function Home() {
  return (
    <main className="page home-page">
      <div className="home-lead">
        <div className="home-intro">
          <div className="profile">
            <h1>Yash Khairnar</h1>
            <p>Machine learning engineer</p>
          </div>

          <Bio>
            <p>
              I also try to experiment and reproduce machine learning papers from scratch in{" "}
              <a href="https://github.com/YashKhairnar/open-paper-lab" target="_blank" rel="noreferrer">
                Open Paper Lab
              </a>.
            </p>
          </Bio>

          <ul className="profile-links" aria-label="Contact and social links">
            {headerLinks.map(({ label, href }) => (
              <li key={label}>
                {label === "Email" ? (
                  <a href={href}>{label}</a>
                ) : (
                  <a href={href} target="_blank" rel="noreferrer">
                    {label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Image
        className="home-art"
        src={landscapeCollage}
        alt="Landscape collage with a spiral sun above mountains, a winding stream, and wildflowers"
        sizes="(max-width: 900px) 140px, 35vw"
        priority
      />

      <div className="home-content">
        <section className="home-section" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <ul className="entries">
            {education.map((item) => (
              <li key={item.school} className="entry">
                <div className="entry-head">
                  <h3>{item.school}</h3>
                  <span className="meta">{item.location}</span>
                </div>
                <p>{item.degree}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="home-section" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <ul className="entries">
            {experience.map((item) => (
              <li key={`${item.role}-${item.org}`} className="entry">
                <div className="entry-head">
                  <h3>{item.role}</h3>
                  <span className="meta">{item.dates}</span>
                </div>
                <p className="entry-org">{item.org}</p>
                <p>{item.points[0]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="home-section" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">Selected projects</h2>
            <Link className="section-link" href="/projects">
              All projects <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <ul className="entries compact-entries">
            {selected.map((project) => (
              <li key={project.slug}>
                {project.caseStudy ? (
                  <Link className="index-link" href={`/work/${project.slug}`}>
                    <span>{project.title}</span>
                    <span className="meta">{project.year}</span>
                    <ArrowRight className="index-icon" size={15} aria-hidden="true" />
                  </Link>
                ) : project.links[0] ? (
                  <a className="index-link" href={project.links[0].href} target="_blank" rel="noreferrer">
                    <span>{project.title}</span>
                    <span className="meta">{project.year}</span>
                    <ArrowUpRight className="index-icon" size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <div className="index-link">
                    <span>{project.title}</span>
                    <span className="meta">{project.year}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="home-section" aria-labelledby="writing-heading">
          <h2 id="writing-heading">Writing</h2>
          {writingGroups.map(({ title, site, href, entries }) => (
            <div key={title} className="writing-group">
              <div className="section-heading">
                <h3>{title}</h3>
                <a className="section-link" href={href} target="_blank" rel="noreferrer">
                  {site} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <ul className="entries compact-entries">
                {entries.map((entry) => (
                  <li key={entry.href}>
                    <a className="index-link" href={entry.href} target="_blank" rel="noreferrer">
                      <span>{entry.title}</span>
                      <ArrowUpRight className="index-icon" size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <footer className="site-footer">
          <span>© 2026 Yash Khairnar</span>
          <a href="mailto:yashkvk7@gmail.com">yashkvk7@gmail.com</a>
        </footer>
      </div>
    </main>
  );
}
