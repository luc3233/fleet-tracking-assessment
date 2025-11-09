export interface Trip {
id: string;
name: string;
driver: { id: string; name: string; phone?: string };
vehicle: { id: string; plate: string; type?: string };
eventsCount: number;
startTime: string; // ISO
endTime?: string; // ISO
status: 'active'|'paused'|'cancelled'|'completed'|'delayed';
}