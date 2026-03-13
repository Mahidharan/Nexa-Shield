import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex bg-primary-darker text-text-main font-sans min-h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative w-full">
        <Topbar />
        <main className="flex-1 p-6 overflow-y-auto relative z-10 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
