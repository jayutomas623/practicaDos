
const escena = new THREE.Scene();
const renderizador = new THREE.WebGLRenderer();
renderizador.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderizador.domElement);


const ancho = window.innerWidth;
const alto = window.innerHeight;
const camara = new THREE.OrthographicCamera(ancho / -2, ancho / 2, alto / 2, alto / -2, 0.1, 1000);
camara.position.z = 10;

const cono = new THREE.Mesh(
    new THREE.ConeGeometry(50, 100, 32),
    new THREE.MeshBasicMaterial({ color: 0xffff00, wireframe: true })
);
escena.add(cono);

const geometría3 = new THREE.RingGeometry(50,100,32);
const material3 = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
const anillo = new THREE.Mesh(geometría3, material3);
escena.add(anillo);
anillo.position.y = 0;
anillo.position.x = -200;

const geometría2 = new THREE.CircleGeometry(60, 32); 
const material2 = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, wireframe: true });
const circulo = new THREE.Mesh(geometría2, material2);
escena.add(circulo);
circulo.position.y = 0;
circulo.position.x = 150;

function animacion() {
    requestAnimationFrame(animacion);
    anillo.rotation.z += 0.01;  
    circulo.rotation.z += 0.02;
    circulo.rotation.y += 0.02;
    circulo.rotation.x += 0.02;
    renderizador.render(escena, camara);
}

animacion();

window.addEventListener('resize', () => {
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    camara.left = ancho / -2;
    camara.right = ancho / 2;
    camara.top = alto / 2;
    camara.bottom = alto / -2;
    camara.updateProjectionMatrix();
    renderizador.setSize(ancho, alto);
});