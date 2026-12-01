-- CreateTable
CREATE TABLE `MaintenanceHistory` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `action` ENUM('CREATED', 'ASSIGNED', 'STATUS_CHANGED') NOT NULL,
    `maintenanceId` INTEGER NOT NULL,
    `performedById` INTEGER NOT NULL,
    `previousStatus` ENUM('OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NULL,
    `newStatus` ENUM('OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NULL,
    `previousAssignedToId` INTEGER NULL,
    `newAssignedToId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `MaintenanceHistory` ADD CONSTRAINT `MaintenanceHistory_maintenanceId_fkey` FOREIGN KEY (`maintenanceId`) REFERENCES `MaintenanceRecord`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MaintenanceHistory` ADD CONSTRAINT `MaintenanceHistory_performedById_fkey` FOREIGN KEY (`performedById`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
