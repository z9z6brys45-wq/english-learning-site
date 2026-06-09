import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ProgressProvider } from './context/ProgressContext';
import { Home } from './pages/Home';
import { Topics } from './pages/Topics';
import { TopicDetail } from './pages/TopicDetail';
import { Practice } from './pages/Practice';
import { Favorites } from './pages/Favorites';
import { Phonetics } from './pages/Phonetics';
import { FreeSpeaking } from './pages/FreeSpeaking';

function App() {
  return (
    <BrowserRouter basename="/english-learning-site">
      <AuthProvider>
        <FavoritesProvider>
          <ProgressProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/topics" element={<Topics />} />
              <Route path="/topics/:topicId" element={<TopicDetail />} />
              <Route path="/practice" element={<Practice />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/phonetics" element={<Phonetics />} />
              <Route path="/speak" element={<FreeSpeaking />} />
            </Route>
          </Routes>
          </ProgressProvider>
        </FavoritesProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
