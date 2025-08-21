💳 Banker App

A modern, lightweight banking web application built with vanilla JavaScript (ES6 modules), HTML5, and CSS3.
It simulates real-world banking features such as secure login, transfers, loans, account closure, and transaction sorting, all with a responsive, animated UI.

🚀 Features

User Authentication

Login with username + PIN validation
.

Auto logout after 2 minutes of inactivity
.

Account Management

View balance, income, outcome, and interest summaries
.

Transaction history with date formatting & currency localization
.

Sort transactions (toggle between sorted & original order)
.

Close account with confirmation
.

Transactions

Transfer money between accounts with validation
.

Request loans if eligible (based on deposit history)
.

UI/UX

Responsive design with mobile-friendly layout
.

Animations for smooth interactions (fade in, slide, pulse)
.

Real-time logout timer and transaction count
.

Dark/light aware with modern styling.

🗂️ Project Structure
├── index.html       # Main HTML file with app structure:contentReference[oaicite:11]{index=11}
├── style.css        # Modern responsive styles:contentReference[oaicite:12]{index=12}
├── config.js        # Global configuration constants:contentReference[oaicite:13]{index=13}
├── model.js         # Handles state, business logic, and account operations:contentReference[oaicite:14]{index=14}
├── view.js          # DOM manipulation, rendering UI, and event bindings:contentReference[oaicite:15]{index=15}
├── controller.js    # App controller: connects model & view (MVC pattern):contentReference[oaicite:16]{index=16}
├── logo.png         # App logo
└── icon.png         # Favicon

⚙️ Installation & Usage

Clone this repository

git clone https://github.com/yourusername/banker-app.git
cd banker-app


Open the app

Simply open index.html in your browser (no build tools required).

Or serve locally using:

npx serve


Login Credentials (Demo User)

Username: fs
PIN: 1111

🏗️ Tech Stack

Frontend: HTML5, CSS3, Vanilla JavaScript (Modules)

Architecture: MVC (Model-View-Controller)

Internationalization: Intl.NumberFormat for currency & date formatting
.

Styling: Modern responsive CSS with animations & gradients
.

📸 Screenshots

Login Page

Dashboard with Transactions

Transfer & Loan Forms

Responsive Mobile Layout

📜 License

This project is open-source and available under the MIT License.
