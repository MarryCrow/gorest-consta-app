import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { PostPage } from './pages/PostPage';
import { UserPage } from './pages/UserPage';

export const App = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/users/:id" element={<UserPage />} />
    <Route path="/posts/:id" element={<PostPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
