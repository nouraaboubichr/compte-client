import React, { useState } from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedCompte, setSelectedCompte] = useState(null);
  const [busy, setBusy] = useState(false);

  const handleSaved = () => {
    setSelectedCompte(null);
    setRefreshKey(value => value + 1);
  };

  const handleEdit = compte => {
    setSelectedCompte(compte);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="container py-4">
      <h1 className="display-6 mb-4">Gestion des comptes bancaires</h1>
      <CompteForm
        selectedCompte={selectedCompte}
        onSaved={handleSaved}
        onCancel={() => setSelectedCompte(null)}
        onBusy={setBusy}
      />
      <CompteList
        refreshKey={refreshKey}
        onEdit={handleEdit}
        disabled={busy}
      />
    </main>
  );
}

export default App;
