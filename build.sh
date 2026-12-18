#!/bin/bash

set -e
TYPE=`echo "$1" | tr '[:lower:]' '[:upper:]'` 

TYPE_NAME=""

if [[ -z $TYPE ]];
then 
    echo "No parameter passed. AMATEUR or PROFESSIONAL?"
    exit 0
elif [[ $TYPE == AMATEUR ]]
then 
    TYPE_NAME="SondeHub Amateur"
elif [[ $TYPE == PROFESSIONAL ]] 
then
    TYPE_NAME="SondeHub Tracker"
else 
    echo "AMATEUR or PROFESSIONAL?"
    exit 0
fi

echo Building $TYPE

VERSION="`git rev-parse --short HEAD`"
BUILD_DATE="`date -u +%Y-%m-%dT%H:%M:%SZ`"
# AMATEUR or PROFESSIONAL

# Amateur didn't have the creeate versioning previously
# create version check file
echo -n "Generating js/version.json... "
echo "{\"type\": \"$TYPE\", \"type_name\": \"$TYPE_NAME\", \"build_date\": \"$BUILD_DATE\", \"version\": \"$VERSION\", \"refresh\": 86400}" > js/version.json
echo "Done!"

# Type Configuration
echo -n "Generating index.html... "
sed -e "s/{VER}/$VERSION/" -e "s/{BUILD_DATE}/$BUILD_DATE/" -e "s/{TYPE}/$TYPE/" -e "s/{TYPE_NAME}/$TYPE_NAME/" index.template.html > index.html
echo "Done!"

echo -n "Generating opensearchspec.xml... "
sed -e "s/{TYPE_NAME}/$TYPE_NAME/" opensearchspec.template.xml > opensearchspec.xml
echo "Done!"

echo -n "Generating manifest.json... "
sed -e "s/{TYPE_NAME}/$TYPE_NAME/" manifest.template.json > manifest.json
echo "Done!"

# cache fixes
echo -n "Generating sondehubType.js... "
sed -e "s/{TYPE}/$TYPE/" -e "s/{TYPE_NAME}/$TYPE_NAME/" sondehubType.template.js > js/sondehubType.js
echo "Done!"

echo "Build version: $VERSION Build date: $BUILD_DATE"
