import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, Circle, Download, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CameraViewProps {
  onCaptureSuccess: () => void;
}

export default function CameraView({ onCaptureSuccess }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1080 }, height: { ideal: 1920 } },
        audio: false
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setIsCameraReady(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      setError('Could not access camera. Please check permissions.');
    }
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
      }
    }
  };

  const postStory = async () => {
    if (!capturedImage) return;

    try {
      const response = await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: capturedImage, username: 'me' })
      });

      if (response.ok) {
        onCaptureSuccess();
      }
    } catch (err) {
      console.error('Error posting story:', err);
    }
  };

  return (
    <div className="h-full w-full bg-black relative flex flex-col items-center justify-center">
      {capturedImage ? (
        <div className="absolute inset-0 z-40 bg-black flex flex-col">
          <img src={capturedImage} className="w-full h-full object-cover" alt="Captured" />
          
          <div className="absolute top-4 left-4 z-50">
            <button onClick={() => setCapturedImage(null)} className="w-10 h-10 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md">
              <X size={24} />
            </button>
          </div>

          <div className="absolute bottom-8 left-0 right-0 px-6 flex justify-between items-center z-50">
            <div className="flex space-x-4">
              <button className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md">
                <Download size={24} />
              </button>
            </div>
            
            <button 
              onClick={postStory}
              className="bg-yellow-400 text-black px-6 py-3 rounded-full flex items-center space-x-2 font-bold shadow-lg active:scale-95 transition-transform"
            >
              <span>Send to Story</span>
              <Send size={20} />
            </button>
          </div>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover grayscale-[0.2]"
          />
          
          <div className="absolute bottom-10 flex items-center justify-around w-full px-12 z-10">
            <div className="w-12" /> {/* Spacer */}
            
            <button 
              onClick={takePhoto}
              className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
            >
              <div className="w-16 h-16 bg-white rounded-full transition-all" />
            </button>

            <button onClick={startCamera} className="w-12 h-12 bg-black/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <RefreshCw size={24} className="text-white" />
            </button>
          </div>

          {error && (
            <div className="absolute inset-x-0 top-1/2 flex flex-col items-center justify-center px-10 text-center">
               <Camera size={48} className="text-gray-600 mb-4" />
               <p className="text-gray-400">{error}</p>
            </div>
          )}
        </>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
