# Інструкція

## 1. Підготовка
Встановити Git, Node.js 26+ (`node --version`), VS Code та розширення GitHub Copilot.

## 2. Гілка develop (лише агент та інструкції)
Створити на GitHub порожній репозиторій, розпакувати набір файлів і виконати в його папці:

```bash
git init
git checkout -b master
git add README.md .gitignore .gitattributes
git commit -m "chore: initial repository files"
git checkout -b develop
git add .github/agents
git commit -m "feat: add build-engineer agent"
git add .github/skills .github/prompts docs
git commit -m "feat: add skills, commands and docs"
git remote add origin <URL репозиторію>
git push -u origin master develop
git checkout -b feature/lab1-hello
```

## 3. Запуск агента
У VS Code відкрити Copilot Chat, створити **новий чат**, вибрати локальну сесію, агента `build-engineer`, модель Auto. Далі відкрити `.github/prompts/init.prompt.md` і натиснути **Run Prompt** (▷ у заголовку редактора) або написати в чаті:

```
Виконай інструкції з файлу #file:.github/prompts/init.prompt.md
```

**Не вводити `/init`**: це вбудована команда VS Code, яка створює `.github/copilot-instructions.md`.

Підтверджувати лише зрозумілі команди в терміналі.

### Як не витратити ліміт Copilot Free
- Один запуск оркестратора в новому чаті, без додаткових запитань у ньому.
- Не додавати в контекст `docs/`, `node_modules/`, `build/`.
- Локальні перевірки з розділу 4 виконувати в терміналі самостійно: це не витрачає ліміт.
- Якщо ліміт або сесія обірвалися, запускати не все спочатку, а наступну команду: `/create-project`, `/create-build`, `/create-actions`, `/check`.
- Якщо сталася помилка, у тому ж чаті дати коротко лише її текст.

## 4. Локальна перевірка
Windows (термінал Command Prompt): `ci.bat`, потім `build\hello.exe`. У PowerShell: `cmd /c ci.bat`, потім `.\build\hello.exe`.
Linux / macOS: `bash ci.sh`, потім `./build/hello`.

```bash
git status --short
git ls-files
```

У списку не має бути `build/` та `node_modules/`.

## 5. Коміти, push і pull request

```bash
git add package.json package-lock.json src tests scripts .gitignore
git commit -m "feat: add hello project, build and tests"
git add ci.sh ci.bat .github/workflows
git commit -m "ci: add build scripts and workflow"
git push -u origin feature/lab1-hello
```

На GitHub створити pull request `feature/lab1-hello` → `develop` з назвою `lab1/finish`. В описі дати посилання на `docs/ai-log.md`, `docs/architecture.md`, успішний запуск Actions і результати локальної перевірки.

PR не об'єднувати до перевірки викладачем: до того `develop` містить лише агента.

## 6. Демонстрація зламаної перевірки
1. У `tests/hello.test.js` тимчасово замінити очікуване `5` на `6`.
2. Запустити `/check`: очікується `check: FAIL`. Якщо Copilot пропонує виправити, відмовитися.
3. Повернути файл: `git restore tests/hello.test.js`.

## 7. Повторний запуск
Повторний запуск оркестратора має дати `SKIP` для коректних файлів. Перевірити: `git status --short`.

## 8. Докази для звіту
- [ ] Профіль GitHub та сторінка плану Copilot (без особистих даних)
- [ ] Copilot підключений у VS Code
- [ ] Звіт `init` та `/check`
- [ ] Локальні тести і запуск `hello`
- [ ] Три зелені jobs та artifacts в Actions
- [ ] Посилання на PR і відео
