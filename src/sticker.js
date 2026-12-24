import { jsPDF } from 'jspdf'

// Space kept clear on each side so text stays inside the border
const SIDE_MARGIN = 14;

/**
 * Set the largest font size, up to maxSize, at which the text fits maxWidth.
 */
export function fitFontSize(pdf, text, maxSize, maxWidth) {
  pdf.setFontSize(maxSize);
  const textWidth = pdf.getTextWidth(text);
  if (textWidth > maxWidth) {
    pdf.setFontSize(maxSize * (maxWidth / textWidth));
  }
}

/**
 * Create the 3" x 4" sticker PDF for a bacteria name.
 */
export function createStickerPDF(genus, species) {
  // Create PDF with exact 3" x 4" dimensions (in points: 1 inch = 72 points)
  const width = 3 * 72;  // 3 inches = 216 points
  const height = 4 * 72; // 4 inches = 288 points
  
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [width, height]
  });

  // Set background color (light gradient effect using a light color)
  pdf.setFillColor(245, 247, 250);
  pdf.rect(0, 0, width, height, 'F');

  // Add border
  pdf.setDrawColor(102, 126, 234); // #667eea
  pdf.setLineWidth(3);
  pdf.rect(5, 5, width - 10, height - 10);

  // Calculate center positions
  const centerX = width / 2;
  const centerY = height / 2;
  const maxTextWidth = width - 2 * SIDE_MARGIN;

  // Add genus name (top, centered)
  pdf.setTextColor(102, 126, 234); // #667eea
  pdf.setFont('helvetica', 'bold');
  fitFontSize(pdf, genus, 48, maxTextWidth);
  
  // Get text width to center it
  const genusWidth = pdf.getTextWidth(genus);
  pdf.text(genus, centerX - (genusWidth / 2), centerY - 30);

  // Add species name (bottom, centered)
  pdf.setTextColor(118, 75, 162); // #764ba2
  fitFontSize(pdf, species, 42, maxTextWidth);
  
  const speciesWidth = pdf.getTextWidth(species);
  pdf.text(species, centerX - (speciesWidth / 2), centerY + 40);

  return pdf;
}
