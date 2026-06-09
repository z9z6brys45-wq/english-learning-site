import { useState } from 'react';
import { Volume2, ChevronDown, ChevronUp } from 'lucide-react';
import type { VocabItem } from '../../types';
import { useSpeech } from '../../hooks/useSpeech';

interface VocabularyTableProps {
  vocabulary: VocabItem[];
}

export function VocabularyTable({ vocabulary }: VocabularyTableProps) {
  const { play, isPlaying, currentText } = useSpeech();
  const [expanded, setExpanded] = useState(false);

  const displayed = expanded ? vocabulary : vocabulary.slice(0, 6);

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-gray-100">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left px-4 py-3 font-semibold text-text-dark">Word</th>
              <th className="text-left px-4 py-3 font-semibold text-text-dark hidden sm:table-cell">POS</th>
              <th className="text-left px-4 py-3 font-semibold text-text-dark hidden md:table-cell">IPA</th>
              <th className="text-left px-4 py-3 font-semibold text-text-dark">Chinese</th>
              <th className="text-center px-4 py-3 font-semibold text-text-dark w-16">Listen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {displayed.map((item, i) => (
              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3 font-medium text-text-dark">{item.en}</td>
                <td className="px-4 py-3 text-text-muted hidden sm:table-cell">{item.partOfSpeech}</td>
                <td className="px-4 py-3 font-mono text-xs text-accent hidden md:table-cell">/{item.ipa}/</td>
                <td className="px-4 py-3 text-text-muted">{item.zh}</td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => play(item.en, 0.8)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isPlaying && currentText === item.en
                        ? 'text-primary bg-primary/5'
                        : 'text-text-muted hover:text-primary'
                    }`}
                    aria-label={`Listen to ${item.en}`}
                  >
                    <Volume2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {vocabulary.length > 6 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 flex items-center gap-1 text-xs text-accent hover:text-accent-dark font-medium transition-colors mx-auto"
        >
          {expanded ? (
            <>Show Less <ChevronUp size={14} /></>
          ) : (
            <>Show All {vocabulary.length} Words <ChevronDown size={14} /></>
          )}
        </button>
      )}
    </div>
  );
}
