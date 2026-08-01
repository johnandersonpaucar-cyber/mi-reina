// Sistema de pétalos usando Canvas (más performante que DOM)
class PetalSystem {
    constructor() {
        this.canvas = document.getElementById('petalCanvas');
        if(!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.petals = [];
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
        
        // Iniciar
        this.init();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        // Crear pétalos iniciales
        for(let i = 0; i < 15; i++) {
            setTimeout(() => this.createPetal(), i * 400);
        }
        
        // Continuar creando
        setInterval(() => this.createPetal(), 600);
    }
    
    createPetal() {
        const colors = [
            'rgba(255, 105, 180, 0.8)',   // Hot pink
            'rgba(255, 20, 147, 0.8)',    // Deep pink
            'rgba(255, 182, 193, 0.8)',   // Light pink
            'rgba(255, 192, 203, 0.8)',   // Pink
            'rgba(255, 240, 245, 0.8)'    // Lavender blush
        ];
        
        this.petals.push({
            x: Math.random() * this.canvas.width,
            y: -30,
            size: 8 + Math.random() * 12,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: 1 + Math.random() * 2,
            speedX: (Math.random() - 0.5) * 1.5,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.05,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.02 + Math.random() * 0.03
        });
    }
    
    drawPetal(petal) {
        this.ctx.save();
        this.ctx.translate(petal.x, petal.y);
        this.ctx.rotate(petal.rotation);
        
        // Dibujar pétalo en forma de corazón/óvalo
        this.ctx.fillStyle = petal.color;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, petal.size/2, petal.size, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Brillo
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.beginPath();
        this.ctx.ellipse(-petal.size/6, -petal.size/3, petal.size/6, petal.size/3, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for(let i = this.petals.length - 1; i >= 0; i--) {
            const petal = this.petals[i];
            
            // Actualizar posición
            petal.y += petal.speedY;
            petal.x += Math.sin(petal.sway) * 0.5 + petal.speedX;
            petal.rotation += petal.rotationSpeed;
            petal.sway += petal.swaySpeed;
            
            // Dibujar
            this.drawPetal(petal);
            
            // Eliminar si sale de pantalla
            if(petal.y > this.canvas.height + 50) {
                this.petals.splice(i, 1);
            }
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Iniciar cuando cargue
window.addEventListener('load', () => {
    new PetalSystem();
});