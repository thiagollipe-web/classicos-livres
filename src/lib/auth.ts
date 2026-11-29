"use client";
import { Amplify } from "aws-amplify";
import {
  signUp as amplifySignUp,
  confirmSignUp as amplifyConfirmSignUp,
  resendSignUpCode,
  signIn as amplifySignIn,
  signOut as amplifySignOut,
  getCurrentUser,
  resetPassword as amplifyResetPassword,
  confirmResetPassword as amplifyConfirmResetPassword,
} from "aws-amplify/auth";
import { authConfig, AUTH_CONFIGURED } from "./auth-config";

let configured = false;

/** Configura o Amplify uma vez, só no navegador e só com o pool criado. */
export function ensureAuthConfigured() {
  if (configured || typeof window === "undefined" || !AUTH_CONFIGURED) return;
  Amplify.configure(
    {
      Auth: {
        Cognito: {
          userPoolId: authConfig.userPoolId,
          userPoolClientId: authConfig.userPoolClientId,
          loginWith: { email: true },
        },
      },
    },
    { ssr: false },
  );
  configured = true;
}

export type AuthUser = { email: string };

function ptBrError(e: unknown): string {
  const name = (e as { name?: string })?.name ?? "";
  const message = (e as { message?: string })?.message ?? "";
  switch (name) {
    case "UsernameExistsException":
      return "Já existe uma conta com esse e-mail. Tente entrar.";
    case "UserNotConfirmedException":
      return "Confirme seu e-mail com o código que enviamos.";
    case "NotAuthorizedException":
      return "E-mail ou senha incorretos.";
    case "CodeMismatchException":
      return "Código incorreto. Confira o e-mail e tente de novo.";
    case "ExpiredCodeException":
      return "O código expirou. Peça um novo código.";
    case "InvalidPasswordException":
      return "A senha precisa ter ao menos 8 caracteres, com maiúscula, minúscula, número e caractere especial.";
    case "InvalidParameterException":
      return "Confira os dados e tente de novo.";
    case "LimitExceededException":
      return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
    case "UserNotFoundException":
      return "Não encontramos uma conta com esse e-mail.";
    default:
      return message || "Algo deu errado. Tente de novo.";
  }
}

export async function signUpEmail(email: string, password: string): Promise<void> {
  ensureAuthConfigured();
  try {
    await amplifySignUp({
      username: email,
      password,
      options: { userAttributes: { email }, autoSignIn: true },
    });
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}

export async function confirmEmail(email: string, code: string): Promise<void> {
  ensureAuthConfigured();
  try {
    await amplifyConfirmSignUp({ username: email, confirmationCode: code });
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}

export async function resendCode(email: string): Promise<void> {
  ensureAuthConfigured();
  try {
    await resendSignUpCode({ username: email });
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}

export async function signInEmail(email: string, password: string): Promise<AuthUser> {
  ensureAuthConfigured();
  try {
    await amplifySignIn({ username: email, password });
    return { email };
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}

export async function signOutUser(): Promise<void> {
  ensureAuthConfigured();
  try {
    await amplifySignOut();
  } catch {
    // sair localmente mesmo se a sessão já expirou
  }
}

export async function currentUser(): Promise<AuthUser | null> {
  ensureAuthConfigured();
  if (!AUTH_CONFIGURED) return null;
  try {
    const u = await getCurrentUser();
    return { email: u.signInDetails?.loginId ?? u.username };
  } catch {
    return null;
  }
}

export async function startResetPassword(email: string): Promise<void> {
  ensureAuthConfigured();
  try {
    await amplifyResetPassword({ username: email });
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}

export async function finishResetPassword(email: string, code: string, newPassword: string): Promise<void> {
  ensureAuthConfigured();
  try {
    await amplifyConfirmResetPassword({ username: email, confirmationCode: code, newPassword });
  } catch (e) {
    throw new Error(ptBrError(e));
  }
}
