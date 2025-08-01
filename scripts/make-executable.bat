@echo off
REM Make shell scripts executable on Windows

echo Making scripts executable...

REM Make scripts executable (Windows equivalent)
attrib +R scripts\blue-green-deploy.sh
attrib +R scripts\rollback.sh

echo Scripts are now ready for execution.
echo.
echo Available scripts:
echo - scripts/blue-green-deploy.sh
echo - scripts/rollback.sh
echo.
echo For Linux/Mac, run: chmod +x scripts/*.sh
echo.
pause
