# cdisc-types

TypeScript type definitions for CDISC clinical data standards.

## Installation

```bash
npm install cdisc-types
```

## Usage

```typescript
import type {
  ParsedDefineXML,
  ItemDef,
  ItemGroup,
  CodeList,
  WhereClauseDef,
  ValueListDef
} from 'cdisc-types';

// Or import specific modules
import type { ItemDef, CodeList } from 'cdisc-types/define-xml';
import type { ProcessedVLM, VLMVariable } from 'cdisc-types/vlm';
```

### Helper Functions

```typescript
import { getCodeListItems } from 'cdisc-types';

// Normalize CodeList items (works for both enumerated and coded codelists)
const { items, isEnumerated } = getCodeListItems(codeList);
```

## What's Included

### Define-XML Types

Core types for working with CDISC Define-XML metadata:

| Type | Description |
|------|-------------|
| `ParsedDefineXML` | Complete parsed Define-XML document |
| `ItemDef` | Variable definitions (name, type, length, origin, etc.) |
| `ItemGroup` | Dataset definitions |
| `ItemRef` | Variable references within datasets |
| `CodeList` | Controlled terminology definitions |
| `CodeListItem` | Individual codelist values with decodes |
| `ValueListDef` | Value-level metadata definitions |
| `WhereClauseDef` | Conditional logic for VLM |
| `RangeCheck` | Range check conditions |
| `Method` | Derivation/computation methods |
| `Comment` | Annotations |
| `Document` | External document references |
| `AnalysisResult` | Analysis Results Metadata (ARM) |

### VLM (Value-Level Metadata) Types

Types for processed value-level metadata:

| Type | Description |
|------|-------------|
| `ProcessedVLM` | Processed VLM structure for a dataset |
| `VLMVariable` | Variable with value-level definitions |
| `VLMItemRef` | Parameter-specific metadata |
| `WhereClauseResult` | Parsed where clause conditions |
| `VLMMethod` | Method definitions for VLM |

### Utility Types

| Type | Description |
|------|-------------|
| `ComparatorType` | Where clause comparators (`EQ`, `NE`, `LT`, `LE`, `GT`, `GE`, `IN`, `NOTIN`) |
| `CodelistItem` | Normalized codelist item (works for enumerated or coded) |

## Standards Supported

- Define-XML 2.0
- Define-XML 2.1
- SDTM (Study Data Tabulation Model)
- ADaM (Analysis Data Model)

## Example: Working with Define-XML

```typescript
import type { ParsedDefineXML, ItemDef, CodeList } from 'cdisc-types';
import { getCodeListItems } from 'cdisc-types';

function processDefineXML(define: ParsedDefineXML) {
  // Access datasets
  for (const itemGroup of define.ItemGroups) {
    console.log(`Dataset: ${itemGroup.Name}`);
  }

  // Access variables
  for (const itemDef of define.ItemDefs) {
    console.log(`Variable: ${itemDef.Name}, Type: ${itemDef.DataType}`);
  }

  // Access codelists
  for (const codeList of define.CodeLists) {
    const { items } = getCodeListItems(codeList);
    console.log(`CodeList: ${codeList.Name}, Items: ${items.length}`);
  }
}
```

## Example: Working with VLM

```typescript
import type { ProcessedVLM, VLMVariable } from 'cdisc-types/vlm';

function processVLM(vlm: ProcessedVLM) {
  console.log(`Dataset: ${vlm.dataset}`);

  for (const [varName, variable] of vlm.variables) {
    console.log(`Variable: ${varName}`);

    for (const itemRef of variable.valueListDef.ItemRefs) {
      console.log(`  PARAMCD: ${itemRef.paramcd}`);
      if (itemRef.method) {
        console.log(`  Method: ${itemRef.method.Description}`);
      }
    }
  }
}
```

## License

MIT
