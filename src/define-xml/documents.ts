// src/lib/types/define-xml/documents.ts

/**
 * Represents a document (leaf) in Define-XML
 * Maps to def:leaf elements
 */
export interface Document {
	ID: string | null;
	Title: string | null;
	Href: string | null;
}
