export const WORDS = [
    "apple", "brave", "crane", "dream", "earth",
    "flame", "grape", "house", "light", "plant",
    "smile", "water", "world", "zebra", "bread",
    "chair", "dance", "eagle", "fruit", "green",
    "happy", "lemon", "music", "night", "ocean",
    "peace", "queen", "river", "stone", "tiger",
    "train", "voice", "young", "cloud", "beach",
    "black", "brown", "candy", "chess", "clear",
    "drink", "enjoy", "field", "ghost", "heart",
    "index", "juice", "knife", "magic", "month",
    "north", "party", "quick", "radio", "sleep",
    "table", "unity", "visit", "white", "write",
    "alert", "begin", "catch", "drive", "empty",
    "fresh", "globe", "hotel", "image", "judge",
    "known", "laugh", "metal", "novel", "order",
    "power", "radio", "sound", "teach", "under",
    "value", "watch", "extra", "yield", "adore",
    "crown", "faith", "giant", "human", "ideal",
    "jolly", "kneel", "large", "model", "never",
    "offer", "proud", "reach", "sharp", "trust",
  ];
  
  export const VALID_WORDS = new Set(WORDS);
  
  export function getRandomWord() {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    return WORDS[randomIndex];
  }