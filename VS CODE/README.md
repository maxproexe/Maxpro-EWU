# East West University Website

A comprehensive, modern website for East West University built by **Faiyaj Ahmed**.

## 🌟 Features

- **Modern Login System** with Google OAuth integration
- **Responsive Design** for all devices
- **Student Dashboard** with personalized portal
- **Admin Analytics Panel** with login data insights
- **Complete University Portal** with all departments
- **Research & Faculty Profiles**
- **News & Updates Section**
- **Admission Portal** with requirements and fees
- **Contact Information** and campus details

## 🏫 About East West University

East West University (EWU) was established in 1996 under the Progati Foundation. Located at Plot A/2, Main Road, Jahurul Islam City, Aftabnagar, Dhaka-1212, Bangladesh.

- **Founded**: 1996
- **Students**: 10-12,000
- **Faculty**: 287 members (73 PhDs)
- **Programs**: 29 degree programs across 3 faculties
- **Accreditations**: UGC, ACBSP, ACCA, BAETE, Pharmacy Council

## 🚀 Local Development

### Prerequisites
- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)

### Installation & Running

#### Option 1: Node.js Server (Recommended)
```bash
cd "d:\Faiyaj\Apps and Tools\Projects\VS CODE"
npm install
npm start
```

#### Option 2: Python Server (Alternative)
```bash
python server.py
```

### Access the Website
- **Registration**: http://localhost:3000 (or 8000 for Python)
- **Login**: http://localhost:3000/signin.html
- **Homepage**: http://localhost:3000/home.html
- **Admin Dashboard**: http://localhost:3000/dashboard.html

## 📁 Project Structure

```
├── index.html              # Student Registration
├── signin.html             # Student Login
├── home.html               # University Homepage
├── about.html              # About EWU
├── programs.html           # Academic Programs
├── admissions.html         # Admission Information
├── research.html           # Research Highlights
├── faculty.html            # Faculty Profiles
├── news.html               # News & Updates
├── contact.html            # Contact Information
├── student-dashboard.html  # Student Portal
├── dashboard.html          # Admin Analytics
├── server.js               # Backend API (Node.js)
├── server.py               # Alternative Python Server
├── shared-components.js    # Reusable Components
├── script.js               # Authentication Logic
├── website-style.css       # Main Stylesheet
├── website-script.js       # Site Interactivity
├── package.json            # Dependencies
├── vercel.json             # Deployment Config
└── README.md               # This file
```

## 🌐 Deployment to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel --prod
```

### Option 2: GitHub Integration
1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Deploy automatically

### Option 3: Manual Upload
1. Go to [vercel.com/new](https://vercel.com/new)
2. Upload project files
3. Configure build settings
4. Deploy

## 🎓 Academic Programs

### Faculty of Sciences & Engineering (FSE)
- B.Sc. Computer Science & Engineering
- B.Sc. Electrical & Electronic Engineering
- B.Sc. Civil Engineering
- B.Sc. Genetic Engineering & Biotechnology
- B.Pharm Pharmacy
- M.Sc. programs in various specializations

### Faculty of Liberal Arts & Social Sciences (FLASS)
- BA English
- LL.B (Honours) Law
- BSS Economics, Sociology, Public Health
- MA/MSS/LL.M graduate programs

### Faculty of Business & Economics (FBE)
- BBA Business Administration (ACBSP accredited)
- MBA/MBA Executive
- MSS Economics, Development Studies

## 📞 Contact Information

- **Address**: Plot A/2, Main Road, Jahurul Islam City, Aftabnagar, Dhaka-1212
- **Phone**: +880-2-988-6851, 09666775577
- **Email**: admissions@ewubd.edu, info@ewubd.edu
- **Website**: [ewubd.edu](https://ewubd.edu)

## 👨‍💻 Creator

**Faiyaj Ahmed**
- Student Developer & Designer
- Specializing in modern web development
- Passionate about education technology

## 📄 License

This project is created for educational and demonstration purposes.

## 🔐 Google OAuth Setup (Optional)

To enable Google login:

### Step 1: Create Google OAuth Credentials
1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web Application)
5. Add `http://localhost:3000` to authorized JavaScript origins
6. Add `http://localhost:3000/callback` to authorized redirect URIs
7. Copy your Client ID

### Step 2: Update script.js
Open `script.js` and find this line:
```javascript
client_id: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com',
```

Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID from Google Console.

### Step 3: Test Google Login
Refresh the page and try logging in with Google.

---

## 📊 Admin Dashboard

Access at: `http://localhost:3000/admin`

### View:
- Total login count
- Email vs Google logins breakdown
- Unique users count
- Detailed login table with:
  - Email address
  - User name (Google logins)
  - Login type
  - Date & Time
  - IP Address
  - Browser information

### Actions:
- **Refresh Data** - Update dashboard in real-time
- **Export CSV** - Download all login data
- **Clear All Data** - Remove recorded logins

---

## 📁 Project Structure

```
VS CODE/
├── index.html          # Login page UI
├── styles.css          # Responsive styling
├── script.js           # Frontend logic & API calls
├── server.js           # Express backend
├── admin.html          # Admin dashboard
├── package.json        # Node dependencies
├── login_data.json     # Stored login records
└── README.md           # This file
```

---

## 🔍 API Endpoints

### POST `/api/login`
Submit email/password login
```json
{
  "email": "user@example.com",
  "password": "password123",
  "timestamp": "2024-05-12T10:30:00Z"
}
```

### POST `/api/google-login`
Submit Google login
```json
{
  "email": "user@gmail.com",
  "name": "User Name",
  "googleId": "123456789",
  "profilePicture": "https://..."
}
```

### GET `/api/login-data`
Retrieve all login records

### POST `/api/clear-data`
Clear all stored login data

---

## ⚙️ Configuration

- **Server Port**: 3000 (change in `server.js` if needed)
- **CORS**: Enabled for all origins
- **Data Storage**: `login_data.json` (JSON file storage)

---

## 🛠️ Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "Server already running on port 3000"
Find and kill the process:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CORS errors
Make sure the frontend is calling `http://localhost:3000` not `http://127.0.0.1:3000`

### Google login not working
- Verify Client ID is correct
- Check browser console for errors
- Ensure localhost:3000 is in Google Console authorized origins

---

## 📝 Security Notes

⚠️ **WARNING**: This is a demo application.

For production:
- Use environment variables for sensitive data
- Hash passwords (never store plain text)
- Use HTTPS
- Implement proper authentication
- Add database (MongoDB, PostgreSQL, etc.)
- Add rate limiting
- Add CSRF protection

---
## 🚀 Vercel Deployment

If you want to host the static portal on Vercel, use the project root and run:
```bash
npm install
npx vercel --prod
```

This project includes `vercel.json` and a deploy script in `package.json`.

---
## 🎯 Next Steps

1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Open http://localhost:3000
4. Test email/password login
5. View data in admin dashboard at http://localhost:3000/admin

---

## 📞 Support

For issues or questions:
1. Check browser console (F12) for errors
2. Check server console output
3. Ensure Node.js is installed
4. Ensure port 3000 is available

---

**Enjoy your modern login system! 🎉**
