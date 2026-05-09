# Что было исправлено

1. ❌ Удалена `"plugins": ["expo-speech"]` из `app.json` — у `expo-speech` нет config-плагина, отсюда первая ошибка.
2. ❌ В `package.json` была неправильная версия `expo-speech: ^55.0.13` (требует SDK 53+) — заменена на `~11.7.0` под SDK 50.
3. ✅ Добавлены web-зависимости: `@expo/metro-runtime`, `react-dom`, `react-native-web`.
4. ✅ В `app.web` указан `"bundler": "metro"`.
5. ✅ Сгенерированы placeholder иконки в `assets/` (зелёный квадрат #0e7c5a).

# Как запустить

В терминале из папки проекта:

```bash
cd ~/MabdaulQiroat

# 1. Удалить старые зависимости (важно — там стояла несовместимая версия)
rm -rf node_modules package-lock.json yarn.lock

# 2. Поставить заново
npm install --legacy-peer-deps

# 3. Запустить
npx expo start
```

После запуска — нажмите:
- **`s`** → переключиться на Expo Go (рекомендую для теста)
- **`i`** → iOS Simulator
- **`a`** → Android emulator
- **`w`** → веб-версия (TTS на вебе работать не будет — это нормально)

# Если на телефоне

1. Установите **Expo Go** из App Store / Google Play
2. Сканируйте QR-код, который появится в терминале
3. Телефон и Mac должны быть в одной Wi-Fi сети

# Если ошибки про несовместимость версий

```bash
npx expo install --fix
```

Это автоматически подтянет версии под SDK 50.
