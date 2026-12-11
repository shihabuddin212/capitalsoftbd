module.exports = {
  apps: [
    {
      name: "capital-soft-bd-web",
      script: ".next/standalone/server.js",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
        BACKEND_API_URL: "http://127.0.0.1:4000",
        DATABASE_PATH: "../backend/data/capitalsoftbd.db",
      },
      max_memory_restart: "512M",
    },
  ],
};
