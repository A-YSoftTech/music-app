export interface RevenueData {
  period: string;
  revenue: number;
}

export interface DspData {
  store: string;
  revenue: number;
}

export interface StreamingData {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number;
}

export interface CallerTuneData {
  period: string;
  jio: number;
  airtel: number;
  vi: number;
}

export interface ArtistReport {
  id: number;
  artist: string;
  revenue: number;
  total: number;
}

export interface AlbumReport {
  id: number;
  release: string;
  artist: string;
  projectCode: string;
  revenue: number;
  total: number;
}