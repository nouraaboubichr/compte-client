import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteList({ refreshKey, onEdit, disabled }) {
  const [comptes, setComptes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  // Chargement au montage, après une modification ou après une nouvelle tentative.
  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError('');

    axios.get(`${API_BASE_URL}/comptes`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
      timeout: 10000
    })
      .then(response => {
        if (!Array.isArray(response.data)) {
          throw new Error('La réponse du serveur doit être un tableau JSON.');
        }
        if (!controller.signal.aborted) setComptes(response.data);
      })
      .catch(err => {
        if (controller.signal.aborted || axios.isCancel(err)) return;
        setError('Impossible de charger les comptes. Vérifiez que Spring Boot est démarré sur le port 8082.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [refreshKey, retry]);

  return (
    <section className="mt-5" aria-labelledby="list-title">
      <div className="d-flex align-items-center justify-content-between mb-3 gap-2">
        <h2 id="list-title" className="mb-0">Liste des comptes</h2>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={() => setRetry(value => value + 1)}
          disabled={loading}
        >
          Actualiser
        </button>
      </div>

      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Solde</th>
              <th scope="col">Date de création</th>
              <th scope="col">Type</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center text-muted py-4">
                  Chargement…
                </td>
              </tr>
            ) : error && comptes.length === 0 ? null : comptes.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center text-muted py-4">
                  Aucun compte enregistré.
                </td>
              </tr>
            ) : (
              comptes.map(compte => (
                <tr key={compte.id}>
                  <td>{compte.id}</td>
                  <td>{Number(compte.solde).toFixed(2)} DH</td>
                  <td>{String(compte.dateCreation || '').slice(0, 10)}</td>
                  <td>{compte.type}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => onEdit(compte)}
                      disabled={disabled}
                    >
                      Modifier
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CompteList;
