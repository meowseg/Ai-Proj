@echo off
echo AI Study Buddy - Full Stack Setup
echo -----------------------------------

echo [1/4] Installing Client Dependencies...
cd client
call npm install
cd ..

echo [2/4] Installing Server Dependencies...
cd server
call npm install
cd ..

echo [3/4] Initializing Environment Files...
if not exist server\.env copy .env.example server\.env
if not exist client\.env.local copy .env.example client\.env.local

echo [4/4] Finalizing...
echo.
echo SUCCESS! AI Study Buddy is ready for launch.
echo.
echo IMPORTANT: 
echo 1. Open 'server/.env' and 'client/.env.local'
echo 2. Paste your Gemini, Clerk, and Supabase keys.
echo 3. Run 'npm run dev' in both folders to start the app.
echo.
echo The app will run in "Demo Mode" if keys are missing.
pause
