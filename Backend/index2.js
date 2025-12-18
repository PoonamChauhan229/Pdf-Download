const express = require('express');
const PDFDocument = require('pdfkit');

const app = express();
const port = 3000;

const cors = require('cors');
app.use(cors());

app.get('/download-pdf', (req, res) => {
  const doc = new PDFDocument();

  // Set headers to tell the browser/Postman it's a file download
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename=your-file.pdf');

  // Pipe PDF content directly to the response
  doc.pipe(res);

  // Add content to PDF
  doc.fontSize(25).text('Hello, this is your PDF!', 100, 100);

  // Finalize the PDF
  doc.end();
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});