-- Insère un candidat ou met à jour nom/ville si l'e-mail existe déjà
INSERT INTO candidats (nom, email, ville)
VALUES ('Amina Kouassi', 'amina.kouassi@example.com', 'Abidjan')
ON CONFLICT (email) DO UPDATE
SET nom = EXCLUDED.nom,
    ville = EXCLUDED.ville;
