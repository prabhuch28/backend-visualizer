"use server";

import { simplifyConcept, type SimplifyConceptInput } from "@/ai/flows/simplify-backend-concepts";
import { visualizeCodeStructure, type VisualizeCodeStructureInput } from "@/ai/flows/visualize-code-structure";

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