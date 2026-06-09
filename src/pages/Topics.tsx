import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/ui/SearchBar';
import { Badge } from '../components/ui/Badge';
import { TopicCard } from '../components/topic/TopicCard';
import { categories } from '../data/categories';
import { allTopics } from '../data/topics';
import { searchTopics } from '../utils/search';

export function Topics() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';
  const [query, setQuery] = useState('');

  const filteredTopics = useMemo(() => {
    let topics = allTopics;
    if (activeCategory) {
      topics = topics.filter(t => t.category === activeCategory);
    }
    if (query.trim()) {
      topics = searchTopics(topics, query);
    }
    return topics;
  }, [activeCategory, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-2">Browse Topics</h1>
        <p className="text-text-muted">
          {allTopics.length} topics across {categories.length} categories — pick one and start learning
        </p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search topics, sentences, or vocabulary..."
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSearchParams({})}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            !activeCategory
              ? 'bg-accent text-white shadow-md'
              : 'bg-white text-text-muted border border-gray-200 hover:border-accent/30'
          }`}
        >
          All Topics
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSearchParams({ category: cat.id })}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === cat.id
                ? 'text-white shadow-md'
                : 'bg-white text-text-muted border border-gray-200 hover:border-accent/30'
            }`}
            style={activeCategory === cat.id ? { backgroundColor: cat.color } : {}}
          >
            {cat.title.en}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTopics.map(topic => {
          const cat = categories.find(c => c.id === topic.category);
          return (
            <TopicCard key={topic.id} topic={topic} categoryColor={cat?.color || '#6C5CE7'} />
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="text-center py-16">
          <p className="text-text-muted text-lg">No topics found.</p>
          <p className="text-text-muted text-sm mt-1">Try a different search term or category.</p>
        </div>
      )}

      {/* Topic count */}
      {filteredTopics.length > 0 && (
        <div className="mt-8 text-center">
          <Badge variant="outline" size="md">
            Showing {filteredTopics.length} of {allTopics.length} topics
          </Badge>
        </div>
      )}
    </div>
  );
}
