import React from 'react';
import PlannerMat from './components/PlannerMat';
import BallDrive from './components/BallDrive';
import QuadTuner from './components/QuadTuner';
import PupilDiagram from './components/PupilDiagram';
import { experience, links, moreWork, skills } from './data';
import portrait from './assets/preeti.jpeg';
import acrylic from './assets/chassis-acrylic.jpg';
import metal from './assets/chassis-metal.jpg';
import esp32 from './assets/esp32.jpg';

const A = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

const photos = [
  [acrylic, 'ROSBot’s clear acrylic chassis with yellow gearmotors and wiring', 'ROSBot chassis, part wired'],
  [metal, 'LineBot’s red metal chassis with two yellow gearmotors', 'LineBot chassis'],
  [esp32, 'An ESP32 development board held in a hand', 'The ESP32 that runs ROSBot'],
];

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="hero band">
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="hero-grid">
          <div className="intro">
            <h1>Preeti Dudi builds robots, from the motor wiring to the ROS 2 nodes.</h1>
            <p>
              Robotics engineer and M.Tech student in Automation &amp; Robotics at DIAT, Pune.
              Before that, four years writing production software.
            </p>
            <div className="buttons">
              <a className="primary" href={`mailto:${links.email}`}>Email me</a>
              <A href={links.github}>GitHub</A>
              <A href={links.linkedin}>LinkedIn</A>
            </div>
            <p className="hint">
              This robot is running my <A href={links.planner}>Bug2 path planner</A>. Click a square
              to add or remove a block, or drag the ball.
            </p>
          </div>
          <PlannerMat />
        </div>
      </header>

      <main>
        <section className="band" id="work">
          <div className="head">
            <h2>ROSBot and LineBot</h2>
            <p>
              Two small robots and the free five-day course I wrote for building them. LineBot follows
              a line on an Arduino UNO and takes gesture commands by radio. ROSBot runs micro-ROS on an
              ESP32, so a laptop can drive it over WiFi with ordinary ROS 2 topics.
            </p>
          </div>
          <BallDrive />
          <div className="notes">
            <p>
              This is ROSBot’s ball control. An OpenCV node finds the orange ball in the webcam image
              and publishes <code>/cmd_vel</code>. The ESP32 turns that into two wheel speeds, stops if
              commands go quiet for half a second, and refuses to drive into anything closer than 15 cm.
            </p>
            <div className="buttons">
              <A className="primary" href={links.course}>Open the course</A>
              <A href={links.workshop}>Read the code</A>
            </div>
          </div>
          <div className="photos">
            {photos.map(([src, alt, caption]) => (
              <figure key={caption}>
                <img src={src} alt={alt} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="band tint">
          <div className="head">
            <h2>Quadcopter flight control</h2>
            <p>
              A simulated 1.62 kg quadcopter with cascaded control: an outer position loop sets the tilt
              angles, and inner loops hold tilt, yaw and altitude. I built it in Python from a published
              quadrotor paper, then added thrust limits and integral anti-windup after early runs
              overflowed. Change a gain and see what it costs.
            </p>
          </div>
          <QuadTuner />
          <p className="source">
            Simulation only, not flight-tested. <A href={links.quad}>Python source and equations</A>
          </p>
        </section>

        <section className="band pupil">
          <PupilDiagram />
          <div>
            <h2>Reading mental effort from the eye</h2>
            <p>
              Pupils widen when people think hard, which could tell a robot when its operator is
              overloaded. This Python experiment runs four standard cognitive tasks while a webcam
              tracks the pupil under red light, which keeps the normal light reflex small.
            </p>
            <p>
              MediaPipe finds the iris, OpenCV isolates the pupil, and the iris’s average width turns
              pixels into millimetres. Load is reported as change from the person’s own baseline. It is a
              research tool, not a medical one.
            </p>
            <div className="buttons"><A href={links.pupil}>Read the code</A></div>
          </div>
        </section>

        <section className="band">
          <h2>More work</h2>
          <ul className="more">
            {moreWork.map((p) => (
              <li key={p.title}>
                <h3><A href={p.link}>{p.title}</A></h3>
                <p>{p.text}</p>
                <p className="tools">{p.tools}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="band tint" id="background">
          <div className="about">
            <img src={portrait} alt="Preeti Dudi" loading="lazy" />
            <div>
              <h2>I left software to build things that move</h2>
              <p>
                I liked writing code, but I wanted to make something I could touch. So I went back to
                study robotics, and I brought the habits of production software with me: clear
                interfaces, logging, and safe behaviour when something fails.
              </p>
              <p>
                I also like teaching and writing notes, which is how the robot course came about.
              </p>
            </div>
          </div>
          <div className="columns">
            <div>
              <h3>Experience and education</h3>
              <ol className="timeline">
                {experience.map((e) => (
                  <li key={e.when}>
                    <span>{e.when}</span>
                    <div><b>{e.what}</b><br />{e.where}<p>{e.text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3>Tools I use</h3>
              <dl className="skills">
                {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="band" id="contact">
        <h2>Hiring for a robotics team?</h2>
        <p><a className="mail" href={`mailto:${links.email}`}>{links.email}</a></p>
        <div className="buttons">
          <A href={links.linkedin}>LinkedIn</A>
          <A href={links.github}>GitHub</A>
          <A href={links.instagram}>Instagram</A>
        </div>
      </footer>
    </>
  );
}
