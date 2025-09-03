import React, { useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { MuteVideoBoton } from "../buttons/buttons";

const VideoLandingPage = () => {
const { oscuro } = useTheme();
const videoRef = useRef(null);
const [isMuted, setIsMuted] = useState(true);

const toggleMute = () => {
    setIsMuted((prev) => {
        const nextMuted = !prev;
        if (videoRef.current) {
            videoRef.current.muted = nextMuted;
            if (!nextMuted) {
                videoRef.current.play().catch(() => {});
            }
        }
        return nextMuted;
    });
};

return (
    <div
    className={`relative w-full h-screen ${
        oscuro ? "bg-slate-900" : "bg-white"
    }`}
    >
    {/* Fondo */}
    <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover z-10"
        src="/Short.mp4"
        autoPlay
        loop
        muted={isMuted}
        playsInline
    />
    {/* Overlay */}
    <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center z-30 bg-black/60">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Disfruta de la Experiencia
        </h1>
        <p className="text-lg md:text-xl text-white">
            Descubre el Cine Regional
        </p>
        <div>
            <MuteVideoBoton muted={isMuted} onClick={toggleMute} />
        </div>
    </div>
    </div>
    );
};

export default VideoLandingPage;
