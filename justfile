# Run `just` to list the commands.

set dotenv-load

image := "resume-2027"

[private]
default:
    @just --list

# Install dependencies and the browser that prints the PDF
setup:
    npm ci
    npx playwright install chromium
    @[ -f .env ] || { cp .env.example .env; echo "Created .env: add your email and phone."; }

# Serve the site at http://localhost:8080 and rebuild on changes
dev:
    #!/usr/bin/env bash
    set -euo pipefail
    trap 'kill 0' EXIT
    npm run dev:css &
    npm run dev:html

# Build the site and PDF into _site
build: clean
    npm run build

# Check that the build hides contact info and has everything it needs
check: build
    npm run check

# Build the PDF and open it (macOS)
pdf: build
    open "_site/Mark Starkman Resume.pdf"

# Build the production image
docker-build:
    docker build --build-arg RESUME_EMAIL --build-arg RESUME_PHONE -t {{image}} .

# Run the production image at http://localhost:8081
docker-run: docker-build
    docker run --rm -p 8081:80 {{image}}

# Delete the built site
clean:
    rm -rf _site
