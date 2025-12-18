const express = require('express');
const PDFDocument = require('pdfkit');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());

// Helper function to draw a table row
function drawTableRow(doc, y, row, widths) {
  let x = 50;
  row.forEach((cell, i) => {
    doc.text(cell, x, y, { width: widths[i], align: 'left' });
    x += widths[i];
  });
}

app.get('/generate-invoice', (req, res) => {
  const doc = new PDFDocument({ margin: 50, size: 'A4' });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=invoice.pdf');
  doc.pipe(res);

  // Header
  doc
    .fontSize(20)
    .text('Invoice', { align: 'center' })
    .moveDown();

  // Dynamic Data
  const clientName = req.query.client || 'John Doe';
  const invoiceDate = new Date().toLocaleDateString();

  doc
    .fontSize(12)
    .text(`Client: ${clientName}`)
    .text(`Date: ${invoiceDate}`)
    .moveDown();

  // Table headers
  const tableHeaders = ['Item', 'Qty', 'Price', 'Total'];
  const columnWidths = [200, 100, 100, 100];
  drawTableRow(doc, doc.y, tableHeaders, columnWidths);
  doc.moveDown(0.5);

  // Sample data
  const items = [
    { name: 'Design Work', qty: 2, price: 150 },
    { name: 'Development', qty: 5, price: 200 },
    { name: 'Hosting', qty: 1, price: 50 },
  ];

  items.forEach((item) => {
    const total = item.qty * item.price;
    drawTableRow(doc, doc.y, [item.name, item.qty, `$${item.price}`, `$${total}`], columnWidths);
    doc.moveDown(0.5);
  });

  // Total amount
  const totalAmount = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  doc
    .moveDown()
    .fontSize(14)
    .text(`Total Amount: $${totalAmount}`, { align: 'right' });

  // Footer
  doc
    .moveDown(3)
    .fontSize(10)
    .text('Thank you for your business!', { align: 'center' });

  doc.end();
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

