#!/bin/bash

# set app ID from environment
APP_ID="${APP_ID:-}"  # set this to your DigitalOcean app ID

if [ -z "$APP_ID" ]; then
  echo "Error: APP_ID environment variable not set."
  echo "Please set it with: export APP_ID=<your-app-id>"
  exit 1
fi

# deploy/update app
echo "Updating DigitalOcean App with ID $APP_ID..."
doctl apps update $APP_ID --spec app.yaml || { echo "App update failed"; exit 1; }

echo "Deployment initiated. Check the app logs to see progress:"
echo "doctl apps logs $APP_ID"
