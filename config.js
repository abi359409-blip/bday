// Configuration for Personalization
// You can edit any details below (name, messages, photos, passcode, quiz, letters)
window.__CONFIG__ = {
  recipientName: "Alee",
  senderName: "Abi",
  unlockCode: "3011",
  unlockHint: "b´date+month",
  message: "Happy Birthday Bestie! Another year of you being absolutely wonderful. I hope this year brings you everything you've been dreaming of and more.",
  finalMessage: "Here's to another year of being exactly who you are. I love you endlessly.",
  scratchMessage: "Always be happy, and keep smiling ❤️",
  
  // Audio & Media
  song: {
    url: "./assets/media/song.mp3"
  },
  video_array: [
    "./assets/media/story_highlight.mp4"
  ],

  // Photos
  coverPhoto: "./assets/photos/cover_alee.jpg",
  cameraPhoto: "./assets/photos/camera_moment.jpg",
  scratchPhoto: "./assets/photos/scratch_card.jpg",
  photos: [
    "./assets/photos/memory_1.jpg",
    "./assets/photos/memory_2.png",
    "./assets/photos/memory_3.jpg",
    "./assets/photos/memory_4.jpg",
    "./assets/photos/memory_5.png",
    "./assets/photos/memory_6.jpg",
    "./assets/photos/memory_7.jpg",
    "./assets/photos/memory_8.png",
    "./assets/photos/memory_9.jpg",
    "./assets/photos/memory_10.png",
    "./assets/photos/memory_11.jpg",
    "./assets/photos/memory_12.jpg",
    "./assets/photos/memory_13.jpg",
    "./assets/photos/memory_14.jpg",
    "./assets/photos/memory_15.png"
  ],

  // Interactive Letters
  letters: [
    {
      heading: "Just So You Know",
      body: "Alee, some people light up a room without even trying. You've been doing that since the day I met you. Never stop being exactly, wonderfully you."
    },
    {
      heading: "A Little Secret",
      body: "Okay, don't tell anyone — but I've been counting down the days to your birthday for weeks. You deserve a whole day of celebration. Okay, a whole year."
    },
    {
      heading: "A Wish For You",
      body: "May this year bring you more laughter than you can hold, more good days than bad, and every little thing you've been quietly hoping for."
    },
    {
      heading: "Most Of All",
      body: "Most of all, Alee, I just wanted you to know how loved you are. Happy Birthday. With all my heart, Abi 🤍"
    }
  ],

  // Quiz Questions
  quiz: [
    {
      id: "q1",
      text: "Where did we first meet?",
      options: ["College", "A friend's party", "Your house", "Online"],
      correctIndex: 2
    },
    {
      id: "q2",
      text: "When I'm upset, what do I usually want?",
      options: ["To be left alone", "Someone to talk to me", "Food", "Sleep"],
      correctIndex: 1
    },
    {
      id: "q3",
      text: "If you don't reply for hours, what am I most likely doing?",
      options: ["Chilling", "Checking my phone every 2 minutes", "Getting annoyed", "Happy"],
      correctIndex: 1
    }
  ],

  _demoMode: true,
  _previewMode: false,
  _renderMode: null
};

// Populate template data from config
window.__TEMPLATE_DATA__ = window.__CONFIG__;
