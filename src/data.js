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

// Pins come from the sketches in Robotics-Workshop/course/code. h and tilt place each photo on the bench.
export const parts = [
  { id: 'chassis-metal', name: 'Metal chassis', h: 175, tilt: -4, job: 'LineBot’s body: two yellow gearmotors and a ball caster on a red plate.', pins: { LineBot: 'Driven through the L298N' } },
  { id: 'uno', name: 'Arduino UNO', h: 190, tilt: 3, job: 'Runs the line follower, a PD loop at a steady 200 Hz.', pins: { LineBot: '03_linebot.ino' } },
  { id: 'ir-hw201', name: 'IR line sensor', h: 150, tilt: -8, job: 'Tells black tape from floor. Three of them sit side by side at the front.', pins: { LineBot: 'Left A0, centre A1, right A2' } },
  { id: 'l298n', name: 'L298N motor driver', h: 150, tilt: 5, job: 'Turns small logic signals into motor current. PWM is capped because these are roughly 6 V motors on an 11 V pack.', pins: { LineBot: 'Left 5, 7, 8. Right 6, 9, 10', ROSBot: 'Left 25, 26, 27. Right 33, 14, 13' } },
  { id: 'nodemcu', name: 'NodeMCU ESP8266', h: 150, tilt: -3, job: 'One in your hand, one on the robot. The first reads your hand’s tilt and radios it over; the second passes it to the UNO.', pins: { LineBot: 'D4 to UNO D12, over ESP-NOW' } },
  { id: 'mpu6050', name: 'MPU-6050 motion sensor', h: 105, tilt: 7, job: 'Senses hand tilt in LineBot’s remote. On ROSBot, its gyro tracks which way the robot is facing.', pins: { LineBot: 'Remote: SDA D2, SCL D1', ROSBot: 'SDA 21, SCL 22, sent as /yaw' } },
  { id: 'chassis-acrylic', name: 'Acrylic chassis', h: 165, tilt: 4, job: 'ROSBot’s body, with slotted encoder discs on the motor shafts for counting wheel turns.', pins: { ROSBot: 'Encoders on 34 and 35' } },
  { id: 'esp32', name: 'ESP32', h: 175, tilt: -5, job: 'Runs micro-ROS, so the robot shows up on WiFi as a normal ROS 2 node.', pins: { ROSBot: 'Listens to /cmd_vel' } },
  { id: 'hc-sr04', name: 'HC-SR04 ultrasonic', h: 130, tilt: 2, job: 'Measures distance by echo. The robot won’t drive forward into anything closer than 15 cm.', pins: { ROSBot: 'Trig 23, echo 18 through a 1k/2k divider' } },
  { id: 'servo-sg90', name: 'SG90 servo', h: 125, tilt: -6, job: 'Swings the ultrasonic sensor from side to side, like a small radar.', pins: { ROSBot: 'Pin 19, set by /servo_angle' } },
  { id: 'battery-18650', name: '18650 cells', h: 150, tilt: 8, job: 'Three lithium cells in series, behind a protection board.', pins: { ROSBot: '11.1 V nominal' } },
];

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
