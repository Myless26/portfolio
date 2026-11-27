@echo off
cd /d d:\Portfolio
if not exist src\assets mkdir src\assets
copy /y public\CCNA.jpg src\assets\CCNA.jpg
copy /y public\Gojo.gif src\assets\GOJO.gif
copy /y public\Profile.png src\assets\PROFILE.png
copy /y public\purple.gif src\assets\PURPLE.gif
dir src\assets\
echo ALL ASSETS COPIED
