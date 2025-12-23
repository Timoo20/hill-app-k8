module.exports = {
    apps: [
      {
        name: "hill-app-k8",
        script: "server.js",
        instances: "max",
        exec_mode: "cluster",
        env: {
          NODE_ENV: "production"
        }
      }
    ]
  };
  