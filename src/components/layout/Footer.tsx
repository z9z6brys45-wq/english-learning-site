export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white/50 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="text-sm text-text-muted">
              SpeakUp — Master English small talk with confidence
            </span>
          </div>
          <p className="text-xs text-text-muted">
            Built with ❤️ for English learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
