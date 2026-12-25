-- Add V2 destination prices.
ALTER TABLE `Destinasi`
    ADD COLUMN IF NOT EXISTS `hargaDewasa` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS `hargaAnak` INTEGER NOT NULL DEFAULT 0;

-- Backfill legacy prices for existing destinations.
UPDATE `Destinasi`
SET
    `hargaDewasa` = `hargaTiket`,
    `hargaAnak` = `hargaTiket`
WHERE
    `hargaDewasa` = 0
    AND `hargaAnak` = 0;