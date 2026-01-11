import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { playPause } from "../redux/playerSlice";

export default function Player() {
  const audioRef = useRef(null);
  const dispatch = useDispatch();

  const { activeSong, isPlaying } = useSelector(
    (state) => state.player
  );

  // 🎯 Single source of audio truth
  useEffect(() => {
    if (!audioRef.current || !activeSong) return;

    const audio = audioRef.current;

    // Reset audio when song changes
    audio.pause();
    audio.currentTime = 0;
    audio.src = activeSong.audio;
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => {
        console.log("Play blocked or interrupted");
      });
    }
  }, [activeSong, isPlaying]); // ✅ ESLint satisfied

  if (!activeSong) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-black text-white p-4 z-50">
      {/* SONG INFO */}
      <p className="font-semibold truncate">
        Now Playing: {activeSong.title}
      </p>

      {/* CONTROLS */}
      <div className="flex items-center gap-4 mt-3">
        <button
          onClick={() => dispatch(playPause(!isPlaying))}
          className="px-4 py-1 bg-green-500 text-black rounded"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <audio ref={audioRef} preload="metadata" />
      </div>
    </div>
  );
}
