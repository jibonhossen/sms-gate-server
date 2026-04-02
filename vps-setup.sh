#!/bin/bash

# GCP Always Free (e2-micro) Setup Script
# This script creates a 2GB swap file and prepares Docker for running the sms-server.

set -e

echo "---------------------------------------------------------"
echo "🚀 Starting GCP Always Free (e2-micro) Setup"
echo "---------------------------------------------------------"

# 1. Create Swap File (2GB)
# e2-micro only has 1GB of RAM. A swap file is REQUIRED for building/running Node apps.
if [ -f /swapfile ]; then
    echo "✅ Swap file already exists."
else
    echo "⏳ Creating 2GB swap file..."
    sudo fallocate -l 2G /swapfile
    sudo chmod 600 /swapfile
    sudo mkswap /swapfile
    sudo swapon /swapfile
    echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
    echo "✅ Swap file created and enabled."
fi

# 2. Check for Docker and Docker Compose
echo "⏳ Checking Docker..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker not found. Please install it with:"
    echo "   curl -fsSL https://get.docker.com -o get-docker.sh"
    echo "   sudo sh get-docker.sh"
    # Optional: Automatically install it? 
    # Let's just provide the message to be safe on user infra.
else
    echo "✅ Docker is installed."
fi

echo "⏳ Checking Docker Compose..."
if ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose not found. Please ensure Docker Desktop is installed or standalone plugin."
else
    echo "✅ Docker Compose is available."
fi

# 3. Final steps
echo "---------------------------------------------------------"
echo "🎉 Setup Complete!"
echo "---------------------------------------------------------"
echo "👉 Next Steps:"
echo "1. Run 'docker compose up -d --build' to start your server."
echo "2. Don't forget to open Port 3333 in your GCP Firewall:"
echo "   - Go to: Console > VPC Network > Firewall"
echo "   - Create rule: 'allow-sms-server', target 'all-instances', tcp:3333, source 0.0.0.0/0"
echo "---------------------------------------------------------"
