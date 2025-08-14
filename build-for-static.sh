#!/bin/bash

# Build script for static deployment
# This script prepares the application for static deployment on Replit

echo "Building client application..."
npm run build

echo "Copying files from dist/public to dist for static deployment..."
cp -r dist/public/* dist/

echo "Creating _redirects file for client-side routing..."
echo "/* /index.html 200" > dist/_redirects

echo "Static build complete!"
echo "Files are now ready for deployment in the dist directory"