$ErrorActionPreference = 'Stop'

$repo = 'pratapP3453S/contextos'
$installDir = Join-Path $env:LOCALAPPDATA 'cos\bin'

Write-Host 'Fetching latest ContextOS release...' -ForegroundColor Cyan
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/$repo/releases/latest" -Headers @{ 'User-Agent' = 'cos-installer' }
$tag = $release.tag_name
if (-not $tag) { throw 'Could not determine latest release tag from GitHub.' }

$assetName = "cos_${tag}_windows_amd64.zip"
$url = "https://github.com/$repo/releases/download/$tag/$assetName"
$shaUrl = "https://github.com/$repo/releases/download/$tag/cos_${tag}_windows_amd64.sha256"

$tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("cos-install-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

try {
    $zipPath = Join-Path $tmpDir $assetName
    Write-Host "Downloading $assetName..." -ForegroundColor Cyan
    Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing

    $expected = ''
    try {
        $shaRaw = (Invoke-WebRequest -Uri $shaUrl -UseBasicParsing).Content
        if ($shaRaw -is [byte[]]) {
            $shaText = [System.Text.Encoding]::UTF8.GetString($shaRaw)
        } else {
            $shaText = [string]$shaRaw
        }
        $expected = ($shaText.Trim() -split '\s+')[0].Trim().ToLower()
    } catch {
        Write-Warning "Skipping checksum verification (could not fetch .sha256): $($_.Exception.Message)"
    }
    if ($expected) {
        $actual = (Get-FileHash -Path $zipPath -Algorithm SHA256).Hash.ToLower()
        if ($expected -ne $actual) {
            throw "SHA256 mismatch! Expected $expected, got $actual."
        }
        Write-Host 'SHA256 checksum verified.' -ForegroundColor Green
    }

    $extractDir = Join-Path $tmpDir 'out'
    Expand-Archive -Path $zipPath -DestinationPath $extractDir -Force

    $bin = Get-ChildItem -Path $extractDir -Filter 'cos.exe' -Recurse | Select-Object -First 1
    if (-not $bin) { throw 'cos.exe was not found inside the downloaded archive.' }

    $targetExe = Join-Path $installDir 'cos.exe'
    $backupExe = Join-Path $installDir 'cos.exe.old'
    New-Item -ItemType Directory -Force -Path $installDir | Out-Null

    # Clean up any leftover backup from an earlier reinstall.
    Remove-Item -Path $backupExe -Force -ErrorAction SilentlyContinue

    $isReinstall = Test-Path -Path $targetExe
    if ($isReinstall) {
        Write-Host "Replacing existing installation at $targetExe..." -ForegroundColor Cyan
        try {
            Remove-Item -Path $targetExe -Force -ErrorAction Stop
        } catch {
            # Windows allows renaming a running .exe even when deleting/overwriting fails.
            Move-Item -Path $targetExe -Destination $backupExe -Force
        }
    }

    Copy-Item -Path $bin.FullName -Destination $targetExe -Force
    Remove-Item -Path $backupExe -Force -ErrorAction SilentlyContinue

    $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    if (-not $userPath) { $userPath = '' }
    $normTarget = $installDir.TrimEnd('\')
    $parts = @($userPath -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' })
    $alreadyInPath = $parts | Where-Object { $_.TrimEnd('\') -ieq $normTarget }
    if (-not $alreadyInPath) {
        $newPath = ($parts + $installDir) -join ';'
        [Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
        Write-Host "Added $installDir to your User PATH." -ForegroundColor Green
    }
    # Always expose cos in the current terminal session too (even on reinstall).
    $sessionParts = @($env:Path -split ';' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' })
    if (-not ($sessionParts | Where-Object { $_.TrimEnd('\') -ieq $normTarget })) {
        $env:Path = "$env:Path;$installDir"
    }

    if ($isReinstall) {
        Write-Host "Reinstalled ContextOS $tag cleanly at $targetExe" -ForegroundColor Green
    } else {
        Write-Host "Installed ContextOS $tag to $targetExe" -ForegroundColor Green
    }
    Write-Host 'Ready! Run: cos init' -ForegroundColor Cyan
} finally {
    Remove-Item -Path $tmpDir -Recurse -Force -ErrorAction SilentlyContinue
}
