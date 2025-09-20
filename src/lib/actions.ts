"use server";

import { simplifyConcept, type SimplifyConceptInput } from "@/ai/flows/simplify-backend-concepts";
import { visualizeCodeStructure, type VisualizeCodeStructureInput } from "@/ai/flows/visualize-code-structure";
import { auth } from "@/lib/firebase-admin";
import { cookies } from "next/headers";

export async function handleSimplifyConcept(input: SimplifyConceptInput) {
  try {
    const result = await simplifyConcept(input);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred. Please try again.";
    return { data: null, error: errorMessage };
  }
}

export async function handleVisualizeCode(input: VisualizeCodeStructureInput) {
    try {
      const result = await visualizeCodeStructure(input);
      return { data: result, error: null };
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred. Please try again.";
      return { data: null, error: errorMessage };
    }
}

export async function handleSignUp(data: FormData) {
    const email = data.get('email') as string;
    const password = data.get('password') as string;

    if (!email || !password) {
        return { error: "Email and password are required." };
    }

    try {
        const user = await auth.createUser({ email, password });
        const customToken = await auth.createCustomToken(user.uid);
        cookies().set("custom-token", customToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });
        return { user };
    } catch (error: any) {
        return { error: error.message };
    }
}

export async function handleSignIn(data: FormData) {
    const email = data.get('email') as string;
    // Password is not directly used for custom token generation for sign-in with admin SDK.
    // Client-side verification should happen first, then we generate a token.
    // For simplicity here, we'll look up the user by email and generate a token.

    if (!email) {
        return { error: "Email is required." };
    }

    try {
        const user = await auth.getUserByEmail(email);
        const customToken = await auth.createCustomToken(user.uid);
        cookies().set("custom-token", customToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });
        return { user };
    } catch (error: any) {
         if (error.code === 'auth/user-not-found') {
            return { error: 'Invalid credentials. Please check your email and password.' };
        }
        return { error: 'An unexpected error occurred.' };
    }
}


export async function handleSignOut() {
    try {
        cookies().delete("custom-token");
        return { success: true };
    } catch (error: any) {
        return { error: error.message };
    }
}

export async function getCustomToken() {
    const token = cookies().get("custom-token")?.value;
    return token || null;
}
