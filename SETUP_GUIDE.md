# Krishi Mithra Local Setup

This guide runs the React frontend and Express backend on your computer while
using MongoDB Atlas for the database. Replace `C:\path\to\KRISHI-MITHRA` below
with the folder where you cloned or extracted the project.

## 1. Install Node.js

Install the current Node.js LTS release, then open PowerShell and check:

```powershell
node --version
npm.cmd --version
```

## 2. Install project dependencies

In PowerShell, run:

```powershell
Set-Location 'C:\path\to\KRISHI-MITHRA'
npm.cmd install

Set-Location 'C:\path\to\KRISHI-MITHRA\backend'
npm.cmd install
```

## 3. Configure the database connection

Create the backend environment file:

```powershell
Set-Location 'C:\path\to\KRISHI-MITHRA'
notepad .\backend\.env
```

If Notepad asks whether to create the file, choose **Yes**. Add the Atlas
connection string on one line:

```text
MONGO_URI=mongodb+srv://<database-user>:<URL-encoded-password>@<cluster-host>/agrismart?retryWrites=true&w=majority&appName=Cluster0
```

Replace the placeholders with the values from Atlas **Database → Connect →
Drivers**. Use the database user's password, not your Atlas sign-in password.
URL-encode special characters in the password. Do not add quotes or spaces
around the value, and do not share or commit this file.

Save and close Notepad. The `.env` file is ignored by Git.

## 4. Start the backend

In a PowerShell window:

```powershell
Set-Location 'C:\path\to\KRISHI-MITHRA\backend'
npm.cmd run dev
```

Wait for `MongoDB Connected Successfully` and `SERVER IS LIVE` before continuing.
Keep this window open.

## 5. Start the frontend

Open a second PowerShell window:

```powershell
Set-Location 'C:\path\to\KRISHI-MITHRA'
npm.cmd run dev -- --port 5173
```

Open `http://localhost:5173` in your browser. Keep both terminal windows open
while using the local app.

## Troubleshooting

- **MONGO_URI is not configured:** Confirm `backend\.env`
  exists and contains a `MONGO_URI` line.
- **Invalid scheme:** The value must start with `mongodb://` or
  `mongodb+srv://`; remove quotes, `MONGO_URI=`, and extra spaces from the value.
- **Authentication failed:** Check the Atlas database username and password.
  URL-encode special characters in the password.
- **Server selection or network timeout:** Check that the Atlas Network Access
  list permits your computer's public IP. Avoid `0.0.0.0/0` when possible because
  it permits connections from any IP.
- **Port already in use:** Close the terminal already running that service, or
  change the port and corresponding frontend API configuration.

Use the two-terminal instructions above rather than `Start_Krishi_Mithra.bat`.
That batch file stops all `node.exe` processes before starting the project.
