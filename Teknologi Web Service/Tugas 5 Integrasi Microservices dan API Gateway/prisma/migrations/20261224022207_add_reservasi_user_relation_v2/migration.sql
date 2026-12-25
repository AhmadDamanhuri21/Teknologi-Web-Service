-- AlterTable
ALTER TABLE `Reservasi` ADD COLUMN `userId` INTEGER NULL;

-- CreateIndex
CREATE INDEX `Reservasi_userId_idx` ON `Reservasi`(`userId`);

-- AddForeignKey
ALTER TABLE `Reservasi` ADD CONSTRAINT `Reservasi_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
