 // Generar estrellas
    const starsContainer = document.getElementById('stars');
    function createStars() {
      for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.width = star.style.height = Math.random() * 3 + 'px';
        star.style.top = Math.random() * 100 + '%';
        star.style.left = Math.random() * 100 + '%';
        star.style.animationDuration = (Math.random() * 3 + 2) + 's';
        starsContainer.appendChild(star);
      }
    }
    createStars();

    const intro = document.getElementById('intro');
    const telescope = document.getElementById('telescope');
    const videoContainer = document.getElementById('videoContainer');
    const video = document.getElementById('video');
    const finalMessage = document.getElementById('finalMessage');

    intro.addEventListener('click', () => {
      telescope.classList.add('zoom');

      setTimeout(() => {
        intro.style.display = 'none';
        videoContainer.classList.add('active');
        video.play().catch(err => console.log("Autoplay bloqueado:", err));
      }, 2000);
    });

    // Cuando el video termine
    video.addEventListener('ended', () => {
      videoContainer.style.display = 'none'; // oculta video y texto
      finalMessage.style.display = 'block'; // aparece mensaje flotante
    });