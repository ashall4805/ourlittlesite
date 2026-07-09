const securityScreen = document.getElementById("securityScreen");
const verificationScreen = document.getElementById("verificationScreen");
const welcomeScreen = document.getElementById("welcomeScreen");
const homeScreen = document.getElementById("homeScreen");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const enterButton = document.getElementById("enterButton");
const deniedMessage = document.getElementById("deniedMessage");
const verifyText = document.getElementById("verifyText");

const lettersScreen = document.getElementById("lettersScreen");
const lettersCard = document.getElementById("lettersCard");
const backButtons = document.querySelectorAll(".backButton");
const letterDisplay = document.getElementById("letterDisplay");
const envelopeButtons = document.querySelectorAll(".envelope-button");

const memoriesScreen = document.getElementById("memoriesScreen");
const memoriesCard = document.getElementById("memoriesCard");
const memoryPhoto = document.getElementById("memoryPhoto");
const memoryCaption = document.getElementById("memoryCaption");
const prevMemoryButton = document.getElementById("prevMemoryButton");
const nextMemoryButton = document.getElementById("nextMemoryButton");

const gamesScreen = document.getElementById("gamesScreen");
const gamesCard = document.getElementById("gamesCard");
const gameBoard = document.getElementById("gameBoard");
const gameMessage = document.getElementById("gameMessage");
const resetGameButton = document.getElementById("resetGameButton");

const musicScreen = document.getElementById("musicScreen");
const musicCard = document.getElementById("musicCard");

const openWhenScreen = document.getElementById("openWhenScreen");
const openWhenCard = document.getElementById("openWhenCard");
const openWhenDisplay = document.getElementById("openWhenDisplay");
const openWhenButtons = document.querySelectorAll(".open-when-button");

const futureDatesScreen = document.getElementById("futureDatesScreen");
const futureDatesCard = document.getElementById("futureDatesCard");
const dateCalendar = document.getElementById("dateCalendar");
const copyDatesButton = document.getElementById("copyDatesButton");
const copyDatesMessage = document.getElementById("copyDatesMessage");

const hiddenThingsScreen = document.getElementById("hiddenThingsScreen");
const hiddenThingsCard = document.getElementById("hiddenThingsCard");
const secretPasswordInput = document.getElementById("secretPasswordInput");
const unlockSecretButton = document.getElementById("unlockSecretButton");
const secretErrorMessage = document.getElementById("secretErrorMessage");
const passwordArea = document.getElementById("passwordArea");
const classifiedFiles = document.getElementById("classifiedFiles");

function showScreen(screen) {
    securityScreen.classList.remove("active");
    verificationScreen.classList.remove("active");
    welcomeScreen.classList.remove("active");
    homeScreen.classList.remove("active");
    lettersScreen.classList.remove("active");
    memoriesScreen.classList.remove("active");
    gamesScreen.classList.remove("active");
    musicScreen.classList.remove("active");
    openWhenScreen.classList.remove("active");
    futureDatesScreen.classList.remove("active");
  hiddenThingsScreen.classList.remove("active");

  screen.classList.add("active");
}

noButton.addEventListener("click", () => {
  deniedMessage.classList.remove("hidden");

  setTimeout(() => {
    deniedMessage.classList.add("hidden");
  }, 1800);
});

yesButton.addEventListener("click", () => {
  showScreen(verificationScreen);

  const messages = [
    "Checking cuteness clearance...",
    "Scanning smile records...",
    "Confirming girlfriend status...",
    "Access approved."
  ];

  let index = 0;

  const interval = setInterval(() => {
    verifyText.textContent = messages[index];
    index++;

    if (index === messages.length) {
      clearInterval(interval);

      setTimeout(() => {
        showScreen(welcomeScreen);
      }, 700);
    }
  }, 900);
});

enterButton.addEventListener("click", () => {
  showScreen(homeScreen);
});

lettersCard.addEventListener("click", () => {
  showScreen(lettersScreen);
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showScreen(homeScreen);
  });
});

const letters = [
  {
    title: "One of My Favorite Things About Us",
    body: `
      <p>One of the things I appreciate most about you is how easy it feels to talk to you. It never feels forced or like I have to think about what to say next. We can joke around, talk about random things, or have real conversations, and somehow it all just feels natural.</p>

      <p>Communication is something that's really important to me, and I think it's one of the strongest parts of what we're building. I hope no matter where life takes us, we always keep talking to each other honestly, even when it's difficult. I don't ever want us to become two people who stop saying what's on our minds.</p>

      <p>I hope we always stay curious about each other and never stop learning who the other person is.</p>
    `
  },
  {
    title: "Us Against the Problem",
    body: `
      <p>I know life isn't always going to be easy. There will be stressful days, disagreements, things we don't understand, and moments where we're both frustrated.</p>

      <p>What I hope is that whenever those moments happen, we remember it's never you versus me. It's us versus the problem.</p>

      <p>I don't expect either of us to be perfect, and honestly I don't think perfection is what makes a relationship strong anyway. I think it's being willing to listen, learn, apologize when we're wrong, and keep choosing each other afterward.</p>

      <p>If we can do that, I think we can figure out just about anything together.</p>
    `
  },
  {
    title: "My Favorite Place to Be",
    body: `
      <p>Something I've noticed is that my mind gets quieter when I'm with you.</p>

      <p>Normally I'm thinking about work, projects, the next thing I need to learn, or the next problem I need to solve. My brain almost never slows down.</p>

      <p>But when we're together, it actually does.</p>

      <p>It's one of the few times I feel completely present instead of thinking five steps ahead. I don't know if you realize you do that for me, but you do.</p>

      <p>Thank you for being someone who makes life feel a little less loud.</p>
    `
  },
  {
    title: "The Little Things",
    body: `
      <p>I like the obvious things about you, but I think it's the little things that stand out the most.</p>

      <p>The way you appreciate people.</p>

      <p>The way you're generous without expecting anything back.</p>

      <p>How naturally you look out for other people.</p>

      <p>How thoughtful you are without making a big deal about it.</p>

      <p>Those aren't qualities someone can fake for very long. They're just part of who you are.</p>

      <p>They're the kinds of things that make me respect you, and honestly, they're a big part of why I enjoy being around you.</p>

      <p>Never lose those parts of yourself.</p>
    `
  },
  {
    title: "Just in Case You Forgot",
    body: `
      <p>In case nobody reminded you today...</p>

      <p>You're pretty incredible.</p>

      <p>You're kind in ways that matter.</p>

      <p>You're smarter than you probably give yourself credit for.</p>

      <p>You have a way of making people feel comfortable around you.</p>

      <p>You make ordinary moments feel like they're worth remembering.</p>

      <p>And yes... you're also really, really pretty.</p>

      <p>So if today wasn't your favorite day, or if you're doubting yourself for some reason, come back and read this again.</p>

      <p>I hope you see even a little bit of what I see when I look at you.</p>

      <p>You've got this. I believe in you.</p>
    `
  }
];

envelopeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const letterIndex = button.dataset.letter;
    const selectedLetter = letters[letterIndex];

    letterDisplay.innerHTML = `
      <h2>${selectedLetter.title}</h2>
      ${selectedLetter.body}
    `;

    letterDisplay.classList.remove("hidden");
  });
});

const memories = [
  {
    image: "images/photo1.JPG",
    caption: "We went to the beach... and I completely failed the first kiss 😂"
  },
  {
    image: "images/photo2.JPG",
    caption: "A funny picture that has absolutely no rhyme or reason to exist."
  },
  {
    image: "images/photo3.JPG",
    caption: "Actually pretty solid... I'd give this one a 9/10."
  },
  {
    image: "images/photo4.JPG",
    caption: "I'm pretty sure you were winking at me... and if you say you weren't, I'm not buying it."
  },
  {
    image: "images/photo5.JPG",
    caption: "BHAD BIHHHHH 😂"
  },
  {
    image: "images/photo6.JPG",
    caption: "BALLOOOOOOOOOONSAHHHH 🎈😂"
  },
  {
    image: "",
    caption: "Reserved for the adventures we haven't had yet.\n\nLooks like we're going to have to make a whole lot more memories together ❤️"
  }
];

let currentMemoryIndex = 0;

function showMemory(index) {
  const memory = memories[index];

  if (memory.image === "") {
    memoryPhoto.classList.add("hidden");
  } else {
    memoryPhoto.classList.remove("hidden");
    memoryPhoto.src = memory.image;
  }

  memoryCaption.textContent = memory.caption;
}

memoriesCard.addEventListener("click", () => {
  currentMemoryIndex = 0;
  showMemory(currentMemoryIndex);
  showScreen(memoriesScreen);
});

nextMemoryButton.addEventListener("click", () => {
  currentMemoryIndex++;

  if (currentMemoryIndex >= memories.length) {
    currentMemoryIndex = 0;
  }

  showMemory(currentMemoryIndex);
});

prevMemoryButton.addEventListener("click", () => {
  currentMemoryIndex--;

  if (currentMemoryIndex < 0) {
    currentMemoryIndex = memories.length - 1;
  }

  showMemory(currentMemoryIndex);
});

const gameSymbols = ["💌", "❤️", "🌙", "🎵", "📸", "🎈"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

function shuffleCards(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startMatchingGame() {
  gameBoard.innerHTML = "";
  gameMessage.textContent = "";
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  matchedPairs = 0;

  const cardValues = shuffleCards([...gameSymbols, ...gameSymbols]);

  cardValues.forEach((symbol) => {
    const card = document.createElement("button");
    card.classList.add("memory-card");
    card.dataset.symbol = symbol;
    card.textContent = "?";

    card.addEventListener("click", () => {
      if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) {
        return;
      }

      card.textContent = symbol;
      card.classList.add("flipped");

      if (!firstCard) {
        firstCard = card;
        return;
      }

      secondCard = card;
      lockBoard = true;

      if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard = null;
        secondCard = null;
        lockBoard = false;
        matchedPairs++;

        if (matchedPairs === gameSymbols.length) {
          gameMessage.textContent = "You won. Obviously. Girlfriend clearance confirmed.";
        }
      } else {
        setTimeout(() => {
          firstCard.textContent = "?";
          secondCard.textContent = "?";
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");

          firstCard = null;
          secondCard = null;
          lockBoard = false;
        }, 800);
      }
    });

    gameBoard.appendChild(card);
  });
}

gamesCard.addEventListener("click", () => {
  startMatchingGame();
  showScreen(gamesScreen);
});

resetGameButton.addEventListener("click", startMatchingGame);

musicCard.addEventListener("click", () => {
  showScreen(musicScreen);
});


const openWhenMessages = [
  {
    title: "When You Miss Me",
    body: `
      <p>I know being apart isn't my favorite thing either, but I hope this reminds you that I'm still thinking about you.</p>
      <p>Even when we're not together, you're not out of my mind. I'm probably either waiting to talk to you, thinking about something funny you said, or counting down until I get to see you again.</p>
      <p>So yes, I miss you too.</p>
    `
  },
  {
    title: "When You Feel Stressed",
    body: `
      <p>Take a second. Breathe. You don't have to fix everything all at once.</p>
      <p>You're allowed to slow down, reset, and handle one thing at a time. Stress doesn't mean you're failing. It usually just means you care and you're carrying a lot.</p>
      <p>You've handled hard things before. You'll handle this too.</p>
    `
  },
  {
    title: "When You Need Confidence",
    body: `
      <p>Reminder: you're that girl.</p>
      <p>You're smart, pretty, capable, and way stronger than you probably give yourself credit for.</p>
      <p>So stand up straight, fix the crown, and act like you remember who you are.</p>
    `
  },
  {
    title: "When You Feel Sad",
    body: `
      <p>I'm sorry you're feeling this way. I wish I could be there with you right now.</p>
      <p>But even if I can't fix it immediately, I hope you know you don't have to carry everything alone.</p>
      <p>You are loved, appreciated, and a lot more important than your bad days make you feel. did you take your happy drugs?</p>
    `
  },
  {
    title: "When You Can't Sleep",
    body: `
      <p>If your brain won't shut up, let this be your sign to stop fighting the whole day in your head.</p>
      <p>You did enough today. You can rest now.</p>
      <p>And if you still can't sleep, just know there's probably a very sleepy Alex somewhere also thinking about you. please note chatgpt made this section-alex</p>
    `
  },
  {
    title: "When You Need to Laugh",
    body: `
      <p>This is your official reminder that I built you an entire website instead of simply saying “I miss you.”</p>
      <p>Completely normal behavior. Very casual. Definitely not nerdy at all totally normal infact.yep normal alex festivities here. No bs aside</p>
      <p>Anyway... you're welcome.</p>
    `
  }
];

openWhenCard.addEventListener("click", () => {
  openWhenDisplay.classList.add("hidden");
  showScreen(openWhenScreen);
});

openWhenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const messageIndex = button.dataset.message;
    const selectedMessage = openWhenMessages[messageIndex];

    openWhenDisplay.innerHTML = `
      <h2>${selectedMessage.title}</h2>
      ${selectedMessage.body}
    `;

    openWhenDisplay.classList.remove("hidden");
  });
});

const dateIdeas = [
  "Beach day (again)",
  "Mini golf",
  "Movie night (again)",
  "Aquarium trip",
  "Cook dinner together",
  "Ice cream run",
  "Stargazing",
  "Picnic",
  "Bowling",
  "Farmers market",
  "Coffee date",
  "Sushi date (again)",
  "Board game night",
  "Arcade",
  "Road trip",
  "Sunset walk",
  "Breakfast date",
  "Build Legos",
  "Bake something",
  "Go hiking",
  "Thrift store challenge",
  "Museum trip",
  "Zoo day",
  "Photo booth pictures",
  "Car karaoke drive",
  "Try a new restaurant",
  "Paint night",
  "Bonfire night",
  "Christmas lights",
  "Lazy hoodie movie day"
];

let selectedDateIdeas = JSON.parse(localStorage.getItem("selectedDateIdeas")) || [];

function buildDateCalendar() {
  dateCalendar.innerHTML = "";

  dateIdeas.forEach((idea, index) => {
    const day = document.createElement("button");
    day.classList.add("date-day");

    if (selectedDateIdeas.includes(idea)) {
      day.classList.add("selected");
    }

    day.innerHTML = `
      <span class="day-number">${index + 1}</span>
      ${idea}
    `;

    day.addEventListener("click", () => {
      if (selectedDateIdeas.includes(idea)) {
        selectedDateIdeas = selectedDateIdeas.filter((item) => item !== idea);
        day.classList.remove("selected");
      } else {
        selectedDateIdeas.push(idea);
        day.classList.add("selected");
      }

      localStorage.setItem("selectedDateIdeas", JSON.stringify(selectedDateIdeas));
    });

    dateCalendar.appendChild(day);
  });
}

futureDatesCard.addEventListener("click", () => {
  buildDateCalendar();
  copyDatesMessage.textContent = "";
  showScreen(futureDatesScreen);
});

copyDatesButton.addEventListener("click", () => {
  if (selectedDateIdeas.length === 0) {
    copyDatesMessage.textContent = "You have to pick at least one first, ma'am.";
    return;
  }

  const message = `Future date ideas I picked:\n\n- ${selectedDateIdeas.join("\n- ")}\n\nReminder: you made these legally binding in the court of Alex.`;

  navigator.clipboard.writeText(message);
  copyDatesMessage.textContent = "Copied. Now send this to Alex so he can’t pretend he didn’t see it.";
});

hiddenThingsCard.addEventListener("click", () => {
  secretPasswordInput.value = "";
  secretErrorMessage.classList.add("hidden");
  passwordArea.classList.remove("hidden");
  classifiedFiles.classList.add("hidden");
  showScreen(hiddenThingsScreen);
});

unlockSecretButton.addEventListener("click", () => {
  const password = secretPasswordInput.value.trim();

  if (password === "113003") {
    passwordArea.classList.add("hidden");
    classifiedFiles.classList.remove("hidden");
  } else {
    secretErrorMessage.classList.remove("hidden");
  }
});
