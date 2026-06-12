import { TopBar } from './components/top-bar';
import { WizardShell } from './components/wizard-shell';

/** Page layout: a centered single-column wizard. The provider tree (i18n +
 *  wizard state) is wired in main.tsx. */
export default function App() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-3xl px-4 py-6 sm:py-10">
      <TopBar />
      <main className="mt-8">
        <WizardShell />
      </main>
    </div>
  );
}
