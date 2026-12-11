export type Slot = {
  time: 'Morning' | 'Midday' | 'Afternoon' | 'Evening'
  title: string
  detail: string
  clock?: string
  matches?: { tee: string; legends: string; elite: string; legendsIds: string[]; eliteIds: string[]; preview?: string }[]
  image?: { src: string; alt: string; position?: string }
  points?: number
}

export type Day = {
  id: string
  weekday: string
  date: string
  venue: string
  theme: string
  image: { src: string; alt: string; position?: string }
  slots: Slot[]
}

export type Player = {
  slug: string
  name: string
  handicap: number
  captain?: boolean
  nickname?: string
  note?: string
  photo?: string
  photoFocus?: string
  bullets: string[]
}

export type Team = {
  id: 'legends' | 'elite'
  name: string
  tone: 'accent' | 'primary'
  logos: { src: string; alt: string }[]
  players: Player[]
}

export const EVENT_NAME = 'The Ray Ray Cup'

export const teams: Team[] = [
  {
    id: 'legends',
    name: 'Meadow Club Legends',
    tone: 'primary',
    logos: [{ src: '/images/logos/meadow-club.png', alt: 'Meadow Club logo' }],
    players: [
      { slug: 'john-landers', name: 'John Landers', handicap: 0.3, captain: true, nickname: 'Ray Ray', photo: '/images/players/john-landers.jpg', photoFocus: '45% 30%', bullets: [] },
      {
        slug: 'phil-heyneker',
        nickname: 'Horserace Winner',
        name: 'Phil Heyneker',
        handicap: 8.9,
        photo: '/images/players/phil-heyneker.jpg',
        photoFocus: '38% 30%',
        bullets: [],
      },
      {
        slug: 'dylan-green',
        nickname: 'DG',
        name: 'Dylan Green',
        handicap: 8.3,
        photo: '/images/players/dylan-green.jpg',
        photoFocus: '30% 38%',
        bullets: [],
      },
      {
        slug: 'ben-green',
        nickname: 'Benny',
        name: 'Ben Green',
        handicap: 7.6,
        photo: '/images/players/ben-green.jpg',
        photoFocus: '50% 48%',
        bullets: [],
      },
    ],
  },
  {
    id: 'elite',
    name: 'East Coast Elite',
    tone: 'accent',
    logos: [
      { src: '/images/logos/lehigh.png', alt: 'Lehigh logo' },
      { src: '/images/logos/bucknell.png', alt: 'Bucknell logo' },
      { src: '/images/logos/middlebury.png', alt: 'Middlebury logo' },
    ],
    players: [
      {
        slug: 'johnny-boynton',
        nickname: 'Three Sleeves',
        name: 'Johnny Boynton',
        handicap: 17.7,
        captain: true,
        photo: '/images/players/johnny-boynton.jpg',
        photoFocus: '52% 24%',
        bullets: [],
      },
      {
        slug: 'shane-gilroy',
        nickname: 'Clifford the Big Red Dog',
        name: 'Shane Gilroy',
        handicap: 1.7,
        photo: '/images/players/shane-gilroy.jpg',
        photoFocus: '36% 24%',
        bullets: [],
      },
      {
        slug: 'andrew-balshi',
        nickname: 'Brewski',
        name: 'Andrew Balshi',
        handicap: 0.6,
        photo: '/images/players/andrew-balshi.jpg',
        photoFocus: '40% 24%',
        bullets: [],
      },
      {
        slug: 'kyle-roslyn',
        nickname: 'K Ros',
        name: 'Kyle Roslyn',
        handicap: 16.2,
        photo: '/images/players/kyle-roslyn.jpg',
        photoFocus: '33% 20%',
        bullets: [],
      },
    ],
  },
]

// List each team lowest handicap first, everywhere the site shows players.
teams.forEach((team) => team.players.sort((a, b) => a.handicap - b.handicap))

export type Scouting = { strengths: string[]; weaknesses: string[]; proComp: string; turtle?: string }

export const scouting: Record<string, Scouting> = {
  "ben-green": {
    "strengths": [
      "Confidence: believes he can beat ANYONE. Genuinely doesn’t understand how he isn’t a scratch",
      "Recently married, so still has consistent sex",
      "Has never seen a transfusion he didn’t like"
    ],
    "weaknesses": [
      "Absolute headcase",
      "Mental midget",
      "Zero clutch gene: folds under pressure, every time"
    ],
    "proComp": "Bryson DeChambeau",
    "turtle": ""
  },
  "dylan-green": {
    "strengths": [
      "Creatine",
      "Driving distance (longest in the field?)",
      "Elite photographer on the course"
    ],
    "weaknesses": [
      "Pro shop apparel",
      "Instagram ads",
      "Wedge game: if you see him holding a wedge, look away"
    ],
    "proComp": "Dustin Johnson",
    "turtle": ""
  },
  "phil-heyneker": {
    "strengths": [
      "Proven horserace winner",
      "His liver: alcohol doesn’t affect him",
      "Elite vibes on the golf course"
    ],
    "weaknesses": [
      "The Heyneker Temper (generational family issue)",
      "3-iron has lob wedge ball flight",
      "Dirty European"
    ],
    "proComp": "Shane Lowry",
    "turtle": ""
  },
  "kyle-roslyn": {
    "strengths": [
      "Played Augusta",
      "Always packing gummies",
      "Absolute sandbagger"
    ],
    "weaknesses": [
      "Entire golf game",
      "Loves wearing Speedos",
      "Plays public golf (eww)"
    ],
    "proComp": "Rickie Fowler",
    "turtle": ""
  },
  "shane-gilroy": {
    "strengths": [
      "Strong moral compass (weakness?)",
      "Extremely polite (weakness?)",
      "NO ONE gets up and down like Cliff"
    ],
    "weaknesses": [
      "Chose Bryn Mawr, PA over Mill Valley, CA (idiot)",
      "Still can’t beat his dad in golf (dad is a +2!)"
    ],
    "proComp": "Ernie Els",
    "turtle": ""
  },
  "john-landers": {
    "strengths": [
      "Birthday boy vibes: clear eyes, full heart, can’t lose",
      "Home cookin’: no one has played more rounds at Meadow and Mayacama",
      "THE LABBY: do NOT let THE LABBY get hot…"
    ],
    "weaknesses": [
      "Health (back, neck, shoulder, vagina, migraines, etc.)",
      "Has the sandgame of a 30 Handicap",
      "Manhattans"
    ],
    "proComp": "Tiger Woods",
    "turtle": ""
  },
  "andrew-balshi": {
    "strengths": [
      "Beautiful, bald head",
      "Unbeatable if he’s feeling it",
      "Elite putter from 30+ feet (no one makes more)"
    ],
    "weaknesses": [
      "Plays a Cobra driver (that just cannot be happening)",
      "Shallow swing - Not if, but when do the Hossle Rockets come out",
      "Relationship with Caddies - Brewski and Caddies do not see eye to eye"
    ],
    "proComp": "Miguel Ángel Jiménez",
    "turtle": ""
  },
  "johnny-boynton": {
    "strengths": [
      "Celebrations: no one celebrates (himself) like Three Sleeves",
      "High handicap of the weekend: sandbagger",
      "He’s ripped: just ask him"
    ],
    "weaknesses": [
      "Long & wrong: it will be an Easter egg hunt playing with him",
      "No mulligans: believes 3–5 mulligans per round is totally legit",
      "Putting: odds-on favorite for most 3-putts (and 4-putts) for the weekend"
    ],
    "proComp": "Rory McIlroy",
    "turtle": ""
  }
}

export const teamHandicap = (team: Team) =>
  Math.round(team.players.reduce((sum, p) => sum + p.handicap, 0) * 10) / 10

export const formatHandicap = (value: number) => value.toFixed(1)

export const START_DATE = '2027-04-23T08:00:00-07:00'

export const days: Day[] = [
  {
    id: 'friday',
    weekday: 'Friday',
    date: 'April 23',
    venue: 'Meadow Club → Mayacama',
    theme: 'Opening day',
    image: { src: '/images/day-friday.jpg', alt: 'The shingled Meadow Club clubhouse and putting green', position: '50% 88%' },
    slots: [
      {
        time: 'Morning',
        title: 'Fourball',
        detail: 'Two matches. Best ball of each pair counts on every hole.',
        matches: [
          { tee: '9:00 AM', legends: 'Benny & Dylan', elite: 'Johnny & K Ros', legendsIds: ['ben-green', 'dylan-green'], eliteIds: ['johnny-boynton', 'kyle-roslyn'], preview: '' },
          { tee: '9:10 AM', legends: 'John & Phil', elite: 'Shane & Balshi', legendsIds: ['john-landers', 'phil-heyneker'], eliteIds: ['shane-gilroy', 'andrew-balshi'], preview: '' },
        ],
        points: 2,
      },
      { time: 'Midday', title: 'Lunch at Meadow Club', clock: '1:30 PM', detail: 'In the clubhouse after the round.' },
      { time: 'Afternoon', title: 'Head to Mayacama', detail: 'Drive north to Sonoma County and check in.' },
      {
        time: 'Evening',
        title: 'Dining Room Dinner',
        clock: '7:00 PM',
        detail: 'Opening toast and a look ahead to Saturday.',
        image: { src: '/images/friday-dinner.jpg', alt: 'The round Mayacama dining room under a wrought-iron chandelier, tables set for dinner', position: '50% 70%' },
      },
    ],
  },
  {
    id: 'saturday',
    weekday: 'Saturday',
    date: 'April 24',
    venue: 'Mayacama',
    theme: 'Moving day',
    image: { src: '/images/hero.jpg', alt: 'The Mayacama clubhouse on the hillside above a pond and a striped fairway', position: '50% 45%' },
    slots: [
      {
        time: 'Morning',
        title: 'Fourball',
        detail: 'Two matches. Same format, new pairings.',
        matches: [
          { tee: '8:00 AM', legends: 'Phil & Benny', elite: 'Balshi & Johnny', legendsIds: ['phil-heyneker', 'ben-green'], eliteIds: ['andrew-balshi', 'johnny-boynton'], preview: '' },
          { tee: '8:10 AM', legends: 'DG & John', elite: 'Shane & K Ros', legendsIds: ['dylan-green', 'john-landers'], eliteIds: ['shane-gilroy', 'kyle-roslyn'], preview: '' },
        ],
        points: 2,
      },
      { time: 'Midday', title: 'Rotunda Lunch', clock: '12:30 PM', detail: 'Regroup and reset between sessions.' },
      {
        time: 'Afternoon',
        title: '2-Man Scramble',
        detail: 'Two matches. Both hit, pick the best, play from there.',
        matches: [
          { tee: '1:30 PM', legends: 'Benny & John', elite: 'Balshi & K Ros', legendsIds: ['ben-green', 'john-landers'], eliteIds: ['andrew-balshi', 'kyle-roslyn'], preview: '' },
          { tee: '1:40 PM', legends: 'Phil & DG', elite: 'Johnny & Shane', legendsIds: ['phil-heyneker', 'dylan-green'], eliteIds: ['johnny-boynton', 'shane-gilroy'], preview: '' },
        ],
        points: 2,
      },
      {
        time: 'Evening',
        title: 'Wine Cave Dinner',
        clock: '7:00 PM',
        detail: 'Standings update heading into Sunday. Captains select Sunday matchups.',
        image: { src: '/images/wine-cave.jpg', alt: 'The Mayacama wine cave entrance lit at dusk, set for dinner', position: '50% 100%' },
      },
    ],
  },
  {
    id: 'sunday',
    weekday: 'Sunday',
    date: 'April 25',
    venue: 'Mayacama',
    theme: 'Final day',
    image: { src: '/images/day-sunday-hole2.jpg', alt: 'A Mayacama green ringed by small bunkers below oak-covered hills under a blue sky', position: '50% 55%' },
    slots: [
      {
        time: 'Morning',
        title: 'Singles',
        detail: 'Four matches, everyone plays one on one. Matchups set by the captains on Saturday night.',
        matches: [
          { tee: '8:30 AM', legends: 'TBD', elite: 'TBD', legendsIds: [], eliteIds: [], preview: '' },
          { tee: '8:30 AM', legends: 'TBD', elite: 'TBD', legendsIds: [], eliteIds: [], preview: '' },
          { tee: '8:40 AM', legends: 'TBD', elite: 'TBD', legendsIds: [], eliteIds: [], preview: '' },
          { tee: '8:40 AM', legends: 'TBD', elite: 'TBD', legendsIds: [], eliteIds: [], preview: '' },
        ],
        points: 4,
      },
      {
        time: 'Midday',
        title: 'Rotunda Lunch',
        detail: 'Lunch and the closing ceremony.',
        image: { src: '/images/sunset-terrace.jpg', alt: 'The Sunset Terrace at Mayacama, set for lunch above the hills', position: '50% 55%' },
      },
      {
        time: 'Afternoon',
        title: 'Trophy Ceremony',
        detail: 'The Ray Ray Cup is lifted. Awards, then goodbyes.',
      },
    ],
  },
]

export const sessions = days.flatMap((day) =>
  day.slots
    .filter((slot) => slot.points)
    .map((slot) => ({ day: day.weekday, time: slot.time, title: slot.title, points: slot.points as number })),
)

export const totalPoints = sessions.reduce((sum, s) => sum + s.points, 0)
export const pointsToWin = totalPoints / 2 + 0.5

/** The Commissioner: neutral official of the weekend, on neither team. */
export const commissioner = {
  name: 'Turtle',
  title: 'Commissioner',
  image: '/images/turtle.jpg',
  strengths: [
    'Aloha vibes',
    'Wine Cellar is Elite',
    'Has had 4 Hole-in-Ones (including 7th at Pebble)',
  ],
  weaknesses: [
    'The Double-Hit Putting Stroke (it makes grown men cry)',
    'Integrity - 100% willing to accept bribes as Commissioner',
    'He is a huge hump',
  ],
  proComp: 'Freddy Couples',
}
