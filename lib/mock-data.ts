export interface Player {
  id: string
  name: string
  position: string
  age: number
  nationality: string
  club: string
  league: string
  avatar: string
  rating: number
  stats: PlayerStats
  marketValue: string
  contract: string
}

export interface PlayerStats {
  appearances: number
  goals: number
  assists: number
  passAccuracy: number
  tackles: number
  interceptions: number
  aerialDuels: number
  dribbles: number
  shotsOnTarget: number
  minutesPlayed: number
}

export interface Match {
  id: string
  date: string
  homeTeam: string
  awayTeam: string
  score: string
  competition: string
  venue: string
}

export interface Report {
  id: string
  title: string
  type: "scouting" | "analytics" | "performance"
  player: string
  author: string
  date: string
  rating: number
  summary: string
  status: "draft" | "published" | "archived"
}

export const mockPlayers: Player[] = [
  {
    id: "1",
    name: "Abebe Bikila",
    position: "Forward",
    age: 23,
    nationality: "Ethiopia",
    club: "St. George FC",
    league: "Ethiopian Premier League",
    avatar: "/african-football-player.jpg",
    rating: 85,
    marketValue: "€2.5M",
    contract: "2026",
    stats: {
      appearances: 28,
      goals: 18,
      assists: 7,
      passAccuracy: 78,
      tackles: 12,
      interceptions: 8,
      aerialDuels: 65,
      dribbles: 89,
      shotsOnTarget: 45,
      minutesPlayed: 2340,
    },
  },
  {
    id: "2",
    name: "Yared Bayeh",
    position: "Midfielder",
    age: 25,
    nationality: "Ethiopia",
    club: "Ethiopian Coffee",
    league: "Ethiopian Premier League",
    avatar: "/african-midfielder.jpg",
    rating: 82,
    marketValue: "€1.8M",
    contract: "2025",
    stats: {
      appearances: 30,
      goals: 8,
      assists: 12,
      passAccuracy: 85,
      tackles: 45,
      interceptions: 38,
      aerialDuels: 52,
      dribbles: 67,
      shotsOnTarget: 22,
      minutesPlayed: 2580,
    },
  },
  {
    id: "3",
    name: "Dawit Fikadu",
    position: "Defender",
    age: 27,
    nationality: "Ethiopia",
    club: "Fasil Kenema",
    league: "Ethiopian Premier League",
    avatar: "/african-defender.jpg",
    rating: 80,
    marketValue: "€1.2M",
    contract: "2025",
    stats: {
      appearances: 32,
      goals: 2,
      assists: 3,
      passAccuracy: 82,
      tackles: 78,
      interceptions: 65,
      aerialDuels: 88,
      dribbles: 15,
      shotsOnTarget: 8,
      minutesPlayed: 2880,
    },
  },
  {
    id: "4",
    name: "Getaneh Kebede",
    position: "Goalkeeper",
    age: 29,
    nationality: "Ethiopia",
    club: "Bahir Dar Kenema",
    league: "Ethiopian Premier League",
    avatar: "/african-goalkeeper.jpg",
    rating: 83,
    marketValue: "€1.5M",
    contract: "2026",
    stats: {
      appearances: 30,
      goals: 0,
      assists: 0,
      passAccuracy: 65,
      tackles: 0,
      interceptions: 0,
      aerialDuels: 45,
      dribbles: 0,
      shotsOnTarget: 0,
      minutesPlayed: 2700,
    },
  },
  {
    id: "5",
    name: "Shimelis Bekele",
    position: "Winger",
    age: 21,
    nationality: "Ethiopia",
    club: "Sidama Coffee",
    league: "Ethiopian Premier League",
    avatar: "/african-winger.jpg",
    rating: 78,
    marketValue: "€800K",
    contract: "2025",
    stats: {
      appearances: 25,
      goals: 10,
      assists: 14,
      passAccuracy: 75,
      tackles: 18,
      interceptions: 12,
      aerialDuels: 28,
      dribbles: 95,
      shotsOnTarget: 32,
      minutesPlayed: 1980,
    },
  },
]

export const mockMatches: Match[] = [
  {
    id: "1",
    date: "2024-12-15",
    homeTeam: "St. George FC",
    awayTeam: "Ethiopian Coffee",
    score: "2-1",
    competition: "Ethiopian Premier League",
    venue: "Addis Ababa Stadium",
  },
  {
    id: "2",
    date: "2024-12-08",
    homeTeam: "Fasil Kenema",
    awayTeam: "St. George FC",
    score: "1-1",
    competition: "Ethiopian Premier League",
    venue: "Fasil Kenema Stadium",
  },
  {
    id: "3",
    date: "2024-12-01",
    homeTeam: "St. George FC",
    awayTeam: "Bahir Dar Kenema",
    score: "3-0",
    competition: "Ethiopian Premier League",
    venue: "Addis Ababa Stadium",
  },
]

export const mockReports: Report[] = [
  {
    id: "1",
    title: "Abebe Bikila - Attacking Performance Analysis",
    type: "analytics",
    player: "Abebe Bikila",
    author: "Analytics Team",
    date: "2024-12-10",
    rating: 8.5,
    summary:
      "Exceptional finishing ability with strong positioning in the box. Shows great potential for European leagues.",
    status: "published",
  },
  {
    id: "2",
    title: "Yared Bayeh - Midfield Dominance Report",
    type: "scouting",
    player: "Yared Bayeh",
    author: "Scout Johnson",
    date: "2024-12-08",
    rating: 8.2,
    summary: "Excellent ball control and vision. Strong defensive contribution with high work rate.",
    status: "published",
  },
  {
    id: "3",
    title: "Dawit Fikadu - Defensive Stability Assessment",
    type: "performance",
    player: "Dawit Fikadu",
    author: "Performance Team",
    date: "2024-12-05",
    rating: 8.0,
    summary: "Solid defender with excellent aerial ability. Good positioning and tactical awareness.",
    status: "published",
  },
]

export const mockVideos = [
  {
    id: "1",
    title: "Abebe Bikila - Hat-trick vs Ethiopian Coffee",
    thumbnail: "/football-goal-celebration.jpg",
    duration: "3:45",
    views: 12500,
    date: "2024-12-15",
  },
  {
    id: "2",
    title: "Yared Bayeh - Best Passes Compilation",
    thumbnail: "/football-passing.jpg",
    duration: "5:20",
    views: 8900,
    date: "2024-12-10",
  },
  {
    id: "3",
    title: "Dawit Fikadu - Defensive Masterclass",
    thumbnail: "/football-defending.jpg",
    duration: "4:15",
    views: 6700,
    date: "2024-12-08",
  },
]

export const sampleUsers = {
  admin: {
    email: "admin@ethioplayers.com",
    password: "admin123",
    role: "admin",
    name: "System Administrator",
  },
  analytics: {
    email: "analytics@ethioplayers.com",
    password: "analytics123",
    role: "analytics",
    name: "Analytics Team Lead",
  },
  scouting: {
    email: "scout@ethioplayers.com",
    password: "scout123",
    role: "scouting",
    name: "Head Scout",
  },
  player: {
    email: "player@ethioplayers.com",
    password: "player123",
    role: "player",
    name: "Abebe Bikila",
  },
  manager: {
    email: "manager@ethioplayers.com",
    password: "manager123",
    role: "manager",
    name: "Team Manager",
  },
  agent: {
    email: "agent@ethioplayers.com",
    password: "agent123",
    role: "agent",
    name: "Player Agent",
  },
  media: {
    email: "media@ethioplayers.com",
    password: "media123",
    role: "media",
    name: "Media Reporter",
  },
}
