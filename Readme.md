Ulaavu
உலாவு — Explore. Discover. Wander.
A location-based travel & exploration app for Tamil Nadu tourists

About the App
Ulaavu (உலாவு — Tamil for "to roam / explore") is a location-based travel application designed to help users discover nearby tourist places — from scenic dams and waterfalls to historical monuments and hidden gems across Tamil Nadu.
Whether you're a local looking for a weekend escape or a visitor exploring the state for the first time, Ulaavu provides map-based exploration, smart filtering, and rich destination insights to make every trip easier and more memorable.

Tech Stack
Frontend — React Native (Expo) with JavaScript for cross-platform Android & iOS support.
Backend — Node.js and Express.js powering a RESTful API server.
Database — MongoDB for storing users, places, and reviews.

Getting Started
Prerequisites
Before running the app, make sure you have Node.js (v16+), npm, Expo CLI, MongoDB (local or Atlas), and the Expo Go app installed on your device.
1️⃣ Clone the Repository
Clone the project from GitHub and navigate into the project folder.
2️⃣ Configure Environment Variables
Create a .env file inside the server/config/ folder and add your JWT_SECRET, MONGODB_URI, EMAIL_USER, EMAIL_PASSWORD, PORT, and NODE_ENV values. Never commit this file to version control.
3️⃣ Install Dependencies
Run npm install inside both the server/ and client/ directories separately.
4️⃣ Run the App
Start the backend by running npm run dev inside the server/ folder — it will run at http://localhost:3000. Then start the frontend by running npx expo start inside the client/ folder and scan the QR code with Expo Go on your phone.

License
This project is licensed under the MIT License.