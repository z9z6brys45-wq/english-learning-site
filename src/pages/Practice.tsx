import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shuffle, RotateCcw } from 'lucide-react';
import { allTopics } from '../data/topics';
import { categories } from '../data/categories';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Flashcard } from '../components/practice/Flashcard';
import { ProgressBar } from '../components/practice/ProgressBar';
import { useProgressContext } from '../context/ProgressContext';

export function Practice() {
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [knownCount, setKnownCount] = useState(0);
  const [unknownCount, setUnknownCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const { markSentencePracticed } = useProgressContext();

  const availableSentences = useMemo(() => {
    const topics = selectedCategories.size > 0
      ? allTopics.filter(t => selectedCategories.has(t.category))
      : allTopics;

    return topics.flatMap(t =>
      t.sentences.map(s => ({
        ...s,
        topicId: t.id,
        topicTitle: t.title.en,
      }))
    );
  }, [selectedCategories]);

  const [shuffledSentences, setShuffledSentences] = useState<typeof availableSentences>([]);

  const startPractice = useCallback(() => {
    const shuffled = [...availableSentences].sort(() => Math.random() - 0.5);
    setShuffledSentences(shuffled);
    setCurrentIndex(0);
    setKnownCount(0);
    setUnknownCount(0);
    setFinished(false);
    setStarted(true);
  }, [availableSentences]);

  const handleKnown = useCallback(() => {
    markSentencePracticed(shuffledSentences[currentIndex].en);
    setKnownCount(c => c + 1);
    if (currentIndex + 1 >= shuffledSentences.length) {
      setFinished(true);
    } else {
      setCurrentIndex(i => i + 1);
    }
  }, [currentIndex, shuffledSentences, markSentencePracticed]);

  const handleUnknown = useCallback(() => {
    setUnknownCount(c => c + 1);
    // Move unknown card to the end to review again
    setShuffledSentences(prev => {
      const next = [...prev];
      const removed = next.splice(currentIndex, 1)[0];
      if (removed) next.push(removed);
      return next;
    });
    if (currentIndex >= shuffledSentences.length - 1) {
      setFinished(true);
    }
  }, [currentIndex, shuffledSentences.length]);

  const toggleCategory = (id: string) => {
    setSelectedCategories(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setStarted(false);
  };

  // Selection screen
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Link to="/topics" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors mb-6">
          <ArrowLeft size={16} />
          Back to topics
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">Practice Mode</h1>
        <p className="text-text-muted mb-8">Select categories and practice with interactive flashcards.</p>

        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-text-dark mb-3">Choose Categories</h3>
          <p className="text-sm text-text-muted mb-4">Leave all unchecked to practice everything.</p>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedCategories.has(cat.id)
                    ? 'text-white shadow-md'
                    : 'bg-gray-50 text-text-muted border border-gray-200 hover:border-accent/30'
                }`}
                style={selectedCategories.has(cat.id) ? { backgroundColor: cat.color } : {}}
              >
                {cat.title.en}
              </button>
            ))}
          </div>
        </Card>

        <div className="text-center">
          <p className="text-text-muted text-sm mb-4">
            {availableSentences.length} sentences ready to practice
          </p>
          <Button
            size="lg"
            icon={<Shuffle size={20} />}
            onClick={startPractice}
            disabled={availableSentences.length === 0}
          >
            Start Practice
          </Button>
        </div>
      </div>
    );
  }

  // Finished screen
  if (finished) {
    return (
      <div className="max-w-lg mx-auto px-4 py-8 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold text-text-dark mb-4">Practice Complete!</h1>
        <div className="flex items-center justify-center gap-6 mb-8">
          <div>
            <p className="text-3xl font-bold text-green-500">{knownCount}</p>
            <p className="text-sm text-text-muted">Known</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-red-400">{unknownCount}</p>
            <p className="text-sm text-text-muted">Need Practice</p>
          </div>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Button variant="outline" icon={<RotateCcw size={18} />} onClick={startPractice}>
            Practice Again
          </Button>
          <Link to="/topics">
            <Button variant="primary" icon={<ArrowLeft size={18} />}>
              Explore More Topics
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Active practice
  const current = shuffledSentences[currentIndex];
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <ProgressBar
          current={currentIndex + 1}
          total={shuffledSentences.length}
          known={knownCount}
          unknown={unknownCount}
        />
      </div>

      {current && (
        <Flashcard
          en={current.en}
          zh={current.zh}
          ipa={current.ipa}
          topicId={current.topicId}
          topicTitle={current.topicTitle}
          onKnown={handleKnown}
          onUnknown={handleUnknown}
        />
      )}

      <div className="text-center mt-6">
        <Badge variant="outline">
          From: {current?.topicTitle || ''}
        </Badge>
      </div>
    </div>
  );
}
