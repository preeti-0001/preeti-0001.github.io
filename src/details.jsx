import React from 'react';
import Bench from './components/Bench';
import BallDrive from './components/BallDrive';
import FingerSets from './components/FingerSets';
import LineFloor from './components/LineFloor';
import PlannerMat from './components/PlannerMat';
import QuadSky from './components/QuadSky';
import Stroop from './components/Stroop';
import { links } from './data';

// What opens when a project card is clicked. Titles, tools and links are in data.js.
export const details = {
  linebot: {
    text: <>
      <p>A line follower built on an Arduino UNO. Three infrared sensors feed a PD loop that runs at a steady 200 Hz. It can also be driven by tilting your hand, through a wireless remote I built from two NodeMCU boards.</p>
      <p>This one runs the same logic as the Arduino. Draw it a new track, or give it a shove.</p>
    </>,
    demo: <LineFloor />,
  },
  rosbot: {
    text: <>
      <p>An ESP32 robot that joins ROS 2 over Wi-Fi. An OpenCV node looks for something orange and turns its position into <code>/cmd_vel</code>: ball high means forward, left and right mean turn.</p>
      <p>It won’t drive into anything closer than 15 cm, and it stops if commands go quiet for half a second.</p>
    </>,
    demo: <BallDrive />,
  },
  course: {
    text: <p>A free five-day web course I wrote so other people can build LineBot and ROSBot. These are all the parts. Pick one to see what it does and where it’s wired.</p>,
    demo: <Bench />,
  },
  planner: {
    text: <>
      <p>Head straight for the goal. Hit something, follow its edge until you’re back on the line, carry on. It needs no map, which is also its weakness.</p>
      <p>Click squares to add or remove walls, or drag the ball. Try to trap it.</p>
    </>,
    demo: <PlannerMat />,
  },
  quad: {
    text: <>
      <p>Click the sky and it flies there. An outer loop turns position error into a tilt, and inner loops hold tilt and height. My first runs blew up numerically, so I added thrust limits and integral anti-windup.</p>
      <p className="small">Simulation of a 1.62 kg quadcopter, not flight-tested. Played at 5× speed, tilt drawn at 3×.</p>
    </>,
    demo: <QuadSky />,
  },
  fingers: {
    text: <>
      <p>Robot hands come with three, four or five fingers, and human grasps don’t map neatly onto them. So I tested every combination in simulation. Turn fingers on and off to see what I found.</p>
      <p>A gradient-boosted model now predicts whether a reduced hand will hold an object it hasn’t seen, at 0.91 ROC-AUC, without running the simulator. I moved the smallest sets onto five robot hands, trained residual PPO policies on them, and distilled those into one PointNet student with DAgger.</p>
    </>,
    demo: <FingerSets />,
  },
  dexcanvas: {
    text: <>
      <p>DexCanvas is a 958 GB set of recorded hand movements. My loader looks a trajectory up in an index and fetches only those bytes over HTTP, so nobody has to download the rest.</p>
      <p>Downloads go into a size-capped cache and assets are checked with SHA-256. Trajectories replay in the Genesis simulator with contact forces drawn as arrows. 18 unit tests run offline.</p>
    </>,
  },
  multiverse: {
    text: <>
      <p>A studio for inventing a world, writing a story set in it, and turning each episode into a two to five minute video with voices, music and subtitles. It all runs on one laptop. The AI drafts, and you edit or approve every step.</p>
      <p>Before anything is drawn, it checks the script for continuity errors, such as a dead character speaking. This clip is 26 seconds of a finished episode. Most shots are still pictures with a slow pan, because each animated one takes minutes to render.</p>
    </>,
    demo: <video controls playsInline preload="none" poster={`${links.multiverse}assets/excerpt-poster.webp`} src={`${links.multiverse}assets/excerpt.mp4`} aria-label="Part of an episode made with AI Multiverse" />,
  },
  dexa: {
    text: <>
      <p>A planner for adults with ADHD. You empty your head into it, say how much energy you have, and it shows one small task and helps you start. There are no streaks to break and no overdue labels.</p>
      <p>It runs on the web and as an Android app from the same code. Built-in rules pick the task, and a language model can write the first steps, either on your computer or on AWS. This is its website; try the energy buttons.</p>
    </>,
    demo: <iframe className="site" src={links.dexa} title="Dexa website" />,
  },
  pupil: {
    text: <>
      <p>Pupils widen as thinking gets harder. I built an experiment with four mental tasks, and a webcam tracker that measures pupil size while someone works through them. It’s a research tool, not a medical one.</p>
      <p>This is a short version of one of the four tasks.</p>
    </>,
    demo: <Stroop />,
  },
  control: {
    text: <p>Three notebooks: DC-motor joint control, the stable gain range of a self-balancing robot, and how a 150 ms camera delay destabilises a mobile robot.</p>,
  },
  lowlight: {
    text: <p>Adds sensor noise to dark photos from the ExDark dataset, then recovers the edges with CLAHE, median filtering and Canny. It logs PSNR for every image. The picture below is an illustration of the idea.</p>,
  },
  classical: {
    text: <p>Blob separation, rice-grain extraction, histogram equalisation and morphological denoising, all without a neural network.</p>,
  },
};
