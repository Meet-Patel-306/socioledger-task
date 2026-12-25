export const heroRenderFields = {
  description: {
    type: "richtext",
  },

  image: {
    type: "object",
    objectFields: {
      content: {
        type: "slot",
      },
    },
  },
};
