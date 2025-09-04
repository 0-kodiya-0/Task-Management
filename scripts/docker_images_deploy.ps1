# set registry from environment, default to "my-registry"
$MY_REGISTRY = $env:MY_REGISTRY

$BACKEND_IMAGE = "registry.digitalocean.com/$MY_REGISTRY/backend:latest"
$FRONTEND_IMAGE = "registry.digitalocean.com/$MY_REGISTRY/frontend:latest"

# login
Write-Host "Logging into DigitalOcean registry..."
doctl registry login
if ($LASTEXITCODE -ne 0) { Write-Host "Registry login failed"; exit 1 }

# build images
Write-Host "Building backend image..."
docker build --target backend-production -t backend-image . 
if ($LASTEXITCODE -ne 0) { Write-Host "Backend build failed"; exit 1 }

Write-Host "Building frontend image..."
docker build --target frontend-production -t frontend-image .
if ($LASTEXITCODE -ne 0) { Write-Host "Frontend build failed"; exit 1 }

# tag images
docker tag backend-image $BACKEND_IMAGE
docker tag frontend-image $FRONTEND_IMAGE

# push images
Write-Host "Pushing backend image..."
docker push $BACKEND_IMAGE
if ($LASTEXITCODE -ne 0) { Write-Host "Backend push failed"; exit 1 }

Write-Host "Pushing frontend image..."
docker push $FRONTEND_IMAGE
if ($LASTEXITCODE -ne 0) { Write-Host "Frontend push failed"; exit 1 }

Write-Host "Done! Both images have been pushed."
