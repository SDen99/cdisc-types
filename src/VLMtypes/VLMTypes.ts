// vlm-types.ts - Type definitions for Value-Level Metadata processing
import type { RangeCheck, ComparatorType, Method } from '../define-xml';

/**
 * Structure representing processed Value-Level Metadata for a dataset
 */
export interface ProcessedVLM {
	dataset: string;
	variables: Map<string, VLMVariable>;
}

/**
 * Structure representing a variable with Value-Level Metadata
 */
export interface VLMVariable {
	name: string;
	valueListDef: {
		OID: string;
		description?: string;
		ItemRefs: VLMItemRef[];
	};
	origin?: string;
	codeList?: string;
}

/**
 * Structure representing a parameter-specific item reference in Value-Level Metadata
 */
export interface VLMItemRef {
	paramcd: string;
	paramInfo?: {
		ordinal: number;
		codedValue: string;
		decode: string;
		isExternal: boolean;
	};
	// Matches the shape data-processing's VLM pipeline actually produces
	// (see ValueLevelMetadata.whereClause in @sden99/data-processing): a resolved
	// OID plus the per-condition array, not a single flat comparator/checkValues pair.
	whereClause?: {
		oid: string;
		conditions: Array<{
			comparator: RangeCheck['Comparator'];
			itemOID: string;
			variable: string;
			checkValues: string[];
			description?: string;
		}>;
	};
	methodOID?: string;
	valueListOID?: string;
	OID?: string;
	method?: VLMMethod;
	origin?: {
		type: string;
		source: string | null;
		description?: string | null;
		translatedText?: string | null;
	};
	itemDescription?: string | null;
	mandatory: boolean;
	orderNumber: number;
	// Matches ValueLevelMetadata.codeList's shape (oid/name/items), not a hand-guessed one.
	codeList?: {
		oid: string;
		name: string;
		items: Array<{
			codedValue: string;
			decode: string;
		}>;
	};
	// Matches ValueLevelMetadata.comments's shape (oid/description).
	comments?: Array<{ oid: string; description: string }>;
	isNonParameterized?: boolean;
	specialVariables?: Record<string, string>;
	stratificationInfo?: Record<
		string,
		{
			comparator: ComparatorType;
			values: string[];
		}
	>;
}

/**
 * Result of processing a WhereClause, containing parameters and conditions
 */
export interface WhereClauseResult {
	paramcds: string[];
	conditions: Array<{
		variable: string;
		comparator: RangeCheck['Comparator'];
		values: string[];
	}>;
	stratificationVariables: Map<
		string,
		{
			comparator: RangeCheck['Comparator'];
			values: string[];
		}
	>;
	specialVariables: Record<string, string>;
}

/**
 * Represents a Method in Define-XML for VLM processing.
 * `extends` (not a hand-duplicated field list) so this can never silently drift
 * out of sync with the real `Method` type and drop a field consumers rely on.
 */
export type VLMMethod = Method;
