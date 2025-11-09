export interface FleetEvent {
id: string;
tripId: string;
type: string; // use enum from FLEET_TRACKING_EVENT_TYPES
timestamp: string; // ISO
lat: number;
lng: number;
speed?: number;
odometer?: number;
payload?: any; // extra metadata
}