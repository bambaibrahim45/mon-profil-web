-- Classe les candidatures de chaque candidat par score décroissant
WITH classement AS (
    SELECT c.nom,
           cand.poste,
           cand.statut,
           cand.score,
           -- Attribue un rang 1, 2, 3... remis à 1 pour chaque candidat
           ROW_NUMBER() OVER (
               PARTITION BY cand.candidat_id
               ORDER BY cand.score DESC, cand.cree_le DESC
           ) AS rang
    FROM candidatures AS cand
    INNER JOIN candidats AS c ON c.id = cand.candidat_id
)
-- Ne conserve que la meilleure candidature par candidat
SELECT nom, poste, statut, score
FROM classement
WHERE rang = 1
ORDER BY score DESC;
