import React from 'react';
import LineFloor from './components/LineFloor';
import TapeGuide from './components/TapeGuide';
import Bench from './components/Bench';
import BallDrive from './components/BallDrive';
import PlannerMat from './components/PlannerMat';
import QuadSky from './components/QuadSky';
import Stroop from './components/Stroop';
import { credits, experience, links, moreWork, skills } from './data';
import portrait from './assets/preeti.jpeg';

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function App() {
  return (
    <>
      <a className="skip" href="#robots">Skip to projects</a>
      <header>
        <LineFloor>
          <div className="intro">
            <h1>Preeti Dudi</h1>
            <p>
              Robotics engineer in Pune. I build small robots and write what runs on them.
              That red one is LineBot. It’s following the tape with the same logic I wrote for its Arduino.
            </p>
            <nav aria-label="Main">
              <a href="#robots">Projects</a>
              <a href="#background">Background</a>
              <a href={`mailto:${links.email}`}>Email</a>
              <A href={links.github}>GitHub</A>
              <A href={links.linkedin}>LinkedIn</A>
            </nav>
          </div>
        </LineFloor>
      </header>

      <main>
        <TapeGuide />

        <section id="robots">
          <div className="lead">
            <h2>LineBot and ROSBot</h2>
            <p>
              Two robots, and the free five-day course I wrote so other people can build them.
              This is everything that goes into them. Pick a part to see what it does and where it’s wired.
            </p>
          </div>
          <Bench />
          <p className="links"><A href={links.course}>Take the course</A> <A href={links.workshop}>Firmware and ROS 2 code</A></p>
        </section>

        <section>
          <div className="lead right">
            <h2>Driving ROSBot with a ball</h2>
            <p>
              An OpenCV node looks for something orange and turns its position into <code>/cmd_vel</code>.
              Ball high means forward, left and right mean turn. If commands stop for half a second,
              the ESP32 stops the motors.
            </p>
          </div>
          <BallDrive />
        </section>

        <section className="split">
          <div>
            <h2>Bug2 path planner</h2>
            <p>
              Head straight for the goal. Hit something, follow its edge until you’re back on the line, carry on.
              It needs no map, which is also its weakness.
            </p>
            <p>Click squares to add or remove walls, or drag the ball. Try to trap it.</p>
            <p className="links"><A href={links.planner}>Python and Pygame version</A></p>
          </div>
          <PlannerMat />
        </section>

        <section>
          <div className="lead">
            <h2>Quadcopter control</h2>
            <p>
              Click the sky and it flies there. An outer loop turns position error into a tilt, and inner
              loops hold tilt and height. My first runs blew up numerically, so I added thrust
              limits and integral anti-windup.
            </p>
          </div>
          <QuadSky />
          <p className="small">
            Simulation of a 1.62 kg quadcopter, not flight-tested. Played at 5× speed, tilt drawn at 3×. <A href={links.quad}>Equations and source</A>
          </p>
        </section>

        <section className="split flip">
          <Stroop />
          <div>
            <h2>Measuring mental effort</h2>
            <p>
              This is one of four tasks in an experiment I built. While someone works through them, a webcam
              measures their pupils under red light, because pupils widen as thinking gets harder.
            </p>
            <p>
              A robot that knew its operator was overloaded could slow down or ask less of them.
              It’s a research tool, not a medical one.
            </p>
            <p className="links"><A href={links.pupil}>Experiment and pupil tracker website</A></p>
          </div>
        </section>

        <section>
          <h2>Also on GitHub</h2>
          <ul className="more">
            {moreWork.map((p) => (
              <li key={p.title}>
                <A href={p.link}>{p.title}</A>
                <p>{p.text}</p>
                <span>{p.tools}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="background">
          <div className="about">
            <img src={portrait} alt="Preeti Dudi" loading="lazy" />
            <div>
              <h2>Background</h2>
              <p>
                I spent about four years as a software engineer. I liked the code, but I wanted to work on something
                I could touch, something that moved. So I went back to study, and I’m now doing
                an M.Tech in Automation &amp; Robotics at DIAT.
              </p>
              <p>I also like teaching and writing notes, which is how the robot course came about.</p>
            </div>
          </div>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.when}>
                <span>{e.when}</span>
                <div><b>{e.what}</b>, {e.where}<p>{e.text}</p></div>
              </li>
            ))}
          </ol>
          <dl className="skills">
            {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>
      </main>

      <footer id="contact">
        <p>In LineBot’s code, a thick black bar means the finish line.</p>
        <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
        <p className="links"><A href={links.linkedin}>LinkedIn</A> <A href={links.github}>GitHub</A> <A href={links.instagram}>Instagram</A></p>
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
    </>
  );
}
