import React from 'react';
import DownloadInvoice from './DownloadInvoice';

function App() {
  const handleDownload = async () => {
    try {
      const response = await fetch('http://localhost:3000/download-pdf', {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Failed to download PDF');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'order-summary.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
    }
  };

  return (
    // <div style={{ padding: '2rem' }}>
    //   <h1>Order Summary</h1>
    //   <p>Item: Awesome Product</p>
    //   <p>Total: ₹998</p>
    //   <button onClick={()=>handleDownload()}>Download PDF</button>
    // </div>

    <DownloadInvoice/>
  );
}

export default App;
