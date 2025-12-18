import React, { useState } from 'react';

const DownloadInvoice = () => {
  const [clientName, setClientName] = useState('');

  const downloadInvoice = async () => {
    const client = clientName || 'John Doe';
    const url = `http://localhost:3000/generate-invoice?client=${encodeURIComponent(client)}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');

      const blob = await response.blob();
      const fileUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = 'invoice.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileUrl);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to download invoice.');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Download Invoice</h2>
      <input
        type="text"
        value={clientName}
        onChange={(e) => setClientName(e.target.value)}
        placeholder="Enter client name"
        style={{ padding: '0.5rem', width: '200px', marginRight: '1rem' }}
      />
      <button onClick={downloadInvoice} style={{ padding: '0.5rem 1rem' }}>
        Download PDF
      </button>
    </div>
  );
};

export default DownloadInvoice;
