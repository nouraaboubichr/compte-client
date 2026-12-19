import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

const emptyCompte = () => ({ solde: '', dateCreation: '', type: 'COURANT' });

function CompteForm({ selectedCompte, onSaved, onCancel, onBusy }) {
  const [compte, setCompte] = useState(emptyCompte);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (selectedCompte) {
      setCompte({
        solde: String(selectedCompte.solde),
        dateCreation: String(selectedCompte.dateCreation || '').slice(0, 10),
        type: selectedCompte.type
      });
      setMessage('');
      setError('');
    } else {
      setCompte(emptyCompte());
    }
  }, [selectedCompte]);

  const handleChange = event => {
    const { name, value } = event.target;
    setCompte(previous => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (sending) return;

    setMessage('');
    setError('');

    const solde = Number(compte.solde);
    if (compte.solde.trim() === '' || !Number.isFinite(solde)
        || !compte.dateCreation || !['COURANT', 'EPARGNE'].includes(compte.type)) {
      setError('Veuillez remplir correctement tous les champs.');
      return;
    }

    const payload = { ...compte, solde };
    const config = {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      timeout: 10000
    };

    setSending(true);
    onBusy(true);

    try {
      if (selectedCompte) {
        await axios.put(`${API_BASE_URL}/comptes/${selectedCompte.id}`, payload, config);
        setMessage('Compte modifié avec succès.');
      } else {
        await axios.post(`${API_BASE_URL}/comptes`, payload, config);
        setMessage('Compte ajouté avec succès.');
      }

      setCompte(emptyCompte());
      onSaved();
    } catch (err) {
      if (err.response?.status === 404) {
        setError('Compte ou endpoint introuvable.');
      } else if (err.response?.status === 400) {
        setError('Les données du compte ne sont pas valides.');
      } else {
        setError('Enregistrement impossible. Vérifiez la connexion au serveur.');
      }
    } finally {
      setSending(false);
      onBusy(false);
    }
  };

  return (
    <section aria-labelledby="form-title">
      <h2 id="form-title" className="h3 mb-4">
        {selectedCompte ? `Modifier le compte n°${selectedCompte.id}` : 'Ajouter un compte'}
      </h2>

      {message && <div className="alert alert-success" role="status">{message}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <form onSubmit={handleSubmit}>
        <fieldset disabled={sending}>
          <div className="mb-3">
            <label htmlFor="solde" className="form-label">Solde</label>
            <input
              id="solde"
              type="number"
              step="any"
              name="solde"
              value={compte.solde}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="dateCreation" className="form-label">Date de création</label>
            <input
              id="dateCreation"
              type="date"
              name="dateCreation"
              value={compte.dateCreation}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="type" className="form-label">Type</label>
            <select
              id="type"
              name="type"
              value={compte.type}
              onChange={handleChange}
              className="form-select"
              required
            >
              <option value="COURANT">Courant</option>
              <option value="EPARGNE">Épargne</option>
            </select>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button type="submit" className="btn btn-primary">
              {sending ? 'Enregistrement…' : selectedCompte ? 'Enregistrer' : 'Ajouter'}
            </button>
            {selectedCompte && (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                Annuler
              </button>
            )}
          </div>
        </fieldset>
      </form>
    </section>
  );
}

export default CompteForm;
