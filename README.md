# Лабораторна робота №1: AI-агент для розробки та CI/CD

- **Студент:** Николишин Остап Андрійович
- **Група:** КІ-407
- **Варіант:** 15 (за циклічною нумерацією таблиці відповідає варіанту 3)
- **Стек:** JavaScript, npm scripts, Jest

## Опис
AI-агент `build-engineer` для GitHub Copilot генерує кросплатформний застосунок Hello World, юніт-тести, скрипти складання виконуваного файлу та GitHub Actions для Windows, Linux і macOS.

## Вимоги
Git, Node.js 26 або новіший, VS Code з GitHub Copilot.

## Запуск агента
1. Відкрити репозиторій у VS Code.
2. У Copilot Chat вибрати локальну сесію та режим агента.
3. Відкрити `.github/prompts/init.prompt.md` і натиснути **Run Prompt** (кнопка ▷ у заголовку редактора) або написати в чаті:

```
Виконай інструкції з файлу #file:.github/prompts/init.prompt.md
```

Не вводити `/init`: ця назва зайнята вбудованою командою VS Code.

## Складання і запуск проєкту (після роботи агента)
Windows:

```bat
ci.bat
build\hello.exe
```

Linux / macOS:

```bash
bash ci.sh
./build/hello
```

## Документація
- [Архітектура](docs/architecture.md)
- [Інструкція користування](docs/usage.md)
- [Журнал взаємодії з AI](docs/ai-log.md)
