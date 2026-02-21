-- MySQL dump 10.13  Distrib 8.0.45, for Linux (x86_64)
--
-- Host: 127.0.0.1    Database: rangla_charkha
-- ------------------------------------------------------
-- Server version	8.0.45-0ubuntu0.24.04.1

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
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
INSERT INTO `cache` VALUES ('rangla-charkha-cache-livewire-rate-limiter:16d36dff9abd246c67dfac3e63b993a169af77e6','i:1;',1771630217),('rangla-charkha-cache-livewire-rate-limiter:16d36dff9abd246c67dfac3e63b993a169af77e6:timer','i:1771630217;',1771630217);
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` int NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `sort_order` int NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `categories_slug_unique` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Dupattas','dupattas','Elegant dupattas for every occasion','https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600',1,1,'2026-02-20 18:42:15','2026-02-20 19:17:51'),(2,'Kurtas','kurtas','Comfortable and stylish kurtas','https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',1,2,'2026-02-20 18:42:15','2026-02-20 19:17:51'),(3,'Shalwar Kameez','shalwar-kameez','Traditional and modern sets','https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600',1,3,'2026-02-20 18:42:15','2026-02-20 19:17:51'),(4,'Accessories','accessories','Bags, jewellery and more','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600',1,4,'2026-02-20 18:42:15','2026-02-20 19:17:51');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `hero_slides`
--

DROP TABLE IF EXISTS `hero_slides`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hero_slides` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `subtitle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `button_text` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Shop Now',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_id` bigint unsigned DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `tag` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `hero_slides_product_id_foreign` (`product_id`),
  CONSTRAINT `hero_slides_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `hero_slides`
--

LOCK TABLES `hero_slides` WRITE;
/*!40000 ALTER TABLE `hero_slides` DISABLE KEYS */;
/*!40000 ALTER TABLE `hero_slides` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` tinyint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(4,'2026_02_20_220305_create_categories_table',1),(5,'2026_02_20_220307_create_products_table',1),(6,'2026_02_20_220308_create_orders_table',1),(7,'2026_02_20_220309_create_order_items_table',1),(8,'2026_02_20_220310_create_wishlist_items_table',1),(9,'2026_02_20_220407_create_hero_slides_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `product_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `product_image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `quantity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `size` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `color` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `order_items_order_id_foreign` (`order_id`),
  KEY `order_items_product_id_foreign` (`product_id`),
  CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,1,'Chaay Ki Chuski Dupatta','https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600',3,1999.00,NULL,NULL,'2026-02-20 18:43:25','2026-02-20 18:43:25');
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `order_number` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `city` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `postal_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `country` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Pakistan',
  `subtotal` decimal(10,2) NOT NULL,
  `shipping` decimal(10,2) NOT NULL DEFAULT '0.00',
  `total` decimal(10,2) NOT NULL,
  `payment_method` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'cod',
  `payment_status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `tracking_number` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tracking_events` json DEFAULT NULL,
  `stripe_payment_intent_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `orders_order_number_unique` (`order_number`),
  KEY `orders_user_id_foreign` (`user_id`),
  CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,'RC260220DEEF001',1,'rakeezasattar43@gmail.com','Rakeeza sattar','09253831029','Street1\nXlmdutyv','Rahim yar khan',NULL,NULL,'Pakistan',5997.00,200.00,6197.00,'cod','paid','pending',NULL,NULL,NULL,'2026-02-20 18:43:25','2026-02-20 18:43:57');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `category_id` bigint unsigned DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gallery` json DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `sale_price` decimal(10,2) DEFAULT NULL,
  `stock` int NOT NULL DEFAULT '0',
  `sku` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_featured` tinyint(1) NOT NULL DEFAULT '0',
  `size` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `color` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `products_slug_unique` (`slug`),
  UNIQUE KEY `products_sku_unique` (`sku`),
  KEY `products_category_id_foreign` (`category_id`),
  CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,1,'Chaay Ki Chuski Dupatta','chaay-ki-chuski-dupatta','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600',NULL,2499.00,1999.00,41,'RC-E2S4EY',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(2,1,'Ghar Ki Murgi Silk Scarf','ghar-ki-murgi-silk-scarf','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600',NULL,1899.00,NULL,48,'RC-W9YSFL',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(3,2,'Biryani Wali Kurti','biryani-wali-kurti','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',NULL,3499.00,2999.00,32,'RC-9SA7T7',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(4,3,'Chai Pe Charcha Outfit','chai-pe-charcha-outfit','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600',NULL,4599.00,NULL,37,'RC-5900OY',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(5,1,'Pakora Party Pashmina','pakora-party-pashmina','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600',NULL,2799.00,2299.00,30,'RC-AP5FCR',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(6,2,'Drama Queen Kameez','drama-queen-kameez','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600',NULL,3999.00,NULL,16,'RC-H6OHW1',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(7,3,'Sunday Bazaar Special','sunday-bazaar-special','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1583496661160-fb5886a0509b?w=600',NULL,1999.00,1499.00,10,'RC-IEPYQV',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(8,4,'Selfie Queen Clutch','selfie-queen-clutch','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600',NULL,1299.00,NULL,29,'RC-433ARL',1,1,NULL,NULL,'2026-02-20 18:42:15','2026-02-20 18:42:16'),(9,3,'Aunty Approved Suit','aunty-approved-suit','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',NULL,5299.00,NULL,12,'RC-VXMPWD',1,1,NULL,NULL,'2026-02-20 18:42:16','2026-02-20 18:42:16'),(10,2,'Butter Chicken Evening Wear','butter-chicken-evening-wear','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',NULL,4299.00,3699.00,31,'RC-WN26P2',1,1,NULL,NULL,'2026-02-20 18:42:16','2026-02-20 18:42:16'),(11,1,'Gol Gappay Green Stole','gol-gappay-green-stole','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600',NULL,899.00,NULL,20,'RC-FBNMYG',1,1,NULL,NULL,'2026-02-20 18:42:16','2026-02-20 18:42:16'),(12,4,'Touching Mom Heart Earrings','touching-mom-heart-earrings','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600',NULL,599.00,NULL,33,'RC-T1DLSU',1,1,NULL,NULL,'2026-02-20 18:42:16','2026-02-20 18:42:16'),(13,1,'Emerald Silk Dupatta','emerald-silk-dupatta','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600',NULL,2499.00,1999.00,27,'RC-WJZXM7',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(14,1,'Ivory Pashmina Stole','ivory-pashmina-stole','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600',NULL,1899.00,NULL,30,'RC-EUUGDV',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(15,2,'Rose Gold Anarkali Kurti','rose-gold-anarkali-kurti','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',NULL,3499.00,2999.00,47,'RC-AAYBRI',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(16,3,'Midnight Blue Shalwar Kameez','midnight-blue-shalwar-kameez','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=600',NULL,4599.00,NULL,30,'RC-AASOI0',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(17,1,'Saffron Chiffon Dupatta','saffron-chiffon-dupatta','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600',NULL,2799.00,2299.00,13,'RC-30QDZE',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(18,2,'Jade Green Straight Kurti','jade-green-straight-kurti','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600',NULL,3999.00,NULL,47,'RC-AXOQHA',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(19,3,'Burgundy Embroidered Suit','burgundy-embroidered-suit','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1583496661160-fb5886a0509b?w=600',NULL,1999.00,1499.00,43,'RC-NOP3XV',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(20,4,'Gold Clasp Clutch Bag','gold-clasp-clutch-bag','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600',NULL,1299.00,NULL,38,'RC-KLOVLD',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(21,3,'Pearl White Formal Suit','pearl-white-formal-suit','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600',NULL,5299.00,NULL,29,'RC-5RD7W6',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(22,2,'Teal Silk Evening Kurti','teal-silk-evening-kurti','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',NULL,4299.00,3699.00,50,'RC-5S1OUK',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(23,1,'Coral Organza Stole','coral-organza-stole','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600',NULL,899.00,NULL,15,'RC-RT8SLS',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51'),(24,4,'Silver Drop Earrings','silver-drop-earrings','Handcrafted with love. Perfect for the woman who knows style.','https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600',NULL,599.00,NULL,49,'RC-HQVJQR',1,1,NULL,NULL,'2026-02-20 19:17:51','2026-02-20 19:17:51');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
INSERT INTO `sessions` VALUES ('eT7PULjxC88dZuX2raVfL5F3pnMe4cSFsllPyUNa',1,'127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36','YTo0OntzOjY6Il90b2tlbiI7czo0MDoiUlVQcWd5cFl0Mk5iSUpZU1Q3TjFnYktuNjk4ZzRHck9haWNoNTlhcCI7czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTtzOjk6Il9wcmV2aW91cyI7YToyOntzOjM6InVybCI7czoyMToiaHR0cDovLzEyNy4wLjAuMTo4MDAwIjtzOjU6InJvdXRlIjtzOjQ6ImhvbWUiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19',1771693421),('fQwHuckkKAa1Nuu3oBy6BETG3SeAfobvj1RBYSMf',1,'127.0.0.1','Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Safari/537.36','YTo1OntzOjY6Il90b2tlbiI7czo0MDoieUtKT2kyb0laRVRWbVZ2djg1OEdVOU5FNlhWQkJhczVFQWlDUXlvWSI7czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTtzOjk6Il9wcmV2aW91cyI7YToyOntzOjM6InVybCI7czoxODk6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9jaGVja291dD9wYXltZW50X2ludGVudD1waV8zVDNIN0lHZTlDeU5mSUJVMXR5T2gzSncmcGF5bWVudF9pbnRlbnRfY2xpZW50X3NlY3JldD1waV8zVDNIN0lHZTlDeU5mSUJVMXR5T2gzSndfc2VjcmV0X0RlZW1lUmhrQzBZSE0zUmxlQUI3RGpRTHImcmVkaXJlY3Rfc3RhdHVzPXN1Y2NlZWRlZCI7czo1OiJyb3V0ZSI7czoxNDoiY2hlY2tvdXQuaW5kZXgiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjQ6ImNhcnQiO2E6MTp7czo2OiIxNV94X3giO2E6NDp7czoxMDoicHJvZHVjdF9pZCI7aToxNTtzOjg6InF1YW50aXR5IjtpOjE7czo0OiJzaXplIjtOO3M6NToiY29sb3IiO047fX19',1771684056);
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `is_admin` tinyint(1) NOT NULL DEFAULT '0',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin','admin@ranglacharkha.com','2026-02-20 17:33:32','$2y$12$WbAuLRpduTzq4YX8TK1Ace0X2k5gf8VjR5LGjTZWOnI8dcerCfccS',NULL,NULL,1,'O2D0vBG105','2026-02-20 17:33:33','2026-02-20 17:33:33'),(2,'Rakeeza sattar','rakeezasattar53@gmail.com',NULL,'$2y$12$/YqZAXe/mvNqTuuD243KYeaNjKXODdkxhXL9eEc65fMRJ/lc0le3m',NULL,NULL,0,NULL,'2026-02-21 02:28:50','2026-02-21 02:28:50');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wishlist_items`
--

DROP TABLE IF EXISTS `wishlist_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wishlist_items` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `product_id` bigint unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `wishlist_items_user_id_product_id_unique` (`user_id`,`product_id`),
  KEY `wishlist_items_product_id_foreign` (`product_id`),
  CONSTRAINT `wishlist_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  CONSTRAINT `wishlist_items_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wishlist_items`
--

LOCK TABLES `wishlist_items` WRITE;
/*!40000 ALTER TABLE `wishlist_items` DISABLE KEYS */;
INSERT INTO `wishlist_items` VALUES (1,1,2,'2026-02-20 19:14:16','2026-02-20 19:14:16');
/*!40000 ALTER TABLE `wishlist_items` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-21 23:21:25
