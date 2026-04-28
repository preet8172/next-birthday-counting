 let timer;

  function startCountdown() {
    clearInterval(timer);

    const input = document.getElementById("birthday").value;
    const result = document.getElementById("result");

    if (!input) {
      result.innerHTML = "Please select your birthday!";
      return;
    }

    const birthDate = new Date(input);

    timer = setInterval(() => {
      const now = new Date();

      let nextBirthday = new Date(
        now.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
      );

      if (nextBirthday < now) {
        nextBirthday.setFullYear(now.getFullYear() + 1);
      }

      const diff = nextBirthday - now;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      result.innerHTML = `
        🎉 Next Birthday In:<br><br>
        <span>${days}</span> Days<br>
        <span>${hours}</span> Hours<br>
        <span>${minutes}</span> Minutes<br>
        <span>${seconds}</span> Seconds
      `;
    }, 1000);
  }