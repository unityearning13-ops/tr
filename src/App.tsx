/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VacancySelector } from './components/VacancySelector';
import { Footer } from './components/Footer';

export default function App() {
  const [rulesAgreed, setRulesAgreed] = useState<boolean>(false);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenApplication = () => {
    window.open('https://forms.gle/xSAQbktYUobc4ZSw6', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-blue-800 selection:text-white">
      <Header
        onNavigate={handleNavigate}
        onApplyClick={handleOpenApplication}
      />

      <main className="flex-1">
        <Hero
          onRulesClick={() => handleNavigate('rules')}
          onApplyClick={handleOpenApplication}
        />

        <VacancySelector
          rulesAgreed={rulesAgreed}
          onToggleRulesAgreed={setRulesAgreed}
        />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onApplyClick={handleOpenApplication}
      />
    </div>
  );
}
