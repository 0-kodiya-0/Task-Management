# --- 1. Create frontend .env with default values ---
$frontendEnv = "frontend\.env"
Write-Host "Creating $frontendEnv with default values..."
@"
VITE_API_URL=http://localhost:5000/api
"@ | Out-File -FilePath $frontendEnv -Encoding utf8

# --- 2. Create backend .env with default values ---
$backendEnv = "backend\.env"
Write-Host "Creating $backendEnv with default values..."
@"
JWT_SECRET=2edb09199de804b46f80c72d90bdcbf3
USE_MEMORY_DB=true
MEMORY_DB_NAME=test-db
MEMORY_DB_PATH=./.temp/db
MEMORY_DB_PORT=27017
MEMORY_DB_VERSION=7.0.0
PORT=5000
FRONTEND_URL=http://localhost:3000
"@ | Out-File -FilePath $backendEnv -Encoding utf8

# --- 3. Create root .env with default values ---
$rootEnv = ".env"
Write-Host "Creating $rootEnv with default values..."
@"
JWT_SECRET=2edb09199de804b46f80c72d90bdcbf3
MONGODB_URI=mongodb://admin:admin@mongodb:27017

MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=admin
"@ | Out-File -FilePath $rootEnv -Encoding utf8

# --- 4. Create backend/.temp/db directory ---
$backendDbDir = "backend\.temp\db"
Write-Host "Creating $backendDbDir directory..."
New-Item -ItemType Directory -Force -Path $backendDbDir | Out-Null

Write-Host "Setup complete!"
