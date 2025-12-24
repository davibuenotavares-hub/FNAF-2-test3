let energy = 100;
let flash = 100;
let music = 100;

let maskOn = false;
let camOn = false;

let currentCam = 1;
const totalCams = 12;

// W. Toy Bonnie
let enemyCam = 1;

const energyEl = document.getElementById("energy");
const flashEl = document.getElementById("flash");
const musicEl = document.getElementById("music");

const menu = document.getElementById("menu");
const game = document.getElementById("game");

const hallway = document.getElementById("hallway");
const cameraView = document.getElementById("cameraView");

const camName = document.getElementById("camName");
const enemyPos = document.getElementById("enemyPos");

const mask = document.getElementById("mask");
const jumpscare = document.getElementById("jumpscare");

function startGame() {
  menu.style.display = "none";
  game.style.display = "block";
}

function putMask() {
  maskOn = true;
  mask.style.display = "block";
}

function removeMask() {
  maskOn = false;
  mask.style.display = "none";
}

function toggleCamera() {
  camOn = !camOn;
  cameraView.style.display = camOn ? "flex" : "none";
  hallway.style.display = camOn ? "none" : "flex";
  if (camOn) updateCamUI();
}

function nextCam() {
  currentCam++;
  if (currentCam > totalCams) currentCam = 1;
  updateCamUI();
}

function prevCam() {
  currentCam--;
  if (currentCam < 1) currentCam = totalCams;
  updateCamUI();
}

function updateCamUI() {
  camName.textContent = `CAM ${String(currentCam).padStart(2,"0")}`;
  enemyPos.textContent = `W. Toy Bonnie está em: CAM ${String(enemyCam).padStart(2,"0")}`;
}

function useFlash() {
  if (flash <= 0) return;
  flash -= 4;
  flashEl.textContent = flash;
}

function windMusic() {
  music = Math.min(100, music + 10);
  musicEl.textContent = music;
}

// Puppet
setInterval(() => {
  music -= 1.5;
  musicEl.textContent = Math.max(0, Math.floor(music));
  if (music <= 0) jumpScare();
}, 3000);

// W. Toy Bonnie AI
setInterval(() => {

  if (Math.random() < 0.5) {
    enemyCam += Math.random() < 0.5 ? -1 : 1;
    enemyCam = Math.max(1, Math.min(totalCams, enemyCam));
  }

  updateCamUI();

  // Chegou no corredor (CAM 12)
  if (enemyCam === 12 && !maskOn && !camOn) {
    setTimeout(jumpScare, 1200);
  }

}, 3500);

// Energia (bem lenta)
setInterval(() => {
  energy -= maskOn ? 0.12 : 0.06;
  energyEl.textContent = Math.max(0, Math.floor(energy));
  if (energy <= 0) jumpScare();
}, 1000);

function jumpScare() {
  jumpscare.style.display = "block";
  setTimeout(() => location.reload(), 2000);
}
