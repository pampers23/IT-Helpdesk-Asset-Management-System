-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: resolveit_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int unsigned NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('21383491-e30e-4111-980c-4833fa670657','d3644decfb20a92213428cd9255ad940379e2f84813073397019575c63e6b61e','2026-11-26 00:27:35.310','20261126002734_add_maintenance_history',NULL,NULL,'2026-11-26 00:27:34.878',1),('3334de85-57a8-4869-badf-44747ab6d95e','5bc0051d624f2ea7b756751e64beb36d20224d10612100c857ce3fee74cece43','2026-11-05 03:47:21.736','20261105034721_create_ticket_model',NULL,NULL,'2026-11-05 03:47:21.251',1),('6bdb0d92-3bde-4edc-87ec-1f0627d7a144','c41716dadb890e90ef5fd60d234ecc52072a986ce0051e437895fc2c81cc9fb8','2026-11-11 06:53:02.170','20261111065301_create_asset_model',NULL,NULL,'2026-11-11 06:53:01.913',1),('76bb1edb-357e-4d3f-9a3d-1282d8c2e76e','5eb3ba1a8eff3a0f95644ca381c0b50a2d64d171257ce3e3723424ab0b3098e5','2026-11-25 02:25:34.325','20261125022328_add_maintenance_management',NULL,NULL,'2026-11-25 02:25:33.918',1),('8bf50f0d-6ba2-4e59-aca2-375e1cf1476b','bdcdbf852fad54f12b05d8ecb261e80712c7864394910b74789c241f4368a7fd','2026-11-19 03:59:59.143','20261119035958_add_asset_to_ticket',NULL,NULL,'2026-11-19 03:59:58.990',1),('8c52c6d4-3b57-4a23-bc09-406b7a589970','10d514a7d5bbafa6c2ba29f745383a2e2ad701125300ca4f8aa5e9c37d4bc514','2026-11-16 06:52:54.703','20261116035055_fix_asset_status_spelling','',NULL,'2026-11-16 06:52:54.703',0),('8c857b29-4b55-483e-b894-720eb2ceaf66','fe36c21c3d98bdbe26110f34ed2a558a4e09c5462f7e407aab8a21c78aa3bb2b','2026-11-04 03:26:57.543','20261104032657_user',NULL,NULL,'2026-11-04 03:26:57.455',1),('988d17bb-b83d-4cbe-8c6f-3b4ed5220ff2','d6b0c9313f54165d4b172764adaa782232314b559d7b2f88e9dd139cc7de2d9e','2026-11-24 08:39:14.507','20261124083914_improve_asset_history',NULL,NULL,'2026-11-24 08:39:14.202',1),('a58c6095-4078-4c5e-8fb0-9ea568f4853f','5f0e0b80e6329122e630dcbbec047eb2b85f12d6eec295be40e99c5bc16d00a8','2026-12-21 05:10:29.095','20261221051028_add_maintenance_history_assignee_relations',NULL,NULL,'2026-12-21 05:10:28.830',1),('b84d09f6-77a4-4d7a-8044-5739608162af','883f284cfbd0113b421d0a59f6eedbc7243bdc415ca742c99b1946e63d251de9','2026-11-05 03:51:17.973','20261105035117_create_ticket_model',NULL,NULL,'2026-11-05 03:51:17.877',1),('caa6e360-1d44-4688-a910-a199d7632487','2c30aaedbf71413406092ac6f7b2d50ac15885fef8a7862ad5b8023867ab93a2','2026-12-04 01:33:54.659','20261204013353_add_notifications',NULL,NULL,'2026-12-04 01:33:53.985',1),('d93c3d0a-8141-4b67-a106-6946e0a7ada0','8ba337ac3993e9e431e809ef8cc71895749ff2ef6c126d5c1193e9a5c846d394','2026-12-01 06:50:58.495','20261201065058_add_ticket_history',NULL,NULL,'2026-12-01 06:50:58.209',1),('dcd1d3bb-52e5-419c-9833-ffbc189d8e64','9abdd64c7ce2afaf86ced75944adea9d8a9e78a2d65f623ed2a83ae8800a0f6b',NULL,'20261116035055_fix_asset_status_spelling','A migration failed to apply. New migrations cannot be applied before the error is recovered from. Read more about how to resolve migration issues in a production database: https://pris.ly/d/migrate-resolve\n\nMigration name: 20261116035055_fix_asset_status_spelling\n\nDatabase error code: 1265\n\nDatabase error:\nData truncated for column \'status\' at row 1\n\nPlease check the query number 1 from the migration file.\n\n   0: sql_schema_connector::apply_migration::apply_script\n           with migration_name=\"20261116035055_fix_asset_status_spelling\"\n             at schema-engine\\connectors\\sql-schema-connector\\src\\apply_migration.rs:113\n   1: schema_commands::commands::apply_migrations::Applying migration\n           with migration_name=\"20261116035055_fix_asset_status_spelling\"\n             at schema-engine\\commands\\src\\commands\\apply_migrations.rs:95\n   2: schema_core::state::ApplyMigrations\n             at schema-engine\\core\\src\\state.rs:255','2026-11-16 06:31:48.114','2026-11-16 03:51:12.183',0),('e84ca3ae-9319-4989-b72c-f37a236f77e5','0050ec47aa881ec9b95c5d145b2f3bdc5b52a1878105462cec6574b4ef41cc07','2026-11-24 08:55:56.807','20261124085252_fix_previous_status_name',NULL,NULL,'2026-11-24 08:55:56.712',1),('ea82d1cb-07b6-4f04-bfd2-2f21146e3930','46a6558c59f360c4cae950d56384d3e270d68e54d0544b13e2adc24ecf4b5dc3','2026-11-17 05:06:00.975','20261117050600_add_asset_history',NULL,NULL,'2026-11-17 05:06:00.564',1),('f47d4a97-9af6-45d5-a38e-35b2dcfff4df','df3e926c6320dafab76cfbe8192cf4e139456220ad055d4c34a7d8846bc34715','2026-11-05 03:46:55.005','20261105112000_fix_user_first_name_column','',NULL,'2026-11-05 03:46:55.005',0);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `asset`
--

DROP TABLE IF EXISTS `asset`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asset` (
  `id` int NOT NULL AUTO_INCREMENT,
  `assetTag` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `category` enum('LAPTOP','DESKTOP','MONITOR','PRINTER','NETWORK_DEVICE','PERIPHERAL','OTHER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `serialNumber` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `brand` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `model` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('AVAILABLE','ASSIGNED','MAINTENANCE','RETIRED') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AVAILABLE',
  `condition` enum('NEW','GOOD','FAIR','POOR','DAMAGED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'GOOD',
  `assignedToId` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Asset_assetTag_key` (`assetTag`),
  UNIQUE KEY `Asset_serialNumber_key` (`serialNumber`),
  KEY `Asset_assignedToId_fkey` (`assignedToId`),
  CONSTRAINT `Asset_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `asset`
--

LOCK TABLES `asset` WRITE;
/*!40000 ALTER TABLE `asset` DISABLE KEYS */;
INSERT INTO `asset` VALUES (1,'AST-2026-001','Dell Latitude 5440','Office laptop','LAPTOP','DELL-ABC123','Dell','Latitude 5440','RETIRED','NEW',NULL,'2026-11-11 08:14:23.381','2026-11-24 08:22:11.638'),(3,'AST-2026-002','HP ProBook 450 G9','Test laptop for asset history','LAPTOP','HP-TEST-002','HP','ProBook 450 G9','AVAILABLE','GOOD',NULL,'2026-11-25 01:13:37.501','2026-12-18 07:48:49.252'),(4,'LAP-2026-001','Dell Latitude 5440 - Edit Test','Updated asset information for testing.','LAPTOP','DL5440-TEST-001','Dell','Latitude 5440','RETIRED','GOOD',NULL,'2026-12-18 02:18:56.848','2026-12-18 03:09:40.174'),(5,'LAP-2026-003','Acer Nitro 5','Testing the dialog','LAPTOP','	DL5440-TEST-002','Acer','Nitro 5','AVAILABLE','NEW',NULL,'2026-12-18 07:38:32.102','2026-12-21 07:19:18.218');
/*!40000 ALTER TABLE `asset` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assethistory`
--

DROP TABLE IF EXISTS `assethistory`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assethistory` (
  `id` int NOT NULL AUTO_INCREMENT,
  `action` enum('ASSIGNED','UNASSIGNED','STATUS_CHANGED') COLLATE utf8mb4_unicode_ci NOT NULL,
  `assetId` int NOT NULL,
  `employeeId` int DEFAULT NULL,
  `performedById` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `newStatus` enum('AVAILABLE','ASSIGNED','MAINTENANCE','RETIRED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `previousStatus` enum('AVAILABLE','ASSIGNED','MAINTENANCE','RETIRED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `AssetHistory_assetId_fkey` (`assetId`),
  KEY `AssetHistory_performedById_fkey` (`performedById`),
  KEY `AssetHistory_employeeId_fkey` (`employeeId`),
  CONSTRAINT `AssetHistory_assetId_fkey` FOREIGN KEY (`assetId`) REFERENCES `asset` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `AssetHistory_employeeId_fkey` FOREIGN KEY (`employeeId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `AssetHistory_performedById_fkey` FOREIGN KEY (`performedById`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assethistory`
--

LOCK TABLES `assethistory` WRITE;
/*!40000 ALTER TABLE `assethistory` DISABLE KEYS */;
INSERT INTO `assethistory` VALUES (1,'ASSIGNED',1,3,1,'2026-11-18 07:23:34.762',NULL,NULL),(2,'UNASSIGNED',1,3,1,'2026-11-19 03:11:27.416',NULL,NULL),(3,'ASSIGNED',1,3,1,'2026-11-19 03:12:09.158',NULL,NULL),(4,'UNASSIGNED',1,3,1,'2026-11-24 08:21:25.309',NULL,NULL),(5,'STATUS_CHANGED',3,NULL,1,'2026-11-25 01:14:08.603','MAINTENANCE','AVAILABLE'),(6,'STATUS_CHANGED',3,NULL,1,'2026-11-25 01:23:04.804','AVAILABLE','MAINTENANCE'),(7,'ASSIGNED',3,3,1,'2026-11-25 01:25:31.043','ASSIGNED','AVAILABLE'),(8,'UNASSIGNED',3,3,1,'2026-11-25 01:27:15.351','AVAILABLE','ASSIGNED'),(9,'ASSIGNED',3,3,1,'2026-11-25 01:28:01.224','ASSIGNED','AVAILABLE'),(10,'UNASSIGNED',3,3,1,'2026-11-25 01:29:33.014','AVAILABLE','ASSIGNED'),(11,'STATUS_CHANGED',4,NULL,1,'2026-12-18 03:09:40.207','RETIRED','AVAILABLE'),(12,'ASSIGNED',3,3,1,'2026-12-18 03:38:03.151','ASSIGNED','AVAILABLE'),(13,'UNASSIGNED',3,3,1,'2026-12-18 03:38:50.258','AVAILABLE','ASSIGNED'),(14,'STATUS_CHANGED',3,NULL,1,'2026-12-18 07:15:51.564','MAINTENANCE','AVAILABLE'),(15,'STATUS_CHANGED',3,NULL,1,'2026-12-18 07:42:24.342','AVAILABLE','MAINTENANCE'),(16,'STATUS_CHANGED',3,NULL,1,'2026-12-18 07:48:34.725','MAINTENANCE','AVAILABLE'),(17,'STATUS_CHANGED',3,NULL,1,'2026-12-18 07:48:49.257','AVAILABLE','MAINTENANCE'),(18,'STATUS_CHANGED',5,NULL,1,'2026-12-21 03:54:28.201','MAINTENANCE','AVAILABLE'),(19,'STATUS_CHANGED',5,NULL,2,'2026-12-21 07:19:18.226','AVAILABLE','MAINTENANCE');
/*!40000 ALTER TABLE `assethistory` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `maintenancehistory`
--

DROP TABLE IF EXISTS `maintenancehistory`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `maintenancehistory` (
  `id` int NOT NULL AUTO_INCREMENT,
  `action` enum('CREATED','ASSIGNED','STATUS_CHANGED') COLLATE utf8mb4_unicode_ci NOT NULL,
  `maintenanceId` int NOT NULL,
  `performedById` int NOT NULL,
  `previousStatus` enum('OPEN','IN_PROGRESS','COMPLETED','CANCELLED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `newStatus` enum('OPEN','IN_PROGRESS','COMPLETED','CANCELLED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `previousAssignedToId` int DEFAULT NULL,
  `newAssignedToId` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `MaintenanceHistory_maintenanceId_fkey` (`maintenanceId`),
  KEY `MaintenanceHistory_performedById_fkey` (`performedById`),
  KEY `MaintenanceHistory_previousAssignedToId_fkey` (`previousAssignedToId`),
  KEY `MaintenanceHistory_newAssignedToId_fkey` (`newAssignedToId`),
  CONSTRAINT `MaintenanceHistory_maintenanceId_fkey` FOREIGN KEY (`maintenanceId`) REFERENCES `maintenancerecord` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `MaintenanceHistory_newAssignedToId_fkey` FOREIGN KEY (`newAssignedToId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `MaintenanceHistory_performedById_fkey` FOREIGN KEY (`performedById`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `MaintenanceHistory_previousAssignedToId_fkey` FOREIGN KEY (`previousAssignedToId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `maintenancehistory`
--

LOCK TABLES `maintenancehistory` WRITE;
/*!40000 ALTER TABLE `maintenancehistory` DISABLE KEYS */;
INSERT INTO `maintenancehistory` VALUES (1,'CREATED',6,1,NULL,'OPEN',NULL,NULL,'2026-11-26 01:36:26.027'),(2,'ASSIGNED',6,1,NULL,NULL,NULL,2,'2026-11-26 01:59:24.136'),(3,'STATUS_CHANGED',6,1,'OPEN','IN_PROGRESS',NULL,NULL,'2026-11-26 03:08:19.739'),(4,'STATUS_CHANGED',6,2,'IN_PROGRESS','COMPLETED',NULL,NULL,'2026-11-26 03:12:01.841'),(5,'CREATED',7,1,NULL,'OPEN',NULL,NULL,'2026-12-18 07:00:32.963'),(6,'STATUS_CHANGED',7,1,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-18 07:15:51.549'),(7,'STATUS_CHANGED',7,1,'IN_PROGRESS','COMPLETED',NULL,NULL,'2026-12-18 07:40:56.401'),(8,'STATUS_CHANGED',5,1,'IN_PROGRESS','COMPLETED',NULL,NULL,'2026-12-18 07:42:24.325'),(9,'CREATED',8,1,NULL,'OPEN',NULL,NULL,'2026-12-18 07:48:06.379'),(10,'STATUS_CHANGED',8,1,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-18 07:48:34.713'),(11,'STATUS_CHANGED',8,1,'IN_PROGRESS','COMPLETED',NULL,NULL,'2026-12-18 07:48:49.238'),(12,'CREATED',9,1,NULL,'OPEN',NULL,NULL,'2026-12-21 01:53:31.308'),(13,'CREATED',10,1,NULL,'OPEN',NULL,NULL,'2026-12-21 02:19:17.659'),(14,'CREATED',11,1,NULL,'OPEN',NULL,NULL,'2026-12-21 02:20:42.260'),(15,'STATUS_CHANGED',11,1,'OPEN','COMPLETED',NULL,NULL,'2026-12-21 02:44:13.927'),(16,'STATUS_CHANGED',10,1,'OPEN','CANCELLED',NULL,NULL,'2026-12-21 02:44:37.173'),(17,'CREATED',12,2,NULL,'OPEN',NULL,NULL,'2026-12-21 02:45:44.464'),(18,'CREATED',13,2,NULL,'OPEN',NULL,NULL,'2026-12-21 02:46:38.426'),(19,'CREATED',14,1,NULL,'OPEN',NULL,NULL,'2026-12-21 02:51:12.324'),(22,'ASSIGNED',14,1,NULL,NULL,NULL,2,'2026-12-21 03:04:06.655'),(23,'STATUS_CHANGED',14,1,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-21 03:54:28.175'),(24,'STATUS_CHANGED',14,2,'IN_PROGRESS','COMPLETED',NULL,NULL,'2026-12-21 07:19:18.209'),(25,'STATUS_CHANGED',9,1,'OPEN','CANCELLED',NULL,NULL,'2026-12-22 00:32:14.789');
/*!40000 ALTER TABLE `maintenancehistory` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `maintenancerecord`
--

DROP TABLE IF EXISTS `maintenancerecord`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `maintenancerecord` (
  `id` int NOT NULL AUTO_INCREMENT,
  `assetId` int NOT NULL,
  `reportedById` int NOT NULL,
  `assignedToId` int DEFAULT NULL,
  `type` enum('REPAIR','INSPECTION','PREVENTIVE') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('OPEN','IN_PROGRESS','COMPLETED','CANCELLED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'OPEN',
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `resolutionNotes` text COLLATE utf8mb4_unicode_ci,
  `scheduledAt` datetime(3) DEFAULT NULL,
  `completedAt` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `MaintenanceRecord_assetId_fkey` (`assetId`),
  KEY `MaintenanceRecord_reportedById_fkey` (`reportedById`),
  KEY `MaintenanceRecord_assignedToId_fkey` (`assignedToId`),
  CONSTRAINT `MaintenanceRecord_assetId_fkey` FOREIGN KEY (`assetId`) REFERENCES `asset` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `MaintenanceRecord_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `MaintenanceRecord_reportedById_fkey` FOREIGN KEY (`reportedById`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `maintenancerecord`
--

LOCK TABLES `maintenancerecord` WRITE;
/*!40000 ALTER TABLE `maintenancerecord` DISABLE KEYS */;
INSERT INTO `maintenancerecord` VALUES (1,3,1,2,'REPAIR','COMPLETED','Laptop keyboard has several unresponsive keys.',NULL,'2026-11-27 09:00:00.000',NULL,'2026-11-25 06:03:01.515','2026-11-25 08:36:36.642'),(2,3,1,NULL,'INSPECTION','COMPLETED','Testing employee authorization.',NULL,NULL,'2026-11-25 08:38:30.453','2026-11-25 06:10:51.858','2026-11-25 08:38:30.497'),(3,3,1,2,'REPAIR','COMPLETED','Laptop keyboard has several unresponsive keys.',NULL,'2026-11-27 09:00:00.000','2026-11-25 08:38:56.453','2026-11-25 06:11:12.138','2026-11-25 08:38:56.481'),(4,3,1,NULL,'INSPECTION','CANCELLED','Testing maintenance cancellation workflow.',NULL,NULL,NULL,'2026-11-25 08:42:38.975','2026-11-25 08:42:58.427'),(5,3,1,NULL,'REPAIR','COMPLETED','Testing maintenance assignment workflow with a technician.',NULL,NULL,'2026-12-18 07:42:24.313','2026-11-25 08:56:34.961','2026-12-18 07:42:24.314'),(6,3,1,2,'INSPECTION','COMPLETED','Testing maintenance history creation',NULL,NULL,'2026-11-26 03:12:01.823','2026-11-26 01:36:25.985','2026-11-26 03:12:01.828'),(7,3,1,NULL,'INSPECTION','COMPLETED','Testing automatic asset status update when maintenance starts.',NULL,NULL,'2026-12-18 07:40:56.381','2026-12-18 07:00:32.931','2026-12-18 07:40:56.389'),(8,3,1,NULL,'INSPECTION','COMPLETED','Testing maintenance resolution notes.','Inspected the laptop, cleaned the cooling vents, and verified that the device operates normally.',NULL,'2026-12-18 07:48:49.229','2026-12-18 07:48:06.367','2026-12-18 07:48:49.233'),(9,3,1,NULL,'INSPECTION','CANCELLED','testing',NULL,'2026-12-20 16:00:00.000',NULL,'2026-12-21 01:53:31.199','2026-12-22 00:32:14.698'),(10,3,1,NULL,'INSPECTION','CANCELLED','test',NULL,NULL,NULL,'2026-12-21 02:19:17.645','2026-12-21 02:44:37.161'),(11,3,1,NULL,'REPAIR','COMPLETED','test','testing again',NULL,'2026-12-21 02:44:13.827','2026-12-21 02:20:42.246','2026-12-21 02:44:13.866'),(12,3,2,NULL,'INSPECTION','OPEN','test',NULL,NULL,NULL,'2026-12-21 02:45:44.452','2026-12-21 02:45:44.452'),(13,5,2,NULL,'REPAIR','OPEN','testing this',NULL,'2026-12-21 16:00:00.000',NULL,'2026-12-21 02:46:38.414','2026-12-21 02:46:38.414'),(14,5,1,2,'INSPECTION','COMPLETED','Test technician maintenance permissions.','Inspection completed successfully.',NULL,'2026-12-21 07:19:18.196','2026-12-21 02:51:12.315','2026-12-21 07:19:18.201');
/*!40000 ALTER TABLE `maintenancerecord` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notification`
--

DROP TABLE IF EXISTS `notification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `type` enum('TICKET_ASSIGNED','TICKET_STATUS_CHANGED','MAINTENANCE_ASSIGNED','MAINTENANCE_STATUS_CHANGED') COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `isRead` tinyint(1) NOT NULL DEFAULT '0',
  `recipientId` int NOT NULL,
  `senderId` int DEFAULT NULL,
  `ticketId` int DEFAULT NULL,
  `maintenanceId` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `Notification_recipientId_isRead_createdAt_idx` (`recipientId`,`isRead`,`createdAt`),
  KEY `Notification_senderId_fkey` (`senderId`),
  KEY `Notification_ticketId_fkey` (`ticketId`),
  KEY `Notification_maintenanceId_fkey` (`maintenanceId`),
  CONSTRAINT `Notification_maintenanceId_fkey` FOREIGN KEY (`maintenanceId`) REFERENCES `maintenancerecord` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Notification_recipientId_fkey` FOREIGN KEY (`recipientId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `Notification_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Notification_ticketId_fkey` FOREIGN KEY (`ticketId`) REFERENCES `ticket` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notification`
--

LOCK TABLES `notification` WRITE;
/*!40000 ALTER TABLE `notification` DISABLE KEYS */;
INSERT INTO `notification` VALUES (1,'TICKET_ASSIGNED','Ticket Assigned','You have been assigned to ticket #15: Testing ticket status update',1,2,1,15,NULL,'2026-12-14 07:49:36.178'),(2,'MAINTENANCE_ASSIGNED','Maintenance Assigned','You have been assigned to maintenance record #14.',1,2,1,NULL,14,'2026-12-21 03:04:06.664'),(3,'TICKET_ASSIGNED','Ticket Assigned','You have been assigned to ticket #16: testing 101',1,2,1,16,NULL,'2026-12-21 06:53:15.635'),(4,'TICKET_STATUS_CHANGED','Ticket Status Updated','Ticket #16 status changed from OPEN to IN_PROGRESS.',0,3,1,16,NULL,'2026-12-21 06:56:34.726'),(5,'TICKET_STATUS_CHANGED','Ticket Status Updated','Ticket #15 status changed from OPEN to IN_PROGRESS.',0,3,2,15,NULL,'2026-12-21 07:17:35.826'),(6,'MAINTENANCE_STATUS_CHANGED','Maintenance Status Updated','Maintenance record #14 status changed from IN_PROGRESS to COMPLETED.',1,1,2,NULL,14,'2026-12-21 07:19:18.231');
/*!40000 ALTER TABLE `notification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ticket`
--

DROP TABLE IF EXISTS `ticket`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ticket` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'OPEN',
  `priority` enum('LOW','MEDIUM','HIGH','CRITICAL') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'MEDIUM',
  `category` enum('HARDWARE','SOFTWARE','NETWORK','SECURITY','OTHER') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'OTHER',
  `createdById` int NOT NULL,
  `assignedToId` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  `assetId` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Ticket_createdById_fkey` (`createdById`),
  KEY `Ticket_assignedToId_fkey` (`assignedToId`),
  KEY `Ticket_assetId_fkey` (`assetId`),
  CONSTRAINT `Ticket_assetId_fkey` FOREIGN KEY (`assetId`) REFERENCES `asset` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Ticket_assignedToId_fkey` FOREIGN KEY (`assignedToId`) REFERENCES `user` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Ticket_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ticket`
--

LOCK TABLES `ticket` WRITE;
/*!40000 ALTER TABLE `ticket` DISABLE KEYS */;
INSERT INTO `ticket` VALUES (1,'Computer cannot connect to Wi-Fi','The employee\'s laptop cannot connect to the office wireless network.','RESOLVED','HIGH','NETWORK',3,2,'2026-11-05 06:49:25.304','2026-11-06 07:31:38.397',NULL),(3,'Test ticket created by technician','Temporary ticket for testing employee access restrictions.','OPEN','LOW','OTHER',2,NULL,'2026-11-10 03:05:33.701','2026-11-10 03:05:33.701',NULL),(4,'Test ticket created by technician','Temporary ticket for testing employee access restrictions.','OPEN','LOW','OTHER',2,NULL,'2026-11-10 03:06:50.707','2026-11-10 03:06:50.707',NULL),(5,'Test ticket created by technician','Temporary ticket for testing employee access restrictions.','OPEN','LOW','OTHER',2,NULL,'2026-11-10 03:06:52.335','2026-11-10 03:06:52.335',NULL),(6,'Keyboard not working','Some keyboard keys are unresponsive.','OPEN','MEDIUM','HARDWARE',3,NULL,'2026-11-19 05:31:24.470','2026-11-19 05:31:24.470',NULL),(7,'Laptop cannot connect to Wi-Fi','The laptop cannot detect the office Wi-Fi.','OPEN','HIGH','NETWORK',3,NULL,'2026-11-19 05:31:34.733','2026-11-19 05:31:34.733',NULL),(8,'Keyboard not working','Some keyboard keys are unresponsive.','OPEN','MEDIUM','HARDWARE',3,NULL,'2026-11-19 05:41:49.493','2026-11-19 05:41:49.493',NULL),(9,'Laptop cannot connect to Wi-Fi','The laptop cannot detect the office Wi-Fi.','OPEN','HIGH','NETWORK',3,NULL,'2026-11-19 05:41:55.650','2026-11-19 05:41:55.650',NULL),(10,'Asset relationship test','Testing whether a ticket can be linked to an existing asset.','OPEN','LOW','HARDWARE',3,NULL,'2026-11-24 06:52:55.008','2026-11-24 06:52:55.008',NULL),(11,'Asset relationship test','Testing whether a ticket can be linked to an existing asset.','OPEN','LOW','HARDWARE',3,NULL,'2026-11-24 06:55:06.669','2026-11-24 06:55:06.669',NULL),(12,'Asset relationship test','Testing asset linking.','OPEN','LOW','HARDWARE',3,NULL,'2026-11-24 06:57:18.972','2026-11-24 06:57:18.972',1),(13,'Asset relationship test','Testing asset linking.','OPEN','LOW','HARDWARE',3,NULL,'2026-11-24 07:15:41.994','2026-11-24 07:15:41.994',1),(14,'Testing ticket history creation','Verifying that ticket creation automatically creates a history record.','IN_PROGRESS','MEDIUM','HARDWARE',2,2,'2026-12-01 06:59:31.416','2026-12-02 08:02:56.091',NULL),(15,'Testing ticket status update','Verifying that changing a ticket status logs a new entry in the history record.','IN_PROGRESS','HIGH','SOFTWARE',3,2,'2026-12-02 08:27:40.971','2026-12-21 07:17:35.809',NULL),(16,'testing 101','sadasdasd','IN_PROGRESS','CRITICAL','HARDWARE',3,2,'2026-12-17 08:22:00.042','2026-12-21 06:56:34.707',NULL);
/*!40000 ALTER TABLE `ticket` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tickethistory`
--

DROP TABLE IF EXISTS `tickethistory`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tickethistory` (
  `id` int NOT NULL AUTO_INCREMENT,
  `action` enum('CREATED','ASSIGNED','STATUS_CHANGED') COLLATE utf8mb4_unicode_ci NOT NULL,
  `ticketId` int NOT NULL,
  `performedById` int NOT NULL,
  `previousStatus` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `newStatus` enum('OPEN','IN_PROGRESS','RESOLVED','CLOSED') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `previousAssignedToId` int DEFAULT NULL,
  `newAssignedToId` int DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `TicketHistory_ticketId_fkey` (`ticketId`),
  KEY `TicketHistory_performedById_fkey` (`performedById`),
  CONSTRAINT `TicketHistory_performedById_fkey` FOREIGN KEY (`performedById`) REFERENCES `user` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `TicketHistory_ticketId_fkey` FOREIGN KEY (`ticketId`) REFERENCES `ticket` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tickethistory`
--

LOCK TABLES `tickethistory` WRITE;
/*!40000 ALTER TABLE `tickethistory` DISABLE KEYS */;
INSERT INTO `tickethistory` VALUES (1,'CREATED',14,2,NULL,'OPEN',NULL,NULL,'2026-12-01 06:59:31.430'),(2,'ASSIGNED',14,1,NULL,NULL,NULL,2,'2026-12-01 07:28:20.789'),(3,'STATUS_CHANGED',14,2,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-02 08:02:56.117'),(4,'CREATED',15,3,NULL,'OPEN',NULL,NULL,'2026-12-02 08:27:40.981'),(9,'ASSIGNED',15,1,NULL,NULL,NULL,2,'2026-12-14 07:49:36.168'),(10,'CREATED',16,3,NULL,'OPEN',NULL,NULL,'2026-12-17 08:22:00.067'),(11,'ASSIGNED',16,1,NULL,NULL,NULL,2,'2026-12-21 06:53:15.623'),(12,'STATUS_CHANGED',16,1,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-21 06:56:34.718'),(13,'STATUS_CHANGED',15,2,'OPEN','IN_PROGRESS',NULL,NULL,'2026-12-21 07:17:35.820');
/*!40000 ALTER TABLE `tickethistory` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lastName` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('EMPLOYEE','ADMIN','IT_TECHNICIAN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'EMPLOYEE',
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'Lance','Mendoza','lancemendoza@gmail.com','$2b$12$QvqL/BzAMj5TlqIx/7i9Wel3gh/aixWVv7HBbHDI9axWw3fqVfhua','ADMIN',1,'2026-11-04 08:30:21.911','2026-11-04 08:32:21.364'),(2,'Marianne','Mendoza','marianne@gmail.com','$2b$12$RxyU.lT0u5WDD8CIMwVy3OEsi99au6IFFR0PwSd1y6EfCpVpd5IIW','IT_TECHNICIAN',1,'2026-11-05 02:28:16.566','2026-11-05 02:41:13.740'),(3,'Dexter','Pimss','dexter@gmail.com','$2b$12$76rpP.C94D3lJb.95Xnlw.9/D4k00h4gnuq2kz3QWfeZm5gpf7D7e','EMPLOYEE',1,'2026-11-05 02:35:13.388','2026-11-05 02:40:31.093'),(5,'Updated','Employee','lance@resolveit.com','$2b$10$JBwhz/LKKxTL2o6hOxAdQusLsF5dtcDnI9luPulKOVOK6iGBW5AZm','IT_TECHNICIAN',1,'2026-12-22 01:09:07.874','2026-12-22 01:22:51.672'),(6,'Test1','User1','testuser22@resolveit.com','$2b$10$p1qfO6ZVKKoswhHo82.OWOQEVgAZtVN5hQ0r0LnvPlcXS4lZh1/2y','EMPLOYEE',1,'2026-12-22 03:14:08.940','2026-12-22 03:23:33.795');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'resolveit_db'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-22 13:38:58
