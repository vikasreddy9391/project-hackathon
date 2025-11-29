// FileStorageService.js - A service to handle file uploads and storage
// In a real application, this would interact with a server to store files

// Upload a file
const uploadFile = (file, metadata) => {
  return new Promise((resolve, reject) => {
    // In a real app, this would be an API call to upload the file
    // For this demo, we'll store the file as a Data URI in localStorage

    // Check file size limit for localStorage (2MB limit for safety)
    if (file.size > 2 * 1024 * 1024) {
      reject(new Error('File too large for demo storage (limit 2MB)'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const fileUrl = e.target.result; // This is the Data URI

        // Generate a unique file ID
        const fileId = `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        // Store the file information in localStorage
        const storedFiles = JSON.parse(localStorage.getItem('storedFiles') || '{}');
        storedFiles[fileId] = {
          id: fileId,
          name: file.name,
          type: file.type,
          size: file.size,
          url: fileUrl,
          metadata
        };

        try {
          localStorage.setItem('storedFiles', JSON.stringify(storedFiles));

          // Simulate network delay
          setTimeout(() => {
            resolve({
              id: fileId,
              name: file.name,
              url: fileUrl
            });
          }, 1000);
        } catch (storageError) {
          reject(new Error('Storage quota exceeded. Please try a smaller file.'));
        }
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

// Get a file by ID
const getFile = (fileId) => {
  const storedFiles = JSON.parse(localStorage.getItem('storedFiles') || '{}');
  return storedFiles[fileId] || null;
};

// Helper to view a file (handles Data URIs safely)
const viewFile = (fileUrl) => {
  if (!fileUrl) {
    alert('File not available');
    return;
  }

  // If it's a Data URI, we need to handle it carefully to avoid browser restrictions
  if (fileUrl.startsWith('data:')) {
    // Create a temporary window/tab
    const win = window.open();
    if (win) {
      // Write an iframe containing the PDF
      win.document.write(
        `<title>View PDF</title><body style="margin:0"><iframe width="100%" height="100%" src="${fileUrl}" frameborder="0"></iframe></body>`
      );
    } else {
      alert('Please allow popups to view the file');
    }
    return;
  }

  // For normal URLs (or blob URLs if still used)
  window.open(fileUrl, '_blank');
};

// Export the file storage service
const FileStorageService = {
  uploadFile,
  getFile,
  viewFile
};

export default FileStorageService;