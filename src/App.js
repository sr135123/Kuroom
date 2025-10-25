import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import MyWorksPage from './pages/MyWorksPage';
import ChatPage from './pages/ChatPage';
import CharacterEditorPage from './pages/CharacterEditorPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/my-works" element={<MyWorksPage />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/create" element={<CharacterEditorPage />} />
          <Route path="/edit/:id" element={<CharacterEditorPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
