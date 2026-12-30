-- Negotiation belongs to deals. Preserve legacy lead records in the active
-- contact stage so they remain visible without exposing a lead negotiation lane.
UPDATE "leads"
SET "status" = 'CONTACTED'
WHERE "status" = 'NEGOTIATION';
