import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// The sprite editor lives at #editor and loads on demand, so players never download it
const SpriteEditor = lazy(() => import('./components/SpriteEditor'));

const isEditorHash = () => window.location.hash === '#editor';

const Root: React.FC = () => {
  const [editor, setEditor] = useState(isEditorHash);

  useEffect(() => {
    const onHash = () => setEditor(isEditorHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (!editor) return <App />;
  return (
    <Suspense fallback={null}>
      <SpriteEditor />
    </Suspense>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
