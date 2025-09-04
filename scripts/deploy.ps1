# set app ID from environment
$APP_ID = $env:APP_ID
if (-not $APP_ID) {
    Write-Host "Error: APP_ID environment variable not set."
    Write-Host "Please set it with: $env:APP_ID=<your-app-id>"
    exit 1
}

# deploy/update app
Write-Host "Updating DigitalOcean App with ID $APP_ID..."
doctl apps update $APP_ID --spec app.yaml
if ($LASTEXITCODE -ne 0) { Write-Host "App update failed"; exit 1 }

Write-Host "Deployment initiated. Check the app logs to see progress:"
Write-Host "doctl apps logs $APP_ID"
