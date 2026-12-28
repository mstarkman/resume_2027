# Keep this tag in step with the playwright version in package.json.
FROM mcr.microsoft.com/playwright:v1.66.1-noble AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Used only in this stage, so the values aren't in the final image's history.
ARG RESUME_EMAIL
ARG RESUME_PHONE
RUN npm run build && npm run check

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/_site /usr/share/nginx/html
