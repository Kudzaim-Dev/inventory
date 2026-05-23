# Quick Start Guide

Get the Inventory Management System up and running in 5 minutes!

## 📋 Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- A Google account
- 5 minutes of your time

## 🚀 Start Here

### 1. Download and Extract (30 seconds)
The project is already in: `c:\Users\Agressive\Desktop\KuDDies\Inventory`

### 2. Google Sheets Setup (3 minutes)

Follow the **DETAILED** steps in [SETUP.md - Google Sheets Setup](./SETUP.md#google-sheets-setup)

You'll need:
- A new Google Sheet ID
- Service account email
- Service account private key

### 3. Configure Environment (1 minute)

**Edit `server/.env`:**
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=any_random_string_here
GOOGLE_SHEETS_ID=your_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your_email@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=your_private_key
CORS_ORIGIN=http://localhost:3000
ADMIN_EMAIL=admin@inventory.com
ADMIN_PASSWORD=Admin@123456
```

### 4. Install & Run (1 minute)

From the project root:
```bash
# Install all dependencies
npm install

# Start both servers
npm run dev
```

You'll see:
```
🚀 Server running on http://localhost:5000
✓ Client running on http://localhost:3000
```

### 5. Login! (30 seconds)

Open http://localhost:3000 and login with:
- **Email**: `admin@inventory.com`
- **Password**: `Admin@123456`

✅ You're done! Welcome to the dashboard.

## 📱 What Can You Do?

- ✅ View the dashboard with analytics
- ✅ Add products
- ✅ Record sales
- ✅ Record purchases
- ✅ Manage suppliers
- ✅ View reports
- ✅ Manage users (as admin)

## 🔗 Important Links

- **Main Documentation**: [README.md](./README.md)
- **Detailed Setup**: [SETUP.md](./SETUP.md)
- **API Documentation**: [API.md](./API.md)
- **Copilot Instructions**: [.github/copilot-instructions.md](./.github/copilot-instructions.md)

## ❌ Having Issues?

### "Failed to initialize Google Sheets"
- Check your private key has `\n` characters
- Share your sheet with the service account email
- Verify Google Sheets API is enabled

### "CORS error" or "Cannot reach API"
- Make sure backend is running on port 5000
- Check `CORS_ORIGIN` in `.env`

### "Login fails"
- Verify backend is running (`http://localhost:5000/health`)
- Clear browser cache/localStorage
- Check admin credentials in `.env`

See [SETUP.md Troubleshooting](./SETUP.md#troubleshooting) for more help.

## 🎯 Next Steps

1. ✅ Explore the dashboard
2. ✅ Add some products
3. ✅ Add suppliers
4. ✅ Record a purchase
5. ✅ Record a sale
6. ✅ Check the analytics

## 📚 Learn More

- **Backend**: See `server/README.md`
- **Frontend**: See `client/README.md`
- **API**: See `API.md`

## 🆘 Quick Debugging

Check the backend is healthy:
```bash
curl http://localhost:5000/health
```

Should show:
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🎉 Success Checklist

- [ ] Google Sheets created and shared
- [ ] `.env` file configured
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] http://localhost:3000 loads
- [ ] Can login with default credentials
- [ ] Dashboard shows data
- [ ] Can create a product

All checked? You're ready to go! 🚀

---

**Need more help?** See the full [SETUP.md](./SETUP.md) guide.
