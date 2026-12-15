import os
import fnmatch

# ---------- НАСТРОЙКИ ----------
FOLDERS_TO_READ = ["src", "tests"]      # какие папки читать ("" или "." — папка скрипта)
OUTPUT_FILE = "project_dump.md"
ENCODING = "utf-8"
RECURSIVE = True

# Читать только эти расширения (None — все текстовые)
EXTENSIONS = [
    ".py",
    ".js", ".jsx", ".mjs", ".cjs",
    ".ts", ".tsx", ".mts", ".cts",
    ".html", ".css", ".scss", ".sass", ".less",
    ".json", ".md", ".txt",
    ".yml", ".yaml", ".toml", ".cfg", ".ini",
]

# Игнорировать файлы/папки (по маске имени)
IGNORE_PATTERNS = [
    # Служебное
    "__pycache__", ".git", ".venv", "venv", "env",
    ".idea", ".vscode", "dist", "build",
    "*.pyc", "*.pyo", "*.log",
    # JS/TS-экосистема
    "node_modules",
    "*.min.js", "*.min.css",
    "*.lock", "package-lock.json", "yarn.lock", "pnpm-lock.yaml",
    "*.d.ts",                     # автогенерируемые декларации типов
    "next-env.d.ts",
    "vite-env.d.ts",
    ".next", ".nuxt", ".turbo",   # кэши фреймворков
    "coverage",
    # Сам выходной файл
    OUTPUT_FILE,
]

# Не включать файлы больше этого размера (байт)
MAX_FILE_SIZE = 200_000

# Нумеровать строки
ADD_LINE_NUMBERS = True
# --------------------------------


# Соответствие расширений языкам для подсветки в markdown
LANG_MAP = {
    ".py": "python",
    ".js": "javascript", ".jsx": "jsx",
    ".mjs": "javascript", ".cjs": "javascript",
    ".ts": "typescript", ".tsx": "tsx",
    ".mts": "typescript", ".cts": "typescript",
    ".html": "html",
    ".css": "css", ".scss": "scss", ".sass": "sass", ".less": "less",
    ".json": "json",
    ".md": "markdown",
    ".yml": "yaml", ".yaml": "yaml",
    ".toml": "toml", ".ini": "ini", ".cfg": "ini",
    ".sh": "bash", ".bat": "batch",
    ".sql": "sql",
    ".java": "java",
    ".c": "c", ".cpp": "cpp", ".cs": "csharp",
    ".go": "go", ".rs": "rust",
    ".php": "php", ".rb": "ruby",
}


def is_ignored(name):
    """Проверяет, попадает ли имя под маски игнорирования."""
    return any(fnmatch.fnmatch(name, pat) for pat in IGNORE_PATTERNS)


def collect_files(folders, recursive):
    """Собирает список файлов из указанных папок с учётом фильтров."""
    script_dir = os.path.dirname(os.path.abspath(__file__))
    collected = []

    for folder in folders:
        folder_path = (
            os.path.join(script_dir, folder)
            if folder not in (".", "")
            else script_dir
        )
        if not os.path.isdir(folder_path):
            print(f"[!] Папка не найдена: {folder}")
            continue

        if recursive:
            for root, dirs, files in os.walk(folder_path):
                # Пропускаем игнорируемые подпапки
                dirs[:] = [d for d in dirs if not is_ignored(d)]
                for f in files:
                    if is_ignored(f):
                        continue
                    if EXTENSIONS and not any(f.endswith(e) for e in EXTENSIONS):
                        continue
                    collected.append(os.path.join(root, f))
        else:
            for f in os.listdir(folder_path):
                fp = os.path.join(folder_path, f)
                if os.path.isfile(fp) and not is_ignored(f):
                    if EXTENSIONS and not any(f.endswith(e) for e in EXTENSIONS):
                        continue
                    collected.append(fp)

    # Убираем дубликаты (если папки пересекаются) и сортируем
    return sorted(set(collected))


def build_tree(files, script_dir):
    """Строит текстовое дерево файлов проекта для нейросети."""
    lines = ["```"]
    for fp in files:
        rel = os.path.relpath(fp, script_dir).replace("\\", "/")
        lines.append(rel)
    lines.append("```")
    return "\n".join(lines)


def read_file_content(filepath):
    """Читает файл, возвращает (содержимое, ошибка)."""
    size = os.path.getsize(filepath)
    if size > MAX_FILE_SIZE:
        return None, f"файл слишком большой ({size} байт, лимит {MAX_FILE_SIZE})"

    for enc in (ENCODING, "utf-8-sig", "cp1251", "latin-1"):
        try:
            with open(filepath, "r", encoding=enc) as f:
                return f.read(), None
        except UnicodeDecodeError:
            continue
        except Exception as e:
            return None, str(e)
    return None, "не удалось определить кодировку"


def add_numbers(text):
    """Добавляет номера строк (удобно для ссылок в диалоге с ИИ)."""
    lines = text.splitlines()
    width = len(str(len(lines))) if lines else 1
    return "\n".join(f"{i+1:>{width}} | {line}" for i, line in enumerate(lines))


def choose_folders_interactive():
    """Интерактивный выбор папок. Enter — взять все доступные."""
    script_dir = os.path.dirname(os.path.abspath(__file__))
    folders = [
        d for d in os.listdir(script_dir)
        if os.path.isdir(os.path.join(script_dir, d))
        and not is_ignored(d)
        and not d.startswith(".")
    ]
    if not folders:
        return []

    print("Доступные папки:")
    for i, d in enumerate(folders, 1):
        print(f"  {i}. {d}")
    choice = input("Номера через запятую (Enter — все): ").strip()
    if not choice:
        return folders

    selected = []
    for x in choice.split(","):
        x = x.strip()
        if x.isdigit() and 1 <= int(x) <= len(folders):
            selected.append(folders[int(x) - 1])
    return selected


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(script_dir, OUTPUT_FILE)

    # Раскомментируйте строку ниже, если хотите выбирать папки вручную при запуске
    # folders = choose_folders_interactive()
    folders = FOLDERS_TO_READ

    files = collect_files(folders, RECURSIVE)

    if not files:
        print("[!] Не найдено ни одного файла для записи.")
        return

    with open(output_path, "w", encoding=ENCODING) as out:
        # Шапка
        out.write("# Дамп проекта для анализа\n\n")
        out.write(f"Всего файлов: {len(files)}\n")
        out.write(f"Прочитанные папки: {', '.join(folders)}\n\n")

        # Дерево файлов — нейросети это очень помогает
        out.write("## Структура проекта\n\n")
        out.write(build_tree(files, script_dir))
        out.write("\n\n---\n\n")

        # Содержимое файлов
        out.write("## Файлы\n\n")
        for fp in files:
            rel = os.path.relpath(fp, script_dir).replace("\\", "/")
            ext = os.path.splitext(fp)[1].lower()
            lang = LANG_MAP.get(ext, "")

            print(f"[OK] {rel}")
            out.write(f"### `{rel}`\n\n")

            content, error = read_file_content(fp)
            if error:
                out.write(f"*Не удалось прочитать: {error}*\n\n")
                continue

            if ADD_LINE_NUMBERS:
                content = add_numbers(content)

            out.write(f"```{lang}\n")
            out.write(content)
            if not content.endswith("\n"):
                out.write("\n")
            out.write("```\n\n")

    print(f"\nГотово! Файл для нейросети: {output_path}")
    print(f"Размер: {os.path.getsize(output_path) / 1024:.1f} КБ")


if __name__ == "__main__":
    main()