// Le backend MS Banque expose /banque/comptes, et non /api/comptes.
// Le proxy défini dans package.json transmet /banque au port 8082.
// Personnalisable via REACT_APP_API_BASE_URL dans un fichier .env.
const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL || '/banque').replace(/\/$/, '');

export default API_BASE_URL;
