#!/bin/bash

# set registry from environment
MY_REGISTRY="${MY_REGISTRY}"

BACKEND_IMAGE="registry.digitalocean.com/$MY_REGISTRY/backend:latest"
FRONTEND_IMAGE="registry.digitalocean.com/$MY_REGISTRY/frontend:latest"

# login
echo "Logging into DigitalOcean registry..."
doctl registry login || { echo "Registry login failed"; exit 1; }

# build images
echo "Building backend image..."
docker build --target backend-production -t backend-image . || { echo "Backend build failed"; exit 1; }

echo "Building frontend image..."
docker build --target frontend-production -t frontend-image . || { echo "Frontend build failed"; exit 1; }

# tag images
docker tag backend-image $BACKEND_IMAGE
docker tag frontend-image $FRONTEND_IMAGE

# push images
echo "Pushing backend image..."
docker push $BACKEND_IMAGE || { echo "Backend push failed"; exit 1; }

echo "Pushing frontend image..."
docker push $FRONTEND_IMAGE || { echo "Frontend push failed"; exit 1; }

echo "Done! Both images have been pushed."
