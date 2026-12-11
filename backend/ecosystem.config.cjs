module.exports = {
  apps: [
    {
      name: "capital-soft-bd-backend",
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
  ],
};
