import type { ViewMode } from '../types';
import { ConstaButton } from './Consta';

interface ModeSwitcherProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export const ModeSwitcher = ({ mode, onChange }: ModeSwitcherProps) => (
  <div className="mode-switcher" aria-label="Переключение режима отображения">
    <ConstaButton
      label="Пользователи"
      view={mode === 'users' ? 'primary' : 'secondary'}
      onClick={() => onChange('users')}
    />
    <ConstaButton
      label="Посты"
      view={mode === 'posts' ? 'primary' : 'secondary'}
      onClick={() => onChange('posts')}
    />
  </div>
);
