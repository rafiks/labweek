import './style.css'
import { generateGenus } from './genus.js'
import { generateSpecies } from './species.js'
import { parseBirthDate } from './birthDate.js'
import { createStickerPDF } from './sticker.js'

// Get form and result elements
const form = document.getElementById('bacteria-form');
const resultDiv = document.getElementById('result');
const genusResult = document.getElementById('genusResult');
const speciesResult = document.getElementById('speciesResult');
const fullName = document.getElementById('fullName');
const printBtn = document.getElementById('printBtn');

// Get print template elements
const printGenus = document.getElementById('printGenus');
const printSpecies = document.getElementById('printSpecies');

// Store current bacteria name
let currentGenus = '';
let currentSpecies = '';

// Handle form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form values
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const birthDate = document.getElementById('birthDate').value;
  
  // Parse birth date
  const { birthYear, birthMonth } = parseBirthDate(birthDate);
  
  // Generate bacteria names
  currentGenus = generateGenus(firstName, birthYear);
  currentSpecies = generateSpecies(lastName, birthMonth);
  
  // Display results on screen
  genusResult.textContent = currentGenus;
  speciesResult.textContent = currentSpecies;
  fullName.textContent = `${currentGenus} ${currentSpecies}`;
  
  // Update print template
  printGenus.textContent = currentGenus;
  printSpecies.textContent = currentSpecies;
  
  // Show result div with animation
  resultDiv.classList.remove('hidden');
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Function to download the PDF sticker
function generatePDFSticker() {
  const pdf = createStickerPDF(currentGenus, currentSpecies);
  pdf.save(`${currentGenus}_${currentSpecies}_sticker.pdf`);
}

// Handle print button click
printBtn.addEventListener('click', () => {
  generatePDFSticker();
});
