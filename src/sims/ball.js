// "joystick" mode of ball_tracker.py plus applyDrive() from the ESP32 firmware,
// both in github.com/preeti-0001/Robotics-Workshop.
export const TRACK_WIDTH = 0.13; // m
const MAX_LINEAR = 0.25; // m/s
const MAX_ANGULAR = 2.0; // rad/s

export function deadzone(v, dz = 0.15) {
  return Math.abs(v) < dz ? 0 : (v - dz * Math.sign(v)) / (1 - dz);
}

// dx, dy: ball offset from the image centre, -1..1 (right and up positive)
export function ballToTwist(dx, dy) {
  return { v: deadzone(dy) * MAX_LINEAR, w: -deadzone(dx) * MAX_ANGULAR };
}

export function wheelSpeeds({ v, w }) {
  return { left: v - (w * TRACK_WIDTH) / 2, right: v + (w * TRACK_WIDTH) / 2 };
}
