@echo off
rem Phong Van - mo lai trinh soan Godot voi san thu (res://canh/san_thu.tscn).
rem Tim Godot: bien GODOT_EXE, roi Godot 4.8 trong Downloads cua chu may, roi 4.7.2 o D:\TramGio-CongCu, roi Godot*.exe trong PATH.
setlocal EnableExtensions
set "DUAN=%~dp0."
set "GODOT="

if defined GODOT_EXE if exist "%GODOT_EXE%" set "GODOT=%GODOT_EXE%"
if not defined GODOT if exist "%USERPROFILE%\Downloads\Godot_v4.8-stable_win64.exe\Godot_v4.8-stable_win64.exe" set "GODOT=%USERPROFILE%\Downloads\Godot_v4.8-stable_win64.exe\Godot_v4.8-stable_win64.exe"
if not defined GODOT if exist "D:\TramGio-CongCu\Godot-4.7.2\Godot_v4.7.2-stable_win64.exe" set "GODOT=D:\TramGio-CongCu\Godot-4.7.2\Godot_v4.7.2-stable_win64.exe"
if not defined GODOT for /f "delims=" %%F in ('where Godot*.exe 2^>nul') do call :xet "%%F"
if not defined GODOT goto :khongthay

if not exist "%DUAN%\project.godot" goto :khongduan

start "" "%GODOT%" --editor --path "%DUAN%" res://canh/san_thu.tscn
endlocal
exit /b 0

:xet
if defined GODOT exit /b 0
echo %~nx1| find /i "_console" >nul
if errorlevel 1 set "GODOT=%~1"
exit /b 0

:khongthay
echo Khong thay Godot. Dat bien GODOT_EXE tro toi tep Godot*.exe,
echo hoac them Godot vao PATH, hoac dat o D:\TramGio-CongCu\Godot-4.7.2\.
pause
endlocal
exit /b 1

:khongduan
echo Khong thay project.godot trong "%DUAN%".
pause
endlocal
exit /b 1
