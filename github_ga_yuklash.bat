@echo off
chcp 65001 >nul
color 0A
echo ===================================================
echo     GitHub-ga Avtomatik Yuklash Dasturi
echo ===================================================
echo.
echo Bu dastur kodlaringizni to'g'ridan-to'g'ri GitHub ga yuklaydi.
echo Eslatma: Avval github.com saytidan yangi bo'sh repozitoriy ochgan bo'lishingiz kerak.
echo.

set /p url="Iltimos, GitHub repozitoriyangiz havolasini (URL) kiriting: "

if "%url%"=="" (
    echo.
    echo XATOLIK: Havola kiritilmadi! Dastur to'xtatildi.
    pause
    exit
)

echo.
echo 1. Fayllar tayyorlanmoqda...
git add .
git commit -m "Sayt uchun yangilanishlar" >nul 2>&1

echo 2. GitHub tarmog'iga ulanmoqda...
git remote remove origin >nul 2>&1
git remote add origin %url%

echo 3. Ma'lumotlar yuklanmoqda (Iltimos kuting)...
git branch -M main
git push -u origin main

echo.
echo ===================================================
echo   TAYYOR! Kodlaringiz GitHub ga muvaffaqiyatli yuklandi.
echo ===================================================
pause
