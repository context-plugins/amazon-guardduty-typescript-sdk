<!-- Generated file — do not edit; regenerated with the SDK. -->

# Association — operations

Accessor: `client.association` · Source: `src/resources/association.ts` · 3 operations · Request and error types: namespace `Association`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCustomDetectionRuleAssociation

- **Signature**: `deleteCustomDetectionRuleAssociation(request: Association.DeleteCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Association.DeleteCustomDetectionRuleAssociationError>`
- **Wire**: `DELETE /custom-detection-rule/rule/{RuleId}/association/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Association.DeleteCustomDetectionRuleAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.DeleteCustomDetectionRuleAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getCustomDetectionRuleAssociation

- **Signature**: `getCustomDetectionRuleAssociation(request: Association.GetCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise<GetCustomDetectionRuleAssociationResponse, Association.GetCustomDetectionRuleAssociationError>`
- **Wire**: `GET /custom-detection-rule/rule/{RuleId}/association/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomDetectionRuleAssociationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Association.GetCustomDetectionRuleAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.GetCustomDetectionRuleAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomDetectionRuleAssociationResponse` | `getCustomDetectionRuleAssociationResponseSchema` | `src/models/get-custom-detection-rule-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### updateCustomDetectionRuleAssociation

- **Signature**: `updateCustomDetectionRuleAssociation(request: Association.UpdateCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Association.UpdateCustomDetectionRuleAssociationError>`
- **Wire**: `PUT /custom-detection-rule/rule/{RuleId}/association/{AssociationId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Association.UpdateCustomDetectionRuleAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.UpdateCustomDetectionRuleAssociationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `associationId` | `path` | `AssociationId` | `string` | yes |
| `body` | `body` | — | `CustomDetectionRuleRuleAssociationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDetectionRuleRuleAssociationRequest` | `customDetectionRuleRuleAssociationRequestSchema` | `src/models/custom-detection-rule-rule-association-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

