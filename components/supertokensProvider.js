"use client";
import React from "react";
import SuperTokensReact, { SuperTokensWrapper } from "supertokens-auth-react";
import { frontendConfig } from "../config/frontend";

if (typeof window !== "undefined") {
  SuperTokensReact.init(frontendConfig());
}

export const SuperTokensProvider = ({ children }) => {
  return <SuperTokensWrapper>{children}</SuperTokensWrapper>;
};
