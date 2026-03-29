import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import GamesPage from './pages/GamesPage';
import EasyGamePage from './pages/EasyGamePage';
import NormalGamePage from './pages/NormalGamePage';
import RulesPage from './pages/RulesPage';
import ScoresPage from './pages/ScoresPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/games" element={<GamesPage />} />
                <Route path="/games/easy" element={<EasyGamePage />} />
                <Route path="/games/normal" element={<NormalGamePage />} />
                <Route path="/rules" element={<RulesPage />} />
                <Route path="/scores" element={<ScoresPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;