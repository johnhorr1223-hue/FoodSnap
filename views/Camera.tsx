import React, { useRef, useState, useEffect, useCallback, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { AppRoute } from '../types';
import { analyzeFoodImage } from '../services/geminiService';
import { AppContext } from '../App';

const Camera: React.FC = () => {
    const navigate = useNavigate();
    const webcamRef = useRef<Webcam>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { setScannedItem } = useContext(AppContext);
    const [isScanning, setIsScanning] = useState(false);
    const [cameraAllowed, setCameraAllowed] = useState(true);

    const videoConstraints = {
        facingMode: "environment",
        aspectRatio: 9/16
    };

    const handleUserMediaError = useCallback(() => {
        setCameraAllowed(false);
    }, []);

    const processImage = async (imageSrc: string) => {
        setIsScanning(true);
        try {
            // Remove data:image/jpeg;base64, prefix
            const base64Data = imageSrc.split(',')[1];
            
            // Call Gemini
            const data = await analyzeFoodImage(base64Data);
            
            setScannedItem({
                id: Date.now().toString(),
                name: data.name,
                calories: data.calories,
                macros: data.macros,
                image: imageSrc,
                timestamp: Date.now(),
                mealType: 'Snack', // Default, user could change
                sources: data.sources
            });

            navigate(AppRoute.RESULT);

        } catch (err) {
            console.error(err);
            alert("Failed to analyze food. Please try again.");
            setIsScanning(false);
        }
    };

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        if (imageSrc) {
            processImage(imageSrc);
        }
    }, [webcamRef, navigate]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                processImage(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="relative h-screen w-full bg-black overflow-hidden flex flex-col">
            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileUpload} 
            />

            {/* Viewfinder Layer */}
            <div className="relative flex-1 w-full h-full">
                {cameraAllowed ? (
                    <Webcam
                        audio={false}
                        ref={webcamRef}
                        screenshotFormat="image/jpeg"
                        videoConstraints={videoConstraints}
                        onUserMediaError={handleUserMediaError}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdUgUlWm21onr9QMgBw7UCyircIzeROet4-1JFbgcoe5obo7rEEdHYdIHkOAKh7vNJTknL76hqZU3RHXlURuydDXfsvkvL9Kenj5GbKGxStHPXWPcj66KojZAMhAuL_maSGzR8p3UUtsjzniTqyu-53hfc9VNya5fWrDYT27qv5QrttpnAeUxwUgTVAk27KzOn4BMGJv4RuDIZY0HMWAHkuFpSjNjXbeh6GdQ0-klYsUPNu8Nub9LxSgD0dknfUmZdCSA4FhCaeo8"
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                        alt="Camera Fallback"
                    />
                )}

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none"></div>

                {/* Header Actions */}
                <div className="absolute top-0 left-0 w-full z-20 pt-12 pb-4 px-6 flex items-center justify-between">
                    <button onClick={() => navigate(AppRoute.HOME)} className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/10 shadow-lg hover:bg-white/30 transition-colors">
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                    <button className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/10 shadow-lg hover:bg-white/30 transition-colors">
                        <span className="material-symbols-outlined text-2xl">lightbulb</span>
                    </button>
                </div>

                {/* Focus Frame */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    <div className="relative w-72 h-72 border border-sage/40 rounded-[2rem] transition-all duration-300">
                        {/* Corners */}
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-[4px] border-l-[4px] border-sage rounded-tl-2xl -mt-[2px] -ml-[2px]"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-[4px] border-r-[4px] border-sage rounded-tr-2xl -mt-[2px] -mr-[2px]"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[4px] border-l-[4px] border-sage rounded-bl-2xl -mb-[2px] -ml-[2px]"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[4px] border-r-[4px] border-sage rounded-br-2xl -mb-[2px] -mr-[2px]"></div>
                        
                        {/* Scan Animation & Feedback */}
                        {isScanning ? (
                            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-[2rem] flex items-center justify-center transition-all duration-500 overflow-hidden">
                                <div className="flex flex-col items-center gap-4 z-10">
                                     <div className="relative size-12">
                                        <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"></div>
                                        <div className="absolute inset-2 border-r-2 border-white/50 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
                                     </div>
                                     <p className="text-white font-bold text-xs tracking-[0.2em] uppercase animate-pulse drop-shadow-md">Processing</p>
                                </div>
                                {/* Fast scanner effect */}
                                <div className="absolute top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_2px_rgba(110,230,25,0.8)] animate-[scan_1s_ease-in-out_infinite]"></div>
                            </div>
                        ) : (
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-scan"></div>
                        )}
                    </div>
                    
                    {!isScanning && (
                         <div className="mt-8 px-6 py-2.5 rounded-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md shadow-lg border border-white/10">
                            <p className="text-sage font-bold text-sm tracking-wide">Align food within frame</p>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="absolute bottom-0 left-0 w-full z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-2xl rounded-t-[2.5rem] p-8 pb-10 shadow-[0_-8px_30px_rgba(0,0,0,0.05)] border-t border-white/20">
                    <div className="flex items-center justify-between px-6 max-w-md mx-auto">
                        <button onClick={triggerFileUpload} className="group relative w-14 h-14 rounded-2xl overflow-hidden border-2 border-white dark:border-zinc-700 shadow-md transition-transform active:scale-95">
                            <img alt="Upload" className="w-full h-full object-cover transition-opacity group-hover:opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPHfcTNTIx5KrijF75XdWJqssDmUpxE_iCGx5lGhEmVDZjK5LgRQeJnbOU1au6WpFbkK0XHPehtWksFcbBdRTJ9OcKOpo24nAmvRHlBD8NxV6IIgCFeaQCCh0SXSBzVf9zZ2Lsxv1xPr89pX3AuhYwjC6_xPAYcQI47NkftJ_pYraqt9LY-nTG_JwwFodJ_sUqfqvBzwY9gQ_78ZjGn-rPIifVdHUJ2k5_D2m2Uflinmu8VpJPfjSYd_7eUeqZWdn0u_rs854fE4c"/>
                        </button>

                        <button 
                            onClick={capture}
                            disabled={isScanning}
                            className="relative group flex items-center justify-center"
                        >
                            <div className={`w-20 h-20 rounded-full border-[5px] ${isScanning ? 'border-gray-400' : 'border-primary'} bg-transparent transition-all group-active:scale-95`}></div>
                            <div className={`absolute w-16 h-16 ${isScanning ? 'bg-gray-400' : 'bg-primary'} rounded-full shadow-lg shadow-primary/30 transition-all group-active:scale-90 group-hover:scale-105 flex items-center justify-center`}>
                                <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                            </div>
                        </button>

                         <button className="w-14 h-14 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 shadow-sm border border-zinc-100 dark:border-zinc-700 transition-colors active:scale-95">
                            <span className="material-symbols-outlined text-2xl">flash_off</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Camera;