import React, { useRef } from 'react';

interface ImageHandlerProps {
  onImagesAdded: (base64Images: string[]) => void;
}

const CameraIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 6a2 2 0 012-2h1.586a1 1 0 01.707.293l1.414 1.414a1 1 0 00.707.293H12.5a1 1 0 00.707-.293l1.414-1.414A1 1 0 0115.414 4H17a2 2 0 012 2v1.5a.5.5 0 01-1 0V6a1 1 0 00-1-1h-1.586a2 2 0 00-1.414.586l-1.414 1.414a2 2 0 01-1.414.586H8.343a2 2 0 01-1.414-.586L5.515 6.586A2 2 0 004.1 6H3a1 1 0 00-1 1v1.5a.5.5 0 01-1 0V6z" />
        <path d="M2 9.5a.5.5 0 01.5-.5h15a.5.5 0 010 1H2.5a.5.5 0 01-.5-.5z" />
        <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 011 1v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5zm3 2a2 2 0 100 4 2 2 0 000-4z" clipRule="evenodd" />
    </svg>
);

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const ImageHandler: React.FC<ImageHandlerProps> = ({ onImagesAdded }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      // FIX: Refactored to use .map for a cleaner, more functional approach and to potentially resolve a type inference issue.
      // FIX: Explicitly typed `file` as `File` to fix typescript error where it was being inferred as `unknown`.
      const imagePromises = Array.from(files).map((file: File) => {
          return new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => {
                  resolve(reader.result as string);
              };
              reader.onerror = reject;
              reader.readAsDataURL(file);
          });
      });

      Promise.all(imagePromises).then(base64Images => {
          onImagesAdded(base64Images);
      }).catch(error => console.error("Error reading files:", error));
    }
    // Reset file input to allow selecting the same file again
    event.target.value = '';
  };

  return (
    <div className="flex space-x-2 mt-2">
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={cameraInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-cyan-700/50 text-sm font-medium rounded-md text-blue-200 bg-[#1E3A56] hover:bg-cyan-900 transition-colors"
      >
        <UploadIcon />
        Anexar
      </button>
      <button
        type="button"
        onClick={() => cameraInputRef.current?.click()}
        className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-cyan-700/50 text-sm font-medium rounded-md text-blue-200 bg-[#1E3A56] hover:bg-cyan-900 transition-colors"
      >
        <CameraIcon />
        Câmera
      </button>
    </div>
  );
};

export default ImageHandler;