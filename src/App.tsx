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
  const hash = window.location.hash.slice(1);
  return hash === '' ? '/' : hash;
}

const routes: Record<string, { title: string; component: () => JSX.Element }> = {
  '/': { title: 'Karthik Piriyar Senthilkumar — Developer Portfolio', component: PortfolioPage },
  '/universe': { title: "Einstein's Universe", component: HomePage },
  '/special-relativity': { title: 'Special Relativity — Einstein\'s Universe', component: SpecialRelativityPage },
  '/general-relativity': { title: 'General Relativity — Einstein\'s Universe', component: GeneralRelativityPage },
  '/lab': { title: 'Physics Lab — Einstein\'s Universe', component: LabPage },
  '/playground': { title: 'Coding Playground — Einstein\'s Universe', component: PlaygroundPage },
  '/biography': { title: "Biography — Einstein's Universe", component: BiographyPage },
  '/quiz': { title: 'Knowledge Quiz — Einstein\'s Universe', component: QuizPage },
};

export default function App() {
  const [path, setPath] = useState<string>(getPath);

  useEffect(() => {
    const onHashChange = () => setPath(getPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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
