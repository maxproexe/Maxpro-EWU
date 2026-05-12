@echo off
echo ========================================
echo   East West University Website
echo   Deployment to Vercel
echo ========================================
echo.
echo This script will help you deploy the EWU website to Vercel.
echo.
echo Prerequisites:
echo - Create a Vercel account at https://vercel.com
echo - Install Vercel CLI: npm install -g vercel
echo.
echo Steps:
echo 1. Login to Vercel: vercel login
echo 2. Deploy: vercel --prod
echo.
echo If you don't have Node.js/npm installed, use the web interface:
echo 1. Go to https://vercel.com/new
echo 2. Upload this project folder
echo 3. Deploy
echo.
echo Press any key to open Vercel website...
pause > nul
start https://vercel.com/new
echo.
echo Deployment guide opened in browser.
echo Follow the instructions to upload your project.
pause