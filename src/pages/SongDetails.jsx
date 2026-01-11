import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setActiveSong } from "../redux/playerSlice";
import { songs } from "../services/songs"; // ✅ FIXED IMPORT

export default function SongDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const song = songs.find(
    (s) => String(s.id) === id
  );

  if (!song) {
    return <p className="text-white">Song not found</p>;
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold">{song.title}</h1>
      <p className="text-gray-400">{song.artist}</p>

      <button
        className="mt-4 px-4 py-2 bg-green-500 text-black rounded"
        onClick={() => dispatch(setActiveSong(song))}
      >
        Play Song
      </button>
    </div>
  );
}
