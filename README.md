# Availability Dashboard

A simple and responsive **Availability Dashboard** built with **Node.js**, **HTML**, **CSS**, and **JavaScript**. The application allows users to view team members, check their availability status, and update it in real time using a clean and intuitive interface.

## 📌 Features

- Display all team members
- View current availability status
- Toggle user availability (Available/Away)
- Automatically updates the availability summary
- Responsive and modern UI
- REST API for fetching and updating users
- JSON file used as a lightweight database

## 🛠️ Tech Stack

- **Backend:** Node.js (HTTP Module)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Data Storage:** JSON File

## 📂 Project Structure

```
availability-dashboard/
│── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
│── data/
│   └── users.json
│
│── server.js
│── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your system

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/availability-dashboard.git
```

2. Navigate to the project directory

```bash
cd availability-dashboard
```

3. Install dependencies (if any)

```bash
npm install
```

4. Start the server

```bash
npm start
```

5. Open your browser and visit

```
http://127.0.0.1:3000
```

## 📡 API Endpoints

### Get All Users

```
GET /api/users
```

Returns the list of all users with their availability status.

### Update User Availability

```
PATCH /api/users/:id/availability
```

Example Request Body

```json
{
  "available": true
}
```

## 💡 How It Works

1. The frontend requests user data from the server.
2. The server reads data from `users.json`.
3. User cards are displayed with their current availability.
4. When a toggle is switched, a PATCH request is sent.
5. The server updates the JSON file and returns the updated user.
6. The dashboard refreshes the summary automatically.

## 📷 Preview

Add screenshots of your dashboard here.

```
screenshots/dashboard.png
```

## 🔮 Future Improvements

- User authentication
- Search users
- Filter by availability
- Database integration (MongoDB/MySQL)
- Real-time updates using WebSockets
- Add/Edit/Delete users
- User profile pictures

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

---

Developed with ❤️ using Node.js and Vanilla JavaScript.