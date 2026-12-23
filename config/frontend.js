import EmailPassword from "supertokens-auth-react/recipe/emailpassword";
import Session from "supertokens-auth-react/recipe/session";
import { appInfo } from "./appInfo";

export const frontendConfig = () => ({
  appInfo,
  recipeList: [EmailPassword.init(), Session.init()],
});
