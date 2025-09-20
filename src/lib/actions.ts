"use server";

import { simplifyConcept, type SimplifyConceptInput } from "@/ai/flows/simplify-backend-concepts";
import { visualizeCodeStructure, type VisualizeCodeStructureInput } from "@/ai/flows/visualize-code-structure";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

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
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user };
    } catch (error: any) {
        return { error: error.message };
    }
}

export async function handleSignIn(data: FormData) {
    const email = data.get('email') as string;
    const password = data.get('password') as string;

    if (!email || !password) {
        return { error: "Email and password are required." };
    }

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return { user: userCredential.user };
    } catch (error: any) {
        return { error: error.message };
    }
}

export async function handleSignOut() {
    try {
        await auth.signOut();
        return { success: true };
    } catch (error: any) {
        return { error: error.message };
    }
}