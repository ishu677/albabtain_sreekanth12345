# Script to continuously delete corrupted Gradle cache during build
$corruptedPath = "$env:USERPROFILE\.gradle\caches\transforms-4\6e7c7f8f4088a7a4c537736dd4c7c73d"
while ($true) {
    if (Test-Path $corruptedPath) {
        Remove-Item -Recurse -Force $corruptedPath -ErrorAction SilentlyContinue
        Write-Host "Deleted corrupted cache folder"
    }
    Start-Sleep -Milliseconds 500
}
