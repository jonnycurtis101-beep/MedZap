export const TOPIC_CONTENT = {
  // Only include slugs that actually have files to avoid Metro errors
  crohns: {
    json: require('./crohns/index.json'),
    images: {
      // example: ileum_ulcers: require('./crohns/ileum_ulcers.jpg'),
    },
  },
  // add more slugs here as you create them
};
