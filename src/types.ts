export interface LeadData {
  name: string;
  phone: string;
  agreed: boolean;
  type?: string; // e.g., "consultation", "appointment", "myth"
  implantType?: string; // "Osstem" or "NeoDent"
}

export interface WorkItem {
  id: number;
  originalUrl: string;
  caption: string;
}

export interface MythItem {
  id: number;
  title: string;
  isTrue: boolean;
  crossedText: string;
  replacementText: string;
  explanation: string;
}
