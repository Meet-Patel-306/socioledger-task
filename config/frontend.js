import EmailPassword from "supertokens-auth-react/recipe/emailpassword";
import Session from "supertokens-auth-react/recipe/session";
import { appInfo } from "./appInfo";

export const frontendConfig = () => ({
  appInfo,
  getRedirectionURL: async (context) => {
    if (context.action === "SUCCESS" && context.newSessionCreated) {
      return "/admin";
    }
    return undefined;
  },

  recipeList: [
    EmailPassword.init({
      signInAndUpFeature: {
        signInForm: {
          style: `
            [data-supertokens="headerSubtitle"] {
              display: none;
            }
          `,
        },
      },
    }),
    Session.init(),
  ],
});
