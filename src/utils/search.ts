import type { Topic } from '../types';

// Simple fuzzy search across all topics
export function searchTopics(topics: Topic[], query: string): Topic[] {
  if (!query.trim()) return topics;
  const lower = query.toLowerCase();

  return topics.filter(topic => {
    const matchTitle = topic.title.en.toLowerCase().includes(lower)
      || topic.title.zh.includes(lower);
    const matchSentences = topic.sentences.some(
      s => s.en.toLowerCase().includes(lower) || s.zh.includes(lower)
    );
    const matchVocab = topic.vocabulary.some(
      v => v.en.toLowerCase().includes(lower) || v.zh.includes(lower)
    );
    return matchTitle || matchSentences || matchVocab;
  });
}

export function searchSentences(
  topics: Topic[],
  query: string
): { sentence: Topic['sentences'][number]; topicId: string; topicTitle: string }[] {
  if (!query.trim()) return [];
  const lower = query.toLowerCase();
  const results: { sentence: Topic['sentences'][number]; topicId: string; topicTitle: string }[] = [];

  for (const topic of topics) {
    for (const sentence of topic.sentences) {
      if (sentence.en.toLowerCase().includes(lower) || sentence.zh.includes(lower)) {
        results.push({ sentence, topicId: topic.id, topicTitle: topic.title.en });
      }
    }
  }

  return results;
}
