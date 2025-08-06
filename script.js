const compliments = [
    "You’re like sunshine on a rainy day! ☀️",
    "You're doing better than you think 💪",
    "You have a smile that can light up the room 🌟",
    "You're a whole vibe 🦋",
    "Your energy is unmatched ⚡",
    "You're not just smart – you're wise 🧠💫",
    "You’re as sweet as strawberry milk 🍓🥛",
    "You make life sparkle ✨",
    "Your kindness is contagious 💖",
    "You’re someone’s reason to smile today 😊"
  ];
  
  function showCompliment() {
    const box = document.getElementById("compliment");
    const randomIndex = Math.floor(Math.random() * compliments.length);
    box.innerText = compliments[randomIndex];
  }
  