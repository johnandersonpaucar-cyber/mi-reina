// Control de música
let musicPlaying = false;
let audioPlayer = null;

function toggleMusic() {
    const btn = document.getElementById('musicBtn');
    
    if(!musicPlaying) {
        // Abrir YouTube en ventana pequeña
        // Stephen Sanchez - Until I Found You
        const videoId = 'T_GxIQPgly4';
        const width = 400;
        const height = 300;
        const left = (screen.width - width) / 2;
        const top = (screen.height - height) / 2;
        
        audioPlayer = window.open(
            `https://www.youtube.com/embed/${videoId}?autoplay=1&start=0`,
            'musicPlayer',
            `width=${width},height=${height},left=${left},top=${top},resizable=yes`
        );
        
        btn.classList.add('playing');
        btn.innerHTML = '⏸️';
        musicPlaying = true;
        
        // Verificar si se cerró la ventana
        const checkClosed = setInterval(() => {
            if(audioPlayer && audioPlayer.closed) {
                musicPlaying = false;
                btn.classList.remove('playing');
                btn.innerHTML = '🎵';
                clearInterval(checkClosed);
            }
        }, 1000);
        
    } else {
        if(audioPlayer && !audioPlayer.closed) {
            audioPlayer.close();
        }
        btn.classList.remove('playing');
        btn.innerHTML = '🎵';
        musicPlaying = false;
    }
}

// Cerrar música al salir de la página
window.addEventListener('beforeunload', () => {
    if(audioPlayer && !audioPlayer.closed) {
        audioPlayer.close();
    }
});