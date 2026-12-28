import SuperTokens from "supertokens-node";
import EmailPassword from "supertokens-node/recipe/emailpassword";
import Session from "supertokens-node/recipe/session";
import { appInfo } from "./appInfo";
import Dashboard from "supertokens-node/recipe/dashboard";

export const backendConfig = () => {
  return {
    framework: "custom",
    supertokens: {
      connectionURI: process.env.SUPERTOKEN_URL, // Replace with your Core URL in production
      apiKey: process.env.SUPERTOKENS_API_KEY,
    },
    appInfo,
    recipeList: [
      EmailPassword.init({
        override: {
          apis: (originalImplementation) => {
            return {
              ...originalImplementation,
              signUpPOST: undefined,
            };
          },
        },
      }),
      Session.init(),
      Dashboard.init(),
    ],
    isInServerlessEnv: true,
  };
};

let initialized = false;
export function ensureSuperTokensInit() {
  if (!initialized) {
    SuperTokens.init(backendConfig());
    initialized = true;
  }
}
