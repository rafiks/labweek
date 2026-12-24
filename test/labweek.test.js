// US time zone, where new Date("YYYY-MM-DD") lands on the previous day
process.env.TZ = 'America/New_York'

import test from 'node:test'
import assert from 'node:assert/strict'
import { jsPDF } from 'jspdf'
import { parseBirthDate } from '../src/birthDate.js'
import { fitFontSize } from '../src/sticker.js'
import { generateGenus } from '../src/genus.js'
import { generateSpecies } from '../src/species.js'

test('birthdays on the 1st keep their own month and year', () => {
  assert.deepEqual(parseBirthDate('2000-01-01'), { birthYear: 2000, birthMonth: 1 })
  for (let month = 1; month <= 12; month++) {
    const value = `1990-${String(month).padStart(2, '0')}-01`
    assert.deepEqual(parseBirthDate(value), { birthYear: 1990, birthMonth: month })
  }
})

test('every suffix fits the sticker, even with the widest prefixes', () => {
  const pdf = new jsPDF({ unit: 'pt', format: [216, 288] })
  pdf.setFont('helvetica', 'bold')
  const maxWidth = 188
  for (const prefix of ['Mmm', 'Www', 'Mma', 'Maria', 'Li']) {
    for (let digit = 0; digit <= 9; digit++) {
      const genus = generateGenus(prefix, 1990 + digit)
      fitFontSize(pdf, genus, 48, maxWidth)
      assert.ok(pdf.getTextWidth(genus) <= maxWidth + 0.01, genus)
    }
    for (let month = 1; month <= 12; month++) {
      const species = generateSpecies(prefix, month)
      fitFontSize(pdf, species, 42, maxWidth)
      assert.ok(pdf.getTextWidth(species) <= maxWidth + 0.01, species)
    }
  }
})

test('short names keep the full font size', () => {
  const pdf = new jsPDF({ unit: 'pt', format: [216, 288] })
  pdf.setFont('helvetica', 'bold')
  fitFontSize(pdf, 'Alillus', 48, 188)
  assert.equal(pdf.getFontSize(), 48)
})
