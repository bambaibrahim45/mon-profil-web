-- 1. Index B-Tree sur les colonnes de jointure et de filtrage fréquent
CREATE INDEX IF NOT EXISTS idx_candidatures_candidat_statut
    ON candidatures (candidat_id, statut);

-- 2. Inspection du plan d'exécution (vérifier l'absence de Seq Scan coûteux)
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, poste, score
FROM candidatures
WHERE candidat_id = 42 AND statut = 'ENTRETIEN';

-- 3. Transaction ACID : mise à jour atomique d'un statut + audit
BEGIN;

UPDATE candidatures
SET statut = 'VALIDE'
WHERE id = 105 AND statut = 'ENTRETIEN';

-- Si une règle métier échoue, annuler l'ensemble de la transaction :
-- ROLLBACK;

COMMIT;
