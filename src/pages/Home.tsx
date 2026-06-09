import { useNavigate } from 'react-router-dom';
import { BookOpen, Mic, Brain, Heart, ArrowRight, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { Button } from '../components/ui/Button';

export function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFFBFA] via-[#FFF0F0] to-[#F0F0FF] px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-in-up">
            <Sparkles size={16} />
            45+ topics · 500+ sentences · IPA pronunciation
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-dark leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Master English
            <br />
            <span className="gradient-text">Small Talk</span> with
            <br />
            Confidence
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            From self-introductions to travel stories — memorize real sentences, perfect your pronunciation, and speak naturally in any situation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" icon={<BookOpen size={20} />} onClick={() => navigate('/topics')}>
              Explore Topics
            </Button>
            <Button size="lg" variant="accent" icon={<Brain size={20} />} onClick={() => navigate('/practice')}>
              Start Practicing
            </Button>
          </div>
        </div>

        {/* Decorative floating words */}
        <div className="absolute top-10 left-10 text-primary/20 text-6xl font-bold rotate-[-15deg] select-none animate-float hidden lg:block">
          Hello!
        </div>
        <div className="absolute bottom-20 right-10 text-accent/20 text-5xl font-bold rotate-[10deg] select-none animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
          Let's talk!
        </div>
        <div className="absolute top-1/3 right-[15%] text-secondary/20 text-4xl font-bold rotate-[5deg] select-none animate-float hidden lg:block" style={{ animationDelay: '2s' }}>
          How are you?
        </div>

        {/* Gradient blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-4">Everything You Need to Speak Fluently</h2>
          <p className="text-text-muted max-w-xl mx-auto">Built for learners at IELTS Speaking 5 who want to reach conversational fluency in 3 months.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: BookOpen, title: '45+ Topics', desc: 'Covering every small talk situation you\'ll encounter', color: '#FF6B6B' },
            { icon: Mic, title: 'IPA + Audio', desc: 'Perfect your pronunciation with phonetic symbols and text-to-speech', color: '#6C5CE7' },
            { icon: Brain, title: 'Flashcard Practice', desc: 'Test yourself with interactive flashcards and track your progress', color: '#4ECDC4' },
            { icon: Heart, title: 'Save Favorites', desc: 'Build your personal collection of sentences to focus on', color: '#FFD93D' },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover-lift animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
              >
                <feature.icon size={24} />
              </div>
              <h3 className="font-semibold text-text-dark mb-2">{feature.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-text-dark mb-2">Explore by Category</h2>
              <p className="text-text-muted">10 categories, 45+ topics — pick what interests you</p>
            </div>
            <Button variant="ghost" size="sm" icon={<ArrowRight size={16} />} onClick={() => navigate('/topics')}>
              View All
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate(`/topics?category=${cat.id}`)}
                className="group p-4 rounded-2xl text-left transition-all hover:shadow-md border border-transparent hover:border-gray-100"
                style={{ backgroundColor: `${cat.color}08` }}
              >
                <span className="text-2xl mb-2 block">{cat.icon === 'User' ? '🙋' : cat.icon === 'Sun' ? '☀️' : cat.icon === 'Palette' ? '🎨' : cat.icon === 'Briefcase' ? '💼' : cat.icon === 'CloudSun' ? '🌤️' : cat.icon === 'Sparkles' ? '✨' : cat.icon === 'Dumbbell' ? '🏋️' : cat.icon === 'UtensilsCrossed' ? '🍽️' : cat.icon === 'Plane' ? '✈️' : '📱'}</span>
                <h3 className="font-semibold text-sm text-text-dark mb-1 group-hover:text-accent transition-colors">
                  {cat.title.en}
                </h3>
                <p className="text-xs text-text-muted">{cat.title.zh}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-br from-accent to-primary rounded-3xl p-12 md:p-16 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Speak with Confidence?</h2>
          <p className="text-white/80 mb-8 max-w-md mx-auto">
            Start memorizing real English sentences today. Pick a topic, listen to the pronunciation, and practice until it flows naturally.
          </p>
          <Button size="lg" variant="secondary" onClick={() => navigate('/topics')}>
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
}
