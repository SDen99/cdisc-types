// src/lib/types/define-xml/methods.ts

/**
 * Represents a Method in Define-XML
 * Maps to MethodDef elements
 */
export interface Method {
	OID: string | null;
	Name: string | null;
	Type: string | null;
	Description: string | null;
	Document: string | null;
	Pages: string | null;
	/** The algorithm/formula/code itself (e.g. "BMI = Weight / Height^2"), distinct from Description's narrative. Maps to MethodDef/FormalExpression. */
	FormalExpression?: string | null;
	/** Optional language/tool context for FormalExpression (e.g. "SAS"). Maps to FormalExpression/@Context. */
	FormalExpressionContext?: string | null;

	hasSecondaryConditions?: boolean;
	secondaryConditionsText?: string;
}

/**
 * Information about a method used in VLM
 * Used for processing method references
 */
export interface MethodInfo {
	Type: string | null;
	Description: string | null;
	Document?: string;
	FormalExpression?: string | null;
	FormalExpressionContext?: string | null;
}
