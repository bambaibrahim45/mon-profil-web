-- Tous les candidats, même sans candidature, avec leur volume exact (0 si aucun)
SELECT c.id,
       c.nom,
       c.email,
       COUNT(cand.id) AS nb_candidatures
FROM candidats AS c
LEFT JOIN candidatures AS cand ON cand.candidat_id = c.id
GROUP BY c.id, c.nom, c.email
ORDER BY nb_candidatures DESC, c.nom ASC;
