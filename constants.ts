import { RevenueData, DspData, StreamingData, CallerTuneData, ArtistReport, AlbumReport } from './types';

export const REVENUE_DATA: RevenueData[] = [
  { period: 'Sep-24', revenue: 10 },
  { period: 'Oct-24', revenue: 12 },
  { period: 'Nov-24', revenue: 11 },
  { period: 'Dec-24', revenue: 22 },
  { period: 'Jan-25', revenue: 13 },
  { period: 'Feb-25', revenue: 12 },
  { period: 'Mar-25', revenue: 13 },
  { period: 'Apr-25', revenue: 21 },
  { period: 'May-25', revenue: 43 },
  { period: 'Jun-25', revenue: 15 },
  { period: 'Jul-25', revenue: 12 },
  { period: 'Aug-25', revenue: 21 },
  { period: 'Sep-25', revenue: 34 },
];

export const DSP_DATA: DspData[] = [
  { store: 'Spotify', revenue: 55 },
  { store: 'YouTube', revenue: 55 },
  { store: 'Facebook', revenue: 30 },
  { store: 'iTunes', revenue: 18 },
  { store: 'Amazon', revenue: 15 },
  { store: 'Qobuz', revenue: 22 },
  { store: 'Tencent', revenue: 30 },
  { store: 'Amazon', revenue: 40 },
  { store: 'TIDAL', revenue: 50 },
  { store: 'Genie', revenue: 60 },
  { store: 'SoundCloud', revenue: 80 },
  { store: 'Snap', revenue: 100 },
  { store: 'TikTok', revenue: 50 },
  { store: 'Anghami', revenue: 60 },
  { store: 'FLO', revenue: 20 },
  { store: 'KKBOX', revenue: 80 },
  { store: 'Bugs', revenue: 90 },
  { store: 'NetEase', revenue: 50 },
  { store: 'KakaoM', revenue: 30 },
];

export const STREAMING_DATA: StreamingData[] = [
  { name: 'Cloud Match Units', value: 41.9, color: '#00FFFF' }, // Electric Cyan
  { name: 'Unqualified Audio', value: 21.6, color: '#FF00FF' }, // Magenta
  { name: 'Ad-Supported Audio', value: 5.9, color: '#BD00FF' }, // Electric Purple
  { name: 'Short-form Video', value: 5.1, color: '#00FF00' },   // Lime Green
  { name: 'Download Tracks', value: 23.7, color: '#2979FF' },   // Bright Blue
  { name: 'Streaming Bonus', value: 0.3, color: '#FBBF24' },    // Amber
  { name: 'Fraudulent Streams', value: 1.0, color: '#EF4444' }, // Red
];

export const CALLER_TUNE_DATA: CallerTuneData[] = Array.from({ length: 20 }, (_, i) => ({
  period: `W${i + 1}`,
  jio: Math.floor(Math.random() * 20) + 15,
  airtel: Math.floor(Math.random() * 20) + 20,
  vi: Math.floor(Math.random() * 20) + 30,
}));

export const ARTIST_REPORTS: ArtistReport[] = [
  { id: 1, artist: 'Rupam Islam', revenue: 110.684, total: 110.684 },
  { id: 2, artist: 'Lagnajita Chakraborty', revenue: 13.284, total: 13.284 },
  { id: 3, artist: 'Somlata Acharyya Chowdhury', revenue: 11.511, total: 11.511 },
  { id: 4, artist: 'Rupankar Bagchi', revenue: 7.159, total: 7.159 },
  { id: 5, artist: 'Pratik Kundu', revenue: 5.421, total: 5.421 },
  { id: 6, artist: 'Iman Chakraborty', revenue: 4.262, total: 4.262 },
  { id: 7, artist: 'Anupam Roy', revenue: 3.890, total: 3.890 },
  { id: 8, artist: 'Shreya Ghoshal', revenue: 3.120, total: 3.120 },
  { id: 9, artist: 'Arijit Singh', revenue: 2.990, total: 2.990 },
  { id: 10, artist: 'Monali Thakur', revenue: 1.500, total: 1.500 },
];

export const ALBUM_REPORTS: AlbumReport[] = [
  { id: 1, release: 'Bol Re Joba Bol', artist: 'Rupam Islam', projectCode: 'OTTSCD5258', revenue: 89.885, total: 89.885 },
  { id: 2, release: 'Sosane Jagiche Shama', artist: 'Sriradha Bandopadhyay', projectCode: 'OTTSCD5141', revenue: 20.798, total: 20.798 },
  { id: 3, release: 'Bhuli Kemona', artist: 'Lagnajita Chakraborty', projectCode: 'OTTSCD6276', revenue: 13.284, total: 13.284 },
  { id: 4, release: 'Chaitali Chandni Raate', artist: 'Somlata Acharyya Chowdhury', projectCode: 'OTTSCD5143', revenue: 11.511, total: 11.511 },
  { id: 5, release: 'Eso Priyo Mon Rangaye', artist: 'Rupankar Bagchi', projectCode: 'OTTSCD6276', revenue: 6.201, total: 6.201 },
  { id: 6, release: 'Pashaner Bhangale Ghum', artist: 'Iman Chakraborty', projectCode: 'OTTSCD4835', revenue: 4.262, total: 4.262 },
];