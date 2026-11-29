# FoodKeeper - Food Management Mobile App

A simple React Native (Expo) app to track the food you have at home, see what is about to expire, and keep a shopping list. Data is stored on the device with AsyncStorage, so no account or internet is needed.

## Features
- Add, edit and remove food items (name, quantity, category, expiry date)
- Pantry sorted by expiry date, with colour status: green (fresh), orange (3 days or less), red (expired)
- Summary cards: total items, expiring soon, expired
- Search by name or category
- Shopping list with check-off and "clear bought items"
- Data saved locally and restored on restart

## Tech
React Native with Expo, `@react-native-async-storage/async-storage`.

## Run it
1. Install Node.js (LTS) and the **Expo Go** app on your phone.
2. In this folder:
   ```bash
   npm install
   npx expo install --fix   # aligns package versions with your Expo SDK
   npx expo start
   ```
3. Scan the QR code with Expo Go (Android) or the Camera app (iOS). Press `w` to open the web version instead.

## Project structure
```
App.js                 app shell, tabs, state and persistence
src/PantryScreen.js    pantry list, search, summary
src/ShoppingScreen.js  shopping list
src/ItemForm.js        add / edit modal with validation
src/storage.js         AsyncStorage load / save
src/utils.js           date and expiry-status helpers
```

## Usage tips
- Dates are typed as `YYYY-MM-DD`.
- Tap an item to edit it; tap the cross or long-press to remove it.

## Possible extensions
Expiry push notifications (expo-notifications), barcode scanning (expo-camera), a date picker, cloud sync.

## Put it on GitHub
```bash
git init
git add .
git commit -m "FoodKeeper food management app"
git branch -M main
git remote add origin https://github.com/<your-username>/foodkeeper.git
git push -u origin main
```
Create the empty `foodkeeper` repository on github.com first (no README or .gitignore).
