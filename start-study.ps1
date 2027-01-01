# ASCII only on purpose: Windows PowerShell 5.1 misreads BOM-less UTF-8 text.
$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$port = 8788
$url = "http://127.0.0.1:$port/"

function Test-StudySite {
    try {
        $response = Invoke-WebRequest -Uri ($url + "index.html") -UseBasicParsing -TimeoutSec 2
        return ($response.StatusCode -eq 200 -and $response.Content -like "*Starry-Xingyuan*")
    } catch {
        return $false
    }
}

function Find-Python {
    $cmd = Get-Command python.exe -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.Source) { return $cmd.Source }
    $candidates = @(
        (Join-Path $env:LOCALAPPDATA "Programs\Python\Python315\python.exe"),
        (Join-Path $env:LOCALAPPDATA "Programs\Python\Python314\python.exe"),
        (Join-Path $env:LOCALAPPDATA "Programs\Python\Python313\python.exe")
    )
    foreach ($candidate in $candidates) {
        if (Test-Path -LiteralPath $candidate) { return $candidate }
    }
    $py = Get-Command py.exe -ErrorAction SilentlyContinue
    if ($py -and $py.Source) { return $py.Source }
    return $null
}

if (-not (Test-StudySite)) {
    $python = Find-Python
    if (-not $python) {
        Write-Host "[ERROR] Python 3 was not found. Please install Python or run the site with another static HTTP server."
        exit 1
    }
    $runtimeDir = Join-Path $root ".runtime"
    if (-not (Test-Path -LiteralPath $runtimeDir)) { New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null }
    $serverArgs = @("-m", "http.server", "$port", "--bind", "127.0.0.1", "--directory", $root)
    $server = Start-Process -FilePath $python -ArgumentList $serverArgs -WindowStyle Hidden -PassThru
    Set-Content -LiteralPath (Join-Path $runtimeDir "server.pid") -Value $server.Id -Encoding Ascii
    $ready = $false
    for ($i = 0; $i -lt 35; $i++) {
        Start-Sleep -Milliseconds 300
        if ($server.HasExited) { break }
        if (Test-StudySite) { $ready = $true; break }
    }
    if (-not $ready) {
        Write-Host "[ERROR] The local server did not become ready on port $port."
        Write-Host "Another program may be using this port. Try closing old instances or restarting Windows."
        exit 1
    }
}

Write-Host ""
Write-Host "  Xingyuan Study is ready."
Write-Host "  URL: $url"
Write-Host ""
try {
    Start-Process $url
    Write-Host "  Browser opened. This launcher window will close automatically."
    Start-Sleep -Milliseconds 900
    exit 0
} catch {
    Write-Host "[ERROR] The browser could not be opened automatically."
    Write-Host "Please open this address manually: $url"
    exit 1
}
