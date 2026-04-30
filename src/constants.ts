import { Lesson, Video, Song } from "./types";

export const LESSONS: Lesson[] = [
  {
    id: "1",
    title: "Alifbo va Salomlashish",
    level: "Junior",
    order: 1,
    content: "# Ingliz tiliga xush kelibsiz!\n\nUshbu darsda biz alifbo va asosiy salomlashishlarni o'rganamiz.\n\n## Alifbo\nA, B, C, D, E, F, G...\n\n## Salomlashish\n- Hello! (Salom!)\n- Hi! (Salom!)\n- How are you? (Qalaysiz?)\n- I am fine, thank you. (Men yaxshiman, rahmat.)",
    vocabulary: [
      { word: "Hello", translation: "Salom" },
      { word: "Alphabet", translation: "Alifbo" },
      { word: "Greeting", translation: "Salomlashish" },
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "2",
    title: "Sonlar va Ranglar",
    level: "Junior",
    order: 2,
    content: "# Sonlar va Ranglar\n\nKeling, ingliz tilida sanashni va ranglarni nomlashni o'rganamiz.\n\n## Sonlar\n1. One (Bir)\n2. Two (Ikki)\n3. Three (Uch)\n\n## Ranglar\n- Red (Qizil)\n- Blue (Ko'k)\n- Green (Yashil)",
    vocabulary: [
      { word: "One", translation: "Bir" },
      { word: "Red", translation: "Qizil" },
      { word: "Color", translation: "Rang" },
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "3",
    title: "Kundalik Muloqot",
    level: "Senior",
    order: 1,
    content: "# Kundalik Muloqot\n\nUshbu darsda biz kundalik hayotda kerak bo'ladigan iboralarni o'rganamiz.\n\n## Iboralar\n- Where are you from? (Siz qayerdansiz?)\n- What do you do? (Siz nima ish qilasiz?)\n- Nice to meet you! (Siz bilan tanishganimdan xursandman!)",
    vocabulary: [
      { word: "Meeting", translation: "Uchrashuv" },
      { word: "Job", translation: "Ish" },
      { word: "Country", translation: "Davlat" },
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "4",
    title: "Akademik Ingliz tili",
    level: "Master",
    order: 1,
    content: "# Akademik Ingliz tili\n\nUshbu darsda biz ilmiy va akademik matnlarni tahlil qilishni o'rganamiz.\n\n## Mavzular\n- Research methods (Tadqiqot usullari)\n- Critical thinking (Tanqidiy fikrlash)\n- Thesis statement (Tezis bayonoti)",
    vocabulary: [
      { word: "Analysis", translation: "Tahlil" },
      { word: "Research", translation: "Tadqiqot" },
      { word: "Evidence", translation: "Dalil" },
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

export const VIDEOS: Video[] = [
  {
    id: "v1",
    title: "Boshlovchilar uchun Ingliz tili - 1-dars",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu1/400/225",
    vocabulary: [
      { word: "Beginner", translation: "Boshlovchi" },
      { word: "Lesson", translation: "Dars" },
    ],
  },
  {
    id: "v2",
    title: "Kundalik muloqot amaliyoti",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu2/400/225",
    vocabulary: [
      { word: "Conversation", translation: "Suhbat" },
      { word: "Practice", translation: "Amaliyot" },
    ],
  },
  {
    id: "v3",
    title: "Ingliz tilida 100 ta eng ko'p ishlatiladigan so'z",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu3/400/225",
    vocabulary: [
      { word: "Common", translation: "Umumiy" },
      { word: "Word", translation: "So'z" },
    ],
  },
  {
    id: "v4",
    title: "Ingliz tili grammatikasi: Present Simple",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu4/400/225",
    vocabulary: [
      { word: "Grammar", translation: "Grammatika" },
      { word: "Present", translation: "Hozirgi" },
    ],
  },
  {
    id: "v5",
    title: "Filmlar orqali ingliz tilini o'rganish",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu5/400/225",
    vocabulary: [
      { word: "Movie", translation: "Film" },
      { word: "Learn", translation: "O'rganish" },
    ],
  },
  {
    id: "v6",
    title: "Inglizcha talaffuzni yaxshilash",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    thumbnail: "https://picsum.photos/seed/edu6/400/225",
    vocabulary: [
      { word: "Pronunciation", translation: "Talaffuz" },
      { word: "Improve", translation: "Yaxshilash" },
    ],
  },
];

export const SONGS: Song[] = [
  {
    id: "s1",
    title: "Shape of You",
    artist: "Ed Sheeran",
    url: "https://www.youtube.com/embed/JGwWNGJdvx8",
    thumbnail: "https://picsum.photos/seed/song1/400/225",
    lyrics: "The club isn't the best place to find a lover\nSo the bar is where I go\nMe and my friends at the table doing shots\nDrinking fast and then we talk slow...",
  },
  {
    id: "s2",
    title: "Perfect",
    artist: "Ed Sheeran",
    url: "https://www.youtube.com/embed/2Vv-BfVoq4g",
    thumbnail: "https://picsum.photos/seed/song2/400/225",
    lyrics: "I found a love for me\nDarling, just dive right in and follow my lead\nWell, I found a girl, beautiful and sweet\nOh, I never knew you were the someone waiting for me...",
  },
  {
    id: "s3",
    title: "Believer",
    artist: "Imagine Dragons",
    url: "https://www.youtube.com/embed/7wtfhZwyrcc",
    thumbnail: "https://picsum.photos/seed/song3/400/225",
    lyrics: "First things first\nI'ma say all the words inside my head\nI'm fired up and tired of the way that things have been, oh-ooh\nThe way that things have been, oh-ooh...",
  },
];
