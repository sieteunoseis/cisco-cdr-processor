-- Migration 014: single-column globalcallid_callid indexes on cdr and cmr
-- Idempotent — safe to run on every startup
--
-- idx_cdr_globalcallid / idx_cmr_globalcallid lead with callmanagerid, so a
-- lookup by callid alone (call trace, related calls, log snapshot context
-- without callmanager_id) walked the whole index: ~27s on a 27M-row cdr.
--
-- CONCURRENTLY avoids blocking CDR inserts while the index builds on a large
-- existing table. It cannot run inside a transaction, so schema.js runs each
-- statement on its own.

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_cdr_callid ON cdr (globalcallid_callid);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_cmr_callid ON cmr (globalcallid_callid);
