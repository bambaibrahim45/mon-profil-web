-- Index pour accélérer la maintenance / purge des clés d'idempotence
CREATE INDEX IF NOT EXISTS idx_cles_idempotence_user_date
    ON cles_idempotence (utilisateur_id, cree_le);

-- Purge des clés de plus de 24 heures
DELETE FROM cles_idempotence
WHERE cree_le < NOW() - INTERVAL '24 hours';
