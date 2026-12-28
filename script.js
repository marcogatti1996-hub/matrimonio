document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTI PRINCIPALI
  const introScreen = document.getElementById("intro-screen");
  const videoContainer = document.getElementById("video-container");
  const invitation = document.getElementById("invitation");
  const startVideoBtn = document.getElementById("startVideoBtn");
  const introVideo = document.getElementById("introVideo");

  // ELEMENTI MUSICA
  const backgroundMusic = document.getElementById("backgroundMusic");
  const musicToggle = document.getElementById("musicToggle");

  // ELEMENTI VIAGGIO DI NOZZE
  const giftToggle = document.getElementById("giftToggle");
  const giftContent = document.getElementById("giftContent");
  const giftToggleIcon = document.getElementById("giftToggleIcon");
  const copyIbanBtn = document.getElementById("copyIbanBtn");
  const giftIban = document.getElementById("giftIban");
  const copyFeedback = document.getElementById("copyFeedback");

  // VARIABILI
  let invitationShown = false;
  let countdownStarted = false;
  let countdownInterval = null;

  // ===================================
  // CONFIGURAZIONE MUSICA
  // ===================================

  if (backgroundMusic) {
    backgroundMusic.volume = 0.35;
    backgroundMusic.loop = true;
  }

  // VIDEO DELLA BUSTA SEMPRE SILENZIOSO
  if (introVideo) {
    introVideo.muted = true;
    introVideo.defaultMuted = true;
    introVideo.volume = 0;
  }

  // ===================================
  // AGGIORNAMENTO PULSANTE MUSICA
  // ===================================

  function updateMusicButton() {
    if (!backgroundMusic || !musicToggle) return;

    const isPlaying = !backgroundMusic.paused;

    musicToggle.textContent = isPlaying ? "♫" : "♪";

    musicToggle.classList.toggle("music-off", !isPlaying);

    musicToggle.setAttribute(
      "aria-label",
      isPlaying ? "Disattiva musica" : "Attiva musica"
    );

    musicToggle.setAttribute(
      "aria-pressed",
      String(isPlaying)
    );

    musicToggle.title = isPlaying
      ? "Disattiva musica"
      : "Attiva musica";
  }

  // ===================================
  // AVVIO MUSICA
  // ===================================

  function startBackgroundMusic() {
    if (!backgroundMusic) return;

    if (!backgroundMusic.paused) {
      updateMusicButton();
      return;
    }

    backgroundMusic.play()
      .then(() => {
        updateMusicButton();
      })
      .catch((error) => {
        console.log("Impossibile avviare la musica:", error);
        updateMusicButton();
      });
  }

  // ===================================
  // CONTROLLO MUSICA
  // ===================================

  if (musicToggle && backgroundMusic) {

    musicToggle.addEventListener("click", () => {

      if (backgroundMusic.paused) {
        startBackgroundMusic();
      } else {
        backgroundMusic.pause();
        updateMusicButton();
      }

    });

    backgroundMusic.addEventListener("play", updateMusicButton);
    backgroundMusic.addEventListener("pause", updateMusicButton);
    backgroundMusic.addEventListener("ended", updateMusicButton);

    backgroundMusic.addEventListener("error", () => {
      console.log("Errore nel caricamento della musica");
      updateMusicButton();
    });
  }

  updateMusicButton();

  // ===================================
  // COUNTDOWN
  // ===================================

  function startCountdown() {

    if (countdownStarted) return;

    countdownStarted = true;

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    const countdownMessage = document.getElementById("countdown-message");
    const countdown = document.getElementById("countdown");

    if (
      !daysEl ||
      !hoursEl ||
      !minutesEl ||
      !secondsEl ||
      !countdownMessage ||
      !countdown
    ) {
      console.log("Elementi countdown non trovati");
      return;
    }

    // 10 OTTOBRE 2027, ORE 11:30 ITALIANE
    const weddingDate = new Date("2027-10-10T11:30:00+02:00");

    function updateCountdown() {

      const now = new Date();
      const diff = weddingDate.getTime() - now.getTime();

      if (diff <= 0) {

        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";

        countdown.classList.add("hidden");
        countdownMessage.classList.remove("hidden");

        if (countdownInterval) {
          clearInterval(countdownInterval);
          countdownInterval = null;
        }

        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days).padStart(2, "0");
      hoursEl.textContent = String(hours).padStart(2, "0");
      minutesEl.textContent = String(minutes).padStart(2, "0");
      secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);
  }

  // ===================================
  // MOSTRA VIDEO
  // ===================================

  function showVideo() {

    if (introScreen) {
      introScreen.classList.add("hidden");
    }

    if (invitation) {
      invitation.classList.add("hidden");
    }

    if (videoContainer) {
      videoContainer.classList.remove("hidden");
      videoContainer.classList.remove("fade-out");
    }
  }

  // ===================================
  // MOSTRA INVITO
  // ===================================

  function showInvitation() {

    if (invitationShown) return;

    invitationShown = true;

    if (introVideo) {
      try {
        introVideo.pause();
      } catch (error) {
        console.log("Errore pausa video:", error);
      }
    }

    if (videoContainer) {
      videoContainer.classList.add("fade-out");
    }

    setTimeout(() => {

      if (videoContainer) {
        videoContainer.classList.add("hidden");
      }

      if (introScreen) {
        introScreen.classList.add("hidden");
      }

      if (invitation) {
        invitation.classList.remove("hidden");
      }

      startCountdown();

      // LA MUSICA CONTINUA SENZA INTERRUZIONI

    }, 600);
  }

  // ===================================
  // APERTURA BUSTA
  // ===================================

  if (startVideoBtn && introVideo) {

    startVideoBtn.addEventListener("click", async () => {

      // EVITA DOPPI CLIC
      startVideoBtn.disabled = true;

      // MOSTRA VIDEO
      showVideo();

      // MOSTRA PULSANTE MUSICA
      if (musicToggle) {
        musicToggle.classList.remove("hidden");
      }

      // AVVIA MUSICA DAL CLIC DELL'UTENTE
      startBackgroundMusic();

      // DISATTIVA AUDIO VIDEO
      introVideo.muted = true;
      introVideo.volume = 0;

      try {

        introVideo.currentTime = 0;
        await introVideo.play();

      } catch (error) {

        console.log("Errore riproduzione video:", error);
        showInvitation();

      }
    });

    // FINE VIDEO
    introVideo.addEventListener("ended", showInvitation);

    // CONTROLLO FINE VIDEO
    introVideo.addEventListener("timeupdate", () => {

      if (
        introVideo.duration &&
        introVideo.currentTime >= introVideo.duration - 0.2
      ) {
        showInvitation();
      }

    });

    // ERRORE VIDEO
    introVideo.addEventListener("error", () => {
      console.log("Errore nel caricamento del video");
      showInvitation();
    });

  } else {
    console.log("Bottone o video non trovati nel DOM");
  }

  // ===================================
  // VIAGGIO DI NOZZE
  // ===================================

  if (giftToggle && giftContent && giftToggleIcon) {

    giftToggle.addEventListener("click", () => {

      const isHidden = giftContent.classList.contains("hidden");

      if (isHidden) {

        giftContent.classList.remove("hidden");
        giftToggle.classList.add("active");
        giftToggle.setAttribute("aria-expanded", "true");
        giftToggleIcon.textContent = "−";

      } else {

        giftContent.classList.add("hidden");
        giftToggle.classList.remove("active");
        giftToggle.setAttribute("aria-expanded", "false");
        giftToggleIcon.textContent = "+";

      }
    });
  }

  // ===================================
  // COPIA IBAN
  // ===================================

  if (copyIbanBtn && giftIban && copyFeedback) {

    copyIbanBtn.addEventListener("click", async () => {

      try {

        await navigator.clipboard.writeText(
          giftIban.textContent.trim()
        );

        copyFeedback.classList.remove("hidden");
        copyIbanBtn.textContent = "Copiato";

        setTimeout(() => {
          copyFeedback.classList.add("hidden");
          copyIbanBtn.textContent = "Copia IBAN";
        }, 2200);

      } catch (error) {
        console.log("Errore copia IBAN:", error);
      }

    });
  }

});
