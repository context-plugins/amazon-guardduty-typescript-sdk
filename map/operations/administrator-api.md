<!-- Generated file — do not edit; regenerated with the SDK. -->

# AdministratorApi — operations

Accessor: `client.administratorApi` · Source: `src/resources/administrator-api.ts` · 3 operations · Request and error types: namespace `AdministratorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptAdministratorInvitation

- **Signature**: `acceptAdministratorInvitation(request: AdministratorApi.AcceptAdministratorInvitationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AdministratorApi.AcceptAdministratorInvitationError>`
- **Wire**: `POST /detector/{DetectorId}/administrator`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `AdministratorApi.AcceptAdministratorInvitationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdministratorApi.AcceptAdministratorInvitationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorAdministratorRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorAdministratorRequest` | `detectorAdministratorRequestSchema` | `src/models/detector-administrator-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateFromAdministratorAccount

- **Signature**: `disassociateFromAdministratorAccount(request: AdministratorApi.DisassociateFromAdministratorAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, AdministratorApi.DisassociateFromAdministratorAccountError>`
- **Wire**: `POST /detector/{DetectorId}/administrator/disassociate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `AdministratorApi.DisassociateFromAdministratorAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdministratorApi.DisassociateFromAdministratorAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getAdministratorAccount

- **Signature**: `getAdministratorAccount(request: AdministratorApi.GetAdministratorAccountRequest, options?: RequestOptions): ApiPromise<GetAdministratorAccountResponse, AdministratorApi.GetAdministratorAccountError>`
- **Wire**: `GET /detector/{DetectorId}/administrator`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetAdministratorAccountResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `AdministratorApi.GetAdministratorAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdministratorApi.GetAdministratorAccountRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetAdministratorAccountResponse` | `getAdministratorAccountResponseSchema` | `src/models/get-administrator-account-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

