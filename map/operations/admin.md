<!-- Generated file — do not edit; regenerated with the SDK. -->

# Admin — operations

Accessor: `client.admin` · Source: `src/resources/admin.ts` · 5 operations · Request and error types: namespace `Admin`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeOrganizationConfiguration

- **Signature**: `describeOrganizationConfiguration(request: Admin.DescribeOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise<DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError>`
- **Wire**: `GET /detector/{DetectorId}/admin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeOrganizationConfigurationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Admin.DescribeOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Admin.DescribeOrganizationConfigurationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `maxResults` | `query` | — | `number` | no |
| `nextToken` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeOrganizationConfigurationResponse` | `describeOrganizationConfigurationResponseSchema` | `src/models/describe-organization-configuration-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### disableOrganizationAdminAccount

- **Signature**: `disableOrganizationAdminAccount(request?: Admin.DisableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Admin.DisableOrganizationAdminAccountError>`
- **Wire**: `POST /admin/disable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Admin.DisableOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Admin.DisableOrganizationAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AdminDisableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AdminDisableRequest` | `adminDisableRequestSchema` | `src/models/admin-disable-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### enableOrganizationAdminAccount

- **Signature**: `enableOrganizationAdminAccount(request?: Admin.EnableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Admin.EnableOrganizationAdminAccountError>`
- **Wire**: `POST /admin/enable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Admin.EnableOrganizationAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Admin.EnableOrganizationAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AdminEnableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AdminEnableRequest` | `adminEnableRequestSchema` | `src/models/admin-enable-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listOrganizationAdminAccounts

- **Signature**: `listOrganizationAdminAccounts(request?: Admin.ListOrganizationAdminAccountsRequest, options?: RequestOptions): ApiPromise<ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError>`
- **Wire**: `GET /admin`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOrganizationAdminAccountsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Admin.ListOrganizationAdminAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Admin.ListOrganizationAdminAccountsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOrganizationAdminAccountsResponse` | `listOrganizationAdminAccountsResponseSchema` | `src/models/list-organization-admin-accounts-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateOrganizationConfiguration

- **Signature**: `updateOrganizationConfiguration(request: Admin.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Admin.UpdateOrganizationConfigurationError>`
- **Wire**: `POST /detector/{DetectorId}/admin`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `Admin.UpdateOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Admin.UpdateOrganizationConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `detectorId` | `path` | `DetectorId` | `string` | yes |
| `body` | `body` | — | `DetectorAdminRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DetectorAdminRequest` | `detectorAdminRequestSchema` | `src/models/detector-admin-request.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

