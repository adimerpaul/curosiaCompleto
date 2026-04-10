CREATE DATABASE IF NOT EXISTS `geo`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `geo`;

DROP TABLE IF EXISTS `route_points`;
DROP TABLE IF EXISTS `carnival_groups`;

CREATE TABLE `carnival_groups` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `founded_year` INT NULL,
  `category` VARCHAR(100) NOT NULL,
  `description` TEXT NULL,
  `icon_key` VARCHAR(100) NOT NULL,
  `current_lat` DECIMAL(10,7) NOT NULL,
  `current_lng` DECIMAL(10,7) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `route_points` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `lat` DECIMAL(10,7) NOT NULL,
  `lng` DECIMAL(10,7) NOT NULL,
  `sort_order` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `route_points` (`name`, `lat`, `lng`, `sort_order`) VALUES
('Punto de partida', -17.9644500, -67.1061500, 1),
('Av. 6 de Agosto', -17.9635500, -67.1086500, 2),
('Mercado Narciso Campero', -17.9634500, -67.1118000, 3),
('Plaza 10 de Febrero', -17.9598000, -67.1117000, 4),
('Washington', -17.9566000, -67.1117500, 5),
('Camacho', -17.9539500, -67.1117000, 6),
('Santuario del Socavon', -17.9522000, -67.1097000, 7);

INSERT INTO `carnival_groups`
(`name`, `founded_year`, `category`, `description`, `icon_key`, `current_lat`, `current_lng`) VALUES
('Gran Tradicional Autentica Diablada Oruro 1904', 1904, 'Diablada', 'Gran Tradicional Autentica Diablada Oruro 1904. Categoria: Diablada. Fundado en 1904.', 'diablada', -17.9644500, -67.1061500),
('Fraternidad Artistica y Cultural "La Diablada"', 1944, 'Diablada', 'Fraternidad Artistica y Cultural "La Diablada". Categoria: Diablada. Fundado en 1944.', 'diablada', -17.9646300, -67.1060100),
('Conjunto Tradicional Folklorico "Diablada Oruro"', 1944, 'Diablada', 'Conjunto Tradicional Folklorico "Diablada Oruro". Categoria: Diablada. Fundado en 1944.', 'diablada', -17.9648100, -67.1058700),
('Diablada "Ferroviaria de Oruro"', 1956, 'Diablada', 'Diablada "Ferroviaria de Oruro". Categoria: Diablada. Fundado en 1956.', 'diablada', -17.9649900, -67.1057300),
('Diablada Artistica "Urus"', 1960, 'Diablada', 'Diablada Artistica "Urus". Categoria: Diablada. Fundado en 1960.', 'diablada', -17.9651700, -67.1061500),
('Conjunto Tradicional Llamerada "Zona Norte"', 1921, 'Llamerada', 'Conjunto Tradicional Llamerada "Zona Norte". Categoria: Llamerada. Fundado en 1921.', 'llamerada', -17.9653500, -67.1060100),
('Fraternidad Cultural Reyes Morenos "COMIBOL"', 1978, 'Morenada', 'Fraternidad Cultural Reyes Morenos "COMIBOL". Categoria: Morenada. Fundado en 1978.', 'morenada', -17.9655300, -67.1058700),
('Conjunto Folclorico Morenada "Zona Norte"', 1913, 'Morenada', 'Conjunto Folclorico Morenada "Zona Norte". Categoria: Morenada. Fundado en 1913.', 'morenada', -17.9657100, -67.1057300),
('Fraternidad Morenada "Central" Oruro', 1924, 'Morenada', 'Fraternidad Morenada "Central" Oruro. Categoria: Morenada. Fundado en 1924.', 'morenada', -17.9658900, -67.1061500),
('Conjunto Morenada "Mejillones"', 1977, 'Morenada', 'Conjunto Morenada "Mejillones". Categoria: Morenada. Fundado en 1977.', 'morenada', -17.9660700, -67.1060100),
('Morenada Metalurgica "ENAF"', 1980, 'Morenada', 'Morenada Metalurgica "ENAF". Categoria: Morenada. Fundado en 1980.', 'morenada', -17.9662500, -67.1058700),
('Conjunto Universitario "SURI" U.T.O.', 1986, 'Suri Sicuri', 'Conjunto Universitario "SURI" U.T.O.. Categoria: Suri Sicuri. Fundado en 1986.', 'suri-sicuri', -17.9664300, -67.1057300),
('Zamponeros "Kory Majthas"', 1968, 'Zamponeros', 'Zamponeros "Kory Majthas". Categoria: Zamponeros. Fundado en 1968.', 'zamponeros', -17.9666100, -67.1061500),
('Centro Tradicional Folclorico Cultural "Negritos del Pagador"', 1956, 'Negritos', 'Centro Tradicional Folclorico Cultural "Negritos del Pagador". Categoria: Negritos. Fundado en 1956.', 'negritos', -17.9667900, -67.1060100),
('Caporales Infantil "Ignacio Leon"', 1977, 'Caporales', 'Caporales Infantil "Ignacio Leon". Categoria: Caporales. Fundado en 1977.', 'caporales', -17.9669700, -67.1058700),
('Fraternidad "Caporales Centralistas"', 1975, 'Caporales', 'Fraternidad "Caporales Centralistas". Categoria: Caporales. Fundado en 1975.', 'caporales', -17.9671500, -67.1057300),
('Fraternidad Artistica de Zamponeros "Hijos del Pagador"', 1954, 'Zamponeros', 'Fraternidad Artistica de Zamponeros "Hijos del Pagador". Categoria: Zamponeros. Fundado en 1954.', 'zamponeros', -17.9673300, -67.1061500),
('Fraternidad "Hijos del Sol"', 1906, 'Incas', 'Fraternidad "Hijos del Sol". Categoria: Incas. Fundado en 1906.', 'incas', -17.9675100, -67.1060100),
('Conjunto "Khantus Sartanani"', 1985, 'Khantus', 'Conjunto "Khantus Sartanani". Categoria: Khantus. Fundado en 1985.', 'khantus', -17.9676900, -67.1058700),
('Centro Cultural Autoctono "Sartanani Wasuru Qananpi"', 1985, 'Autoctono', 'Centro Cultural Autoctono "Sartanani Wasuru Qananpi". Categoria: Autoctono. Fundado en 1985.', 'autoctono', -17.9678700, -67.1057300),
('Tarqueada "Jatun Jallpa"', 1983, 'Tarqueada', 'Tarqueada "Jatun Jallpa". Categoria: Tarqueada. Fundado en 1983.', 'tarqueada', -17.9680500, -67.1061500),
('Gran Tradicional Autentica "Diablada Oruro"', 1944, 'Diablada', 'Gran Tradicional Autentica "Diablada Oruro". Categoria: Diablada. Fundado en 1944.', 'diablada', -17.9682300, -67.1060100),
('Conjunto Artistico Tobas "Uru Uru"', 1976, 'Tobas', 'Conjunto Artistico Tobas "Uru Uru". Categoria: Tobas. Fundado en 1976.', 'tobas', -17.9684100, -67.1058700),
('Gran Conjunto Tradicional "Tobas Zona Sud"', 1917, 'Tobas', 'Gran Conjunto Tradicional "Tobas Zona Sud". Categoria: Tobas. Fundado en 1917.', 'tobas', -17.9685900, -67.1057300),
('Conjunto Folclorico y Cultural "Phujllay de Oruro"', 1982, 'Phujllay', 'Conjunto Folclorico y Cultural "Phujllay de Oruro". Categoria: Phujllay. Fundado en 1982.', 'phujllay', -17.9687700, -67.1061500),
('Fraternidad Folclorica "Cullaguada Oruro"', 1968, 'Cullaguada', 'Fraternidad Folclorica "Cullaguada Oruro". Categoria: Cullaguada. Fundado en 1968.', 'cullaguada', -17.9689500, -67.1060100),
('Centro Cultural "Rikjchary Llajta"', 1983, 'Cultural', 'Centro Cultural "Rikjchary Llajta". Categoria: Cultural. Fundado en 1983.', 'cultural', -17.9691300, -67.1058700),
('Conjunto Folclorico "Incas Kollasuyo"', 1978, 'Incas', 'Conjunto Folclorico "Incas Kollasuyo". Categoria: Incas. Fundado en 1978.', 'incas', -17.9693100, -67.1057300),
('Grupo de Danza Estilizada Moderna "Suri Sicuri"', 1974, 'Suri Sicuri', 'Grupo de Danza Estilizada Moderna "Suri Sicuri". Categoria: Suri Sicuri. Fundado en 1974.', 'suri-sicuri', -17.9694900, -67.1061500),
('Fraternidad "Hijos del Sol los Incas"', 1906, 'Incas', 'Fraternidad "Hijos del Sol los Incas". Categoria: Incas. Fundado en 1906.', 'incas', -17.9696700, -67.1060100),
('Conjunto Negritos "Unidos de la Saya"', 1957, 'Saya', 'Conjunto Negritos "Unidos de la Saya". Categoria: Saya. Fundado en 1957.', 'saya', -17.9698500, -67.1058700),
('Conjunto Folclorico "Llamerada Socavon"', 1968, 'Llamerada', 'Conjunto Folclorico "Llamerada Socavon". Categoria: Llamerada. Fundado en 1968.', 'llamerada', -17.9700300, -67.1057300),
('Conjunto Folclorico "Ahuatiris"', 1971, 'Ahuatiris', 'Conjunto Folclorico "Ahuatiris". Categoria: Ahuatiris. Fundado en 1971.', 'ahuatiris', -17.9702100, -67.1061500),
('Conjunto "Cullaguada Quirquincho"', 1972, 'Cullaguada', 'Conjunto "Cullaguada Quirquincho". Categoria: Cullaguada. Fundado en 1972.', 'cullaguada', -17.9703900, -67.1060100),
('Conjunto Folclorico "Antawara"', 1974, 'Antawara', 'Conjunto Folclorico "Antawara". Categoria: Antawara. Fundado en 1974.', 'antawara', -17.9705700, -67.1058700),
('Conjunto Folclorico "Sambos Caporales"', 1976, 'Caporales', 'Conjunto Folclorico "Sambos Caporales". Categoria: Caporales. Fundado en 1976.', 'caporales', -17.9707500, -67.1057300),
('Caporales Reyes de la Tuntuna "ENAF"', NULL, 'Caporales', 'Caporales Reyes de la Tuntuna "ENAF". Categoria: Caporales. Anio de fundacion no registrado.', 'caporales', -17.9709300, -67.1061500),
('Reyes Morenos "Ferrari Ghezzi"', NULL, 'Morenada', 'Reyes Morenos "Ferrari Ghezzi". Categoria: Morenada. Anio de fundacion no registrado.', 'morenada', -17.9711100, -67.1060100),
('Conjunto Caporales "San Simon"', 1978, 'Caporales', 'Conjunto Caporales "San Simon". Categoria: Caporales. Fundado en 1978.', 'caporales', -17.9712900, -67.1058700),
('Conjunto Autoctono "Wititis"', 1980, 'Autoctono', 'Conjunto Autoctono "Wititis". Categoria: Autoctono. Fundado en 1980.', 'autoctono', -17.9714700, -67.1057300),
('Fraternidad "Kallawayas Bolivia"', 1980, 'Kallawayas', 'Fraternidad "Kallawayas Bolivia". Categoria: Kallawayas. Fundado en 1980.', 'kallawayas', -17.9716500, -67.1061500),
('Conjunto Tinkus "Los Jairas de Oruro"', 1981, 'Tinkus', 'Conjunto Tinkus "Los Jairas de Oruro". Categoria: Tinkus. Fundado en 1981.', 'tinkus', -17.9718300, -67.1060100),
('Conjunto Folclorico Tinkus "Los Tolkas"', 1981, 'Tinkus', 'Conjunto Folclorico Tinkus "Los Tolkas". Categoria: Tinkus. Fundado en 1981.', 'tinkus', -17.9720100, -67.1058700),
('Conjunto Folclorico "Doctorcitos Itos"', 1981, 'Doctorcitos', 'Conjunto Folclorico "Doctorcitos Itos". Categoria: Doctorcitos. Fundado en 1981.', 'doctorcitos', -17.9721900, -67.1057300),
('Conjunto Folclorico "Pujllay Oruro"', 1982, 'Phujllay', 'Conjunto Folclorico "Pujllay Oruro". Categoria: Phujllay. Fundado en 1982.', 'phujllay', -17.9723700, -67.1061500),
('Conjunto Tinkus "Huajchas"', 1982, 'Tinkus', 'Conjunto Tinkus "Huajchas". Categoria: Tinkus. Fundado en 1982.', 'tinkus', -17.9725500, -67.1060100),
('Conjunto "Potolos Chayanta Jhilancos"', 1983, 'Potolos', 'Conjunto "Potolos Chayanta Jhilancos". Categoria: Potolos. Fundado en 1983.', 'potolos', -17.9727300, -67.1058700),
('Fraternidad de Danza Estilizada Moderna "Inti Llajta"', 1986, 'Estilizada', 'Fraternidad de Danza Estilizada Moderna "Inti Llajta". Categoria: Estilizada. Fundado en 1986.', 'estilizada', -17.9729100, -67.1057300),
('Fraternidad Caporales "C.B.N."', 1990, 'Caporales', 'Fraternidad Caporales "C.B.N.". Categoria: Caporales. Fundado en 1990.', 'caporales', -17.9730900, -67.1061500),
('Fraternidad Caporales Modernos "San Jose"', NULL, 'Caporales', 'Fraternidad Caporales Modernos "San Jose". Categoria: Caporales. Anio de fundacion no registrado.', 'caporales', -17.9732700, -67.1060100);
