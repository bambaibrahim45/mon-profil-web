-- Top 2 des candidatures par poste en conservant les ex-æquo grâce à RANK()
WITH classement_par_poste AS (
    SELECT c.nom,
           cand.poste,
           cand.statut,
           cand.score,
           -- RANK() donne le même rang aux ex-æquo (ex. 1, 1, 3)
           RANK() OVER (
               PARTITION BY cand.poste
               ORDER BY cand.score DESC
           ) AS rang_poste
    FROM candidatures AS cand
    INNER JOIN candidats AS c ON c.id = cand.candidat_id
)
SELECT poste, rang_poste, nom, statut, score
FROM classement_par_poste
WHERE rang_poste <= 2
ORDER BY poste ASC, rang_poste ASC, nom ASC;
