import React, { useState, useEffect } from "react";
import { Search, Plus, Trash2 } from "lucide-react";
import { MASTER_VOCABULARY } from "../data/masterVocabulary";
import { Vocabulary } from "../types";

export const DictionarySection = () => {
  const [vocabulary, setVocabulary] = useState<Vocabulary[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newWord, setNewWord] = useState({ word: "", translation: "" });

  useEffect(() => {
    const saved = localStorage.getItem("custom_vocab");
    const customVocab = saved ? JSON.parse(saved) : [];
    setVocabulary([...MASTER_VOCABULARY, ...customVocab]);
  }, []);

  const addWord = () => {
    if (!newWord.word || !newWord.translation) return;
    const updated = [...vocabulary, newWord];
    setVocabulary(updated);
    
    const saved = localStorage.getItem("custom_vocab");
    const customVocab = saved ? JSON.parse(saved) : [];
    localStorage.setItem("custom_vocab", JSON.stringify([...customVocab, newWord]));
    setNewWord({ word: "", translation: "" });
  };

  const filtered = vocabulary.filter(v => 
    v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.translation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Lug'at (Dictionary)</h2>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="So'z qidirish..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-2">
        <input placeholder="So'z" className="flex-1 bg-slate-50 p-2 rounded-lg text-sm border" value={newWord.word} onChange={e => setNewWord({...newWord, word: e.target.value})} />
        <input placeholder="Tarjima" className="flex-1 bg-slate-50 p-2 rounded-lg text-sm border" value={newWord.translation} onChange={e => setNewWord({...newWord, translation: e.target.value})} />
        <button onClick={addWord} className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700"><Plus size={20} /></button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((v, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center shadow-sm">
            <div>
              <div className="font-bold text-indigo-700">{v.word}</div>
              <div className="text-sm text-slate-500">{v.translation}</div>
            </div>
            <Trash2 size={16} className="text-slate-400 cursor-pointer hover:text-red-500" />
          </div>
        ))}
      </div>
    </div>
  );
};
