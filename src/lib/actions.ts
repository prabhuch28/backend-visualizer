"use server";

import { simplifyConcept, type SimplifyConceptInput } from "@/ai/flows/simplify-backend-concepts";
import { suggestCodeImprovements, type SuggestCodeImprovementsInput } from "@/ai/flows/suggest-code-improvements";
import { generateApiDiagram, type GenerateApiDiagramInput } from "@/ai/flows/generate-api-diagram";
import { visualizeCodeStructure, type VisualizeCodeStructureInput } from "@/ai/flows/visualize-code-structure";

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

export async function handleSuggestCodeImprovements(input: SuggestCodeImprovementsInput) {
    try {
      const result = await suggestCodeImprovements(input);
      return { data: result, error: null };
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred. Please try again.";
      return { data: null, error: errorMessage };
    }
}

export async function handleGenerateApiDiagram(input: GenerateApiDiagramInput) {
    try {
        const result = await generateApiDiagram(input);
        return { data: result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred. Please try again.";
        return { data: null, error: errorMessage };
    }
}

export async function handleVisualizeCodeStructure(input: VisualizeCodeStructureInput) {
    try {
        const result = await visualizeCodeStructure(input);
        return { data: result, error: null };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred. Please try again.";
        return { data: null, error: errorMessage };
    }
}


// Mock implementation of handleSignUp
export async function handleSignUp(data: FormData) {
    const email = data.get('email') as string;
    const password = data.get('password') as string;

    if (!email || !password) {
        return { error: "Email and password are required." };
    }
    
    // Simulate a successful sign-up without calling Firebase
    console.log(`Mock sign-up for: ${email}`);
    return { user: { email }, error: null };
}

// Mock implementation of handleSignIn
export async function handleSignIn(data: FormData) {
    const email = data.get('email') as string;

    if (!email) {
        return { error: "Email is required." };
    }
    
    // Simulate a successful sign-in without calling Firebase
    console.log(`Mock sign-in for: ${email}`);
    return { user: { email }, error: null };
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
    // No-op - always return null in mock mode
    return null;
}
