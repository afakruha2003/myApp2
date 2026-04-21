# MyApp2

A React Native application using Expo Router for navigation, featuring a simple home page with links to about and contact sections.

## Description

This Expo-based React Native app demonstrates file-based routing with Expo Router. It includes a home page displaying an image and card, along with navigation to about and contact pages.

## Features

- Home page with image and card display
- Navigation between pages using Expo Router
- About page
- Contact page
- Cross-platform support (iOS, Android, Web)

## Installation

1. Ensure you have Node.js and npm installed.
2. Install Expo CLI globally:
   ```
   npm install -g @expo/cli
   ```
3. Clone or download this repository.
4. Navigate to the project directory:
   ```
   cd myApp2
   ```
5. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Start the Expo development server:
   ```
   npm start
   ```
2. Use the Expo Go app on your mobile device to scan the QR code, or run on an emulator/simulator.
3. For web:
   ```
   npm run web
   ```
4. For Android:
   ```
   npm run android
   ```
5. For iOS:
   ```
   npm run ios
   ```

## Technologies Used

- React Native
- Expo
- Expo Router (for navigation)
- React Native Paper (for UI components)
- React Native Safe Area Context
- React Native Screens

## Project Structure

- `app/`: Expo Router pages
  - `_layout.jsx`: Layout component
  - `index.jsx`: Home page
  - `about.jsx`: About page
  - `contact.jsx`: Contact page
- `assets/img/`: Images
- `App.js`: (Not used with Expo Router)
- `index.js`: Entry point

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.