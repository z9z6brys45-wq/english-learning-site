import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Volume2, GraduationCap } from 'lucide-react';
import { getTopicById } from '../data/topics';
import { categories } from '../data/categories';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SentenceItem } from '../components/topic/SentenceItem';
import { DialogueBubble } from '../components/topic/DialogueBubble';
import { VocabularyTable } from '../components/topic/VocabularyTable';
import { useSpeech } from '../hooks/useSpeech';

export function TopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic = topicId ? getTopicById(topicId) : undefined;
  const { play } = useSpeech();

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-text-dark mb-4">Topic Not Found</h1>
        <Link to="/topics" className="text-accent hover:underline">← Back to all topics</Link>
      </div>
    );
  }

  const category = categories.find(c => c.id === topic.category);

  const playAllSentences = async () => {
    for (const s of topic.sentences) {
      await play(s.en, 0.8);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        to="/topics"
        className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Back to topics
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <Badge variant={topic.level === 'beginner' ? 'secondary' : 'primary'}>
            {topic.level === 'beginner' ? 'Beginner (A1)' : 'Intermediate (A2)'}
          </Badge>
          {category && (
            <Badge variant="outline">{category.title.en}</Badge>
          )}
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">{topic.title.en}</h1>
        <p className="text-text-muted text-lg">{topic.title.zh}</p>
      </div>

      {/* Learning Tips */}
      <div className="bg-gradient-to-r from-accent/5 to-primary/5 rounded-2xl p-5 mb-8 border border-accent/10">
        <div className="flex items-start gap-3">
          <GraduationCap size={20} className="text-accent mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-text-dark text-sm mb-1">Learning Tips</h3>
            <p className="text-sm text-text-muted">{topic.tips.en}</p>
            <p className="text-xs text-text-muted mt-2 opacity-75">{topic.tips.zh}</p>
          </div>
        </div>
      </div>

      {/* Sentences Section */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-dark">
            Key Sentences <span className="text-text-muted font-normal text-base ml-2">({topic.sentences.length})</span>
          </h2>
          <Button
            variant="ghost"
            size="sm"
            icon={<Volume2 size={16} />}
            onClick={playAllSentences}
          >
            Play All
          </Button>
        </div>
        <div className="space-y-1">
          {topic.sentences.map((s, i) => (
            <SentenceItem
              key={i}
              sentence={s}
              topicId={topic.id}
              topicTitle={topic.title.en}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* Dialogues Section */}
      {topic.dialogues.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-dark mb-4">
            Dialogues <span className="text-text-muted font-normal text-base ml-2">({topic.dialogues.length})</span>
          </h2>
          <div className="space-y-6">
            {topic.dialogues.map((d, i) => (
              <DialogueBubble key={i} dialogue={d} />
            ))}
          </div>
        </section>
      )}

      {/* Vocabulary Section */}
      {topic.vocabulary.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-dark mb-4">
            Vocabulary <span className="text-text-muted font-normal text-base ml-2">({topic.vocabulary.length} words)</span>
          </h2>
          <VocabularyTable vocabulary={topic.vocabulary} />
        </section>
      )}

      {/* Practice CTA */}
      <div className="text-center py-8">
        <Link to="/practice">
          <Button size="lg" variant="accent">
            Practice These Sentences
          </Button>
        </Link>
      </div>
    </div>
  );
}
