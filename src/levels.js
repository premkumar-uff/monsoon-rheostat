import {
  createRheostat,
  createConveyor,
  createMirror,
  createSwitch,
  createRunoffZone,
  createCrate,
} from './entities.js';

export const LEVELS = [
  {
    id: 1,
    name: 'Calm Terrace Sluice',
    subtitle: 'Vary coil resistance [↑/↓] to space out crates and prevent collisions.',
    goal: { x: 840, y: 300 },
    build: () => ({
      rheostats: [createRheostat('r1', 260, 180, 50)],
      conveyors: [createConveyor('c1', 100, 260, 760, 80, 1, 0, 'r1')],
      mirrors: [],
      switches: [],
      runoffs: [],
      crates: [createCrate(130, 300), createCrate(230, 300)],
    }),
  },
  {
    id: 2,
    name: 'Mirror & Runoff Sluice',
    subtitle: 'Toggle switches [Space] to rotate mirrors 45° and dodge monsoon runoff.',
    goal: { x: 820, y: 460 },
    build: () => ({
      rheostats: [
        createRheostat('r1', 220, 140, 40),
        createRheostat('r2', 580, 140, 60),
      ],
      conveyors: [
        createConveyor('c1', 100, 220, 440, 70, 1, 0, 'r1'),
        createConveyor('c2', 500, 220, 70, 280, 0, 1, 'r2'),
        createConveyor('c3', 500, 430, 340, 70, 1, 0, 'r2'),
      ],
      mirrors: [createMirror('m1', 535, 255, 45)],
      switches: [createSwitch('s1', 380, 140, ['m1'])],
      runoffs: [createRunoffZone(320, 210, 90, 90, 5.5, 0)],
      crates: [createCrate(130, 255), createCrate(220, 255), createCrate(310, 255)],
    }),
  },
  {
    id: 3,
    name: 'Twin-Terrace Cascade',
    subtitle: 'Modulate two sluice channels with staggered crate timing.',
    goal: { x: 840, y: 450 },
    build: () => ({
      rheostats: [
        createRheostat('r1', 200, 120, 30),
        createRheostat('r2', 640, 120, 70),
      ],
      conveyors: [
        createConveyor('c1', 80, 180, 480, 70, 1, 0, 'r1'),
        createConveyor('c2', 520, 180, 70, 300, 0, 1, 'r2'),
        createConveyor('c3', 520, 415, 340, 70, 1, 0, 'r2'),
      ],
      mirrors: [createMirror('m1', 555, 215, 0)],
      switches: [createSwitch('s1', 420, 120, ['m1'])],
      runoffs: [
        createRunoffZone(260, 175, 80, 80, 5.0, 0),
        createRunoffZone(515, 300, 80, 80, 5.0, 2.5),
      ],
      crates: [createCrate(110, 215), createCrate(200, 215), createCrate(290, 215)],
    }),
  },
  {
    id: 4,
    name: 'Monsoon Surge',
    subtitle: 'Faster runoff waves across three rheostat nodes.',
    goal: { x: 840, y: 160 },
    build: () => ({
      rheostats: [
        createRheostat('r1', 180, 520, 50),
        createRheostat('r2', 460, 520, 40),
        createRheostat('r3', 720, 520, 60),
      ],
      conveyors: [
        createConveyor('c1', 80, 380, 360, 70, 1, 0, 'r1'),
        createConveyor('c2', 400, 130, 70, 320, 0, -1, 'r2'),
        createConveyor('c3', 400, 125, 460, 70, 1, 0, 'r3'),
      ],
      mirrors: [createMirror('m1', 435, 415, 45)],
      switches: [createSwitch('s1', 320, 520, ['m1'])],
      runoffs: [
        createRunoffZone(220, 375, 85, 80, 4.4, 0),
        createRunoffZone(580, 120, 90, 80, 4.4, 2.2),
      ],
      crates: [createCrate(110, 415), createCrate(195, 415), createCrate(280, 415), createCrate(365, 415)],
    }),
  },
  {
    id: 5,
    name: 'Cross-Channel Sluice',
    subtitle: 'Coordinate three rheostats and dual 45° mirror switches.',
    goal: { x: 840, y: 460 },
    build: () => ({
      rheostats: [
        createRheostat('r1', 180, 100, 40),
        createRheostat('r2', 480, 100, 50),
        createRheostat('r3', 760, 100, 60),
      ],
      conveyors: [
        createConveyor('c1', 80, 180, 360, 70, 1, 0, 'r1'),
        createConveyor('c2', 400, 180, 70, 310, 0, 1, 'r2'),
        createConveyor('c3', 400, 425, 460, 70, 1, 0, 'r3'),
      ],
      mirrors: [
        createMirror('m1', 435, 215, 0),
        createMirror('m2', 435, 460, 45),
      ],
      switches: [
        createSwitch('s1', 330, 100, ['m1']),
        createSwitch('s2', 620, 100, ['m2']),
      ],
      runoffs: [
        createRunoffZone(240, 175, 80, 80, 4.2, 0),
        createRunoffZone(600, 420, 90, 80, 4.2, 2.1),
      ],
      crates: [createCrate(110, 215), createCrate(195, 215), createCrate(280, 215), createCrate(365, 215)],
    }),
  },
  {
    id: 6,
    name: 'Master Monsoon',
    subtitle: 'High-throughput sluice with rapid runoff surges!',
    goal: { x: 850, y: 300 },
    build: () => ({
      rheostats: [
        createRheostat('r1', 160, 120, 30),
        createRheostat('r2', 380, 120, 50),
        createRheostat('r3', 600, 120, 70),
        createRheostat('r4', 820, 120, 40),
      ],
      conveyors: [
        createConveyor('c1', 70, 260, 800, 80, 1, 0, 'r2'),
      ],
      mirrors: [createMirror('m1', 480, 300, 45)],
      switches: [createSwitch('s1', 480, 120, ['m1'])],
      runoffs: [
        createRunoffZone(240, 255, 85, 90, 3.8, 0),
        createRunoffZone(560, 255, 85, 90, 3.8, 1.9),
      ],
      crates: [
        createCrate(95, 300),
        createCrate(175, 300),
        createCrate(255, 300),
        createCrate(335, 300),
        createCrate(415, 300),
      ],
    }),
  },
];
