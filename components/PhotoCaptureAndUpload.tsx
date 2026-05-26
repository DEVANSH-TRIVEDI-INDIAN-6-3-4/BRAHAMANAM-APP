import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Trash2, Check, RefreshCw, AlertCircle } from 'lucide-react';

interface PhotoCaptureAndUploadProps {
  initialPhoto?: string;
  onPhotoChange: (photoDataUrl: string) => void;
  onPhotoClear: () => void;
  language: 'EN' | 'HI';
}

const PhotoCaptureAndUpload: React.FC<PhotoCaptureAndUploadProps> = ({
  initialPhoto = '',
  onPhotoChange,
  onPhotoClear,
  language
}) => {
  const [photo, setPhoto] = useState<string>(initialPhoto);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const currentFont = language === 'HI' ? 'font-hindi' : 'font-sans';

  const LOCAL_TEXTS = {
    title: { EN: "Personal Profile Photo", HI: "व्यक्तिगत प्रोफ़ाइल चित्र" },
    desc: { EN: "Capture a photo with your webcam or select a file from your device.", HI: "अपने वेबकैम से एक सुखद चित्र लें या अपने कंप्यूटर/फ़ोन से फ़ाइल चुनें।" },
    takePhoto: { EN: "Use Web Camera", HI: "कैमरा सक्रिय करें" },
    uploadFile: { EN: "Upload Image File", HI: "फ़ाइल अपलोड करें" },
    captureBtn: { EN: "Capture Face Frame", HI: "चित्र खींचें" },
    closeCamera: { EN: "Cancel Camera", HI: "कैमरा बंद करें" },
    removePhoto: { EN: "Delete Photo", HI: "चित्र हटाएँ" },
    dragDrop: { EN: "Drag & drop image here, or browse", HI: "छवि यहाँ खींचें या डिवाइस में खोजें" },
    cameraPermissionErr: { 
      EN: "Camera permission denied or camera device is unavailable. Please grant permissions or upload an image file.", 
      HI: "कैमरे की अनुमति अस्वीकृत या उपकरण अनुपलब्ध है। कृपया अनुमति दें या फ़ाइल अपलोड करें।" 
    }
  };

  useEffect(() => {
    setPhoto(initialPhoto);
  }, [initialPhoto]);

  // Clean helper to close streams
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  // Clean-up on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 320, height: 320 }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error("Camera access failed", err);
      setCameraError(LOCAL_TEXTS.cameraPermissionErr[language]);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      const size = Math.min(video.videoWidth, video.videoHeight) || 320;
      canvas.width = size;
      canvas.height = size;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Draw centered square crop from video
        const sx = (video.videoWidth - size) / 2;
        const sy = (video.videoHeight - size) / 2;
        ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size);
        
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setPhoto(dataUrl);
        onPhotoChange(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setPhoto(reader.result);
          onPhotoChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-3.5 p-4 rounded-2xl bg-gray-50/50 dark:bg-navy-DEFAULT/40 border border-gray-150 dark:border-navy-DEFAULT text-navy-dark dark:text-gray-200">
      <div className="flex justify-between items-start gap-2">
        <div className="space-y-0.5">
          <h3 className={`text-sm font-bold text-navy-dark dark:text-white ${currentFont}`}>{LOCAL_TEXTS.title[language]}</h3>
          <p className="text-[11px] text-gray-500 dark:text-gray-400">{LOCAL_TEXTS.desc[language]}</p>
        </div>
        {photo && (
          <button
            type="button"
            onClick={() => {
              setPhoto('');
              onPhotoClear();
            }}
            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all cursor-pointer"
            title={LOCAL_TEXTS.removePhoto[language]}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 py-2">
        {/* Aspect locked Circular Avatar Frame */}
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-dashed border-gray-300 dark:border-navy-light bg-gray-100 dark:bg-navy-dark shrink-0 flex items-center justify-center shadow">
          {photo ? (
            <img 
              src={photo} 
              alt="User Uploaded Frame" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
            />
          ) : (
            <Camera className="w-8 h-8 text-gray-300 dark:text-gray-500" />
          )}
        </div>

        {/* Action triggers */}
        <div className="flex-1 w-full space-y-2">
          {!isCameraActive ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={startCamera}
                className="py-2 px-3 rounded-lg border border-saffron-dark/20 bg-saffron-light/20 hover:bg-saffron-light/35 dark:border-gold-dark/40 dark:bg-navy-light/40 dark:hover:bg-navy-light text-saffron-dark dark:text-gold-light text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Camera className="w-4 h-4" />
                <span>{LOCAL_TEXTS.takePhoto[language]}</span>
              </button>

              <label className="py-2 px-3 rounded-lg border border-gray-300 dark:border-navy-light bg-white dark:bg-navy-dark hover:bg-gray-50 dark:hover:bg-navy-DEFAULT text-gray-600 dark:text-gray-300 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all">
                <Upload className="w-4 h-4" />
                <span>{LOCAL_TEXTS.uploadFile[language]}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-3 p-3 bg-white dark:bg-navy-dark rounded-xl border border-gray-200 dark:border-navy-light/40">
              {/* Dynamic Video Render Box */}
              <div className="relative aspect-video sm:aspect-square w-full max-w-[200px] mx-auto rounded-lg overflow-hidden bg-black border border-gray-250 dark:border-navy-light shadow-inner flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="py-1.5 px-3 rounded-md bg-emerald-600 hover:bg-emerald-505 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{LOCAL_TEXTS.captureBtn[language]}</span>
                </button>

                <button
                  type="button"
                  onClick={stopCamera}
                  className="py-1.5 px-3 rounded-md bg-gray-200 hover:bg-gray-300 dark:bg-navy-light dark:hover:bg-navy-DEFAULT text-gray-600 dark:text-gray-300 text-xs font-semibold cursor-pointer"
                >
                  {LOCAL_TEXTS.closeCamera[language]}
                </button>
              </div>
            </div>
          )}

          {cameraError && (
            <div className="p-2.5 bg-red-500/10 border border-red-500/15 text-red-600 dark:text-red-400 text-[10px] rounded-lg flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{cameraError}</span>
            </div>
          )}
        </div>
      </div>

      {/* Invisible canvas for video capturing frame snapshot */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default PhotoCaptureAndUpload;
