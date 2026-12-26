-- CreateTable
CREATE TABLE `Reservasi` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `namaPemesan` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `destinasiId` INTEGER NOT NULL,
    `tanggalKunjungan` DATETIME(3) NOT NULL,
    `jumlahOrang` INTEGER NOT NULL,
    `totalHarga` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'menunggu',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Reservasi_destinasiId_idx`(`destinasiId`),
    INDEX `Reservasi_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
