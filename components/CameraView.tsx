
import React, { useRef, useEffect, useState, useCallback } from 'react';

interface CameraViewProps {
  onCapture: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    let mediaStream: MediaStream;

    const startCamera = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 1280, height: 720 },
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Não foi possível acessar a câmera. Por favor, verifique as permissões no seu navegador.");
      }
    };

    startCamera();

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      if (context) {
        // Set canvas dimensions to match video to get a clear image
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        onCapture(dataUrl);

        // Stop camera after capture
        if(stream) {
          stream.getTracks().forEach(track => track.stop());
        }
      }
    }
  }, [onCapture, stream]);

  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Posicione-se no Quadro</h2>
      <p className="text-gray-600 mb-4 text-center">Certifique-se de que seu rosto e ombros estejam bem iluminados e visíveis.</p>
      <div className="w-full max-w-2xl aspect-video rounded-lg overflow-hidden bg-gray-900 shadow-lg relative">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        {error && <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 text-white p-4">{error}</div>}
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <div className="mt-6 flex space-x-4">
        <button
          onClick={onCancel}
          className="bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-full hover:bg-gray-400 transition-colors duration-300"
        >
          Cancelar
        </button>
        <button
          onClick={handleCapture}
          disabled={!!error}
          className="bg-rose-500 text-white font-bold py-3 px-8 rounded-full hover:bg-rose-600 transition-colors duration-300 disabled:bg-rose-300 disabled:cursor-not-allowed shadow-lg"
        >
          Analisar Imagem
        </button>
      </div>
    </div>
  );
};
