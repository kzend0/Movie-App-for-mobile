import os
import re
from pathlib import Path

import psycopg2
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

app = FastAPI()

# --- CORS: чтобы сайт (другая вкладка/домен) мог обращаться к серверу ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # в проде: ["https://your-site.com"]
    allow_methods=["*"],
    allow_headers=["*"],
    # важно для <video>: браузер должен видеть эти заголовки
    expose_headers=["Content-Range", "Content-Length", "Accept-Ranges"],
)

DB = {
    "host":     os.environ.get("DB_HOST", "db"),
    "dbname":   os.environ.get("DB_NAME", "expo_ios"),
    "user":     os.environ.get("DB_USER", "postgres"),
    "password": os.environ.get("DB_PASSWORD", "Misha030319052014"),
}

MEDIA_ROOT = Path(os.environ.get("MEDIA_ROOT", "/media")).resolve()


def get_movie(movie_id: int):
    conn = psycopg2.connect(**DB)
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT title, file_path, mime_type FROM movies WHERE id = %s",
                (movie_id,),
            )
            return cur.fetchone()
    finally:
        conn.close()


def resolve_path(file_path: str) -> Path:
    path = (MEDIA_ROOT / file_path).resolve()
    if not str(path).startswith(str(MEDIA_ROOT) + os.sep) or not path.is_file():
        raise HTTPException(404, "File not found")
    return path


@app.get("/movies/{movie_id}/stream")
def stream_video(movie_id: int, request: Request):
    row = get_movie(movie_id)
    if not row:
        raise HTTPException(404, "Movie not found")

    title, file_path, mime = row
    if not file_path:
        raise HTTPException(404, "No file for this movie")

    path = resolve_path(file_path)
    size = path.stat().st_size
    if size <= 0:
        raise HTTPException(500, "Invalid file size")

    start, end = 0, size - 1
    status = 200

    range_header = request.headers.get("range")
    if range_header:
        match = re.fullmatch(r"bytes=(\d*)-(\d*)", range_header.strip())
        if not match or (not match.group(1) and not match.group(2)):
            raise HTTPException(
                416, "Invalid Range",
                headers={"Content-Range": f"bytes */{size}"},
            )

        first, last = match.groups()
        if not first:
            suffix_length = int(last)
            if suffix_length <= 0:
                raise HTTPException(
                    416, "Invalid Range",
                    headers={"Content-Range": f"bytes */{size}"},
                )
            start = max(0, size - suffix_length)
        else:
            start = int(first)
            end = int(last) if last else size - 1

        if start >= size or end < start:
            raise HTTPException(
                416, "Range Not Satisfiable",
                headers={"Content-Range": f"bytes */{size}"},
            )
        end = min(end, size - 1)
        status = 206

    length = end - start + 1

    headers = {
        "Accept-Ranges": "bytes",
        "Content-Length": str(length),
        "Content-Type": mime or "video/mp4",
        "Content-Disposition": "inline",
    }
    if status == 206:
        headers["Content-Range"] = f"bytes {start}-{end}/{size}"

    def iter_file():
        with path.open("rb") as f:
            f.seek(start)
            remaining = length
            chunk_size = 256 * 1024
            while remaining > 0:
                data = f.read(min(chunk_size, remaining))
                if not data:
                    break
                remaining -= len(data)
                yield data

    return StreamingResponse(
        iter_file(),
        status_code=status,
        headers=headers,
        media_type=mime or "video/mp4",
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)