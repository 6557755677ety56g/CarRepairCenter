# ProAuto Service - Professional Car Repair Website

A modern, fully functional car repair service website with server-side data collection.

## Features ✨

- **Modern Design** - Beautiful gradient UI with smooth animations
- **Responsive** - Works on desktop, tablet, and mobile
- **Multilingual** - English & Ukrainian support
- **Booking System** - Customers can schedule appointments
- **Contact Form** - Send service inquiries with server storage
- **Price Calculator** - Smart estimator with extra services
- **Team Showcase** - Meet your mechanics
- **Customer Reviews** - Display testimonials
- **Accessibility** - High contrast mode & large text option
- **Live Status** - Shows if shop is open/closed

## Setup & Installation 🚀

### Prerequisites
- Node.js (v14+) - [Download](https://nodejs.org/)
- npm (comes with Node.js)

### Quick Start

1. **Navigate to project folder:**
   ```bash
   cd D:\downloads\car_repair_center
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

You should see: `✨ ProAuto Service Server Started!`

## API Endpoints 📡

### Send Contact Message
```
POST /api/contact
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+380123456789",
  "message": "I need brake repairs"
}
```

### Book Appointment
```
POST /api/booking
{
  "name": "John Doe",
  "phone": "+380123456789",
  "service": "Brake Repair",
  "date": "2026-01-20",
  "time": "14:30"
}
```

### View All Data
- **Contacts:** `GET /api/contacts`
- **Bookings:** `GET /api/bookings`
- **Stats:** `GET /api/stats`
- **Health:** `GET /api/health`

## Data Storage 💾

All submissions are saved in `data.json`:
- Customer contacts
- Appointment bookings
- Timestamps

## File Structure 📁

```
car_repair_center/
├── server.js                 # Express server
├── car_repair_center.html   # Website (HTML/CSS/JS)
├── package.json             # Dependencies
├── data.json               # Stored submissions (auto-created)
└── README.md               # This file
```

## Customization 🎨

### Change Port
Edit `server.js` line 7:
```javascript
const PORT = 3000;  // Change to your desired port
```

### Change Website Title
Edit `car_repair_center.html` line 5:
```html
<title>Your Business Name</title>
```

### Add More Services
Edit the services section in HTML (around line 430)

## Troubleshooting 🔧

**"Cannot find module 'express'"**
```bash
npm install
```

**"Port 3000 already in use"**
```bash
netstat -ano | findstr :3000  # Find what's using it
# Then change PORT in server.js
```

**"Server crashes on startup"**
- Check that `car_repair_center.html` exists
- Make sure ports are not blocked by firewall

## Browser Support ✅
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License
MIT License - Feel free to use and modify!

---

Made with ❤️ by ProAuto Team
