
import { useEffect, useState } from 'react';
import StarField from '@/components/StarField';
import Navigation from '@/components/Navigation';
import PortfolioPage from '@/pages/PortfolioPage';
import HomePage from '@/pages/HomePage';
import SpecialRelativityPage from '@/pages/SpecialRelativityPage';
import GeneralRelativityPage from '@/pages/GeneralRelativityPage';
import LabPage from '@/pages/LabPage';
import PlaygroundPage from '@/pages/PlaygroundPage';
import BiographyPage from '@/pages/BiographyPage';
import QuizPage from '@/pages/QuizPage';

function getPath(): string {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path || '/';
}

const routes: Record<string, { title: string; component: () => JSX.Element }> = {
  '/': { title: "Einstein's Universe | Explore Physics, Space & Relativity", component: HomePage },
  '/portfolio': { title: 'Developer Portfolio', component: PortfolioPage },
  '/special-relativity': { title: "Special Relativity — Einstein's Universe", component: SpecialRelativityPage },
  '/general-relativity': { title: "General Relativity — Einstein's Universe", component: GeneralRelativityPage },
  '/physics-lab': { title: "Physics Lab — Einstein's Universe", component: LabPage },
  '/coding-playground': { title: "Coding Playground — Einstein's Universe", component: PlaygroundPage },
  '/biography': { title: "Einstein's Biography — Einstein's Universe", component: BiographyPage },
  '/quiz': { title: "Knowledge Quiz — Einstein's Universe", component: QuizPage },
};

export default function App() {
  const [path, setPath] = useState<string>(getPath);

  useEffect(() => {
    const onPopState = () => setPath(getPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const route = routes[path];
    document.title = route ? route.title : "Einstein's Universe";
  }, [path]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);

  const route = routes[path] ?? routes['/'];
  const Page = route.component;

  return (
    <div className="relative min-h-screen">
      <StarField />
      <Navigation currentPath={path} />
      <main className="relative z-10">
        <Page />
      </main>
      <footer className="relative z-10 border-t border-space-700/40 py-8 text-center">
        <p className="font-mono text-xs text-slate-500">
          EINSTEIN'S UNIVERSE — an interactive journey through space &amp; time
        </p>
      </footer>
    </div>
  );
}
