<!-- Generated file — do not edit; regenerated with the SDK. -->

# MasterApi — operations

Accessor: `client.masterApi` · Source: `src/resources/master-api.ts` · 3 operations · Request and error types: namespace `MasterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptInvitation2

- **Signature**: `acceptInvitation2(request: MasterApi.AcceptInvitation2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, MasterApi.AcceptInvitation2Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /detector/{DetectorId}/master`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MasterApi.AcceptInvitation2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MasterApi.AcceptInvitation2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorMasterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorMasterRequest` | `detectorMasterRequestSchema` | `src/models/detector-master-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disassociateFromMasterAccount2

- **Signature**: `disassociateFromMasterAccount2(request: MasterApi.DisassociateFromMasterAccount2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, MasterApi.DisassociateFromMasterAccount2Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /detector/{DetectorId}/master/disassociate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MasterApi.DisassociateFromMasterAccount2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MasterApi.DisassociateFromMasterAccount2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getMasterAccount2

- **Signature**: `getMasterAccount2(request: MasterApi.GetMasterAccount2Request, options?: RequestOptions): ApiPromise<GetMasterAccountResponse, MasterApi.GetMasterAccount2Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /detector/{DetectorId}/master`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetMasterAccountResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `MasterApi.GetMasterAccount2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MasterApi.GetMasterAccount2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetMasterAccountResponse` | `getMasterAccountResponseSchema` | `src/models/get-master-account-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

