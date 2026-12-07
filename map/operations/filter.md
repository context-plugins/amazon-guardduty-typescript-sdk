<!-- Generated file — do not edit; regenerated with the SDK. -->

# Filter — operations

Accessor: `client.filter` · Source: `src/resources/filter.ts` · 5 operations · Request and error types: namespace `Filter`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFilter2

- **Signature**: `createFilter2(request: Filter.CreateFilter2Request, options?: RequestOptions): ApiPromise<CreateFilterResponse, Filter.CreateFilter2Error>`
- **Wire**: `POST /detector/{DetectorId}/filter`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Filter.CreateFilter2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filter.CreateFilter2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorFilterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFilterRequest` | `detectorFilterRequestSchema` | `src/models/detector-filter-request.ts` |
| `CreateFilterResponse` | `createFilterResponseSchema` | `src/models/create-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### deleteFilter2

- **Signature**: `deleteFilter2(request: Filter.DeleteFilter2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Filter.DeleteFilter2Error>`
- **Wire**: `DELETE /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Filter.DeleteFilter2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filter.DeleteFilter2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### getFilter2

- **Signature**: `getFilter2(request: Filter.GetFilter2Request, options?: RequestOptions): ApiPromise<GetFilterResponse, Filter.GetFilter2Error>`
- **Wire**: `GET /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Filter.GetFilter2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filter.GetFilter2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFilterResponse` | `getFilterResponseSchema` | `src/models/get-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listFilters2

- **Signature**: `listFilters2(request: Filter.ListFilters2Request, options?: RequestOptions): ApiPromise<ListFiltersResponse, Filter.ListFilters2Error>`
- **Wire**: `GET /detector/{DetectorId}/filter`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListFiltersResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Filter.ListFilters2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filter.ListFilters2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListFiltersResponse` | `listFiltersResponseSchema` | `src/models/list-filters-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateFilter2

- **Signature**: `updateFilter2(request: Filter.UpdateFilter2Request, options?: RequestOptions): ApiPromise<UpdateFilterResponse, Filter.UpdateFilter2Error>`
- **Wire**: `POST /detector/{DetectorId}/filter/{FilterName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFilterResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Filter.UpdateFilter2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filter.UpdateFilter2Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `filterName` | `path` | `FilterName` | `string` | yes |
| `body` | `body` | — | `DetectorFilterRequestUpdateFilter` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorFilterRequestUpdateFilter` | `detectorFilterRequestUpdateFilterSchema` | `src/models/detector-filter-request-update-filter.ts` |
| `UpdateFilterResponse` | `updateFilterResponseSchema` | `src/models/update-filter-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

