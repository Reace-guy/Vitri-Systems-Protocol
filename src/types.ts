/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DroneStatus {
  IDLE = 'IDLE',
  MISSION = 'MISSION',
  CHARGING = 'CHARGING',
  EMERGENCY = 'EMERGENCY',
  MAINTENANCE = 'MAINTENANCE',
}

export interface DroneTelemetry {
  battery: number;
  altitude: number;
  speed: number;
  signalStrength: number;
  status: DroneStatus;
  currentLocation: { lat: number; lng: number };
  heading: number;
}

export interface WeatherData {
  temp: number;
  windSpeed: number;
  visibility: string;
  prediction: string;
  precipitation: number;
}

export interface TrafficUpdate {
  location: string;
  status: 'CLEAR' | 'CONGESTED' | 'BLOCKED';
  delay: number;
}

export interface HazardAlert {
  id: string;
  type: 'FIRE' | 'FLOOD' | 'CHEMICAL' | 'BIO';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  location: string;
  timestamp: string;
}

export interface AccidentEntry {
  id: string;
  date: string;
  location: string;
  cause: string;
  resolution: string;
  droneModel: string;
  videoUrl?: string;
}

export interface RescueMission {
  id: string;
  date: string;
  type: string;
  result: 'SUCCESS' | 'PARTIAL' | 'FAILED';
  path: { lat: number; lng: number }[];
  videoUrl?: string;
}

export type Persona = 'PERSONNEL' | 'CIVILIAN';

export interface AppState {
  isVerified: boolean;
  persona: Persona | null;
  activeTab: 'mission' | 'archive';
  overridden: boolean;
}
