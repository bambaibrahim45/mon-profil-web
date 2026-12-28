-- Table de journalisation d'idempotence (PostgreSQL)
CREATE TABLE IF NOT EXISTS cles_idempotence (
    cle_idempotence VARCHAR(128) PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    empreinte_requete VARCHAR(128) NOT NULL,
    reponse_json JSONB NOT NULL,
    code_http INT NOT NULL,
    cree_le TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Requête paramétrée (jamais de concaténation de chaînes utilisateur)
SELECT id, poste, statut, score
FROM candidatures
WHERE candidat_id = $1
  AND statut = $2
ORDER BY score DESC
LIMIT $3 OFFSET $4;
