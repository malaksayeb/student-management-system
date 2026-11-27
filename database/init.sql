CREATE DATABASE IF NOT EXISTS student_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_db;

CREATE TABLE IF NOT EXISTS student (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO student (name, email, department, phone) VALUES
('Malek Ben Ali', 'malek.benali@univ.tn', 'Informatique', '2212345678'),
('Sarra Trabelsi', 'sarra.trabelsi@univ.tn', 'Génie Logiciel', '5512345678'),
('Youssef Gharbi', 'youssef.gharbi@univ.tn', 'Réseaux et Télécoms', '9812345678'),
('Amira Jaziri', 'amira.jaziri@univ.tn', 'Intelligence Artificielle', '2412345678'),
('Mehdi Mansour', 'mehdi.mansour@univ.tn', 'Informatique', '5012345678'),
('Inès Hammami', 'ines.hammami@univ.tn', 'Data Science', '9212345678'),
('Rami Khelifi', 'rami.khelifi@univ.tn', 'Cybersécurité', '2712345678'),
('Nour Mejri', 'nour.mejri@univ.tn', 'Génie Logiciel', '5312345678'),
('Oussama Dridi', 'oussama.dridi@univ.tn', 'Systèmes Embarqués', '9412345678'),
('Salma Ayari', 'salma.ayari@univ.tn', 'Data Science', '2912345678');