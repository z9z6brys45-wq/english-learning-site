import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Topic } from '../../types';

interface TopicCardProps {
  topic: Topic;
  categoryColor: string;
}

export function TopicCard({ topic, categoryColor }: TopicCardProps) {
  const navigate = useNavigate();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconsMap = Icons as unknown as Record<string, React.ComponentType<any>>;
  const IconComponent = IconsMap[topic.icon] || Icons.BookOpen;

  return (
    <Card hover onClick={() => navigate(`/topics/${topic.id}`)} className="p-5">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
          style={{ backgroundColor: `${categoryColor}15`, color: categoryColor }}
        >
          <IconComponent size={24} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="font-semibold text-text-dark text-base truncate">
              {topic.title.en}
            </h3>
            <Badge variant={topic.level === 'beginner' ? 'secondary' : 'primary'} size="sm">
              {topic.level === 'beginner' ? 'A1' : 'A2'}
            </Badge>
          </div>
          <p className="text-sm text-text-muted mb-2">{topic.title.zh}</p>
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span>{topic.sentences.length} sentences</span>
            <span>·</span>
            <span>{topic.dialogues.length} dialogues</span>
            <span>·</span>
            <span>{topic.vocabulary.length} words</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
