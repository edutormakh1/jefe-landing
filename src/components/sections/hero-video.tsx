"use client";

import { useRef, useState, useCallback } from "react";

const VIDEOS = ["/videos/hero.mp4", "/videos/hero-2.mp4", "/videos/hero-3.mp4"];

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleEnded = useCallback(() => {
    const next = (currentIndex + 1) % VIDEOS.length;
    setCurrentIndex(next);
    const video = videoRef.current;
    if (video) {
      video.src = VIDEOS[next];
      video.play();
    }
  }, [currentIndex]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      poster="/images/hero-bg.jpg"
      onEnded={handleEnded}
      className="absolute inset-0 -z-30 h-full w-full object-cover"
    >
      <source src={VIDEOS[0]} type="video/mp4" />
    </video>
  );
}
