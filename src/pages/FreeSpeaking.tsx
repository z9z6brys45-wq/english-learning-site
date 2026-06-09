import { useState } from 'react';
import { ChevronRight, Lightbulb, Volume2, Eye, EyeOff, AlignLeft } from 'lucide-react';
import { freeSpeakingScenarios } from '../data/free-speaking';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { RecordButton } from '../components/practice/RecordButton';
import { useSpeech } from '../hooks/useSpeech';

export function FreeSpeaking() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hasAttempted, setHasAttempted] = useState(false);
  const [transcription, setTranscription] = useState('');
  const { play } = useSpeech();

  const scenario = activeId ? freeSpeakingScenarios.find(s => s.id === activeId) : null;

  // Reset when switching scenarios
  const selectScenario = (id: string) => {
    setActiveId(id);
    setRevealed(false);
    setHasAttempted(false);
    setTranscription('');
  };

  const goBack = () => {
    setActiveId(null);
    setRevealed(false);
    setHasAttempted(false);
    setTranscription('');
  };

  // Group by category
  const categories = freeSpeakingScenarios.reduce<Record<string, typeof freeSpeakingScenarios>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">Free Speaking</h1>
      <p className="text-text-muted mb-8">
        Read the scenario, speak your answer, then reveal the model to compare. No peeking!
      </p>

      {!scenario ? (
        /* Selection screen */
        <div className="space-y-8">
          {Object.entries(categories).map(([category, scenarios]) => (
            <section key={category}>
              <h2 className="text-lg font-bold text-text-dark mb-3 flex items-center gap-2">
                <Badge variant="primary" size="md">{category}</Badge>
                <span className="text-sm text-text-muted font-normal">{scenarios.length} scenarios</span>
              </h2>
              <div className="grid gap-3">
                {scenarios.map(s => (
                  <Card key={s.id} hover onClick={() => selectScenario(s.id)} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-text-dark text-sm mb-1">{s.scenario.en}</h3>
                        <p className="text-xs text-text-muted">{s.scenario.zh}</p>
                      </div>
                      <ChevronRight size={18} className="text-text-muted flex-shrink-0 mt-1" />
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Active scenario */
        <div className="space-y-6">
          <button onClick={goBack} className="text-sm text-accent hover:underline flex items-center gap-1">
            ← All scenarios
          </button>

          <Card className="p-6">
            {/* Scenario */}
            <div className="flex items-start gap-3 mb-5">
              <span className="text-2xl">🎭</span>
              <div>
                <h2 className="font-bold text-text-dark text-lg mb-1">{scenario.scenario.en}</h2>
                <p className="text-sm text-text-muted">{scenario.scenario.zh}</p>
              </div>
            </div>

            {/* What to say (Chinese prompt) */}
            <div className="bg-gradient-to-r from-warm/10 to-accent/5 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-2">
                <Lightbulb size={16} className="text-warm-dark mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text-dark mb-1">Say this in English:</p>
                  <p className="text-sm text-text-dark">{scenario.prompt}</p>
                </div>
              </div>
            </div>

            {/* Key points to include */}
            <div className="flex flex-wrap gap-2 mb-6">
              {scenario.hints.map((hint, i) => (
                <Badge key={i} variant="outline" size="md">{hint}</Badge>
              ))}
            </div>

            {/* Step 1: Record your attempt */}
            <div className="border-2 border-dashed border-accent/20 rounded-2xl p-6 mb-6 bg-accent/[0.02]">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white text-xs font-bold">1</span>
                <h3 className="font-semibold text-text-dark">Speak Your Answer</h3>
              </div>
              <p className="text-sm text-text-muted mb-4">
                Look at the Chinese prompt above. Say your answer out loud — imagine you're actually in this situation.
                Record yourself so you can listen back.
              </p>
              <RecordButton targetText="" onTranscription={setTranscription} />
              {!hasAttempted && (
                <div className="text-center mt-4">
                  <button
                    onClick={() => setHasAttempted(true)}
                    className="text-sm text-accent hover:underline flex items-center gap-1 mx-auto"
                  >
                    I've tried — let me see the answer →
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Reveal answer (only visible after attempt) */}
            {hasAttempted && (
              <div className={`border-2 rounded-2xl p-6 mb-6 transition-all ${revealed ? 'border-accent/30 bg-accent/[0.03]' : 'border-dashed border-gray-200 bg-gray-50'}`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white text-xs font-bold">2</span>
                  <h3 className="font-semibold text-text-dark">Compare with Model Answer</h3>
                </div>

                {!revealed ? (
                  <div className="text-center py-8">
                    <p className="text-text-muted text-sm mb-4">Only after you've spoken. No cheating!</p>
                    <button
                      onClick={() => setRevealed(true)}
                      className="flex items-center gap-2 mx-auto px-5 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-dark transition-colors shadow-md"
                    >
                      <Eye size={18} />
                      Reveal Model Answer
                    </button>
                  </div>
                ) : (
                  <div className="animate-fade-in-up space-y-4">
                    {/* Side-by-side: My answer vs Model */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {/* User's transcription */}
                      <div className="p-4 rounded-xl bg-white border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                          <AlignLeft size={14} className="text-primary" />
                          <span className="text-xs font-semibold text-primary">You Said</span>
                        </div>
                        <p className={`text-sm leading-relaxed ${transcription ? 'text-text-dark' : 'text-text-muted italic'}`}>
                          {transcription || '(No transcription — try recording again)'}
                        </p>
                      </div>

                      {/* Model answer */}
                      <div className="p-4 rounded-xl bg-accent/5 border border-accent/10">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-accent">Model Answer</span>
                          </div>
                          <button
                            onClick={() => play(scenario.reference)}
                            className="flex items-center gap-1 text-xs text-accent hover:underline"
                          >
                            <Volume2 size={14} /> Listen
                          </button>
                        </div>
                        <p className="text-sm text-text-dark leading-relaxed">{scenario.reference}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setRevealed(false)}
                      className="flex items-center gap-1 text-xs text-text-muted hover:text-text-dark mx-auto"
                    >
                      <EyeOff size={14} /> Hide
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Check vocabulary */}
            {hasAttempted && (
              <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 bg-gray-50/50">
                <div className="flex items-center gap-2 mb-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-full bg-text-muted text-white text-xs font-bold">3</span>
                  <h3 className="font-semibold text-text-dark">Key Vocabulary</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {scenario.vocab.map((v, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-white border border-gray-100 text-sm shadow-sm">
                      <span className="font-semibold text-text-dark">{v.en}</span>
                      <span className="text-text-muted ml-1.5 text-xs">{v.zh}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
