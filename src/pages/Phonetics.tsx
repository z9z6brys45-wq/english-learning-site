import { useState } from 'react';
import { Volume2, Info, MessageSquare } from 'lucide-react';
import { vowels, diphthongs, consonants, chineseCommonIssues, type PhoneticSymbol } from '../data/phonetics';
import { fillerCategories } from '../data/filler-words';
import { useSpeech } from '../hooks/useSpeech';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

function SymbolCard({ symbol }: { symbol: PhoneticSymbol }) {
  const { play, isPlaying } = useSpeech();

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl font-mono font-bold text-accent">/{symbol.symbol}/</span>
        <button
          onClick={() => play(symbol.examples.split(',')[0].trim(), 0.8)}
          className={`p-1.5 rounded-lg transition-colors ${
            isPlaying ? 'text-primary bg-primary/5' : 'text-text-muted hover:text-primary'
          }`}
          aria-label={`Listen to /${symbol.symbol}/`}
        >
          <Volume2 size={16} />
        </button>
      </div>
      <p className="text-xs text-text-muted mb-1">{symbol.description}</p>
      <p className="text-xs font-medium text-text-dark">{symbol.examples}</p>
    </div>
  );
}

export function Phonetics() {
  const [activeTab, setActiveTab] = useState<'vowels' | 'consonants' | 'issues' | 'fillers'>('vowels');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">Phonetics & Pronunciation</h1>
        <p className="text-text-muted">Master English sounds with IPA symbols, audio examples, and tips for Chinese speakers.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {[
          { key: 'vowels', label: 'Vowels & Diphthongs' },
          { key: 'consonants', label: 'Consonants' },
          { key: 'issues', label: 'Tips for Chinese Speakers' },
          { key: 'fillers', label: 'Filler Words & Natural Speech' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? 'bg-accent text-white shadow-md'
                : 'bg-white text-text-muted border border-gray-200 hover:border-accent/30'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'vowels' && (
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-text-dark mb-4 flex items-center gap-2">
              <Badge variant="primary">12</Badge> Vowels
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {vowels.map(v => <SymbolCard key={v.symbol} symbol={v} />)}
            </div>
          </section>
          <section>
            <h2 className="text-xl font-bold text-text-dark mb-4 flex items-center gap-2">
              <Badge variant="accent">8</Badge> Diphthongs
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {diphthongs.map(d => <SymbolCard key={d.symbol} symbol={d} />)}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'consonants' && (
        <section>
          <h2 className="text-xl font-bold text-text-dark mb-4 flex items-center gap-2">
            <Badge variant="secondary">24</Badge> Consonants
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {consonants.map(c => <SymbolCard key={c.symbol} symbol={c} />)}
          </div>
        </section>
      )}

      {activeTab === 'issues' && (
        <div className="space-y-6">
          {chineseCommonIssues.map((item, i) => (
            <Card key={i} className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <Info size={20} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-text-dark text-lg mb-1">{item.issue}</h3>
                  <p className="text-text-muted text-sm">{item.description}</p>
                </div>
              </div>
              {'pairs' in item && item.pairs && (
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {item.pairs.map((pair, j) => (
                    <div key={j} className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-red-500 line-through mb-0.5">{pair.wrong}</p>
                      <p className="text-sm font-semibold text-green-600">→ {pair.correct}</p>
                    </div>
                  ))}
                </div>
              )}
              {'examples' in item && item.examples && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {item.examples.map((ex, j) => (
                    <Badge key={j} variant="outline" size="md">{ex}</Badge>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'fillers' && (
        <div className="space-y-6">
          <p className="text-text-muted text-sm mb-2">
            These words and phrases make your English sound natural and fluent — not like a textbook. Native speakers use them constantly.
          </p>
          {fillerCategories.map(cat => (
            <Card key={cat.id} className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <MessageSquare size={20} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-text-dark">{cat.title.en}</h3>
                  <p className="text-xs text-text-muted">{cat.title.zh}</p>
                </div>
              </div>
              <p className="text-sm text-text-muted mb-4">{cat.description}</p>
              <div className="space-y-3">
                {cat.items.map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-bold text-accent text-sm">{item.word}</span>
                      <span className="text-xs text-text-muted font-mono">/{item.ipa}/</span>
                    </div>
                    <p className="text-xs text-text-muted mb-2">{item.usage}</p>
                    <p className="text-sm text-text-dark font-medium">"{item.example}"</p>
                    <p className="text-xs text-text-muted mt-1">{item.exampleZh}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Practice Tip */}
      <div className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl border border-accent/10">
        <h3 className="font-semibold text-text-dark mb-2">💡 Pro Tip</h3>
        <p className="text-sm text-text-muted">
          The best way to improve pronunciation is to <strong>listen and repeat</strong>.
          Go to any topic page, click the speaker icon next to each sentence, and try to mimic the sound exactly.
          Record yourself and compare. Do this for 10 minutes every day, and you'll see huge improvement in just a few weeks.
        </p>
      </div>
    </div>
  );
}
