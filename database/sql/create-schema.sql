-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema foodable
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema foodable
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `foodable` DEFAULT CHARACTER SET utf8 ;
USE `foodable` ;

-- -----------------------------------------------------
-- Table `foodable`.`users`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `foodable`.`users` ;

CREATE TABLE IF NOT EXISTS `foodable`.`users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(45) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `email` VARCHAR(45) NOT NULL,
  `first_name` VARCHAR(45) NOT NULL,
  `last_name` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `username_UNIQUE` (`username` ASC),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `foodable`.`grocery_lists`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `foodable`.`grocery_lists` ;

CREATE TABLE IF NOT EXISTS `foodable`.`grocery_lists` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `users_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_grocery_lists_users1_idx` (`users_id` ASC),
  CONSTRAINT `fk_grocery_lists_users1`
    FOREIGN KEY (`users_id`)
    REFERENCES `foodable`.`users` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `foodable`.`profiles`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `foodable`.`profiles` ;

CREATE TABLE IF NOT EXISTS `foodable`.`profiles` (
  `diet_type` ENUM('none', 'vegan', 'vegetarian', 'pescatarian') CHARACTER SET 'DEFAULT' NULL,
  `allergies` TEXT NULL,
  `goal` ENUM('maintain_weight', 'gain_weight', 'lose_weight') NULL,
  `users_id` INT NOT NULL,
  `id` INT NOT NULL AUTO_INCREMENT,
  INDEX `fk_profiles_users_idx` (`users_id` ASC),
  PRIMARY KEY (`id`),
  UNIQUE INDEX `users_id_UNIQUE` (`users_id` ASC),
  CONSTRAINT `fk_profiles_users`
    FOREIGN KEY (`users_id`)
    REFERENCES `foodable`.`users` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `foodable`.`foods`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `foodable`.`foods` ;

CREATE TABLE IF NOT EXISTS `foodable`.`foods` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC))
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `foodable`.`grocery_list_items`
-- -----------------------------------------------------
DROP TABLE IF EXISTS `foodable`.`grocery_list_items` ;

CREATE TABLE IF NOT EXISTS `foodable`.`grocery_list_items` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `item_name` VARCHAR(255) NOT NULL,
  `quantity` INT NULL,
  `is_checked` TINYINT NULL DEFAULT 0,
  `grocery_lists_id` INT NOT NULL,
  `foods_id` INT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_grocery_list_items_grocery_lists1_idx` (`grocery_lists_id` ASC),
  INDEX `fk_grocery_list_items_foods1_idx` (`foods_id` ASC),
  CONSTRAINT `fk_grocery_list_items_grocery_lists1`
    FOREIGN KEY (`grocery_lists_id`)
    REFERENCES `foodable`.`grocery_lists` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT `fk_grocery_list_items_foods1`
    FOREIGN KEY (`foods_id`)
    REFERENCES `foodable`.`foods` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
