#!/bin/bash
# Tastenatlas im Standardbrowser öffnen (optional – index.html geht auch direkt).
cd "$(dirname "$0")" || exit 1
open "index.html"
