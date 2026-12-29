import React, { useEffect, useRef } from 'react';
import Thumb from './Thumb';
import { details } from '../details';

// One project at a time, over the page. The demo only runs while it's open.
export default function ProjectDialog({ id, project, next, onClose }) {
  const box = useRef(null);
  useEffect(() => { if (!box.current.open) box.current.showModal(); }, []);
  useEffect(() => { box.current.scrollTop = 0; }, [id]);
  const { demo, text } = details[id];
  return (
    <dialog ref={box} aria-labelledby="project-title" onCancel={(e) => { e.preventDefault(); onClose(); }} onClose={onClose} onClick={(e) => e.target === box.current && onClose()}>
      <article key={id}>
        <div className="top">
          <h2 id="project-title">{project.title}</h2>
          <button type="button" onClick={onClose}>Close</button>
        </div>
        <div className="about-project">
          <div>{text}</div>
          <div>
            <p className="small">{project.tools}</p>
            {project.links?.map(([label, href]) => <p key={href}><a className="out" href={href} target="_blank" rel="noopener noreferrer">{label}</a></p>)}
          </div>
        </div>
        {demo || <Thumb id={id} />}
        <p className="next"><a href={`#${next.id}`} onClick={(e) => { e.preventDefault(); window.location.replace(`#${next.id}`); }}>Next: {next.title}</a></p>
      </article>
    </dialog>
  );
}
