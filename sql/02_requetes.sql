-- 1. Filtrage simple + tri : candidatures en cours triées par score décroissant
SELECT id, candidat_id, poste, score
FROM candidatures
WHERE statut IN ('EN_COURS', 'ENTRETIEN')
ORDER BY score DESC;

-- 2. Jointure interne : associer chaque candidature au nom du candidat
SELECT c.nom, c.email, cand.poste, cand.statut, cand.score
FROM candidatures AS cand
INNER JOIN candidats AS c ON c.id = cand.candidat_id
WHERE cand.score >= 70;

-- 3. Agrégation : score moyen et volume par poste (uniquement postes >= 2 candidatures)
SELECT poste,
       COUNT(*) AS nb_candidatures,
       ROUND(AVG(score), 1) AS score_moyen
FROM candidatures
GROUP BY poste
HAVING COUNT(*) >= 2
ORDER BY score_moyen DESC;
