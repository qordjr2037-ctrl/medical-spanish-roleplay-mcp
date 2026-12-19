FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
ENTRYPOINT ["node", "bin/medical-spanish-roleplay-mcp.js"]
