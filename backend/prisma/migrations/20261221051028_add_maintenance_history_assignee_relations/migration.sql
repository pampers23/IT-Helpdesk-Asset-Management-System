-- AddForeignKey
ALTER TABLE `MaintenanceHistory` ADD CONSTRAINT `MaintenanceHistory_previousAssignedToId_fkey` FOREIGN KEY (`previousAssignedToId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MaintenanceHistory` ADD CONSTRAINT `MaintenanceHistory_newAssignedToId_fkey` FOREIGN KEY (`newAssignedToId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
