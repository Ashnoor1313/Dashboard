#!/bin/bash

# Build script for Vercel deployment
echo "Starting build process..."

# Install dependencies
npm install

# Build the client
echo "Building client..."
cd client
npm run build
cd ..

# Build the server
echo "Building server..."
cd server
npm run build
cd ..

echo "Build complete!"