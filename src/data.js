// Links, parts and projects shared by every profile. What differs between profiles is in profiles.js.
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
  dexa: 'https://preeti-0001.github.io/dexa/',
  multiverse: 'https://preeti-0001.github.io/AI_Multiverse_Generator/',
  pupil: `https://preeti-0001.github.io/Cognitive-Load-Estimation-using-Red-Light-Pupilometry/`,
};

// Pins come from the sketches in Robotics-Workshop/course/code. h and tilt place each photo on the bench.
export const parts = [
  { id: 'chassis-metal', name: 'Metal chassis', h: 175, tilt: -4, job: 'LineBot’s body: two yellow gearmotors on a red plate, with the driver on top and line sensors at the front.', pins: { LineBot: 'Driven through the L298N' } },
  { id: 'uno', name: 'Arduino UNO', h: 155, tilt: 3, job: 'Runs the line follower, a PD loop at a steady 200 Hz.', pins: { LineBot: '03_linebot.ino' } },
  { id: 'ir-hw201', name: 'IR line sensor', h: 150, tilt: -8, job: 'Tells black tape from floor. Three of them sit side by side at the front.', pins: { LineBot: 'Left A0, centre A1, right A2' } },
  { id: 'l298n', name: 'L298N motor driver', h: 150, tilt: 5, job: 'Turns small logic signals into motor current. PWM is capped because these are roughly 6 V motors on an 11 V pack.', pins: { LineBot: 'Left 5, 7, 8. Right 6, 9, 10', ROSBot: 'Left 25, 26, 27. Right 33, 14, 13' } },
  { id: 'nodemcu', name: 'NodeMCU ESP8266', h: 135, tilt: -3, job: 'One in your hand, one on the robot. The first reads your hand’s tilt and radios it over; the second passes it to the UNO.', pins: { LineBot: 'D4 to UNO D12, over ESP-NOW' } },
  { id: 'mpu6050', name: 'MPU-6050 motion sensor', h: 105, tilt: 7, job: 'Senses hand tilt in LineBot’s remote. On ROSBot, its gyro tracks which way the robot is facing.', pins: { LineBot: 'Remote: SDA D2, SCL D1', ROSBot: 'SDA 21, SCL 22, sent as /yaw' } },
  { id: 'chassis-acrylic', name: 'Acrylic chassis', h: 165, tilt: 4, job: 'ROSBot’s body, with slotted encoder discs on the motor shafts for counting wheel turns.', pins: { ROSBot: 'Encoders on 34 and 35' } },
  { id: 'esp32', name: 'ESP32', h: 175, tilt: -5, job: 'Runs micro-ROS, so the robot shows up on WiFi as a normal ROS 2 node.', pins: { ROSBot: 'Listens to /cmd_vel' } },
  { id: 'hc-sr04', name: 'HC-SR04 ultrasonic', h: 105, tilt: 2, job: 'Measures distance by echo. The robot won’t drive forward into anything closer than 15 cm.', pins: { ROSBot: 'Trig 23, echo 18 through a 1k/2k divider' } },
  { id: 'servo-sg90', name: 'SG90 servo', h: 125, tilt: -6, job: 'Swings the ultrasonic sensor from side to side, like a small radar.', pins: { ROSBot: 'Pin 19, set by /servo_angle' } },
  { id: 'battery-18650', name: '18650 battery holder', h: 150, tilt: 8, job: 'Holds three lithium cells in series, wired through a protection board.', pins: { ROSBot: '11.1 V nominal' } },
  { id: 'ball', name: 'Orange ball', h: 105, tilt: 0, job: 'The remote control. Orange stands out from most rooms, so simple colour matching is enough to find it.', pins: { ROSBot: 'Tracked by ball_tracker.py' } },
];

const file = (name) => `https://commons.wikimedia.org/wiki/File:${name}`;
const by = (v) => `https://creativecommons.org/licenses/${v}/`;
// Licences require these credits. All photos had their background removed, and some were cropped or brightened.
export const credits = [
  { what: 'Arduino UNO', who: 'SparkFun Electronics', licence: 'CC BY 2.0', url: file('Arduino_Uno_-_R3.jpg'), terms: by('by/2.0') },
  { what: 'Ball', who: 'Ken Teegardin', licence: 'CC BY 2.0', url: file('Orange_Ping_Pong_Ball_Close-up_(5864197488).jpg'), terms: by('by/2.0') },
  { what: 'ESP32', who: 'Edwiyanto', licence: 'CC BY-SA 4.0', url: file('ESP32.jpg'), terms: by('by-sa/4.0') },
  { what: 'NodeMCU', who: 'Vowstar', licence: 'CC BY-SA 4.0', url: file('NodeMCU_DEVKIT_1.0.jpg'), terms: by('by-sa/4.0') },
  { what: 'HC-SR04', who: 'Suyash Dwivedi', licence: 'CC BY-SA 4.0', url: file('HC_SR04_Ultrasonic_Module.jpg'), terms: by('by-sa/4.0') },
  { what: 'SG90 servo', who: 'Suyash Dwivedi', licence: 'CC BY-SA 4.0', url: file('Tower_Pro_SG90_micro_servo_motor.jpg'), terms: by('by-sa/4.0') },
  { what: 'MPU-6050', who: 'Nevit Dilmen', licence: 'CC BY-SA 3.0', url: file('GY-521_MPU-6050_Module_3_Axis_Gyroscope_%2B_Accelerometer_0487.jpg'), terms: by('by-sa/3.0') },
  { what: 'L298N, line sensor and gearmotor', who: 'Luiz Augusto Souza de Mesquita', licence: 'CC0', url: file('Módulo_Driver_de_Motor_Ponte_H_L298N_(Vista_Superior).png'), terms: 'https://creativecommons.org/publicdomain/zero/1.0/' },
  { what: 'Battery holder', who: 'Retired electrician', licence: 'CC0', url: file('Comparison_of_18650_and_21700_battery_compartments_02.jpg'), terms: 'https://creativecommons.org/publicdomain/zero/1.0/' },
];

// Every project card, in default order. Each profile moves its own picks to the front.
// `line` is the one-liner on the card; the longer text and demo are in details.jsx.
export const projects = {
  linebot: { title: 'LineBot', line: 'Arduino line follower', tag: 'Live demo', tools: 'Arduino UNO, C++, ESP-NOW, L298N, MPU-6050', links: [['Firmware', links.workshop]] },
  rosbot: { title: 'ROSBot', line: 'ROS 2 robot you drive with a ball', tag: 'Live demo', tools: 'ESP32, micro-ROS, ROS 2, OpenCV', links: [['Source', links.workshop]] },
  fingers: { title: 'Minimum Finger', line: 'How many fingers a grasp needs', tag: 'Live demo', tools: 'Research at DIAT. Genesis, PyTorch, CoACD, SciPy' },
  quad: { title: 'Quadcopter control', line: 'Cascaded PID flight simulation', tag: 'Live demo', tools: 'Python, control theory', links: [['Equations and source', links.quad]] },
  planner: { title: 'Bug2 path planner', line: 'Reaching a goal without a map', tag: 'Live demo', tools: 'Python, Pygame', links: [['Source', links.planner]] },
  pupil: { title: 'Pupil tracker', line: 'Mental effort from a webcam', tag: 'Live demo', tools: 'OpenCV, MediaPipe, Pygame, JavaScript', links: [['Project website', links.pupil]] },
  multiverse: { title: 'AI Multiverse', line: 'Invent a world, get an episode', tag: 'Video', tools: 'Python, Ollama, ComfyUI, MongoDB, FFmpeg', links: [['Project website', links.multiverse], ['Source', `${gh}/AI_Multiverse_Generator`]] },
  dexa: { title: 'Dexa', line: 'One next thing, for adults with ADHD', tag: 'Live demo', tools: 'FastAPI, React, MongoDB, Capacitor, AWS Lambda', links: [['Project website', links.dexa], ['Source', `${gh}/dexa`]] },
  dexcanvas: { title: 'DexCanvas loader', line: 'Streams a 958 GB dataset', tools: 'Python, PyArrow, Hugging Face, Genesis, Pytest' },
  course: { title: 'Robot Quest', line: 'Free five-day robot course', tools: 'HTML, JavaScript, Arduino, ROS 2', links: [['Take the course', links.course]] },
  control: { title: 'Control notebooks', line: 'Motors, balance and delay', tools: 'Python, python-control', links: [['Notebooks', `${gh}/Practical-Control-Systems-for-Robotic-Applications--Python-`]] },
  lowlight: { title: 'Low-light vision', line: 'Finding edges in the dark', tools: 'Python, OpenCV', links: [['Source', `${gh}/Robust-Vision-Preprocessing-Pipeline-for-Autonomous-Robots-in-Noisy-Environments`]] },
  classical: { title: 'Classical vision', line: 'Counting rice, no neural net', tools: 'OpenCV, NumPy', links: [['Source', `${gh}/Image-Processing-Pipelines-using-OpenCV--Classical-Methods-`]] },
};

export const experience = [
  {
    when: '2025 to 2027',
    what: 'M.Tech, Automation & Robotics',
    where: 'Defence Institute of Advanced Technology (DIAT), Pune',
    text: 'Kinematics, control, computer vision, ROS 2, dexterous manipulation and reinforcement learning, in Python and MATLAB.',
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
