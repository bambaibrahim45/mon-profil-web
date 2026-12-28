-- Table des candidats
CREATE TABLE candidats (
    id SERIAL PRIMARY KEY,                 -- Identifiant unique auto-incrémenté
    nom VARCHAR(120) NOT NULL,             -- Nom complet obligatoire
    email VARCHAR(180) UNIQUE NOT NULL,    -- E-mail unique pour éviter les doublons
    ville VARCHAR(80)                      -- Ville de résidence (ex. Abidjan, Paris)
);

-- Table des candidatures (relation N-1 vers candidats)
CREATE TABLE candidatures (
    id SERIAL PRIMARY KEY,                 -- Identifiant de candidature
    candidat_id INT NOT NULL REFERENCES candidats(id) ON DELETE CASCADE, -- Clé étrangère
    poste VARCHAR(120) NOT NULL,           -- Intitulé du poste visé
    statut VARCHAR(30) NOT NULL,           -- Ex. 'EN_COURS', 'ENTRETIEN', 'REFUSE'
    score INT CHECK (score BETWEEN 0 AND 100), -- Contrainte d'intégrité métier
    cree_le TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Date de création
);
