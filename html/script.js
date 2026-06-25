// Récupération des éléments du DOM
const textInput = document.getElementById('textInput');
const generateBtn = document.getElementById('generateBtn');
const qrCanvas = document.getElementById('qrCanvas');
const qrPlaceholder = document.getElementById('qrPlaceholder');
const downloadBtn = document.getElementById('downloadBtn');
const colorDark = document.getElementById('colorDark');
const colorLight = document.getElementById('colorLight');
const logoInput = document.getElementById('logoInput');
const removeLogoBtn = document.getElementById('removeLogoBtn');

// Stockage du logo (Image HTML)
let logoImage = null;
let logoObjectURL = null;

// Options du QR code
let options = {
  width: 300,
  margin: 1,
  color: {
    dark: '#000000',
    light: '#ffffff',
  },
  errorCorrectionLevel: 'H',
};

// Debounce pour l'input
let debounceTimer;
function debounceGenerate() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(generateQR, 300);
}

// Génération du QR code
async function generateQR() {
  const text = textInput.value.trim();
  if (!text) {
    resetQRDisplay();
    return;
  }

  // Mise à jour des couleurs
  options.color.dark = colorDark.value;
  options.color.light = colorLight.value;

  try {
    // Génération sur le canvas
    await QRCode.toCanvas(qrCanvas, text, options);

    // Dessin du logo si présent
    if (logoImage) {
      drawLogoOnCanvas();
    }

    // Affichage du canvas, masquage du placeholder, activation du bouton
    qrCanvas.style.display = 'block';
    qrPlaceholder.style.display = 'none';
    downloadBtn.disabled = false;
  } catch (error) {
    console.error('Erreur lors de la génération du QR code :', error);
    resetQRDisplay();
  }
}

// Dessine le logo centré sur le canvas (avec fond blanc pour la lisibilité)
function drawLogoOnCanvas() {
  const ctx = qrCanvas.getContext('2d');
  const size = qrCanvas.width;
  // Taille du logo : environ 20% du QR code
  const logoSize = Math.floor(size * 0.2);
  const x = (size - logoSize) / 2;
  const y = (size - logoSize) / 2;

  // Fond blanc pour le logo
  ctx.fillStyle = options.color.light;
  ctx.fillRect(x - 4, y - 4, logoSize + 8, logoSize + 8);

  // Dessin de l'image
  ctx.drawImage(logoImage, x, y, logoSize, logoSize);
}

// Réinitialise l'affichage si le champ est vide
function resetQRDisplay() {
  qrCanvas.style.display = 'none';
  qrPlaceholder.style.display = 'flex';
  downloadBtn.disabled = true;
  // Efface le canvas
  const ctx = qrCanvas.getContext('2d');
  ctx.clearRect(0, 0, qrCanvas.width, qrCanvas.height);
}

// Téléchargement du QR code en PNG
function downloadPNG() {
  if (downloadBtn.disabled) return;
  const dataURL = qrCanvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataURL;
  link.download = 'qrcode.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Gestion de l'upload du logo
function handleLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Nettoyer l'ancien objet URL si existant
  if (logoObjectURL) {
    URL.revokeObjectURL(logoObjectURL);
  }

  logoObjectURL = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    logoImage = img;
    // Régénérer le QR code avec le nouveau logo
    generateQR();
    // Afficher le bouton de suppression
    removeLogoBtn.style.display = 'inline-block';
  };
  img.src = logoObjectURL;
}

// Suppression du logo
function removeLogo() {
  if (logoObjectURL) {
    URL.revokeObjectURL(logoObjectURL);
    logoObjectURL = null;
  }
  logoImage = null;
  logoInput.value = ''; // réinitialise le champ fichier
  removeLogoBtn.style.display = 'none';
  generateQR();
}

// Écouteurs d'événements
textInput.addEventListener('input', debounceGenerate);
generateBtn.addEventListener('click', generateQR);
colorDark.addEventListener('input', generateQR);
colorLight.addEventListener('input', generateQR);
downloadBtn.addEventListener('click', downloadPNG);
logoInput.addEventListener('change', handleLogoUpload);
removeLogoBtn.addEventListener('click', removeLogo);

// Génération initiale (si un texte est pré-rempli)
generateQR();