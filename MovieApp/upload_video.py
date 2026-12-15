
import psycopg2
import os

DB_CONFIG = {
    "host": "localhost",
    "port": 5432,
    "dbname": "movies_db",
    "user": "postgres",
    "password": "12345"
}

VIDEO_PATH = r"C:\Users\User\PycharmProjects\PythonProject\videos\lesson_2.mp4"

TITLE = "Lesson 100"
RATING = 8.5
MIME = "video/mp4"


def upload_video(file_path, title, rating, mime):
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Файл не найден: {file_path}")

    with open(file_path, "rb") as file:
        video = file.read()

    conn = psycopg2.connect(**DB_CONFIG)

    try:
        cur = conn.cursor()

        cur.execute(
            """
            INSERT INTO movies (title, rating, video_data, mime_type)
            VALUES (%s, %s, %s, %s)
            RETURNING id
            """,
            (title, rating, psycopg2.Binary(video), mime)
        )

        movie_id = cur.fetchone()[0]

        conn.commit()

        print(f"Видео успешно загружено! ID: {movie_id}")
        print(f"Размер: {len(video) / 1024 / 1024:.2f} MB")

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()


if __name__ == "__main__":
    upload_video(VIDEO_PATH, TITLE, RATING, MIME)
