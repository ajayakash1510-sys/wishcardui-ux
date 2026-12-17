import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Sparkles, Upload, Volume2, VolumeX } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';

interface CelebrationSectionProps {
  greeting: string;
  onChangeGreeting: (val: string) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  opacity: number;
}

const CONFETTI_COLORS = ['#D8BE8D', '#E7D3AA', '#C88F88', '#7A2237'];

export const CelebrationSection: React.FC<CelebrationSectionProps> = ({
  greeting,
  onChangeGreeting,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [confettiActive, setConfettiActive] = useState(true);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);

  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [trackName, setTrackName] = useState<string>('No music file selected');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Subtle ambient confetti canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !confettiActive) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.45 + Math.random() * 0.75,
      size: 3 + Math.random() * 4,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      opacity: 0.35 + Math.random() * 0.45,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;

        if (p.y > canvas.height + 10) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.x < -10) p.x = canvas.width + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [confettiActive, confettiBurstKey]);

  // Clean up object URL on unmount or replace
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handleSelectAudio = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setAudioUrl(nextUrl);
    setTrackName(file.name);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    event.target.value = '';
  };

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const nextTime = Number(e.target.value);
    if (audio) {
      audio.currentTime = nextTime;
    }
    setCurrentTime(nextTime);
  };

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section
      id="celebration"
      className="relative py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A] overflow-hidden"
    >
      {/* Subtle Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeader
          number="09"
          title="Birthday Celebration"
          subtitle="Decorative 18 cake centerpiece, birthday greeting placeholder, subtle confetti, and optional music player."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Purely Decorative Cake Featuring 18 */}
          <div className="lg:col-span-6 bg-[#110D11]/95 border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between gap-6">
            <div className="w-full flex items-center justify-between text-xs text-[#A69994]">
              <span className="text-[#C88F88]">Decorative Centerpiece</span>
              <button
                type="button"
                onClick={() => {
                  setConfettiActive((prev) => !prev);
                  setConfettiBurstKey((k) => k + 1);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#D8BE8D] hover:text-[#F3EDE4] transition-colors py-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{confettiActive ? 'Pause Confetti' : 'Enable Confetti'}</span>
              </button>
            </div>

            {/* Purely Decorative Birthday Cake SVG featuring 18 */}
            <div className="py-4 flex items-center justify-center w-full">
              <svg
                viewBox="0 0 280 240"
                className="w-full max-w-[280px] h-auto"
                role="img"
                aria-label="Decorative birthday cake featuring the number 18"
              >
                {/* Pedestal Stand */}
                <ellipse
                  cx="140"
                  cy="210"
                  rx="92"
                  ry="10"
                  fill="#171217"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                <rect
                  x="128"
                  y="186"
                  width="24"
                  height="24"
                  fill="#171217"
                  stroke="#34262B"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="140"
                  cy="186"
                  rx="102"
                  ry="12"
                  fill="#1D151B"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />

                {/* Bottom Cake Tier */}
                <rect
                  x="56"
                  y="130"
                  width="168"
                  height="54"
                  rx="10"
                  fill="#43131F"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                {/* Champagne frosting trim */}
                <path
                  d="M56 140 Q74 152 92 140 Q110 152 128 140 Q146 152 164 140 Q182 152 200 140 Q212 148 224 140"
                  fill="none"
                  stroke="#E7D3AA"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="84" cy="162" r="2.5" fill="#D8BE8D" />
                <circle cx="112" cy="162" r="2.5" fill="#C88F88" />
                <circle cx="140" cy="162" r="2.5" fill="#D8BE8D" />
                <circle cx="168" cy="162" r="2.5" fill="#C88F88" />
                <circle cx="196" cy="162" r="2.5" fill="#D8BE8D" />

                {/* Top Cake Tier */}
                <rect
                  x="84"
                  y="82"
                  width="112"
                  height="48"
                  rx="8"
                  fill="#6A1D30"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                <path
                  d="M84 92 Q98 102 112 92 Q126 102 140 92 Q154 102 168 92 Q182 102 196 92"
                  fill="none"
                  stroke="#E7D3AA"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Decorative Number 18 Topper */}
                <line
                  x1="126"
                  y1="62"
                  x2="126"
                  y2="82"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                <line
                  x1="154"
                  y1="62"
                  x2="154"
                  y2="82"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                <circle
                  cx="140"
                  cy="44"
                  r="26"
                  fill="#110D11"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />
                <text
                  x="140"
                  y="54"
                  textAnchor="middle"
                  fill="#E7D3AA"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="30"
                  fontWeight="600"
                >
                  18
                </text>
              </svg>
            </div>

            <p className="text-xs text-[#A69994] text-center">
              Chapter 18 Cake Illustration
            </p>
          </div>

          {/* Right: Greeting Placeholder + Optional Music Player */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Greeting Placeholder */}
            <div className="bg-[#110D11]/95 border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex-1 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#241A1E] pb-4">
                <h3 className="font-display text-2xl font-semibold text-[#F3EDE4]">
                  Birthday Greeting
                </h3>
                <span className="text-xs text-[#C88F88]">Editable</span>
              </div>
              <label className="block text-xs text-[#A69994] pt-1">
                Birthday Greeting Placeholder
              </label>
              <EditableText
                value={greeting}
                onChange={onChangeGreeting}
                placeholder="[ Empty birthday celebration greeting — add message here later ]"
                multiline
                rows={4}
                ariaLabel="Celebration birthday greeting placeholder"
                className="text-sm sm:text-base flex-1"
              />
            </div>

            {/* Optional Music Player */}
            <div className="bg-[#110D11]/95 border border-[#2A1F24] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#6A1D30]/40 border border-[#D8BE8D]/30 flex items-center justify-center text-[#E7D3AA] shrink-0">
                    <Music className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#C88F88]">Optional Music Player</p>
                    <p className="text-sm text-[#F3EDE4] truncate">{trackName}</p>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleSelectAudio}
                  className="sr-only"
                  aria-label="Choose audio file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#34262B] bg-[#171217] text-xs font-medium text-[#D8BE8D] hover:border-[#D8BE8D]/60 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{audioUrl ? 'Change File' : 'Supply Music File'}</span>
                </button>
              </div>

              {audioUrl && (
                <audio
                  ref={audioRef}
                  src={audioUrl}
                  onTimeUpdate={() =>
                    setCurrentTime(audioRef.current?.currentTime ?? 0)
                  }
                  onLoadedMetadata={() =>
                    setDuration(audioRef.current?.duration ?? 0)
                  }
                  onEnded={() => setIsPlaying(false)}
                />
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  disabled={!audioUrl}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  className="w-10 h-10 rounded-lg bg-[#6A1D30] border border-[#D8BE8D]/40 text-[#F3EDE4] flex items-center justify-center hover:bg-[#7D243A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>

                <div className="flex-1 flex items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#A69994] w-10">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    disabled={!audioUrl}
                    aria-label="Audio playback progress"
                    className="w-full accent-[#D8BE8D] cursor-pointer disabled:opacity-40"
                  />
                  <span className="font-mono text-xs tabular-nums text-[#A69994] w-10 text-right">
                    {formatTime(duration)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  disabled={!audioUrl}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                  className="w-10 h-10 rounded-lg border border-[#2B2024] bg-[#171217] text-[#A69994] hover:text-[#F3EDE4] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
