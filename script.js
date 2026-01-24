const captureBtn = document.getElementById('captureBtn');
const captureArea = document.getElementById('captureArea');
const outputDiv = document.getElementById('output');

captureBtn.addEventListener('click', async () => {
  outputDiv.textContent = 'Capturing screenshot...';

  try {
    const canvas = await html2canvas(captureArea);
    const imageData = canvas.toDataURL('image/png');
    
    outputDiv.textContent = 'Extracting text...';
    
    const result = await Tesseract.recognize(imageData, 'eng', {
      logger: m => console.log(m) // logs OCR progress
    });

    outputDiv.textContent = result.data.text.trim() || '(No text found)';
  } catch (err) {
    console.error('Error:', err);
    outputDiv.textContent = 'Error: ' + err.message;
  }
});