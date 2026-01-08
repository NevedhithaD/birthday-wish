const text = "Happy Birthday My Love Vishal";
    const title = document.getElementById("title");

    text.split("").forEach((char, i) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.animationDelay = '${i * 5.5}s';
      title.appendChild(span);
    });

    function startCelebration() {
      document.getElementById("page1").style.display = "none";
      document.getElementById("page2").style.display = "block";
      const music=document.getElementById("bg-music");
      music.volume = 0.8;
      music.play().catch(err=>{
        console.log("Music play error",err);
      });
      window.scrollTo(0, 0);
    }
    window.addEventListener("scroll", () => {
      const letter = document.getElementById("letter");
      const rect = letter.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        letter.classList.add("show");
      }
    });