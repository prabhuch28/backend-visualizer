
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Database, GripVertical, KeyRound, Mail, Network, Trash2, FileText, UploadCloud, Warehouse, Clock } from "lucide-react";

export type PlaygroundComponent = {
    id: string;
    name: string;
    icon: LucideIcon;
    instanceId: string;
}

export const API_ENDPOINT = { id: 'api', name: "API Endpoint", icon: Network };
export const DATABASE_QUERY = { id: 'db-query', name: "Database Query", icon: Database };
export const AUTH_MIDDLEWARE = { id: 'auth', name: "Auth Middleware", icon: KeyRound };
export const EMAIL_SERVICE = { id: 'email', name: "Email Service", icon: Mail };
export const LOGGER = { id: 'logger', name: "Logger", icon: FileText };
export const FILE_STORAGE = { id: 'file-storage', name: "File Storage", icon: UploadCloud };
export const CACHE = { id: 'cache', name: "Cache", icon: Warehouse };
export const SCHEDULED_TASK = { id: 'scheduled-task', name: "Scheduled Task", icon: Clock };
