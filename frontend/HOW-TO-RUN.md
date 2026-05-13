# 🎓 Web of Education — How to Run on Your Laptop

## Step 1: Install Node.js (one-time setup)

1. Go to **https://nodejs.org**
2. Click the big green button that says **"LTS"** (recommended)
3. Download and install it (just click Next → Next → Finish)
4. To check it worked: open a terminal and type `node --version` — you should see a version number like `v20.x.x`

---

## Step 2: Run the App

### On Windows:
1. Open the `web-of-education` folder
2. Double-click **`start-windows.bat`**
3. A black window (terminal) will appear — wait for it to say **"Local: http://localhost:5173"**
4. Open your browser and go to: **http://localhost:5173**

### On Mac:
1. Open **Terminal** (search for it with Cmd+Space)
2. Type `cd ` (with a space after), then drag the `web-of-education` folder into the terminal window, then press Enter
3. Run: `bash start-mac-linux.sh`
4. Wait for it to say **"Local: http://localhost:5173"**
5. Open your browser and go to: **http://localhost:5173**

### On Linux:
1. Open a terminal
2. Navigate to the folder: `cd /path/to/web-of-education`
3. Make the script executable: `chmod +x start-mac-linux.sh`
4. Run: `./start-mac-linux.sh`
5. Open your browser and go to: **http://localhost:5173**

---

## What happens on first run?

The first time you start the app, it will automatically:
- Install all required packages (takes 2–3 minutes)
- Start the development server

Next time you run it, it will start much faster (packages are already installed).

---

## How to Stop the App

Press **Ctrl + C** in the terminal window.

---

## Troubleshooting

**"npm is not recognized" / "command not found: npm"**
→ Node.js is not installed. Go back to Step 1.

**Port already in use**
→ The app tries port 5173. If something else is using it, Vite will automatically try 5174, 5175, etc. Just check the terminal for the actual URL.

**Black screen in browser**
→ Wait a few more seconds and refresh the page.

**Permission denied (Mac/Linux)**
→ Run: `chmod +x start-mac-linux.sh` then try again.

---

## App Features

- 📚 **Subjects** — Physics, Mathematics, Chemistry, and more
- 🧪 **Virtual Labs** — Interactive simulations (pendulum, atom builder, sorting)
- 📝 **Quizzes** — Test your knowledge with instant feedback
- 🤖 **AI Chatbot** — Ask questions about what you're studying
- 🏆 **Leaderboard** — See how you rank
- 📊 **Progress Dashboard** — Track your learning journey

All data is saved locally in your browser — no account or internet needed after first launch!
