const path = require("node:path");

module.exports = {
  apps: [
    {
      name: "capital-soft-bd-backend",
      cwd: path.join(__dirname, "backend"),
      script: "src/server.mjs",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 4000,
        HOST: "127.0.0.1",
        DATABASE_PATH: "./data/capitalsoftbd.db",
      },
      max_memory_restart: "256M",
    },
    {
      name: "capital-soft-bd-frontend",
      cwd: path.join(__dirname, "frontend"),
      script: ".next/standalone/server.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
        BACKEND_API_URL: "http://127.0.0.1:4000",
        DATABASE_PATH: path.join(__dirname, "backend", "data", "capitalsoftbd.db"),
      },
      max_memory_restart: "512M",
    },
  ],
};
