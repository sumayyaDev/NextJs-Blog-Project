const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      env: {
        mongodb_username: "sumayya",
        mongodb_password: "HcAo8bB8bObN7P0J",
        mongodb_clustername: "cluster0",
        mongodb_database: "my-site-dev",
      },
    };
  }

  return {
    env: {
      mongodb_username: "sumayya",
      mongodb_password: "HcAo8bB8bObN7P0J",
      mongodb_clustername: "cluster0",
      mongodb_database: "my-site",
    },
  };
};
