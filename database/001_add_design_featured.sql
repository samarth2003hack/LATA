ALTER TABLE designs
    ADD COLUMN is_featured BOOLEAN NOT NULL DEFAULT false;

UPDATE designs
SET is_featured = true
WHERE design_code IN ('LAT-BR01', 'LAT-AR01');