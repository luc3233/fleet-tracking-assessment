// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { BehaviorSubject } from 'rxjs';
// import { firstValueFrom } from 'rxjs';

// export interface FleetEvent {
//   event_id: string;
//   event_type: string;
//   timestamp: string;
//   vehicle_id?: string;
//   trip_id?: string;
//   location?: { lat: number; lng: number };
//   [key: string]: any;
// }

// @Injectable({ providedIn: 'root' })
// export class SimulationService {
//   private events: FleetEvent[] = [];
//   private idx = 0;
//   private playing = false;
//   private speed = 1; // multiplier
//   private simTime: Date | null = null;
//   private tickIntervalMs = 500; // wallclock tick

//   private currentEventSubject = new BehaviorSubject<FleetEvent | null>(null);
//   currentEvent$ = this.currentEventSubject.asObservable();

//   private simTimeSubject = new BehaviorSubject<Date | null>(null);
//   simTime$ = this.simTimeSubject.asObservable();

//   private timerHandle: any = null;

//   constructor(private http: HttpClient) {}

//   async loadIndex(): Promise<string[]> {
//     const url = '/assets/fallback/index.json';
//     const res = await firstValueFrom(this.http.get<string[] | null>(url));
//     return res || [];
//   }

//   async loadAll(): Promise<void> {
//     const files = await this.loadIndex();
//     const loaders = files.map(f => firstValueFrom(this.http.get<FleetEvent[] | null>(`/assets/fallback/${f}`)));
//     const arrays = await Promise.all(loaders);
//     const flat = arrays.flat().filter((x): x is FleetEvent => !!x);
//     this.events = flat.sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
//     if (this.events.length > 0) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//       this.idx = 0;
//     }
//   }

//   start() {
//     if (!this.events.length) return;
//     if (this.playing) return;
//     this.playing = true;
//     this.timerHandle = setInterval(() => this.tick(), this.tickIntervalMs);
//   }

//   pause() {
//     this.playing = false;
//     if (this.timerHandle) {
//       clearInterval(this.timerHandle);
//       this.timerHandle = null;
//     }
//   }

//   setSpeed(mult: number) {
//     this.speed = mult;
//   }

//   reset() {
//     this.pause();
//     this.idx = 0;
//     if (this.events.length) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//     }
//     this.currentEventSubject.next(null);
//   }

//   private tick() {
//     if (!this.playing || !this.simTime) return;
//     const advanceMs = this.tickIntervalMs * this.speed;
//     this.simTime = new Date(this.simTime.getTime() + advanceMs);
//     this.simTimeSubject.next(this.simTime);

//     while (this.idx < this.events.length && new Date(this.events[this.idx].timestamp).getTime() <= this.simTime.getTime()) {
//       const ev = this.events[this.idx++];
//       this.currentEventSubject.next(ev);
//     }

//     if (this.idx >= this.events.length) this.pause();
//   }
// }
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { BehaviorSubject, firstValueFrom } from 'rxjs';

// export interface FleetEvent {
//   event_id: string;
//   event_type: string;
//   timestamp: string;
//   vehicle_id?: string;
//   trip_id?: string;
//   location?: { lat: number; lng: number };
//   // allow extra fields from the dataset
//   [key: string]: any;
// }

// @Injectable({ providedIn: 'root' })
// export class SimulationService {
//   private events: FleetEvent[] = [];
//   private idx = 0;
//   private playing = false;
//   private speed = 1; // multiplier
//   private simTime: Date | null = null;
//   private tickIntervalMs = 500; // wallclock tick

//   private currentEventSubject = new BehaviorSubject<FleetEvent | null>(null);
//   currentEvent$ = this.currentEventSubject.asObservable();

//   private simTimeSubject = new BehaviorSubject<Date | null>(null);
//   simTime$ = this.simTimeSubject.asObservable();

//   private timerHandle: any = null;

//   constructor(private http: HttpClient) {}

//   async loadIndex(): Promise<string[]> {
//     const url = '/assets/fallback/index.json';
//     const res = await firstValueFrom(this.http.get<string[] | null>(url));
//     return res || [];
//   }

//   async loadAll(): Promise<void> {
//     const files = await this.loadIndex();
//     const loaders = files.map(f => firstValueFrom(this.http.get<FleetEvent[] | null>(`/assets/fallback/${f}`)));
//     const arrays = await Promise.all(loaders);
//     const flat = arrays.flat().filter((x): x is FleetEvent => !!x);
//     this.events = flat.sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
//     if (this.events.length > 0) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//       this.idx = 0;
//     }
//   }

//   start() {
//     if (!this.events.length) return;
//     if (this.playing) return;
//     this.playing = true;
//     this.timerHandle = setInterval(() => this.tick(), this.tickIntervalMs);
//   }

//   pause() {
//     this.playing = false;
//     if (this.timerHandle) {
//       clearInterval(this.timerHandle);
//       this.timerHandle = null;
//     }
//   }

//   setSpeed(mult: number) {
//     this.speed = mult;
//   }

//   reset() {
//     this.pause();
//     this.idx = 0;
//     if (this.events.length) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//     }
//     this.currentEventSubject.next(null);
//   }

//   private tick() {
//     if (!this.playing || !this.simTime) return;
//     const advanceMs = this.tickIntervalMs * this.speed;
//     this.simTime = new Date(this.simTime.getTime() + advanceMs);
//     this.simTimeSubject.next(this.simTime);

//     while (this.idx < this.events.length && new Date(this.events[this.idx].timestamp).getTime() <= this.simTime.getTime()) {
//       const ev = this.events[this.idx++];
//       this.currentEventSubject.next(ev);
//     }

//     if (this.idx >= this.events.length) this.pause();
//   }
// }
// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { BehaviorSubject } from 'rxjs';
// import { firstValueFrom } from 'rxjs';

// export interface FleetEvent {
//   event_id: string;
//   event_type: string;
//   timestamp: string;
//   vehicle_id?: string;
//   trip_id?: string;
//   location?: { lat: number; lng: number };
//   [key: string]: any;
// }

// @Injectable({ providedIn: 'root' })
// export class SimulationService {
//   private events: FleetEvent[] = [];
//   private idx = 0;
//   private playing = false;
//   private speed = 1; // multiplier
//   private simTime: Date | null = null;
//   private tickIntervalMs = 500; // wallclock tick

//   private currentEventSubject = new BehaviorSubject<FleetEvent | null>(null);
//   currentEvent$ = this.currentEventSubject.asObservable();

//   private simTimeSubject = new BehaviorSubject<Date | null>(null);
//   simTime$ = this.simTimeSubject.asObservable();

//   private timerHandle: any = null;

//   constructor(private http: HttpClient) {}

//   async loadIndex(): Promise<string[]> {
//     const url = '/assets/fallback/index.json';
//     const res = await firstValueFrom(this.http.get<string[] | null>(url));
//     return res || [];
//   }

//   async loadAll(): Promise<void> {
//     const files = await this.loadIndex();
//   const loaders = files.map(f => firstValueFrom(this.http.get<FleetEvent[] | null>(`/assets/fallback/${f}`)));
//   const arrays = await Promise.all(loaders);
//   // flatten and remove any null/undefined
//   const flat = arrays.flat().filter((x): x is FleetEvent => !!x);
//   this.events = flat.sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
//     if (this.events.length > 0) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//       this.idx = 0;
//     }
//   }

//   start() {
//     if (!this.events.length) return;
//     if (this.playing) return;
//     this.playing = true;
//     this.timerHandle = setInterval(() => this.tick(), this.tickIntervalMs);
//   }

//   pause() {
//     this.playing = false;
//     if (this.timerHandle) {
//       clearInterval(this.timerHandle);
//       this.timerHandle = null;
//     }
//   }

//   setSpeed(mult: number) {
//     this.speed = mult;
//   }

//   reset() {
//     this.pause();
//     this.idx = 0;
//     if (this.events.length) {
//       this.simTime = new Date(this.events[0].timestamp);
//       this.simTimeSubject.next(this.simTime);
//     }
//     this.currentEventSubject.next(null);
//   }

//   private tick() {
//     if (!this.playing || !this.simTime) return;
//     // advance simTime by tickIntervalMs * speed
//     const advanceMs = this.tickIntervalMs * this.speed;
//     this.simTime = new Date(this.simTime.getTime() + advanceMs);
//     this.simTimeSubject.next(this.simTime);

//     // emit all events whose timestamp <= simTime
//     while (this.idx < this.events.length && new Date(this.events[this.idx].timestamp).getTime() <= this.simTime.getTime()) {
//       const ev = this.events[this.idx++];
//       this.currentEventSubject.next(ev);
//     }
//     // when finished, pause
//     if (this.idx >= this.events.length) this.pause();
//   }
// }
