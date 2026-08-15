const riddles = [
  { riddle: "I have cities but no houses, forests but no trees, and water but no fish. What am I?", answer: "map", hint: "Used for navigation", explanation: "A map represents geographical locations." },
  { riddle: "What has hands but cannot clap?", answer: "clock", hint: "Shows time", explanation: "A clock has hands but cannot clap." },
  { riddle: "I speak without a mouth and hear without ears. I have no body. What am I?", answer: "echo", hint: "Heard in canyons", explanation: "An echo is sound reflection." },
  { riddle: "What gets wet while drying?", answer: "towel", hint: "Used in bathrooms", explanation: "A towel gets wet while drying you." },
  { riddle: "The more you take, the more you leave behind. What am I?", answer: "footsteps", hint: "Related to walking", explanation: "More steps = more footprints." },
  { riddle: "What has a head and a tail but no body?", answer: "coin", hint: "Used for money", explanation: "A coin has heads and tails." },
  { riddle: "What can travel around the world while staying in a corner?", answer: "stamp", hint: "Goes on mail", explanation: "A postage stamp travels worldwide." },
  { riddle: "What gets shorter as you chew it?", answer: "pencil", hint: "Used for writing", explanation: "A pencil gets shorter when writing." },
  { riddle: "I am full of keys but cannot open any door. What am I?", answer: "piano", hint: "Musical instrument", explanation: "A piano has 88 keys." },
  { riddle: "What has a neck but no head?", answer: "bottle", hint: "Holds liquids", explanation: "A bottle has a neck." }
];

function getDailyRiddle() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  const index = dayOfYear % riddles.length;
  return riddles[index];
}

module.exports = { getDailyRiddle };