@echo off
cd /d d:\Portfolio
if exist src\components\Starfield.jsx del /f src\components\Starfield.jsx
if exist src\components\Navbar.jsx del /f src\components\Navbar.jsx
if exist src\components\Header.jsx del /f src\components\Header.jsx
if exist src\components\Footer.jsx del /f src\components\Footer.jsx
if exist src\components\ProfileCard.jsx del /f src\components\ProfileCard.jsx
if exist src\components\ContentPanel.jsx del /f src\components\ContentPanel.jsx
if exist src\tabs rd /s /q src\tabs
echo CLEANUP DONE
dir /b src\components\
echo ---
dir /b public\
