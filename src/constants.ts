import { 
  DroneStatus, 
  AccidentEntry, 
  RescueMission, 
  HazardAlert,
  TrafficUpdate
} from './types';

export const MOCK_TELEMETRY = {
  battery: 78,
  altitude: 120,
  speed: 45,
  signalStrength: 92,
  status: DroneStatus.MISSION,
  currentLocation: { lat: 40.7128, lng: -74.0060 },
  heading: 185,
};

export const MOCK_WEATHER = {
  temp: 22,
  windSpeed: 12,
  visibility: '10km',
  prediction: 'Storm expected in 4h',
  precipitation: 15,
};

export const MOCK_TRAFFIC: TrafficUpdate[] = [
  { location: 'Main St & 5th Ave', status: 'BLOCKED', delay: 45 },
  { location: 'Highway 101 North', status: 'CONGESTED', delay: 15 },
  { location: 'Broadway Gate', status: 'CLEAR', delay: 0 },
];

export const MOCK_HAZARDS: HazardAlert[] = [
  { id: 'h1', type: 'FIRE', severity: 'CRITICAL', location: 'Industrial Zone B', timestamp: '14:22' },
  { id: 'h2', type: 'FLOOD', severity: 'MEDIUM', location: 'Riverside Walk', timestamp: '15:10' },
];

export const MOCK_ACCIDENTS: AccidentEntry[] = [
  {
    id: 'acc-004',
    date: '2026-05-02',
    location: 'Sector A-4 North Road',
    cause: 'High-speed collision / Rollover',
    resolution: 'Emergency kit deployed via drone, medical team dispatched, victim stabilized',
    droneModel: 'Aegis X-2 (Tactical)',
    videoUrl: '/openart-02177771850727700000000000000000000ffffc0a89a6199f9fb_1777718607432_61cd5e88.mp4'
  },
  {
    id: 'acc-001',
    date: '2025-12-12',
    location: 'Sector 7 Power Grid',
    cause: 'Ice Storm / Power Line Failure',
    resolution: 'Automatic shutoff, drone surveillance deployed for spark monitoring',
    droneModel: 'Aegis X-1',
    videoUrl: '/winter-storm.mp4'
  },
  {
    id: 'acc-002',
    date: '2026-01-05',
    location: 'Cloud Port Hub',
    cause: 'Bird Strike',
    resolution: 'Rerouted to maintenance port',
    droneModel: 'Aegis X-2',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-a-winding-road-in-the-mountains-41133-large.mp4'
  }
];

export const MOCK_RESCUES: RescueMission[] = [
  {
    id: 'r-1',
    date: '2026-04-15',
    type: 'Winter Medical Delivery',
    result: 'SUCCESS',
    videoUrl: 'https://www.youtube.com/shorts/EhK0upD6FyQ',
    path: [
      { lat: 40.7128, lng: -74.0060 },
      { lat: 40.7150, lng: -74.0100 },
      { lat: 40.7200, lng: -74.0150 }
    ]
  },
  {
    id: 'r-2',
    date: '2026-04-22',
    type: 'Roadside Optimization',
    result: 'SUCCESS',
    videoUrl: '/fix-tire.mp4',
    path: [
      { lat: 40.7000, lng: -74.0000 },
      { lat: 40.7050, lng: -74.0050 }
    ]
  },
  {
    id: 'r-3',
    date: '2026-04-30',
    type: 'Search & Recovery',
    result: 'SUCCESS',
    videoUrl: 'https://www.youtube.com/watch?v=-sFRmH9mzTQ',
    path: [
      { lat: 40.7100, lng: -74.1000 },
      { lat: 40.7150, lng: -74.1050 }
    ]
  }
];
