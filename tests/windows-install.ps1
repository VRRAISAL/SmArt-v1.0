# Installs SmArt the way a person does, looks at everything it leaves behind, and removes it again.
# For a Windows computer that may be changed, such as GitHub's. Phases: install, drive, remove.
param([Parameter(Mandatory)][string]$Phase, [string]$Setup = '', [string]$Out = 'results')
$ErrorActionPreference = 'Stop'; New-Item -ItemType Directory -Force $Out | Out-Null; $Out = (Resolve-Path $Out).Path; $script:bad = 0; $script:said = @()
function Say($t) { $script:said += $t; Write-Host $t }
function Must($ok, $t) { if ($ok) { Say "OK     $t" } else { Say "FAULT  $t"; $script:bad++ } }
function Done { $script:said | Set-Content (Join-Path $Out "$Phase.txt") -Encoding utf8; if ($env:GITHUB_ACTIONS) { $m = ($script:said -join "`n") -replace '%', '%25' -replace "`n", '%0A'; $k = if ($script:bad) { 'error' } else { 'notice' }; Write-Host "::$k title=Windows, $Phase::$m" }; exit $(if ($script:bad) { 1 } else { 0 }) }
function Installed { Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*' -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName -like 'SmArt*' } | Select-Object -First 1 }
$shell = New-Object -ComObject WScript.Shell; $desktop = [Environment]::GetFolderPath('Desktop'); $start = [Environment]::GetFolderPath('Programs'); $mine = Join-Path ([IO.Path]::GetPathRoot($PSScriptRoot)) 'SmArt v1.0'; $links = @("$desktop\SmArt.lnk", "$start\SmArt.lnk")

if ($Phase -eq 'install') {
  # A folder like the one people have: the installer beside their own pictures.
  Add-Type -AssemblyName System.Drawing; New-Item -ItemType Directory -Force "$mine\Images" | Out-Null; Copy-Item (Join-Path $PSScriptRoot '..\Start-SmArt.bat') $mine
  foreach ($i in 1..4) { $b = New-Object Drawing.Bitmap 1200, 900; $g = [Drawing.Graphics]::FromImage($b); $g.Clear([Drawing.Color]::FromArgb(40 * $i, 120, 220 - 30 * $i)); $g.FillEllipse([Drawing.Brushes]::Gold, 300, 200, 600, 500); $b.Save("$mine\Images\Garden_0$i.jpg", [Drawing.Imaging.ImageFormat]::Jpeg); $g.Dispose(); $b.Dispose() }
  $file = Join-Path $mine (Split-Path $Setup -Leaf); Copy-Item $Setup $file -Force
  $t = Get-Date; $p = Start-Process $file '/S' -Wait -PassThru; $s = [int]((Get-Date) - $t).TotalSeconds; Must ($p.ExitCode -eq 0) "Installed in $s seconds without a question, code $($p.ExitCode)"
  $r = Installed; Must ($null -ne $r) "Listed under Apps: $($r.DisplayName) $($r.DisplayVersion), $($r.Publisher)"; $dir = Split-Path ($r.UninstallString -replace '^"([^"]+)".*$', '$1'); $exe = Join-Path $dir 'SmArt.exe'; Must (Test-Path $exe) "SmArt.exe is there, $([int]((Get-ChildItem $dir -Recurse | Measure-Object Length -Sum).Sum / 1MB)) MB in all"
  $v = (Get-Item $exe).VersionInfo; Must ($v.ProductName -eq 'SmArt' -and $v.CompanyName -like 'VRR AI*') "Properties: $($v.ProductName) $($v.ProductVersion), $($v.CompanyName), $($v.LegalCopyright)"
  foreach ($l in $links) { $to = if (Test-Path $l) { $shell.CreateShortcut($l).TargetPath } else { 'missing' }; Must ($to -eq $exe) "Shortcut $(Split-Path (Split-Path $l) -Leaf)\SmArt opens $(if ($to -eq $exe) { 'SmArt' } else { $to })" }
  $home1 = [IO.File]::ReadAllText("$dir\resources\home.txt", [Text.Encoding]::Unicode).Trim([char]0xFEFF); Must ($home1 -eq $mine) "Remembers the folder it was installed from"
  # Its own check, with the folder it finds by itself.
  $p = Start-Process $exe '--check', "--report=`"$Out`"" -Wait -PassThru -RedirectStandardOutput "$Out\check-out.txt"; $rep = Get-ChildItem $Out -Filter 'SmArt check*.txt' | Select-Object -Last 1; Must ($p.ExitCode -eq 0) "The check of this computer ends with code $($p.ExitCode)"
  if ($rep) { Get-Content $rep.FullName -Encoding utf8 | Where-Object { $_ } | ForEach-Object { Say "       $_" }; Must ((Get-Content $rep.FullName -Raw) -match 'SmArt v1.0\\Images') 'It opened the Images folder by itself' }
  # Started like a person does, with a double-click on the desktop.
  $t = Get-Date; Invoke-Item $links[0]; $w = $null; foreach ($i in 1..80) { Start-Sleep -Milliseconds 250; $w = Get-Process SmArt -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1; if ($w) { break } }; Must ($null -ne $w) "The desktop shortcut opens the window after $([math]::Round(((Get-Date) - $t).TotalSeconds, 1)) s: $($w.MainWindowTitle)"
  Start-Sleep 6; $h = Invoke-RestMethod http://localhost:4870/api/hello -Headers @{ 'x-smart-hello' = '1' }; Must ($h.folder.path -eq "$mine\Images" -and -not $h.folder.away) "Its folder is $($h.folder.name)"
  try { Add-Type -AssemblyName System.Windows.Forms; $a = [Windows.Forms.Screen]::PrimaryScreen.Bounds; $b = New-Object Drawing.Bitmap $a.Width, $a.Height; $g = [Drawing.Graphics]::FromImage($b); $g.CopyFromScreen($a.Location, [Drawing.Point]::Empty, $a.Size); $b.Save("$Out\screen.png"); Say "       Screen $($a.Width) x $($a.Height)" } catch { Say "       No picture of the screen: $_" }
  # A newer version over a running one.
  $p = Start-Process $file '/S' -Wait -PassThru; Must ($p.ExitCode -eq 0 -and (Test-Path $exe)) "Installing over the open program works, code $($p.ExitCode)"; Get-Process SmArt -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 1
  if ($env:GITHUB_ENV) { "SMART_EXE=$exe" | Out-File $env:GITHUB_ENV -Append -Encoding utf8 }; Done
}
if ($Phase -eq 'drive') {
  # The pictures lie on another drive, as with Google Drive, an old copy is still on this computer, and the installer is started from the Downloads folder.
  $exe = Join-Path (Split-Path ((Installed).UninstallString -replace '^"([^"]+)".*$', '$1')) 'SmArt.exe'; $aside = "$mine old"; Rename-Item $mine $aside; $far = 'R:'; $cloud = Join-Path $env:TEMP 'cloud'; New-Item -ItemType Directory -Force "$cloud\My Drive" | Out-Null; Copy-Item $aside "$cloud\My Drive\SmArt" -Recurse; subst $far $cloud; $there = "$far\My Drive\SmArt\Images"
  $down = Join-Path $env:TEMP 'down'; New-Item -ItemType Directory -Force $down | Out-Null; $file = Join-Path $down (Split-Path $Setup -Leaf); Copy-Item $Setup $file -Force; if (Test-Path "$env:APPDATA\SmArt") { Rename-Item "$env:APPDATA\SmArt" 'SmArt-aside' }
  function Ask { Invoke-RestMethod http://localhost:4870/api/hello -Headers @{ 'x-smart-hello' = '1' } }
  try {
    $p = Start-Process $file '/S' -Wait -PassThru; $p = Start-Process $exe '--check', "--report=`"$Out\drive`"" -Wait -PassThru; $rep = Get-ChildItem "$Out\drive" -Filter '*.txt' | Select-Object -Last 1; $text = Get-Content $rep.FullName -Raw; Must ($p.ExitCode -eq 0) "Its check ends with code $($p.ExitCode)"; Must ($text.Contains("${there}: saving and reading work")) 'Started from Downloads, it finds the pictures on the other drive by itself, not the old copy'; Must ($text -match '4 pictures') 'All four pictures are there'
    # The next day the drive is away, as when Google Drive has not started yet.
    Start-Process $exe | Out-Null; Start-Sleep 5; Get-Process SmArt | Stop-Process -Force; Start-Sleep 1; subst $far /d; Start-Process $exe | Out-Null; $h = $null; foreach ($i in 1..40) { Start-Sleep -Milliseconds 500; try { $h = Ask; break } catch { } }
    Must ($null -ne $h -and $h.folder.away -and $h.folder.path -like "$far\My Drive\SmArt*") "Without the drive SmArt still opens, and knows that the folder is away: $($h.folder.path)"; subst $far $cloud; Start-Sleep 1; $h = Ask; Must (-not $h.folder.away -and $h.folder.path -eq $there) "When the drive is back, so are the pictures: $($h.folder.path)"
    # And the day after that the drive has another letter.
    Get-Process SmArt | Stop-Process -Force; Start-Sleep 1; subst $far /d; subst S: $cloud; Start-Process $exe | Out-Null; $h = $null; foreach ($i in 1..40) { Start-Sleep -Milliseconds 500; try { $h = Ask; break } catch { } }; Must ($null -ne $h -and -not $h.folder.away -and $h.folder.path -eq $there.Replace($far, 'S:')) "With another drive letter the pictures are found as well: $($h.folder.path)"
  } catch { Must $false "Stopped: $_" } finally { Get-Process SmArt -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 1; foreach ($d in $far, 'S:') { subst $d /d 2>$null }; Rename-Item $aside $mine; if (Test-Path "$env:APPDATA\SmArt-aside") { Remove-Item "$env:APPDATA\SmArt" -Recurse -Force -ErrorAction SilentlyContinue; Rename-Item "$env:APPDATA\SmArt-aside" 'SmArt' } }
  Done
}
if ($Phase -eq 'remove') {
  $r = Installed; $un = $r.UninstallString -replace '^"([^"]+)".*$', '$1'; $dir = Split-Path $un; Start-Process $un '/S' -Wait; foreach ($i in 1..60) { if (-not (Test-Path "$dir\SmArt.exe") -and -not (Installed)) { break }; Start-Sleep -Milliseconds 500 }
  Must (-not (Test-Path "$dir\SmArt.exe")) 'The program is gone'; Must (-not (Installed)) 'It is no longer listed under Apps'; foreach ($l in $links) { Must (-not (Test-Path $l)) "Shortcut $(Split-Path (Split-Path $l) -Leaf)\SmArt is gone" }
  Must ((Get-ChildItem "$mine\Images" -Filter *.jpg).Count -eq 4) 'All pictures are still there'; Must (Test-Path "$env:APPDATA\SmArt\smart.config.json") 'Settings are kept for the next time'; Done
}
