export type ConsoleCategory = 'PlayStation' | 'Xbox' | 'Nintendo' | 'Retro' | 'Handheld';

export type ConsoleCondition = 'New' | 'Used - Excellent' | 'Refurbished';

export interface Console {
  id: string;
  image?: string;
  category: ConsoleCategory;
  name: string;
  storageCapacity?: string;
  firmwareVersion?: string;
  includedAccessories: string[];
  condition: ConsoleCondition;
  price: number;
  quantityAvailable: number;
  externalId?: string;
}

export type RequestStatus = 'Pending' | 'In Progress' | 'Completed' | 'Delivered';

export type GameInstallationStatus = 'Not Started' | 'Installed' | 'Failed';

export interface Game {
  id: string;
  name: string;
  estimatedSizeGB: number;
  status: GameInstallationStatus;
  notes?: string;
  externalId?: string;
}

export interface InstallationRequest {
  id: string;
  customerName: string;
  phoneNumber: string;
  consoleId?: string; // ID of the console from StoreModule
  consoleName: string; // From store or free-text
  category: ConsoleCategory; // Auto-populated or free-text
  receivedDate: string;
  status: RequestStatus;
  notes?: string;
  games: Game[];
}

export interface APIConfig {
  baseUrl: string;
  apiKey: string;
  supportConsoles: boolean;
  supportGames: boolean;
}
