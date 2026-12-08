# FuelMate Ireland

## About the App

FuelMate Ireland is a mobile application designed to help drivers manage their fuel cards, track their fuel spending, compare fuel prices and find petrol stations in one place.

This application was developed for my Mobile App Development CA2 assignment.

## Main Features

- Register and log in to an account.
- Add, view and delete loyalty and fuel card references.
- Record fuel spending.
- Calculate total fuel spending.
- Compare fuel prices between two petrol stations.
- Calculate potential fuel savings.
- Find petrol stations using Google Maps.
- View account information and log out.

## Technologies Used

- React Native
- Expo
- JavaScript
- Firebase Authentication
- Firebase Firestore
- Google Maps
- Visual Studio Code
- GitHub

## Firebase Database

Firebase Authentication is used to manage user registration and login.

Firestore is used to save and retrieve card details and fuel spending. Each user can only access their own saved information through Firebase security rules.

## How to Run the App

1. Download or clone the project.
2. Open the project in Visual Studio Code.
3. Open the terminal.
4. Run `npm install`.
5. Run `npx expo start`.
6. Press `w` to open the application in a web browser.

## Current Limitations

Fuel prices are entered manually rather than collected live. The embedded map is available on the web version, while mobile users can open Google Maps externally. Card references are for demonstration purposes only.

## Future Improvements

- Live fuel price updates.
- Monthly spending budgets.
- Fuel spending notifications.
- Automatic location detection.
- Partnerships with fuel providers.