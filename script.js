fetch("scramble_words.csv")
  .then(response => response.text())
  .then(data => {
    // Clean & filter words
    const cleanedData = data.replace(/[0-9]/g, '');
    const wordsArray = cleanedData.split('\n').filter(Boolean);
    const finalWordList = wordsArray.filter(word => /^[A-Za-z]+$/.test(word) && word.length >= 4);

    // DOM elements
    const scrambledWordEl = document.querySelector(".scrambled-word");
    const inputEl = document.querySelector("input");
    const feedbackEl = document.querySelector(".feedback");
    const generateBtn = document.querySelector("button:first-of-type");
    const submitBtn = document.querySelector("button:last-of-type");

    let currentWord = "";

    // Scramble function
    function scramble() {
      const randomWord = finalWordList[Math.floor(Math.random() * finalWordList.length)];
      let splitLetters = randomWord.split("");

      // Shuffle letters using Fisher Yates Algorithm
      for (let i = splitLetters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [splitLetters[i], splitLetters[j]] = [splitLetters[j], splitLetters[i]];
      }

      let scrambledWord = splitLetters.join("");

      // Ensure scrambled is not the same as original
      if (scrambledWord === randomWord) {
        return scramble(); // re-scramble
      }

      return { randomWord, scrambledWord };
    }

    // Generate new game
    function newGame() {
      const { randomWord, scrambledWord } = scramble();
      currentWord = randomWord;
      scrambledWordEl.textContent = scrambledWord;
      inputEl.value = "";
      feedbackEl.textContent = "";
    }

    // Check guess
    function checkGuess() {
      const guess = inputEl.value.trim().toLowerCase();
      if (!guess) return;
      
      if (guess === currentWord.toLowerCase()) {
        feedbackEl.textContent = "🎉 Congratulations!";
        feedbackEl.style.color = "green";
          // 🎊 Trigger confetti
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        feedbackEl.textContent = "❌ Try again!";
        feedbackEl.style.color = "red";
      }
    }
    

    // Event listeners
    generateBtn.addEventListener("click", newGame);
    submitBtn.addEventListener("click", checkGuess);

    // Start with a word
    newGame();
  })
  .catch(error => {
    console.error("Error fetching the file: ", error);
  });
