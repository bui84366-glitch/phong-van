<#
.SYNOPSIS
  Kiem du an Godot bang ba buoc headless: --import, -s res://thu/chay.gd, -s res://thu/mo_dong.gd (thay --quit-after 10 vi dung dot ngot, khong de may am thanh giai phong).
.EXAMPLE
  .\dieu-phoi\kiem-godot.ps1 -Godot "D:\TramGio-CongCu\Godot-4.7.2\Godot_v4.7.2-stable_win64.exe"
  Tuong thich PowerShell 5.1 va pwsh. Log chi nam trong thu muc tam, xoa ngay khi xong.
#>
param(
    [Parameter(Mandatory = $true)][string]$Godot,
    [string]$DuAn,
    [int]$ChoToiDaGiay = 600
)

$ErrorActionPreference = 'Stop'

if (-not $DuAn) { $DuAn = Join-Path (Split-Path -Parent $PSScriptRoot) 'godot' }
if (-not (Test-Path -LiteralPath $Godot -PathType Leaf)) { throw "Khong thay Godot: $Godot" }
if (-not (Test-Path -LiteralPath (Join-Path $DuAn 'project.godot'))) { throw "Khong thay project.godot trong: $DuAn" }
$Godot = (Resolve-Path -LiteralPath $Godot).Path
$DuAn = (Resolve-Path -LiteralPath $DuAn).Path

# Uu tien ban *_console.exe de lay duoc dau ra.
if ($Godot -notmatch '_console\.exe$') {
    $console = [System.IO.Path]::ChangeExtension($Godot, $null).TrimEnd('.') + '_console.exe'
    if (Test-Path -LiteralPath $console -PathType Leaf) { $Godot = $console }
}

function Chay-Buoc {
    param([string]$Ten, [string[]]$Tham)
    $log = Join-Path ([System.IO.Path]::GetTempPath()) ('kiem-godot-' + [guid]::NewGuid().ToString('N') + '.log')
    $loi = $log + '.err'
    try {
        Write-Host "== $Ten" -ForegroundColor Cyan
        $chuoi = ($Tham | ForEach-Object { if ($_ -match '\s') { '"' + $_ + '"' } else { $_ } }) -join ' '
        $p = Start-Process -FilePath $Godot -ArgumentList $chuoi -WorkingDirectory $DuAn -NoNewWindow -PassThru `
            -RedirectStandardOutput $log -RedirectStandardError $loi
        $null = $p.Handle
        if (-not $p.WaitForExit($ChoToiDaGiay * 1000)) {
            try { $p.Kill() } catch { }
            throw "$Ten : qua $ChoToiDaGiay giay, da dung."
        }
        $p.WaitForExit()
        $ma = $p.ExitCode
        $dong = @()
        foreach ($f in @($log, $loi)) {
            if (Test-Path -LiteralPath $f) { $dong += @(Get-Content -LiteralPath $f -ErrorAction SilentlyContinue) }
        }
        $dong | ForEach-Object { Write-Host $_ }
        $co = @($dong | Where-Object { $_ -match '^\s*(SCRIPT ERROR|ERROR):' })
        if ($ma -ne 0) { throw "$Ten : Godot tra ma $ma." }
        if ($co.Count -gt 0) { throw "$Ten : ma 0 nhung log co $($co.Count) dong loi, dong dau: $($co[0])" }
        Write-Host "OK: $Ten" -ForegroundColor Green
    }
    finally {
        Remove-Item -LiteralPath $log, $loi -Force -ErrorAction SilentlyContinue
    }
}

try {
    Chay-Buoc 'Nhap du an (--import)' @('--headless', '--path', $DuAn, '--import')
    Chay-Buoc 'Bai kiem (res://thu/chay.gd)' @('--headless', '--path', $DuAn, '-s', 'res://thu/chay.gd')
    Chay-Buoc 'Mo canh chinh, 10 khung, dong cua so dung luong (res://thu/mo_dong.gd)' @('--headless', '--path', $DuAn, '-s', 'res://thu/mo_dong.gd')
}
catch {
    Write-Host "THAT BAI: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
Write-Host 'DAT: ca ba buoc khong loi.' -ForegroundColor Green
exit 0
