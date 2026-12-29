// Créer des particules pixel art
const particlesContainer = document.getElementById('particles');
const colors = ['#ff00ff', '#00ffff', '#ffff00', '#00ff00'];
        
for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particlesContainer.appendChild(particle);
}
// Gestion des téléchargements
document.getElementById('downloadWindows').addEventListener('click', function(e) {
    e.preventDefault()
    const downloadUrl = './downloads/windows/pixel-peril.exe';
    
    if (confirm('▼ TÉLÉCHARGER PIXEL PÉRIL POUR WINDOWS ?')) {
        if (confirm('⚠ Voulez vous vraiment télécharger la version Windows ?')) {
            window.location.href = downloadUrl;
        }
    }
});

document.getElementById('downloadAndroid').addEventListener('click', function(e) {
    e.preventDefault()
    const downloadUrl = './downloads/android/pixel-peril.apk';
    
    if (confirm('▼ TÉLÉCHARGER PIXEL PÉRIL POUR ANDROID ?')) {
        if (confirm('⚠ Voulez vous vraiment télécharger la version Android ?\nCe fichier APK est sûr et signé :\n/android-download/pixel-peril.apk.idsign')) {
            window.location.href = downloadUrl;
        }
    }
})
// Effet de glitch aléatoire sur le titre
setInterval(() => {
    const glitch = document.querySelector('.glitch');
    glitch.style.textShadow = `
        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff00ff,
        ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #00ffff
    `;
}, 100);