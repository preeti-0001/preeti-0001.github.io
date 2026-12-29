import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Portrait from './components/Portrait';
import ProfileSwitch from './components/ProfileSwitch';
import ProjectDialog from './components/ProjectDialog';
import Thumb from './components/Thumb';
import { credits, experience, links, projects } from './data';

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);
const fromHash = () => {
  const id = window.location.hash.slice(1);
  return Object.hasOwn(projects, id) ? id : null;
};

export default function App({ profile }) {
  const [open, setOpen] = useState(fromHash);
  useEffect(() => {
    const sync = () => setOpen(fromHash());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  function close() {
    window.history.replaceState(null, '', window.location.pathname);
    flushSync(() => setOpen(null)); // the page can't take focus until the dialog is gone
    document.querySelector(`.grid a[href="#${open}"]`)?.focus({ preventScroll: true });
  }

  const resume = `/resumes/${profile.resume}`;
  const ids = [...new Set([...profile.first, ...Object.keys(projects)])];
  const next = open && ids[(ids.indexOf(open) + 1) % ids.length];

  return (
    <div className="page">
      <header>
        <Portrait />
        <div className="who">
          <h1>Preeti Dudi</h1>
          <ProfileSwitch profile={profile} />
          <p className="intro">{profile.intro}</p>
          <a className="resume" href={resume} download>Download résumé</a>
          <p className="contact">
            <a href={`mailto:${links.email}`}>Email</a> <A href={links.linkedin}>LinkedIn</A> <A href={links.github}>GitHub</A>
          </p>
        </div>
      </header>

      <main>
        <h2>Projects</h2>
        <ul className="grid">
          {ids.map((id) => (
            <li key={id}>
              <a href={`#${id}`}>
                <Thumb id={id} />
                {projects[id].tag && <span className="tab">{projects[id].tag}</span>}
                <h3>{projects[id].title}</h3>
                <p>{projects[id].line}</p>
              </a>
            </li>
          ))}
        </ul>

        <h2>Experience and education</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.when}>
              <span>{e.when}</span>
              <div><b>{e.what}</b>, {e.where}<p>{e.text}</p></div>
            </li>
          ))}
        </ol>

        <h2>Skills</h2>
        <dl className="skills">
          {profile.skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        <footer>
          <p>Want to talk about a robot, or a job? <a href={`mailto:${links.email}`}>{links.email}</a></p>
          <details>
            <summary>Photo credits</summary>
            <p>Part photos are from Wikimedia Commons, with backgrounds removed and some cropped, brightened or recoloured. The two robots are illustrations assembled from them, shared under CC BY-SA 4.0.</p>
            <ul>
              {credits.map((c) => (
                <li key={c.what}><A href={c.url}>{c.what}</A> by {c.who}, <A href={c.terms}>{c.licence}</A></li>
              ))}
            </ul>
          </details>
        </footer>
      </main>

      {open && <ProjectDialog id={open} project={projects[open]} next={{ id: next, title: projects[next].title }} onClose={close} />}
    </div>
  );
}
