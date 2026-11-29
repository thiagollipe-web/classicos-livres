// Identificadores PÚBLICOS do Cognito (não são segredos: o app client é público,
// sem segredo de cliente). Preenchidos após a criação do User Pool na AWS.
export const authConfig = {
  region: "us-east-2",
  userPoolId: "us-east-2_lJQdb39Bh",
  userPoolClientId: "6741ml0mgpjkmgqn1moobl6dkc",
};

export const AUTH_CONFIGURED =
  !authConfig.userPoolId.includes("XXXXXXXX") &&
  !authConfig.userPoolClientId.includes("XXXXXXXX");
