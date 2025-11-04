@echo off
setlocal enabledelayedexpansion
echo Starting local server on http://localhost:8000 …
powershell -NoProfile -Command "
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:8000/')
$listener.Start()
Write-Host 'Server running. Press Ctrl-C to stop.' -ForegroundColor Green
while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $url = $req.RawUrl -replace '\?.*$',''          # strip query
    $local = Join-Path (Get-Location) ($url.TrimStart('/').Replace('/','\'))
    if (Test-Path $local -PathType Container) { $local = Join-Path $local 'index.html' }
    if (!(Test-Path $local -PathType Leaf)) { $local = (Get-Location) + '\index.html' }
    try {
        $bytes = [System.IO.File]::ReadAllBytes($local)
        $mime  = if ($local -match '\.css$') { 'text/css' } elseif ($local -match '\.js$') { 'application/javascript' } elseif ($local -match '\.(png|jpg|jfif|jpeg)$') { 'image/jpeg' } else { 'text/html' }
        $ctx.Response.ContentType = $mime
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } catch {
        $ctx.Response.StatusCode = 404
    }
    $ctx.Response.Close()
}
$listener.Stop()
"
pause