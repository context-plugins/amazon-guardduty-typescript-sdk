<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ipset — operations

Accessor: `client.ipset` · Source: `src/resources/ipset.ts` · 5 operations · Request and error types: namespace `Ipset`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIpSet2

- **Signature**: `createIpSet2(request: Ipset.CreateIpSet2Request, options?: RequestOptions): ApiPromise<CreateIpSetResponse, Ipset.CreateIpSet2Error>`
- **Wire**: `POST /detector/{DetectorId}/ipset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateIpSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Ipset.CreateIpSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ipset.CreateIpSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorIpsetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorIpsetRequest` | `detectorIpsetRequestSchema` | `src/models/detector-ipset-request.ts` |
| `CreateIpSetResponse` | `createIpSetResponseSchema` | `src/models/create-ip-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteIpSet2

- **Signature**: `deleteIpSet2(request: Ipset.DeleteIpSet2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ipset.DeleteIpSet2Error>`
- **Wire**: `DELETE /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Ipset.DeleteIpSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ipset.DeleteIpSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getIpSet2

- **Signature**: `getIpSet2(request: Ipset.GetIpSet2Request, options?: RequestOptions): ApiPromise<GetIpSetResponse, Ipset.GetIpSet2Error>`
- **Wire**: `GET /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetIpSetResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Ipset.GetIpSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ipset.GetIpSet2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetIpSetResponse` | `getIpSetResponseSchema` | `src/models/get-ip-set-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listIpSets2

- **Signature**: `listIpSets2(request: Ipset.ListIpSets2Request, options?: RequestOptions): ApiPromise<ListIpSetsResponse, Ipset.ListIpSets2Error>`
- **Wire**: `GET /detector/{DetectorId}/ipset`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIpSetsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Ipset.ListIpSets2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ipset.ListIpSets2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIpSetsResponse` | `listIpSetsResponseSchema` | `src/models/list-ip-sets-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateIpSet2

- **Signature**: `updateIpSet2(request: Ipset.UpdateIpSet2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ipset.UpdateIpSet2Error>`
- **Wire**: `POST /detector/{DetectorId}/ipset/{IpSetId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Ipset.UpdateIpSet2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ipset.UpdateIpSet2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `ipSetId` | `path` | `IpSetId` | `string` | yes |
| `body` | `body` | — | `DetectorIpsetRequestUpdateIpSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorIpsetRequestUpdateIpSet` | `detectorIpsetRequestUpdateIpSetSchema` | `src/models/detector-ipset-request-update-ip-set.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

