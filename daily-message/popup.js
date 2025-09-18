document.addEventListener("DOMContentLoaded", () => {
  const compliments = [
    "You are amazing just the way you are!",
    "Your smile can light up the world.",
    "Believe in yourself—youre unstoppable!",
    "You make a difference every day.",
    "Your kindness is contagious.",
    "Youre a star in your own right!",
    "Keep shining, beautiful soul.",
    "You are loved more than you know.",
    "Youve got this! Keep going.",
    "Your positivity is inspiring."
  ];

  function getRandomCompliment() {
    const idx = Math.floor(Math.random() * compliments.length);
    return compliments[idx];
  }

  const complimentElement = document.getElementById("compliment");
  complimentElement.textContent = getRandomCompliment();
});
