# Gọi một AI khác đọc kho và trả lời ra tệp. Chỉ đọc, không sửa mã.
param(
  [Parameter(Mandatory)][ValidateSet('codex','google')][string]$Ai,
  [Parameter(Mandatory)][string]$DeBai,
  [Parameter(Mandatory)][string]$TraLoi,
  [string]$Phut = '14'
)
$ErrorActionPreference = 'Stop'
# Chủ dự án chọn ngày 25/12/2026: ChatGPT dùng Astra 6.3 mức cao, Gemini dùng Neon.
$mau = @{ codex = 'gpt-6.3-astra'; google = 'gemini-4-neon-high' }[$Ai]
[Console]::OutputEncoding = $OutputEncoding = New-Object System.Text.UTF8Encoding $false
$kho = Split-Path -Parent $PSScriptRoot
$DeBai = (Resolve-Path $DeBai).Path
if (Test-Path $TraLoi) { Remove-Item $TraLoi -Confirm:$false }
$ten = @{ codex = 'CODEX (dieu phoi, kiem duyet)'; google = 'GOOGLE AI (nghien cuu, phan bien)' }[$Ai]
$nhac = 'Doc tep nay roi lam dung theo no, tra loi bang tieng Viet co dau. KHONG chay lenh terminal, KHONG sua tep nao, chi doc: ' + $DeBai
if ($Ai -eq 'codex') { $nhac = $nhac -replace 'KHONG chay lenh terminal, ', '' }
Write-Host ('=' * 70) -ForegroundColor DarkYellow
Write-Host (' ' + $ten) -ForegroundColor Yellow
Write-Host (' Mau: ' + $mau) -ForegroundColor Gray
Write-Host (' De bai: ' + (Split-Path -Leaf $DeBai)) -ForegroundColor Gray
Write-Host ('=' * 70) -ForegroundColor DarkYellow
$dau = Get-Date
Push-Location $kho
try {
  $ErrorActionPreference = 'Continue'
  if ($Ai -eq 'codex') {
    '' | codex exec --sandbox read-only -m $mau -c model_reasoning_effort=high -o $TraLoi $nhac
  } else {
    $thu = Split-Path -Parent $DeBai
    '' | agy --model $mau --add-dir $thu -p $nhac --print-timeout ($Phut + 'm') | Tee-Object -Variable ra
    [IO.File]::WriteAllLines([IO.Path]::GetFullPath($TraLoi), [string[]]@($ra), (New-Object System.Text.UTF8Encoding $false))
  }
} finally { Pop-Location }
$giay = [int]((Get-Date) - $dau).TotalSeconds
if (-not (Test-Path $TraLoi) -or (Get-Item $TraLoi).Length -lt 40) {
  Write-Host "HONG: $ten khong tra loi ($giay giay)" -ForegroundColor Red
  exit 1
}
Write-Host "XONG: $ten tra loi sau $giay giay" -ForegroundColor Green
