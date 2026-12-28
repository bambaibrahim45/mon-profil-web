-- Calcule le score moyen par poste, puis filtre les postes au-dessus de la moyenne globale
WITH stats_par_poste AS (
    SELECT poste,
           COUNT(*) AS nb_candidatures,
           ROUND(AVG(score), 1) AS score_moyen
    FROM candidatures
    GROUP BY poste
)
SELECT poste, nb_candidatures, score_moyen
FROM stats_par_poste
WHERE score_moyen > (
    SELECT AVG(score) FROM candidatures
)
ORDER BY score_moyen DESC;
