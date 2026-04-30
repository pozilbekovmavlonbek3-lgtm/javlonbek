import React, { useState, useEffect } from "react";
import { Play, BookOpen, MessageSquare } from "lucide-react";
import { cn } from "../lib/utils";
import { VIDEOS, SONGS } from "../constants";
import { Video, Song } from "../types";

export const EduTubeSection = ({ initialUrl }: { initialUrl?: string }) => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [tab, setTab] = useState<"videos" | "songs">("videos");
  const [ytInput, setYtInput] = useState("");

  useEffect(() => {
    if (initialUrl) {
      setTab("videos");
      setSelectedVideo({
        id: "custom",
        title: "Dars videosi",
        url: initialUrl,
        thumbnail: "",
        vocabulary: []
      });
    }
  }, [initialUrl]);

  const handleYtSubmit = () => {
    if (!ytInput.trim()) return;
    let embedUrl = ytInput;
    if (ytInput.includes("watch?v=")) {
      embedUrl = ytInput.replace("watch?v=", "embed/");
    } else if (ytInput.includes("youtu.be/")) {
      embedUrl = ytInput.replace("youtu.be/", "youtube.com/embed/");
    }
    
    setTab("videos");
    setSelectedVideo({
      id: `custom_${Date.now()}`,
      title: "Maxsus video",
      url: embedUrl,
      thumbnail: "",
      vocabulary: []
    });
    setYtInput("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Edu-Tube: Ta'limiy Kontent</h2>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => { setTab("videos"); setSelectedSong(null); }}
              className={cn("px-4 py-1.5 rounded-lg text-sm font-bold transition-all", tab === "videos" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500")}
            >
              Videolar
            </button>
            <button 
              onClick={() => { setTab("songs"); setSelectedVideo(null); }}
              className={cn("px-4 py-1.5 rounded-lg text-sm font-bold transition-all", tab === "songs" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500")}
            >
              Qo'shiqlar
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex gap-2">
        <input 
          type="text" 
          value={ytInput}
          onChange={(e) => setYtInput(e.target.value)}
          placeholder="YouTube linkini kiriting..."
          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500 transition-colors"
        />
        <button 
          onClick={handleYtSubmit}
          className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors"
        >
          Ko'rish
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {tab === "videos" ? (
            selectedVideo ? (
              <div className="space-y-4">
                <div className="aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl">
                  <iframe width="100%" height="100%" src={selectedVideo.url} title={selectedVideo.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
                <h3 className="text-xl font-bold text-slate-800">{selectedVideo.title}</h3>
                {selectedVideo.vocabulary.length > 0 && (
                  <div className="bg-white p-6 rounded-2xl border border-slate-100">
                    <h4 className="font-bold mb-3 flex items-center gap-2"><BookOpen size={18} className="text-indigo-600" />Video lug'atlari:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedVideo.vocabulary.map((v, i) => (
                        <div key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-sm font-medium border border-indigo-100">{v.word} - {v.translation}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-slate-100 rounded-3xl aspect-video flex items-center justify-center text-slate-400">
                <div className="text-center"><Play size={48} className="mx-auto mb-4 opacity-20" /><p>Video tanlang yoki link kiriting</p></div>
              </div>
            )
          ) : (
            selectedSong ? (
              <div className="space-y-4">
                <div className="aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl">
                  <iframe width="100%" height="100%" src={selectedSong.url} title={selectedSong.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{selectedSong.title}</h3>
                  <p className="text-indigo-600 font-medium">{selectedSong.artist}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100">
                  <h4 className="font-bold mb-3 flex items-center gap-2"><MessageSquare size={18} className="text-indigo-600" />Qo'shiq matni:</h4>
                  <pre className="text-sm text-slate-600 font-sans whitespace-pre-wrap leading-relaxed">{selectedSong.lyrics}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-slate-100 rounded-3xl aspect-video flex items-center justify-center text-slate-400">
                <div className="text-center"><Play size={48} className="mx-auto mb-4 opacity-20" /><p>Qo'shiq tanlang</p></div>
              </div>
            )
          )}
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-slate-700 px-2">{tab === "videos" ? "Videolar:" : "Qo'shiqlar:"}</h4>
          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {tab === "videos" ? VIDEOS.map((video) => (
              <div key={video.id} onClick={() => setSelectedVideo(video)} className={cn("flex gap-3 p-2 rounded-2xl cursor-pointer transition-all", selectedVideo?.id === video.id ? "bg-indigo-50 border border-indigo-100" : "hover:bg-slate-50")}>
                <img src={video.thumbnail} alt={video.title} className="w-24 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                <div className="flex-1 min-w-0">
                  <h5 className="font-bold text-sm text-slate-800 line-clamp-2">{video.title}</h5>
                  <p className="text-xs text-slate-500 mt-1">{video.vocabulary.length} lug'atlar</p>
                </div>
              </div>
            )) : SONGS.map((song) => (
              <div key={song.id} onClick={() => setSelectedSong(song)} className={cn("flex gap-3 p-2 rounded-2xl cursor-pointer transition-all", selectedSong?.id === song.id ? "bg-indigo-50 border border-indigo-100" : "hover:bg-slate-50")}>
                <img src={song.thumbnail} alt={song.title} className="w-24 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                <div className="flex-1 min-w-0">
                  <h5 className="font-bold text-sm text-slate-800 line-clamp-1">{song.title}</h5>
                  <p className="text-xs text-indigo-600 font-medium">{song.artist}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
