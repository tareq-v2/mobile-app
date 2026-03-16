# 📱 Task Manager App — Project Documentation

> **Stack:** React Native + Expo + Laravel 11 + MySQL  
> **Platform:** Android  
> **Version:** 1.0.0  
> **Developer:** Tareq  
> **Last Updated:** March 2026

---

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Project Structure](#3-project-structure)
4. [Features](#4-features)
5. [Development Setup](#5-development-setup)
6. [Laravel API Setup](#6-laravel-api-setup)
7. [React Native Setup](#7-react-native-setup)
8. [API Endpoints](#8-api-endpoints)
9. [Database Schema](#9-database-schema)
10. [App Screens](#10-app-screens)
11. [CRUD Operations](#11-crud-operations)
12. [Authentication Flow](#12-authentication-flow)
13. [Dark Mode](#13-dark-mode)
14. [Build & Deploy](#14-build--deploy)
15. [Troubleshooting](#15-troubleshooting)
16. [Future Roadmap](#16-future-roadmap)

---

## 1. Project Overview

Task Manager is a full-stack mobile application that allows users to manage personal tasks with complete CRUD functionality. It features user authentication, task prioritization, due dates, categories, search and filter, dark mode, and a statistics dashboard.

### App Flow

```
Open App
    │
    ├── Already logged in? ──► Home Screen (task list)
    │
    └── Not logged in? ──► Login Screen
                               │
                               └── No account? ──► Register Screen
                                                        │
                                                        └── Login ──► Home Screen
```

### Task Flow

```
Home / All Tasks
      │
      ├── ➕ Create Task ──► Fill Form ──► Save ──► ✅ Success Alert ──► Home
      │
      ├── ✏️  Edit Task   ──► Update  ──► Save ──► ✅ Success Alert ──► Home
      │
      └── 🗑️  Delete Task ──► Confirm ──► ✅ Deleted Alert ──► Refresh List
```

---

## 2. Technology Stack

### Frontend (Mobile)

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.74+ | Mobile UI framework |
| Expo SDK | 51+ | Development toolchain |
| React Navigation v6 | ^6.x | Screen navigation |
| AsyncStorage | ^1.x | Local data persistence |
| Axios | ^1.x | HTTP API requests |
| expo-image-picker | ^15.x | Profile photo upload |
| react-native-chart-kit | ^6.x | Statistics charts |
| react-native-svg | ^15.x | SVG support for charts |
| expo-notifications | ^0.28.x | Push notifications |

### Backend (API)

| Technology | Version | Purpose |
|---|---|---|
| Laravel | 11.x | PHP REST API framework |
| MySQL | 8.x | Relational database |
| JWT Auth | php-open-source-saver/jwt-auth | Token-based authentication |
| PHP | 8.2+ | Server-side language |

### Build & Deploy

| Tool | Purpose |
|---|---|
| EAS Build | Cloud APK/AAB builder |
| EAS Submit | Google Play Store submission |
| Git | Version control |

---

## 3. Project Structure

### React Native (Mobile App)

```
mobile-app/
├── App.js                          # Entry point, navigation, auth check
├── app.json                        # Expo config (name, package, icons)
├── eas.json                        # EAS Build profiles
├── package.json                    # Dependencies
├── .gitignore
│
├── assets/
│   ├── icon.png                    # App icon (1024x1024)
│   ├── adaptive-icon.png           # Android adaptive icon (1024x1024)
│   └── splash-icon.png             # Splash screen image
│
├── storage/
│   ├── api.js                      # Axios instance + JWT interceptor
│   ├── authStorage.js              # Register, login, logout, profile
│   ├── taskStorage.js              # CRUD operations for tasks
│   ├── categoryStorage.js          # Category list management
│   └── themeContext.js             # Dark/light theme context
│
├── screens/
│   ├── LoginScreen.js              # Email + password login
│   ├── RegisterScreen.js           # Name, email, password registration
│   ├── HomeScreen.js               # Task list, search, filter, stats bar
│   ├── AddTaskScreen.js            # Create new task form
│   ├── EditTaskScreen.js           # Edit existing task form
│   ├── ProfileScreen.js            # Update name, email, profile photo
│   └── StatsScreen.js              # Charts and statistics dashboard
│
└── components/
    ├── TaskItem.js                 # Individual task card component
    └── PriorityPicker.js           # High/Medium/Low selector component
```

### Laravel (Backend API)

```
task-api/
├── .env                            # Environment config (DB, JWT)
├── composer.json                   # PHP dependencies
│
├── routes/
│   └── api.php                     # All API route definitions
│
├── app/
│   ├── Models/
│   │   ├── User.php                # User model + JWT interface
│   │   └── Task.php                # Task model
│   │
│   └── Http/
│       └── Controllers/
│           ├── AuthController.php  # Register, login, logout, profile
│           └── TaskController.php  # CRUD + stats for tasks
│
├── database/
│   └── migrations/
│       ├── create_users_table.php
│       └── create_tasks_table.php
│
├── config/
│   ├── auth.php                    # JWT guard config
│   └── cors.php                    # CORS settings
│
└── storage/
    └── app/public/profiles/        # Uploaded profile images
```

---

## 4. Features

### ✅ Phase 1 (Complete)

- [x] User Registration with validation
- [x] User Login with session persistence
- [x] User Logout with confirmation
- [x] Create Task (title, description, priority, category, due date)
- [x] Read / List all tasks
- [x] Update / Edit existing task
- [x] Delete task with confirmation
- [x] Task priority levels — High / Medium / Low with color indicators
- [x] Due date picker with overdue warning
- [x] Task categories with filter tabs
- [x] Search tasks by title and description
- [x] Priority filter tabs
- [x] Success/error popup alerts on all actions
- [x] Profile screen — update name, email, profile photo
- [x] Camera and gallery support for profile photo
- [x] Pull-to-refresh on task list

### 🚀 Phase 2 (In Progress)

- [x] Dark mode with system preference detection
- [x] Manual dark/light theme toggle (persisted)
- [x] Statistics dashboard with charts
- [x] Completion rate progress bar
- [x] Weekly activity chart
- [x] Priority breakdown bar chart
- [x] Category breakdown
- [x] Laravel REST API backend
- [x] JWT authentication
- [x] MySQL database storage
- [ ] Google Play Store publishing

---

## 5. Development Setup

### Prerequisites

| Tool | Download |
|---|---|
| Node.js LTS | https://nodejs.org |
| Git | https://git-scm.com |
| PHP 8.2+ | https://php.net |
| Composer | https://getcomposer.org |
| MySQL | https://mysql.com |
| Android Studio | https://developer.android.com/studio |
| Expo Go (Android) | Google Play Store |

### Install Global Tools

```bash
npm install -g expo-cli
npm install -g eas-cli
```

---

## 6. Laravel API Setup

### Step 1 — Create Project

```bash
composer create-project laravel/laravel task-api
cd task-api
```

### Step 2 — Install JWT Package

```bash
composer require php-open-source-saver/jwt-auth
php artisan vendor:publish --provider="PHPOpenSourceSaver\JWTAuth\Providers\LaravelServiceProvider"
php artisan jwt:secret
```

### Step 3 — Configure `.env`

```env
APP_NAME=TaskManagerAPI
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=task_manager
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=your_generated_secret_here
JWT_TTL=10080
```

### Step 4 — Create Database

```sql
CREATE DATABASE task_manager;
```

### Step 5 — Run Migrations

```bash
php artisan migrate
```

### Step 6 — Create Storage Link

```bash
php artisan storage:link
```

### Step 7 — Start Server

```bash
# For local PC only
php artisan serve

# For phone testing on same WiFi
php artisan serve --host=0.0.0.0 --port=8000
```

### Step 8 — Allow Firewall (Windows)

```cmd
netsh advfirewall firewall add rule name="Laravel API" dir=in action=allow protocol=TCP localport=8000
```

---

## 7. React Native Setup

### Step 1 — Create Project

```bash
npx create-expo-app mobile-app --template blank
cd mobile-app
```

### Step 2 — Install Dependencies

```bash
# Navigation
npx expo install @react-navigation/native @react-navigation/stack
npx expo install react-native-screens react-native-safe-area-context

# Storage
npx expo install @react-native-async-storage/async-storage

# API
npm install axios

# Image picker
npx expo install expo-image-picker

# Charts
npm install react-native-chart-kit
npx expo install react-native-svg

# Date picker
npx expo install @react-native-community/datetimepicker

# Notifications
npx expo install expo-notifications
```

### Step 3 — Configure `app.json`

```json
{
  "expo": {
    "name": "Task Manager",
    "slug": "crud-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash-icon.png",
      "backgroundColor": "#4361EE"
    },
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "Allow Task Manager to access your photos.",
          "cameraPermission": "Allow Task Manager to use the camera."
        }
      ]
    ],
    "android": {
      "package": "com.tareq.crudapp",
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#4361EE"
      },
      "permissions": [
        "android.permission.CAMERA",
        "android.permission.READ_EXTERNAL_STORAGE",
        "android.permission.RECEIVE_BOOT_COMPLETED",
        "android.permission.VIBRATE"
      ]
    }
  }
}
```

### Step 4 — Set API Base URL

Open `storage/api.js` and set your PC's local IP:

```js
// For testing on phone (same WiFi as PC)
export const BASE_URL = 'http://192.168.0.240:8000/api';

// For production
export const BASE_URL = 'https://your-domain.com/api';
```

> 💡 Find your IP by running `ipconfig` in CMD and looking for IPv4 Address under Wi-Fi

### Step 5 — Run Development Server

```bash
npx expo start --lan
```

Scan the QR code with **Expo Go** on your Android phone.

---

## 8. API Endpoints

### Base URL
```
http://192.168.0.240:8000/api
```

### Auth Routes (Public)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Create new user account |
| POST | `/login` | Login and receive JWT token |

### Auth Routes (Protected)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/logout` | Invalidate JWT token |
| GET | `/me` | Get current user info |
| PUT | `/profile` | Update name, email, profile image |

### Task Routes (Protected)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks (supports filters) |
| POST | `/tasks` | Create new task |
| PUT | `/tasks/{id}` | Update existing task |
| DELETE | `/tasks/{id}` | Delete a task |
| GET | `/tasks/stats` | Get task statistics |

### Query Parameters for GET `/tasks`

| Parameter | Example | Description |
|---|---|---|
| `search` | `?search=meeting` | Search by title/description |
| `priority` | `?priority=high` | Filter by priority |
| `category` | `?category=Work` | Filter by category |
| `completed` | `?completed=true` | Filter by completion status |

### Request Headers (Protected Routes)

```
Content-Type:  application/json
Accept:        application/json
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example: Register

```json
POST /api/register
{
  "name":     "Tareq",
  "email":    "tareq@example.com",
  "password": "123456"
}

Response 201:
{
  "success": true,
  "token":   "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id":    1,
    "name":  "Tareq",
    "email": "tareq@example.com"
  }
}
```

### Example: Create Task

```json
POST /api/tasks
Authorization: Bearer TOKEN

{
  "title":       "Finish project report",
  "description": "Complete the Q1 analysis",
  "priority":    "high",
  "category":    "Work",
  "due_date":    "2026-03-31"
}

Response 201:
{
  "success": true,
  "task": {
    "id":          1,
    "title":       "Finish project report",
    "priority":    "high",
    "category":    "Work",
    "due_date":    "2026-03-31",
    "completed":   false,
    "created_at":  "2026-03-16T09:00:00.000Z"
  }
}
```

---

## 9. Database Schema

### `users` Table

| Column | Type | Description |
|---|---|---|
| id | bigint PK | Auto increment |
| name | varchar(255) | Full name |
| email | varchar(255) unique | Email address |
| password | varchar(255) | Hashed password |
| profile_image | varchar(255) nullable | Image file path |
| created_at | timestamp | Registration date |
| updated_at | timestamp | Last update |

### `tasks` Table

| Column | Type | Description |
|---|---|---|
| id | bigint PK | Auto increment |
| user_id | bigint FK | References users.id |
| title | varchar(255) | Task title |
| description | text nullable | Task details |
| priority | enum | high / medium / low |
| category | varchar(255) | Work, Personal, etc. |
| due_date | date nullable | Deadline |
| completed | boolean | Default: false |
| created_at | timestamp | Creation date |
| updated_at | timestamp | Last update |

---

## 10. App Screens

| Screen | File | Description |
|---|---|---|
| Login | `LoginScreen.js` | Email + password form. Links to Register. On success resets nav stack to Home. |
| Register | `RegisterScreen.js` | Name, email, password, confirm password. Validates and saves user. |
| Home | `HomeScreen.js` | Task list with search, priority filter, category filter, quick stats bar, dark mode toggle. |
| Add Task | `AddTaskScreen.js` | Form with title, description, priority picker, category selector, date picker. |
| Edit Task | `EditTaskScreen.js` | Pre-filled form from route params. Updates task on save. |
| Profile | `ProfileScreen.js` | Update name, email. Upload photo from camera or gallery. Shows member since date. |
| Stats | `StatsScreen.js` | Summary cards, pie chart, bar charts for priority and weekly activity, category breakdown. |

---

## 11. CRUD Operations

### Data Storage Options

| Mode | Files Used | When to Use |
|---|---|---|
| Local (AsyncStorage) | `authStorage.js` + `taskStorage.js` | No backend / offline testing |
| API (Laravel) | `api.js` + `authStorage.js` + `taskStorage.js` | With backend running |

### Local Storage Keys (AsyncStorage)

| Key | Data |
|---|---|
| `@users` | JSON array of all registered users |
| `@loggedInUser` | JSON object of current session user |
| `@tasks` | JSON array of all tasks |
| `@categories` | JSON array of category names |
| `@token` | JWT token string (API mode) |
| `@theme_preference` | `"dark"` or `"light"` |

### Task Object Structure

```json
{
  "id":          "1710000000000",
  "title":       "Buy groceries",
  "description": "Milk, bread, eggs",
  "priority":    "medium",
  "category":    "Shopping",
  "dueDate":     "2026-03-20T00:00:00.000Z",
  "completed":   false,
  "createdAt":   "2026-03-16T09:00:00.000Z"
}
```

---

## 12. Authentication Flow

### Local Mode (AsyncStorage)

```
Register → save to @users array → Login → save to @loggedInUser → App loads
```

### API Mode (JWT)

```
Register → POST /api/register → receive token → save @token + @user
Login    → POST /api/login    → receive token → save @token + @user
Request  → attach Bearer token via axios interceptor automatically
Logout   → POST /api/logout   → clear @token + @user from storage
```

### Auto-login Check (App.js)

```js
// On app start, check if user session exists
const user = await getLoggedInUser();
setInitialRoute(user ? 'Home' : 'Login');
```

---

## 13. Dark Mode

### How It Works

```
System preference ──► useColorScheme() hook
Manual toggle    ──► toggleTheme() function
Persisted in     ──► AsyncStorage @theme_preference
```

### Theme Colors

| Token | Light | Dark |
|---|---|---|
| `theme.bg` | `#f0f4ff` | `#0f0f1a` |
| `theme.card` | `#ffffff` | `#1e1e2e` |
| `theme.text` | `#1a1a2e` | `#e8e8f0` |
| `theme.subtext` | `#888888` | `#888899` |
| `theme.border` | `#dde1f0` | `#2e2e4e` |
| `theme.primary` | `#4361ee` | `#4361ee` |
| `theme.inputBg` | `#ffffff` | `#1e1e2e` |

### Usage in Any Screen

```js
import { useTheme } from '../storage/themeContext';

export default function MyScreen() {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.bg }}>
      <Text style={{ color: theme.text }}>Hello</Text>
    </View>
  );
}
```

---

## 14. Build & Deploy

### Development Testing

```bash
# Start Metro bundler
npx expo start --lan

# Open in Android emulator
# Press 'a' in terminal

# Open in browser
# Press 'w' in terminal
```

### Build APK (for direct install)

```bash
# Login to Expo
npx expo login

# Initialize EAS
eas init
eas build:configure

# Build APK
eas build -p android --profile preview
```

Download the APK from the link shown → install on Android → allow unknown sources.

### Build AAB (for Play Store)

```bash
eas build -p android --profile production
```

### Publish to Google Play Store

```bash
# After AAB build completes
eas submit -p android --profile production
```

**Requirements:**
- Google Play Developer account ($25 one-time)
- Signed AAB from EAS production build
- Service account JSON key from Google Cloud Console
- App screenshots, description, content rating filled in Play Console

### `eas.json` Configuration

```json
{
  "cli": { "version": ">= 5.0.0" },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" }
    },
    "production": {
      "android": { "buildType": "app-bundle" }
    }
  },
  "submit": {
    "production": {
      "android": {
        "serviceAccountKeyPath": "./play-store-key.json",
        "track": "internal"
      }
    }
  }
}
```

---

## 15. Troubleshooting

### React Native / Expo

| Error | Cause | Fix |
|---|---|---|
| `Failed to download remote update` | Phone can't reach Metro server | Use `--lan` flag, check same WiFi |
| `Unable to resolve module X` | Package not installed | Run `npm install X` then commit |
| `Welcome screen shows` | Wrong Expo template used | Recreate with `--template blank` |
| Metro bundler crash | Cache issue | Run `npx expo start --clear` |
| APK build fails (prebuild) | Missing asset files | Check `assets/` folder has icon files |
| Registration failed | API not reachable | Switch to AsyncStorage mode or fix API |

### Laravel API

| Error | Cause | Fix |
|---|---|---|
| 404 on all routes | Routes not registered | Check `bootstrap/app.php` has api routes |
| 500 Internal Server Error | JWT not configured | Run `php artisan jwt:secret` |
| CORS error | CORS config missing | Update `config/cors.php` |
| Tables not found | Migrations not run | Run `php artisan migrate` |
| Phone can't reach API | Wrong IP or firewall | Use `--host=0.0.0.0`, open port 8000 |
| Data not saving | `Accept` header missing | Add `Accept: application/json` to axios |

### Build Errors

| Error | Fix |
|---|---|
| `ENOENT adaptive-icon.png` | Add missing files to `assets/` folder |
| `CommandError: Install ngrok` | Use `--lan` instead of `--tunnel` |
| `Invalid Android applicationId` | Use format: `com.name.appname` |
| `git clone exited code 128` | Run `git init && git commit` first |

---

## 16. Future Roadmap

### Phase 3 — Planned

| Feature | Description |
|---|---|
| 🔔 Push Notifications | Remind users on task due dates via expo-notifications |
| 🌐 Deploy Laravel | Host API on VPS (DigitalOcean / Railway / Render) |
| 🔄 Sync across devices | Data stored in MySQL, accessible from any device |
| 🏪 Play Store publish | Live on Google Play Store |

### Phase 4 — Future Ideas

| Feature | Description |
|---|---|
| 📎 File attachments | Attach files/images to tasks |
| 👥 Team tasks | Share tasks with other users |
| 🔁 Recurring tasks | Daily/weekly/monthly repeat |
| 📤 Export to CSV | Download tasks as spreadsheet |
| 🌍 Multi-language | Bangla + English language support |
| ⌚ Wearable support | Android Wear companion app |

---

## Quick Command Reference

```bash
# ── React Native ──────────────────────────────────────
npx expo start --lan          # Start dev server
npx expo start --clear        # Start with clean cache
npx expo login                # Login to Expo account
eas build -p android --profile preview     # Build APK
eas build -p android --profile production  # Build AAB
eas submit -p android --profile production # Submit to Play Store

# ── Laravel ───────────────────────────────────────────
php artisan serve                          # Start local server
php artisan serve --host=0.0.0.0 --port=8000  # Start for phone testing
php artisan migrate                        # Run migrations
php artisan migrate:fresh                  # Fresh migration (wipes data)
php artisan migrate:status                 # Check migration status
php artisan route:list                     # List all routes
php artisan jwt:secret                     # Generate JWT secret
php artisan config:clear                   # Clear config cache
php artisan cache:clear                    # Clear app cache
php artisan storage:link                   # Create storage symlink

# ── Git ───────────────────────────────────────────────
git init                                   # Initialize repo
git add .                                  # Stage all files
git commit -m "message"                    # Commit changes
git status                                 # Check status
```

---

*Task Manager App — React Native + Laravel — v1.0.0 — March 2026*
