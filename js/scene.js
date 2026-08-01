let scene, camera, renderer, bouquet, heartLight;

// AJUSTES CORREGIDOS
const TAMAÑO = 0.2;        // Tamaño que ya te gustó
const POSICION_Y = -1.8;    // SUBIDO - antes era -2, ahora más arriba para no taparlo
const POSICION_Z = -2;     // Un poco más atrás para que quepa todo
const ROTACION_X = 1;    // Inclinación ajustada
const ROTACION_Y = 0.6;    // Giro lateral
const ROTACION_Z = 0.1;    // Inclinación lateral

function init() {
    scene = new THREE.Scene();
    
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 7); // Cámara un poco más lejos para ver todo
    
    renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3; // Más brillo para ver detalles
    renderer.shadowMap.enabled = true; // Sombras para más detalle
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    const container = document.getElementById('three-container');
    if(container) {
        container.appendChild(renderer.domElement);
    }
    
    // LUZ AMBIENTE más suave
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    // LUZ PRINCIPAL dorada con sombras
    const mainLight = new THREE.DirectionalLight(0xffd700, 1.2);
    mainLight.position.set(5, 10, 7);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    scene.add(mainLight);
    
    // LUZ ROSA de relleno
    const pinkLight = new THREE.PointLight(0xff69b4, 0.9, 100);
    pinkLight.position.set(-8, 2, 5);
    scene.add(pinkLight);
    
    // LUZ AZUL suave
    const blueLight = new THREE.PointLight(0x8aa5ff, 0.5, 100);
    blueLight.position.set(8, -2, 5);
    scene.add(blueLight);
    
    // LUZ DE ABAJO para iluminar pétalos
    const bottomLight = new THREE.PointLight(0xff4f9d, 0.6, 50);
    bottomLight.position.set(0, -5, 3);
    scene.add(bottomLight);
    
    // Luz de corazón
    heartLight = new THREE.PointLight(0xff4f9d, 1.2, 50);
    heartLight.position.set(0, 0, -3);
    scene.add(heartLight);
    
    // Cargar modelo
    const loader = new THREE.GLTFLoader();
    loader.load(
        'assets/ramo.glb',
        function(gltf) {
            bouquet = gltf.scene;
            
            // Habilitar sombras en el modelo
            bouquet.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });
            
            // Aplicar escala
            bouquet.scale.setScalar(TAMAÑO);
            
            // Centrar
            const box = new THREE.Box3().setFromObject(bouquet);
            const center = box.getCenter(new THREE.Vector3());
            
            // Posicionar más arriba para que no lo tape la tarjeta
            bouquet.position.x = -center.x * TAMAÑO + 0.8;
            bouquet.position.y = POSICION_Y; // AHORA ES 0.5 (arriba)
            bouquet.position.z = POSICION_Z;
            
            // Rotación
            bouquet.rotation.x = ROTACION_X;
            bouquet.rotation.y = ROTACION_Y;
            bouquet.rotation.z = ROTACION_Z;
            
            scene.add(bouquet);
            animateEntry();
        },
        undefined,
        function(error) {
            console.error('Error cargando modelo:', error);
        }
    );
    
    window.addEventListener('resize', onWindowResize);
    animate();
}

function animateEntry() {
    if(!bouquet) return;
    
    const targetScale = TAMAÑO;
    let current = 0;
    bouquet.scale.setScalar(0);
    
    const interval = setInterval(() => {
        current += 0.03;
        const s = targetScale * easeOutBack(Math.min(current, 1));
        bouquet.scale.setScalar(s);
        
        if(current >= 1) {
            clearInterval(interval);
            bouquet.scale.setScalar(targetScale);
        }
    }, 16);
}

function easeOutBack(x) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    
    const time = Date.now() * 0.001;
    
    if(bouquet) {
        // Latido muy sutil
        const heartbeat = 1 + Math.sin(time * 1.5) * 0.005;
        bouquet.scale.setScalar(TAMAÑO * heartbeat);
    }
    
    if(heartLight) {
        heartLight.intensity = 0.8 + Math.sin(time * 3) * 0.4;
    }
    
    renderer.render(scene, camera);
}

if(document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}