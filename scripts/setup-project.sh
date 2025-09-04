#!/bin/bash

# --- 1. Create frontend .env with default values ---
FRONTEND_ENV="frontend/.env"
echo "Creating $FRONTEND_ENV with default values..."
cat > "$FRONTEND_ENV" <<EOL
VITE_API_URL=http://localhost:5000/api
EOL

# --- 2. Create backend .env with default values ---
BACKEND_ENV="backend/.env"
echo "Creating $BACKEND_ENV with default values..."
cat > "$BACKEND_ENV" <<EOL
JWT_SECRET=2edb09199de804b46f80c72d90bdcbf3
USE_MEMORY_DB=true
MEMORY_DB_NAME=test-db
MEMORY_DB_PATH=./.temp/db
MEMORY_DB_PORT=27017
MEMORY_DB_VERSION=7.0.0
PORT=5000
FRONTEND_URL=http://localhost:3000
EOL

# --- 2. Create root .env with default values ---
ROOT_ENV=".env"
echo "Creating $ROOT_ENV with default values..."
cat > "$ROOT_ENV" <<EOL
JWT_SECRET=2edb09199de804b46f80c72d90bdcbf3
MONGODB_URI=mongodb://admin:admin@mongodb:27017

MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=admin
EOL

# --- 3. Create backend/.temp/db directory ---
echo "Creating backend/.temp/db directory..."
mkdir -p backend/.temp/db

echo "Setup complete!"
