DROP TABLE IF EXISTS movies;

CREATE TABLE movies (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    rating NUMERIC(3,1) CHECK (rating BETWEEN 0 AND 10),
    file_path TEXT NOT NULL,
    mime_type TEXT DEFAULT 'video/mp4'
);

-- пример данных (пути ОТНОСИТЕЛЬНО /media)
INSERT INTO movies (title, rating, file_path, mime_type) VALUES
('Lesson 3', 8.5, 'lesson_2.mp4', 'video/mp4'),
('Lesson 1', 8.5, 'lesson_2.mp4', 'video/mp4'),
('Lesson 2', 9.2, 'как добавлять новые пути на сайте.mkv', 'video/mkv'),
('Lesson 5', 8.0, 'переход по ссылке.mkv', 'video/mkv');