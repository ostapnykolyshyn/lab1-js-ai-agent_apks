# Архітектура AI-агента

## Яку задачу вирішує агент
Автоматизує створення мінімального проєкту: вихідний код, тести, складання виконуваного файлу, CI та перевірку результату. Правила й очікувані файли зафіксовані в репозиторії, тому результат можна відтворити.

## Відповідність файлів ролям

| Роль | Файл |
|---|---|
| Agent manifest | `.github/agents/build-engineer.agent.md` |
| Skills | `.github/skills/<назва>/SKILL.md` |
| Commands | `.github/prompts/<назва>.prompt.md` |
| Orchestrator | `.github/prompts/init.prompt.md` |

## Skills

| Skill | Призначення | Вхід | Вихід |
|---|---|---|---|
| project-scaffold | Початковий проєкт | мова, назва | `package.json`, `src/hello.js` |
| build-and-test | Складання і тести | початковий проєкт | тести, `scripts/build.js`, `ci.sh`, `ci.bat` |
| github-actions | CI | `ci.sh`, `ci.bat` | `.github/workflows/ci.yml` |

## Commands

| Command | Дія | Skill | Змінює файли |
|---|---|---|---|
| `/git-init` | Перевірка репозиторію та `.gitignore` | - | лише `.gitignore` |
| `/create-project` | Створення проєкту | project-scaffold | так |
| `/create-build` | Складання і тести | build-and-test | так |
| `/create-actions` | CI workflow | github-actions | так |
| `/check` | Перевірка результату | - | ні |
| `init` (Run Prompt) | Оркестратор | усі | так |

## Потік даних

```mermaid
flowchart LR
  U[Користувач] --> I["init (Run Prompt)"]
  I --> G[git-init] --> P[create-project] --> B[create-build] --> A[create-actions] --> C[check]
  P -. package.json, src/hello.js .-> B
  B -. ci.sh, ci.bat .-> A
  A -. ci.yml .-> C
```

Етапи передають дані через файли в репозиторії.

## Обробка помилок
- Кожна команда має передумову та команду перевірки.
- Статуси кроків: `OK`, `SKIP`, `FAIL`, `NOT RUN`.
- Допускається не більше двох спроб виправлення, після чого оркестратор зупиняється.
- `check` нічого не виправляє, а лише повідомляє результат.
- Повторний запуск пропускає коректні файли.

## Безпека
Агенту заборонено видаляти файли, робити commit, push, reset, rebase, працювати із секретами та послаблювати тести. Workflow має лише право `contents: read`.

## Виконуваний файл
Використовується Node.js Single Executable Application (`node --build-sea`): `src/hello.js` вбудовується в копію Node.js. Результат: `build/hello` або `build/hello.exe`.

## Економія ліміту Copilot
Інструкції для агента короткі та написані англійською. Документація підготовлена заздалегідь, тому Copilot генерує лише код, тести, конфігурації та workflow.

## Обмеження
Результат генерації не є детермінованим і потребує перегляду людиною. Prompt-файли працюють у локальній сесії VS Code. Успішність CI на трьох ОС підтверджується лише запуском у GitHub Actions.
