import heroCitadel from '../assets/posters/hero-citadel.jpg';
import heroObsidian from '../assets/posters/hero-obsidian.jpg';
import heroVelvet from '../assets/posters/hero-velvet.jpg';
import posterAbyss from '../assets/posters/poster-abyss.jpg';
import posterApogee from '../assets/posters/poster-apogee.jpg';
import posterCipher from '../assets/posters/poster-cipher.jpg';
import posterDune from '../assets/posters/poster-dune.jpg';
import posterEclipse from '../assets/posters/poster-eclipse.jpg';
import posterHollow from '../assets/posters/poster-hollow.jpg';
import posterNocturne from '../assets/posters/poster-nocturne.jpg';
import posterOverture from '../assets/posters/poster-overture.jpg';
import posterRain from '../assets/posters/poster-rain.jpg';

export const HERO_BACKDROP = heroObsidian;

export const VIDEOS = [
  {
    id: 'vid-1',
    title: 'How We Built a Ringed Exoplanet Shader in 4K',
    channel: 'Voxel & Light',
    channelInitials: 'VL',
    category: 'Tech',
    views: '412K views',
    uploadedAt: '2 days ago',
    duration: '18:42',
    thumbnail: heroObsidian,
  },
  {
    id: 'vid-2',
    title: 'Tokyo & Seoul After Rain: Night Street Photography',
    channel: 'Klara Visuals',
    channelInitials: 'KV',
    category: 'Filmmaking',
    views: '189K views',
    uploadedAt: '5 days ago',
    duration: '14:15',
    thumbnail: heroVelvet,
  },
  {
    id: 'vid-3',
    title: 'Inside the Mariana Trench: Bioluminescent Reefs',
    channel: 'Deep Horizon Lab',
    channelInitials: 'DH',
    category: 'Science',
    views: '1.2M views',
    uploadedAt: '1 week ago',
    duration: '26:08',
    thumbnail: posterAbyss,
  },
  {
    id: 'vid-4',
    title: 'Late Night Analog Synth & Grand Piano Session',
    channel: 'Overture Sound',
    channelInitials: 'OS',
    category: 'Music',
    views: '94K views',
    uploadedAt: '3 days ago',
    duration: '32:10',
    thumbnail: posterOverture,
  },
  {
    id: 'vid-5',
    title: 'Designing Glassmorphism Interfaces That Stay Readable',
    channel: 'Minimal UI Studio',
    channelInitials: 'MU',
    category: 'Design',
    views: '256K views',
    uploadedAt: '6 days ago',
    duration: '12:50',
    thumbnail: posterCipher,
  },
  {
    id: 'vid-6',
    title: 'Orbital Mechanics Explained Without Complex Math',
    channel: 'Apogee Science',
    channelInitials: 'AS',
    category: 'Science',
    views: '670K views',
    uploadedAt: '2 weeks ago',
    duration: '21:34',
    thumbnail: posterApogee,
  },
  {
    id: 'vid-7',
    title: '48 Hours Alone in a Pacific Northwest Timber Cabin',
    channel: 'Nordic Trail',
    channelInitials: 'NT',
    category: 'Vlogs',
    views: '310K views',
    uploadedAt: '4 days ago',
    duration: '24:19',
    thumbnail: posterHollow,
  },
  {
    id: 'vid-8',
    title: 'Color Grading 35mm Night Scenes in DaVinci Resolve',
    channel: 'Nocturne Post',
    channelInitials: 'NP',
    category: 'Filmmaking',
    views: '148K views',
    uploadedAt: '1 week ago',
    duration: '16:05',
    thumbnail: posterNocturne,
  },
  {
    id: 'vid-9',
    title: 'Building Medieval Fortresses in Unreal Engine 5',
    channel: 'Citadel Forge',
    channelInitials: 'CF',
    category: 'Gaming',
    views: '530K views',
    uploadedAt: '3 weeks ago',
    duration: '19:47',
    thumbnail: heroCitadel,
  },
  {
    id: 'vid-10',
    title: 'Walking Across Iceland’s Black Volcanic Dunes',
    channel: 'Nomad Frame',
    channelInitials: 'NF',
    category: 'Vlogs',
    views: '225K views',
    uploadedAt: '2 weeks ago',
    duration: '15:22',
    thumbnail: posterDune,
  },
  {
    id: 'vid-11',
    title: 'Minimalist Ambient Mix for Deep Focus Coding',
    channel: 'Eclipse Radio',
    channelInitials: 'ER',
    category: 'Music',
    views: '890K views',
    uploadedAt: '1 month ago',
    duration: '58:00',
    thumbnail: posterEclipse,
  },
  {
    id: 'vid-12',
    title: 'Why 1970s Neo-Noir Lighting Still Looks Modern',
    channel: 'Frame & Shadow',
    channelInitials: 'FS',
    category: 'Filmmaking',
    views: '175K views',
    uploadedAt: '9 days ago',
    duration: '11:40',
    thumbnail: posterRain,
  },
];

export const CATEGORIES = ['All', 'Tech', 'Science', 'Design', 'Music', 'Filmmaking', 'Gaming', 'Vlogs'];

export const SIDEBAR_ITEMS = [
  { id: 'all', label: 'All Videos' },
  { id: 'trending', label: 'Trending' },
  { id: 'Tech', label: 'Tech & Dev' },
  { id: 'Science', label: 'Science' },
  { id: 'Design', label: 'Design' },
  { id: 'Music', label: 'Music' },
  { id: 'Filmmaking', label: 'Filmmaking' },
  { id: 'Gaming', label: 'Gaming' },
  { id: 'Vlogs', label: 'Vlogs' },
];

export const CHANNELS = [
  { id: 'ch-1', name: 'Voxel & Light', initials: 'VL', subscribers: '420K subscribers', category: 'Tech' },
  { id: 'ch-2', name: 'Deep Horizon Lab', initials: 'DH', subscribers: '1.1M subscribers', category: 'Science' },
  { id: 'ch-3', name: 'Minimal UI Studio', initials: 'MU', subscribers: '315K subscribers', category: 'Design' },
  { id: 'ch-4', name: 'Overture Sound', initials: 'OS', subscribers: '198K subscribers', category: 'Music' },
];

export const USER_PROFILE = {
  name: 'Nimesh',
  handle: '@nimesh',
  initials: 'NI',
  bio: 'Exploring tech, cinematography, ambient music, and clean interface design.',
};

export const USER_PLAYLISTS = [
  { id: 'pl-1', name: 'Deep Focus & Ambient', count: 14, updated: 'Updated 2 days ago' },
  { id: 'pl-2', name: 'UI & Shader Breakdowns', count: 9, updated: 'Updated 1 week ago' },
  { id: 'pl-3', name: 'Weekend Documentaries', count: 6, updated: 'Updated 2 weeks ago' },
];
