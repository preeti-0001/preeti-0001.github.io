// One entry per job profile. Each gets its own URL (/<slug>/), résumé, intro, project order and skills.
// The first entry is also what visitors see at the bare address.
// Kept free of imports from assets so vite.config.js can read it when it writes each page's <head>.
export const profiles = [
  {
    slug: 'robotics',
    short: 'Robotics Software Engineer',
    role: 'Robotics Software Engineer',
    resume: 'Preeti_Dudi_Robotics_Software_Engineer.docx',
    description: 'Robotics software engineer and M.Tech student at DIAT, Pune. ROS 2, micro-ROS, control, path planning and computer vision, with live demos.',
    intro: 'I build small robots and write what runs on them. M.Tech student at DIAT, with 3.5+ years in software before that.',
    first: ['linebot', 'rosbot', 'quad', 'planner', 'fingers', 'course'],
    skills: [
      ['Robot software and simulation', 'ROS 2, micro-ROS, rclpy, Gazebo, Genesis, URDF'],
      ['Control and planning', 'PID and cascaded control, root locus, kinematics, Bug2, MATLAB, python-control'],
      ['Perception', 'OpenCV, MediaPipe, colour tracking, visual servoing'],
      ['Embedded', 'ESP32, Arduino, NodeMCU, ESP-NOW, L298N, MPU-6050, HC-SR04, encoders'],
      ['Software', 'Python, C/C++, JavaScript, React, FastAPI, SQL, MongoDB, Docker, Git, Linux'],
    ],
  },
  {
    slug: 'embedded',
    short: 'Embedded Robotics Engineer',
    role: 'Embedded Robotics & Firmware Engineer',
    resume: 'Preeti_Dudi_Embedded_Robotics_Engineer.docx',
    description: 'Embedded robotics and firmware engineer in Pune. ESP32, Arduino, micro-ROS, motor control and sensors, on robots you can try in the browser.',
    intro: 'I write firmware for ESP32 and Arduino robots, from sensor wiring to 200 Hz control loops. M.Tech student at DIAT.',
    first: ['linebot', 'rosbot', 'course', 'quad', 'control'],
    skills: [
      ['Microcontrollers', 'ESP32, Arduino UNO, NodeMCU ESP8266, C/C++, UART, I2C'],
      ['Sensors and actuators', 'L298N, DC gearmotors, PWM, MPU-6050, HC-SR04, SG90, IR arrays, wheel encoders'],
      ['Wireless and middleware', 'ESP-NOW, micro-ROS over Wi-Fi, ROS 2, rclpy'],
      ['Control', 'PD, PID and cascaded loops, root locus, stability and latency analysis, MATLAB, python-control'],
      ['Software', 'Python, OpenCV, Linux, Git, technical writing and course design'],
    ],
  },
  {
    slug: 'computer-vision',
    short: 'Computer Vision Engineer',
    role: 'Computer Vision & Perception Engineer',
    resume: 'Preeti_Dudi_Computer_Vision_Engineer.docx',
    description: 'Computer vision engineer in Pune. OpenCV, MediaPipe and PyTorch for tracking, pupilometry, low-light imaging and robot perception.',
    intro: 'I write the part that sees: ball trackers, pupil measurement, images shot in the dark. M.Tech student at DIAT.',
    first: ['pupil', 'rosbot', 'lowlight', 'classical', 'fingers'],
    skills: [
      ['Image processing', 'OpenCV, MediaPipe Face Mesh and Hands, CLAHE, Otsu, Canny, morphology, HSV tracking'],
      ['3D vision', 'MANO hand meshes, signed distance fields, PointNet, CoACD, Trimesh'],
      ['Machine learning', 'PyTorch, gradient-boosted trees, PPO, IP-Adapter FaceID'],
      ['Robot perception', 'ROS 2, visual servoing, camera-delay analysis, real-time webcam and sensor pipelines'],
      ['Software', 'Python, C/C++, FastAPI, React, NumPy, SciPy, Docker, Git, Linux'],
    ],
  },
  {
    slug: 'research',
    short: 'Robotics Research Engineer',
    role: 'Robotics Research Engineer, Dexterous Manipulation & RL',
    resume: 'Preeti_Dudi_Robotics_Research_RL_Engineer.docx',
    description: 'Robotics researcher at DIAT, Pune, working on dexterous grasping across robot hands: GPU physics simulation, residual PPO and policy distillation.',
    intro: 'I study which fingers a robot hand needs, and how a grasp carries over from one hand to another. M.Tech student at DIAT.',
    first: ['fingers', 'dexcanvas', 'pupil', 'quad', 'rosbot', 'control'],
    skills: [
      ['Reinforcement and imitation learning', 'PyTorch, residual PPO, DAgger, behaviour cloning, PointNet'],
      ['Manipulation and simulation', 'Genesis, object-aware SDF inverse kinematics, CoACD, MANO, force closure, URDF'],
      ['Data and ML', 'Monotone gradient boosting, Shapley values, NumPy, SciPy, PyArrow, Hugging Face'],
      ['Robotics and perception', 'ROS 2, micro-ROS, OpenCV, MediaPipe, kinematics, PID, MATLAB'],
      ['Tools', 'Python, Linux, WSL2, CUDA batching, Pytest, LaTeX, Git, Docker'],
    ],
  },
  {
    slug: 'ai-ml',
    short: 'AI / ML Engineer',
    role: 'AI / ML & Generative AI Engineer',
    resume: 'Preeti_Dudi_AI_ML_GenAI_Engineer.docx',
    description: 'AI and ML engineer in Pune. Local LLM systems, multimodal video and speech pipelines, and applied machine learning with PyTorch.',
    intro: 'I build around models that run on your own machine: a video studio, a planner, grasp predictors. 3.5+ years in software.',
    first: ['multiverse', 'dexa', 'fingers', 'dexcanvas', 'pupil'],
    skills: [
      ['LLMs', 'Ollama (LLaMA 3, Qwen3), Lemonade Server on AMD XDNA 2, Google ADK, OpenAI API, prompt engineering'],
      ['Multimodal', 'ComfyUI, Wan 2.2, IP-Adapter FaceID, Qwen3-TTS, Coqui TTS, ACE-Step, nomic-embed-text, FFmpeg'],
      ['Machine learning', 'PyTorch, monotone gradient boosting, Shapley values, residual PPO, DAgger, PointNet'],
      ['Backend and data', 'Python, FastAPI, MongoDB, SQL, PyArrow, Hugging Face Hub, queues, caching'],
      ['Engineering', 'React, JavaScript, Docker, Git, Linux, Pytest'],
    ],
  },
  {
    slug: 'software',
    short: 'Software Engineer',
    role: 'Software Engineer, Backend & Full-Stack',
    resume: 'Preeti_Dudi_Software_Engineer_Backend_FullStack.docx',
    description: 'Backend and full-stack software engineer in Pune with 3.5+ years of experience. Python, FastAPI, React, MongoDB and data pipelines.',
    intro: '3.5+ years in backend and full-stack work, mostly Python and React. Now also an M.Tech student in robotics at DIAT.',
    first: ['multiverse', 'dexa', 'dexcanvas', 'course', 'pupil', 'planner'],
    skills: [
      ['Languages', 'Python, JavaScript, C/C++, SQL, HTML, CSS'],
      ['Backend', 'FastAPI, REST APIs, job queues and schedulers, real-time data processing, caching, structured logging'],
      ['Frontend and mobile', 'React, React Native, Vite, canvas and SVG simulations'],
      ['Data', 'MongoDB, relational SQL, PyArrow and Parquet, HTTP range reads, vector embeddings'],
      ['Tools and AI', 'Docker, Git, Linux, Pytest, Ollama, OpenCV, ROS 2'],
    ],
  },
];

export const SITE = 'https://preeti-0001.github.io';

export function profileFor(pathname) {
  const slug = pathname.split('/')[1];
  return profiles.find((p) => p.slug === slug) || profiles[0];
}

// Rewrites index.html's <head> for one profile, so link previews and search results match the page.
export function pageHtml(html, { slug, role, description }) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const title = esc(`Preeti Dudi, ${role}`);
  const url = `${SITE}/${slug}/`;
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
    [/(<meta property="og:title" content=")[^"]*/, `$1${title}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`],
    [/(<meta property="og:image" content=")[^"]*/, `$1${SITE}/og/${slug}.png`],
  ];
  return swaps.reduce((out, [find, put]) => {
    if (!find.test(out)) throw new Error(`index.html has nothing matching ${find}`);
    return out.replace(find, put);
  }, html);
}
