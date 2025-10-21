@echo off
echo Creating .env file...
echo.

(
echo PORT=5000
echo NODE_ENV=development
echo.
echo # Your MongoDB Atlas Connection
echo MONGODB_URI=mongodb+srv://EventManagment:root@cluster0.fztxyll.mongodb.net/event-booking?retryWrites=true^&w=majority^&appName=Cluster0
) > .env

echo ✅ .env file created successfully!
echo.
echo Now run: npm start
echo.
pause
