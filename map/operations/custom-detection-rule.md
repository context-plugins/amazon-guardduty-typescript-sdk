<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomDetectionRule — operations

Accessor: `client.customDetectionRule` · Source: `src/resources/custom-detection-rule.ts` · 9 operations · Request and error types: namespace `CustomDetectionRule`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-guardduty`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCustomDetectionRuleAssociation

- **Signature**: `createCustomDetectionRuleAssociation(request?: CustomDetectionRule.CreateCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise<CreateCustomDetectionRuleAssociationResponse, CustomDetectionRule.CreateCustomDetectionRuleAssociationError>`
- **Wire**: `POST /custom-detection-rule/association`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomDetectionRuleAssociationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.CreateCustomDetectionRuleAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.CreateCustomDetectionRuleAssociationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDetectionRuleAssociationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDetectionRuleAssociationRequest` | `customDetectionRuleAssociationRequestSchema` | `src/models/custom-detection-rule-association-request.ts` |
| `CreateCustomDetectionRuleAssociationResponse` | `createCustomDetectionRuleAssociationResponseSchema` | `src/models/create-custom-detection-rule-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### createCustomDetectionRuleOrgConfiguration

- **Signature**: `createCustomDetectionRuleOrgConfiguration(request?: CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError>`
- **Wire**: `POST /custom-detection-rule/org-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDetectionRuleOrgConfigurationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDetectionRuleOrgConfigurationRequest` | `customDetectionRuleOrgConfigurationRequestSchema` | `src/models/custom-detection-rule-org-configuration-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### deleteCustomDetectionRuleOrgConfiguration

- **Signature**: `deleteCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError>`
- **Wire**: `DELETE /custom-detection-rule/org-configuration/{RuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `mode` | `query` | — | `ModeVariantAqzxpl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeVariantAqzxpl` | `modeVariantAqzxplSchema` | `src/models/mode-variant-aqzxpl.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getCustomDetectionRule

- **Signature**: `getCustomDetectionRule(request: CustomDetectionRule.GetCustomDetectionRuleRequest, options?: RequestOptions): ApiPromise<GetCustomDetectionRuleResponse, CustomDetectionRule.GetCustomDetectionRuleError>`
- **Wire**: `GET /custom-detection-rule/rule/{RuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomDetectionRuleResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.GetCustomDetectionRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.GetCustomDetectionRuleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomDetectionRuleResponse` | `getCustomDetectionRuleResponseSchema` | `src/models/get-custom-detection-rule-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### getCustomDetectionRuleOrgConfiguration

- **Signature**: `getCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise<GetCustomDetectionRuleOrgConfigurationResponse, CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError>`
- **Wire**: `GET /custom-detection-rule/org-configuration/{RuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomDetectionRuleOrgConfigurationResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `mode` | `query` | — | `ModeVariantAqzxpl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeVariantAqzxpl` | `modeVariantAqzxplSchema` | `src/models/mode-variant-aqzxpl.ts` |
| `GetCustomDetectionRuleOrgConfigurationResponse` | `getCustomDetectionRuleOrgConfigurationResponseSchema` | `src/models/get-custom-detection-rule-org-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

### listCustomDetectionRuleAssociations

- **Signature**: `listCustomDetectionRuleAssociations(request?: CustomDetectionRule.ListCustomDetectionRuleAssociationsRequest, options?: RequestOptions): ApiPromise<ListCustomDetectionRuleAssociationsResponse, CustomDetectionRule.ListCustomDetectionRuleAssociationsError>`
- **Wire**: `GET /custom-detection-rule/association`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomDetectionRuleAssociationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.ListCustomDetectionRuleAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.ListCustomDetectionRuleAssociationsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `ruleId` | `query` | `string` | no |
| `mode` | `query` | `ModeVariantAqzxpl` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModeVariantAqzxpl` | `modeVariantAqzxplSchema` | `src/models/mode-variant-aqzxpl.ts` |
| `ListCustomDetectionRuleAssociationsResponse` | `listCustomDetectionRuleAssociationsResponseSchema` | `src/models/list-custom-detection-rule-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listCustomDetectionRuleOrgConfigurations

- **Signature**: `listCustomDetectionRuleOrgConfigurations(request?: CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsRequest, options?: RequestOptions): ApiPromise<ListCustomDetectionRuleOrgConfigurationsResponse, CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError>`
- **Wire**: `GET /custom-detection-rule/org-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCustomDetectionRuleOrgConfigurationsResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `status` | `query` | `StatusListCustomDetectionRuleOrgConfigurations` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusListCustomDetectionRuleOrgConfigurations` | `statusListCustomDetectionRuleOrgConfigurationsSchema` | `src/models/status-list-custom-detection-rule-org-configurations.ts` |
| `ListCustomDetectionRuleOrgConfigurationsResponse` | `listCustomDetectionRuleOrgConfigurationsResponseSchema` | `src/models/list-custom-detection-rule-org-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### listCustomDetectionRules

- **Signature**: `listCustomDetectionRules(request?: CustomDetectionRule.ListCustomDetectionRulesRequest, options?: RequestOptions): ApiPromise<ListCustomDetectionRulesResponse, CustomDetectionRule.ListCustomDetectionRulesError>`
- **Wire**: `POST /custom-detection-rule/rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCustomDetectionRulesResponse`
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.ListCustomDetectionRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.ListCustomDetectionRulesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CustomDetectionRuleRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDetectionRuleRuleRequest` | `customDetectionRuleRuleRequestSchema` | `src/models/custom-detection-rule-rule-request.ts` |
| `ListCustomDetectionRulesResponse` | `listCustomDetectionRulesResponseSchema` | `src/models/list-custom-detection-rules-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |

### updateCustomDetectionRuleOrgConfiguration

- **Signature**: `updateCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError>`
- **Wire**: `PUT /custom-detection-rule/org-configuration/{RuleId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonGuarddutyError` with `kind: "api"`, an instance of `CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerErrorException"` [500] `InternalServerErrorException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `ruleId` | `path` | `RuleId` | `string` | yes |
| `body` | `body` | — | `CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration` | `customDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfigurationSchema` | `src/models/custom-detection-rule-org-configuration-request-update-custom-detection-rule-org-configuration.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerErrorException` | `internalServerErrorExceptionSchema` | `src/models/internal-server-error-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |

