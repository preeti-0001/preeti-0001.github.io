// All page copy that changes over time lives here.
const gh = 'https://github.com/preeti-0001';

export const links = {
  github: gh,
  linkedin: 'https://www.linkedin.com/in/preeti-dudi',
  instagram: 'https://instagram.com/dudi.01.preeti',
  email: 'prity.dudi@gmail.com',
  workshop: `${gh}/Robotics-Workshop`,
  course: 'https://preeti-0001.github.io/Robotics-Workshop/',
  quad: `${gh}/PID-controller`,
  planner: `${gh}/path-planning-algorithms`,
  pupil: `${gh}/Cognitive-Load-Estimation-using-Red-Light-Pupilometry`,
};

export const moreWork = [
  {
    title: 'Control systems for robots',
    text: 'Three notebooks: DC-motor joint control, the stable gain range of a self-balancing robot, and how a 150 ms camera delay destabilises a mobile robot.',
    tools: 'Python, python-control',
    link: `${gh}/Practical-Control-Systems-for-Robotic-Applications--Python-`,
  },
  {
    title: 'Low-light vision preprocessing',
    text: 'Adds sensor noise to dark ExDark images, then recovers edges with CLAHE, median filtering and Canny. Logs PSNR per image.',
    tools: 'Python, OpenCV',
    link: `${gh}/Robust-Vision-Preprocessing-Pipeline-for-Autonomous-Robots-in-Noisy-Environments`,
  },
  {
    title: 'Classical image processing',
    text: 'Blob separation, rice-grain extraction, histogram equalisation and morphological denoising, all without a neural network.',
    tools: 'OpenCV, NumPy',
    link: `${gh}/Image-Processing-Pipelines-using-OpenCV--Classical-Methods-`,
  },
  {
    title: 'Dexa, a local AI assistant',
    text: 'A task planner you can talk to. LLaMA 3 runs on your own machine through Ollama, with Coqui for speech.',
    tools: 'FastAPI, React, MongoDB',
    link: `${gh}/dexa`,
  },
];

export const experience = [
  {
    when: '2025 to 2027',
    what: 'M.Tech, Automation & Robotics',
    where: 'Defence Institute of Advanced Technology (DIAT), Pune',
    text: 'Kinematics, control, computer vision and ROS 2, with lab work in Python and MATLAB.',
  },
  {
    when: 'Mar to Jul 2025',
    what: 'Software Developer',
    where: 'Kalkine Solutions',
    text: 'Tuned backend services with caching and database work, and built data pipelines and logging.',
  },
  {
    when: 'Jun 2022 to Aug 2024',
    what: 'Software Engineer',
    where: 'Novoinvent Software, Noida',
    text: 'Led backend development: REST APIs, real-time data processing, and automation with queues and schedulers.',
  },
  {
    when: 'Jan 2021 to May 2022',
    what: 'Software Engineering Intern',
    where: 'Novoinvent Software, Noida',
    text: 'Built React Native interfaces, including a custom video player with offline downloads.',
  },
  {
    when: 'Graduated 2022',
    what: 'B.Tech, Information Technology',
    where: 'R.D. Engineering College, Ghaziabad (AKTU)',
    text: 'Finished with 83.6%.',
  },
];

export const skills = [
  ['Robot software', 'ROS 2, micro-ROS, rclpy, Gazebo'],
  ['Embedded', 'ESP32, Arduino, C/C++, L298N motor drivers, MPU-6050, encoders, ultrasonic and IR sensors'],
  ['Control and planning', 'PID and cascaded control, root locus, kinematics, Bug2, MATLAB'],
  ['Perception and ML', 'OpenCV, MediaPipe, PyTorch, reinforcement learning'],
  ['Software', 'Python, JavaScript, React, FastAPI, REST APIs, SQL, Docker, Git, Linux'],
];
