# Reference

> Source: [AmazonGuarddutyClient](src/client.ts)

## Admin

> Source: [Admin](src/resources/admin.ts)

<details>
<summary><code>describeOrganizationConfiguration(request: Admin.DescribeOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the account selected as the delegated administrator for GuardDuty. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.describeOrganizationConfiguration({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Admin.DescribeOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin
  .describeOrganizationConfiguration({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID of the delegated administrator for which you need to retrieve the information. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.describeOrganizationConfiguration(request)`

- **OnSuccess**: <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[Admin.DescribeOrganizationConfigurationError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.describeOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableOrganizationAdminAccount(request?: Admin.DisableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.DisableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the existing GuardDuty delegated administrator of the organization. Only the organization's management account can run this API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.disableOrganizationAdminAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.DisableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.disableOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AdminDisableRequest](src/models/admin-disable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.disableOrganizationAdminAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.DisableOrganizationAdminAccountError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.disableOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.DisableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableOrganizationAdminAccount(request?: Admin.EnableOrganizationAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.EnableOrganizationAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Designates an Amazon Web Services account within the organization as your GuardDuty delegated administrator. Only the organization's management account can run this API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.enableOrganizationAdminAccount();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.EnableOrganizationAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.enableOrganizationAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AdminEnableRequest](src/models/admin-enable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.enableOrganizationAdminAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.EnableOrganizationAdminAccountError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.enableOrganizationAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.EnableOrganizationAdminAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrganizationAdminAccounts(request?: Admin.ListOrganizationAdminAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the accounts designated as GuardDuty delegated administrators. Only the organization's management account can run this API operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.listOrganizationAdminAccounts();
  // TODO: Handle 'response' of type ListOrganizationAdminAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Admin.ListOrganizationAdminAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin.listOrganizationAdminAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrganizationAdminAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.listOrganizationAdminAccounts(request)`

- **OnSuccess**: <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: throws <code>[Admin.ListOrganizationAdminAccountsError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.listOrganizationAdminAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError&gt;</code>, with `result.value` of type <code>[ListOrganizationAdminAccountsResponse](src/models/list-organization-admin-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrganizationConfiguration(request: Admin.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Admin.UpdateOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures the delegated administrator account with the provided values. You must provide a value for either autoEnableOrganizationMembers or autoEnable, but not both. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.admin.updateOrganizationConfiguration({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Admin.UpdateOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.admin
  .updateOrganizationConfiguration({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that configures the delegated administrator. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorAdminRequest](src/models/detector-admin-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.admin.updateOrganizationConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Admin.UpdateOrganizationConfigurationError](src/resources/admin.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.admin.updateOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Admin.UpdateOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AdministratorApi

> Source: [AdministratorApi](src/resources/administrator-api.ts)

<details>
<summary><code>acceptAdministratorInvitation(request: AdministratorApi.AcceptAdministratorInvitationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AdministratorApi.AcceptAdministratorInvitationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.administratorApi.acceptAdministratorInvitation({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AdministratorApi.AcceptAdministratorInvitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.administratorApi
  .acceptAdministratorInvitation({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |
| <code>body?</code> | <code>[DetectorAdministratorRequest](src/models/detector-administrator-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.administratorApi.acceptAdministratorInvitation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AdministratorApi.AcceptAdministratorInvitationError](src/resources/administrator-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.administratorApi.acceptAdministratorInvitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AdministratorApi.AcceptAdministratorInvitationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateFromAdministratorAccount(request: AdministratorApi.DisassociateFromAdministratorAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AdministratorApi.DisassociateFromAdministratorAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the current GuardDuty member account from its administrator account. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disable GuardDuty in a member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.administratorApi.disassociateFromAdministratorAccount({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AdministratorApi.DisassociateFromAdministratorAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.administratorApi
  .disassociateFromAdministratorAccount({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.administratorApi.disassociateFromAdministratorAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AdministratorApi.DisassociateFromAdministratorAccountError](src/resources/administrator-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.administratorApi.disassociateFromAdministratorAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AdministratorApi.DisassociateFromAdministratorAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdministratorAccount(request: AdministratorApi.GetAdministratorAccountRequest, options?: RequestOptions): ApiPromise&lt;GetAdministratorAccountResponse, AdministratorApi.GetAdministratorAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details of the GuardDuty administrator account associated with the current GuardDuty member account. Based on the type of account that runs this API, the following list shows how the API behavior varies: When the GuardDuty administrator account runs this API, it will return success (HTTP 200) but no content. When a member account runs this API, it will return the details of the GuardDuty administrator account that is associated with this calling member account. When an individual account (not associated with an organization) runs this API, it will return success (HTTP 200) but no content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.administratorApi.getAdministratorAccount({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type GetAdministratorAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type AdministratorApi.GetAdministratorAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.administratorApi
  .getAdministratorAccount({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAdministratorAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.administratorApi.getAdministratorAccount(request)`

- **OnSuccess**: <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: throws <code>[AdministratorApi.GetAdministratorAccountError](src/resources/administrator-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.administratorApi.getAdministratorAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAdministratorAccountResponse, AdministratorApi.GetAdministratorAccountError&gt;</code>, with `result.value` of type <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Association

> Source: [Association](src/resources/association.ts)

<details>
<summary><code>deleteCustomDetectionRuleAssociation(request: Association.DeleteCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Association.DeleteCustomDetectionRuleAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables a custom detection rule by deleting its association. This operation is idempotent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.association.deleteCustomDetectionRuleAssociation({
    ruleId: "some example string",
    associationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Association.DeleteCustomDetectionRuleAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.association
  .deleteCustomDetectionRuleAssociation({
    ruleId: "some example string",
    associationId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>associationId</code> | <code>string</code> | The unique identifier for the association to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.association.deleteCustomDetectionRuleAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Association.DeleteCustomDetectionRuleAssociationError](src/resources/association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.association.deleteCustomDetectionRuleAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Association.DeleteCustomDetectionRuleAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomDetectionRuleAssociation(request: Association.GetCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise&lt;GetCustomDetectionRuleAssociationResponse, Association.GetCustomDetectionRuleAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for a custom detection rule association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.association.getCustomDetectionRuleAssociation({
    ruleId: "some example string",
    associationId: "some example string",
  });
  // TODO: Handle 'response' of type GetCustomDetectionRuleAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type Association.GetCustomDetectionRuleAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.association
  .getCustomDetectionRuleAssociation({ ruleId: "some example string", associationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomDetectionRuleAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>associationId</code> | <code>string</code> | The unique identifier for the association. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.association.getCustomDetectionRuleAssociation(request)`

- **OnSuccess**: <code>[GetCustomDetectionRuleAssociationResponse](src/models/get-custom-detection-rule-association-response.ts)</code>
- **OnError**: throws <code>[Association.GetCustomDetectionRuleAssociationError](src/resources/association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.association.getCustomDetectionRuleAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomDetectionRuleAssociationResponse, Association.GetCustomDetectionRuleAssociationError&gt;</code>, with `result.value` of type <code>[GetCustomDetectionRuleAssociationResponse](src/models/get-custom-detection-rule-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomDetectionRuleAssociation(request: Association.UpdateCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Association.UpdateCustomDetectionRuleAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the mode of an existing custom detection rule association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.association.updateCustomDetectionRuleAssociation({
    ruleId: "some example string",
    associationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Association.UpdateCustomDetectionRuleAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.association
  .updateCustomDetectionRuleAssociation({
    ruleId: "some example string",
    associationId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>associationId</code> | <code>string</code> | The unique identifier for the association to update. |
| <code>body?</code> | <code>[CustomDetectionRuleRuleAssociationRequest](src/models/custom-detection-rule-rule-association-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.association.updateCustomDetectionRuleAssociation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Association.UpdateCustomDetectionRuleAssociationError](src/resources/association.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.association.updateCustomDetectionRuleAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Association.UpdateCustomDetectionRuleAssociationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CustomDetectionRule

> Source: [CustomDetectionRule](src/resources/custom-detection-rule.ts)

<details>
<summary><code>createCustomDetectionRuleAssociation(request?: CustomDetectionRule.CreateCustomDetectionRuleAssociationRequest, options?: RequestOptions): ApiPromise&lt;CreateCustomDetectionRuleAssociationResponse, CustomDetectionRule.CreateCustomDetectionRuleAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables a custom detection rule for your account by creating an association. You specify the rule and the mode in which it operates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.createCustomDetectionRuleAssociation();
  // TODO: Handle 'response' of type CreateCustomDetectionRuleAssociationResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.CreateCustomDetectionRuleAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule.createCustomDetectionRuleAssociation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCustomDetectionRuleAssociationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDetectionRuleAssociationRequest](src/models/custom-detection-rule-association-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.createCustomDetectionRuleAssociation(request)`

- **OnSuccess**: <code>[CreateCustomDetectionRuleAssociationResponse](src/models/create-custom-detection-rule-association-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.CreateCustomDetectionRuleAssociationError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.createCustomDetectionRuleAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCustomDetectionRuleAssociationResponse, CustomDetectionRule.CreateCustomDetectionRuleAssociationError&gt;</code>, with `result.value` of type <code>[CreateCustomDetectionRuleAssociationResponse](src/models/create-custom-detection-rule-association-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomDetectionRuleOrgConfiguration(request?: CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an organization-level configuration that enables a custom detection rule across your organization. This operation is available only to the delegated administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.createCustomDetectionRuleOrgConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule.createCustomDetectionRuleOrgConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDetectionRuleOrgConfigurationRequest](src/models/custom-detection-rule-org-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.createCustomDetectionRuleOrgConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.createCustomDetectionRuleOrgConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.CreateCustomDetectionRuleOrgConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the organization-level configuration for a custom detection rule. This operation is available only to the delegated administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.deleteCustomDetectionRuleOrgConfiguration({
    ruleId: "some example string",
    mode: ModeVariantAqzxpl.Live,
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule
  .deleteCustomDetectionRuleOrgConfiguration({ ruleId: "some example string", mode: ModeVariantAqzxpl.Live })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>mode</code> | <code>[ModeVariantAqzxpl](src/models/mode-variant-aqzxpl.ts)</code> | The execution mode of the organization configuration to delete. Valid values: LIVE \| DRY_RUN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.deleteCustomDetectionRuleOrgConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.deleteCustomDetectionRuleOrgConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.DeleteCustomDetectionRuleOrgConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomDetectionRule(request: CustomDetectionRule.GetCustomDetectionRuleRequest, options?: RequestOptions): ApiPromise&lt;GetCustomDetectionRuleResponse, CustomDetectionRule.GetCustomDetectionRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for a custom detection rule in GuardDuty, including its detection logic.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.getCustomDetectionRule({ ruleId: "some example string" });
  // TODO: Handle 'response' of type GetCustomDetectionRuleResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.GetCustomDetectionRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule
  .getCustomDetectionRule({ ruleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomDetectionRuleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.getCustomDetectionRule(request)`

- **OnSuccess**: <code>[GetCustomDetectionRuleResponse](src/models/get-custom-detection-rule-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.GetCustomDetectionRuleError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.getCustomDetectionRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomDetectionRuleResponse, CustomDetectionRule.GetCustomDetectionRuleError&gt;</code>, with `result.value` of type <code>[GetCustomDetectionRuleResponse](src/models/get-custom-detection-rule-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetCustomDetectionRuleOrgConfigurationResponse, CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the organization-level configuration for a custom detection rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.getCustomDetectionRuleOrgConfiguration({
    ruleId: "some example string",
    mode: ModeVariantAqzxpl.Live,
  });
  // TODO: Handle 'response' of type GetCustomDetectionRuleOrgConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule
  .getCustomDetectionRuleOrgConfiguration({ ruleId: "some example string", mode: ModeVariantAqzxpl.Live })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomDetectionRuleOrgConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>mode</code> | <code>[ModeVariantAqzxpl](src/models/mode-variant-aqzxpl.ts)</code> | The execution mode of the organization configuration to retrieve. Valid values: LIVE \| DRY_RUN. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.getCustomDetectionRuleOrgConfiguration(request)`

- **OnSuccess**: <code>[GetCustomDetectionRuleOrgConfigurationResponse](src/models/get-custom-detection-rule-org-configuration-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.getCustomDetectionRuleOrgConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomDetectionRuleOrgConfigurationResponse, CustomDetectionRule.GetCustomDetectionRuleOrgConfigurationError&gt;</code>, with `result.value` of type <code>[GetCustomDetectionRuleOrgConfigurationResponse](src/models/get-custom-detection-rule-org-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomDetectionRuleAssociations(request?: CustomDetectionRule.ListCustomDetectionRuleAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListCustomDetectionRuleAssociationsResponse, CustomDetectionRule.ListCustomDetectionRuleAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all custom detection rule associations for your account. You can filter by rule ID and mode.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.listCustomDetectionRuleAssociations();
  // TODO: Handle 'response' of type ListCustomDetectionRuleAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.ListCustomDetectionRuleAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule.listCustomDetectionRuleAssociations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomDetectionRuleAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single page. Minimum value of 1, maximum value of 100. |
| <code>nextToken?</code> | <code>string</code> | A pagination token from a previous response. Use this token to retrieve the next page of results. |
| <code>ruleId?</code> | <code>string</code> | The unique identifier for the custom detection rule to filter associations by. |
| <code>mode?</code> | <code>[ModeVariantAqzxpl](src/models/mode-variant-aqzxpl.ts)</code> | The rule execution mode to filter associations by. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.listCustomDetectionRuleAssociations(request)`

- **OnSuccess**: <code>[ListCustomDetectionRuleAssociationsResponse](src/models/list-custom-detection-rule-associations-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.ListCustomDetectionRuleAssociationsError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.listCustomDetectionRuleAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomDetectionRuleAssociationsResponse, CustomDetectionRule.ListCustomDetectionRuleAssociationsError&gt;</code>, with `result.value` of type <code>[ListCustomDetectionRuleAssociationsResponse](src/models/list-custom-detection-rule-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomDetectionRuleOrgConfigurations(request?: CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListCustomDetectionRuleOrgConfigurationsResponse, CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all organization-level configurations for custom detection rules. You can filter the results by status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.listCustomDetectionRuleOrgConfigurations();
  // TODO: Handle 'response' of type ListCustomDetectionRuleOrgConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule.listCustomDetectionRuleOrgConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomDetectionRuleOrgConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single page. Minimum value of 1, maximum value of 100. |
| <code>nextToken?</code> | <code>string</code> | A pagination token from a previous response. Use this token to retrieve the next page of results. |
| <code>status?</code> | <code>[StatusListCustomDetectionRuleOrgConfigurations](src/models/status-list-custom-detection-rule-org-configurations.ts)</code> | The configuration status to filter by. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.listCustomDetectionRuleOrgConfigurations(request)`

- **OnSuccess**: <code>[ListCustomDetectionRuleOrgConfigurationsResponse](src/models/list-custom-detection-rule-org-configurations-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.listCustomDetectionRuleOrgConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomDetectionRuleOrgConfigurationsResponse, CustomDetectionRule.ListCustomDetectionRuleOrgConfigurationsError&gt;</code>, with `result.value` of type <code>[ListCustomDetectionRuleOrgConfigurationsResponse](src/models/list-custom-detection-rule-org-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomDetectionRules(request?: CustomDetectionRule.ListCustomDetectionRulesRequest, options?: RequestOptions): ApiPromise&lt;ListCustomDetectionRulesResponse, CustomDetectionRule.ListCustomDetectionRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all available custom detection rules in GuardDuty. You can filter the results by data source, severity, tactic, technique, and service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.listCustomDetectionRules();
  // TODO: Handle 'response' of type ListCustomDetectionRulesResponse
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.ListCustomDetectionRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule.listCustomDetectionRules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomDetectionRulesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CustomDetectionRuleRuleRequest](src/models/custom-detection-rule-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.listCustomDetectionRules(request)`

- **OnSuccess**: <code>[ListCustomDetectionRulesResponse](src/models/list-custom-detection-rules-response.ts)</code>
- **OnError**: throws <code>[CustomDetectionRule.ListCustomDetectionRulesError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.listCustomDetectionRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomDetectionRulesResponse, CustomDetectionRule.ListCustomDetectionRulesError&gt;</code>, with `result.value` of type <code>[ListCustomDetectionRulesResponse](src/models/list-custom-detection-rules-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomDetectionRuleOrgConfiguration(request: CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the organization-level configuration for a custom detection rule, including the mode and include/exclude account lists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customDetectionRule.updateCustomDetectionRuleOrgConfiguration({
    ruleId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customDetectionRule
  .updateCustomDetectionRuleOrgConfiguration({ ruleId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ruleId</code> | <code>string</code> | The unique identifier for the custom detection rule. |
| <code>body?</code> | <code>[CustomDetectionRuleOrgConfigurationRequestUpdateCustomDetectionRuleOrgConfiguration](src/models/custom-detection-rule-org-configuration-request-update-custom-detection-rule-org-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customDetectionRule.updateCustomDetectionRuleOrgConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError](src/resources/custom-detection-rule.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customDetectionRule.updateCustomDetectionRuleOrgConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, CustomDetectionRule.UpdateCustomDetectionRuleOrgConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Detector

> Source: [Detector](src/resources/detector.ts)

<details>
<summary><code>acceptAdministratorInvitation2(request: Detector.AcceptAdministratorInvitation2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.AcceptAdministratorInvitation2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.acceptAdministratorInvitation2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.AcceptAdministratorInvitation2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .acceptAdministratorInvitation2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |
| <code>body?</code> | <code>[DetectorAdministratorRequest](src/models/detector-administrator-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.acceptAdministratorInvitation2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.AcceptAdministratorInvitation2Error](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.acceptAdministratorInvitation2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.AcceptAdministratorInvitation2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>acceptInvitation(request: Detector.AcceptInvitationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.AcceptInvitationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts the invitation to be monitored by a GuardDuty administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.acceptInvitation({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.AcceptInvitationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.acceptInvitation({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMasterRequest](src/models/detector-master-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.acceptInvitation(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.AcceptInvitationError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.acceptInvitation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.AcceptInvitationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>archiveFindings(request: Detector.ArchiveFindingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.ArchiveFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Archives GuardDuty findings that are specified by the list of finding IDs. Only the administrator account can archive findings. Member accounts don't have permission to archive findings from their accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.archiveFindings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.ArchiveFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.archiveFindings({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to archive. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsArchiveRequest](src/models/detector-findings-archive-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.archiveFindings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.ArchiveFindingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.archiveFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.ArchiveFindingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDetector(request?: Detector.CreateDetectorRequest, options?: RequestOptions): ApiPromise&lt;CreateDetectorResponse, Detector.CreateDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a single GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default. When you don't specify any features, with an exception to RUNTIME_MONITORING, all the optional features are enabled by default. When you specify some of the features, any feature that is not specified in the API call gets enabled by default, with an exception to RUNTIME_MONITORING. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createDetector();
  // TODO: Handle 'response' of type CreateDetectorResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.createDetector().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDetectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DetectorRequest](src/models/detector-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createDetector(request)`

- **OnSuccess**: <code>[CreateDetectorResponse](src/models/create-detector-response.ts)</code>
- **OnError**: throws <code>[Detector.CreateDetectorError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDetectorResponse, Detector.CreateDetectorError&gt;</code>, with `result.value` of type <code>[CreateDetectorResponse](src/models/create-detector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFilter(request: Detector.CreateFilterRequest, options?: RequestOptions): ApiPromise&lt;CreateFilterResponse, Detector.CreateFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createFilter({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.createFilter({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID associated with the GuardDuty account for which you want to create a filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFilterRequest](src/models/detector-filter-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createFilter(request)`

- **OnSuccess**: <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: throws <code>[Detector.CreateFilterError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFilterResponse, Detector.CreateFilterError&gt;</code>, with `result.value` of type <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createIpSet(request: Detector.CreateIpSetRequest, options?: RequestOptions): ApiPromise&lt;CreateIpSetResponse, Detector.CreateIpSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createIpSet({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateIpSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateIpSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.createIpSet({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIpSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create an IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorIpsetRequest](src/models/detector-ipset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createIpSet(request)`

- **OnSuccess**: <code>[CreateIpSetResponse](src/models/create-ip-set-response.ts)</code>
- **OnError**: throws <code>[Detector.CreateIpSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createIpSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIpSetResponse, Detector.CreateIpSetError&gt;</code>, with `result.value` of type <code>[CreateIpSetResponse](src/models/create-ip-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMembers(request: Detector.CreateMembersRequest, options?: RequestOptions): ApiPromise&lt;CreateMembersResponse, Detector.CreateMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization. As a delegated administrator, using CreateMembers will enable GuardDuty in the added member accounts, with the exception of the organization delegated administrator account. A delegated administrator must enable GuardDuty prior to being added as a member. When you use CreateMembers as an Organizations delegated administrator, GuardDuty applies your organization's auto-enable settings to the member accounts in this request, irrespective of the accounts being new or existing members. For more information about the existing auto-enable settings for your organization, see DescribeOrganizationConfiguration. If you disassociate a member account that was added by invitation, the member account details obtained from this API, including the associated email addresses, will be retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.createMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to associate member accounts. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberRequest](src/models/detector-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createMembers(request)`

- **OnSuccess**: <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: throws <code>[Detector.CreateMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMembersResponse, Detector.CreateMembersError&gt;</code>, with `result.value` of type <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPublishingDestination(request: Detector.CreatePublishingDestinationRequest, options?: RequestOptions): ApiPromise&lt;CreatePublishingDestinationResponse, Detector.CreatePublishingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a publishing destination where you can export your GuardDuty findings. Before you start exporting the findings, the destination resource must exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createPublishingDestination({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreatePublishingDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreatePublishingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .createPublishingDestination({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePublishingDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the GuardDuty detector associated with the publishing destination. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorPublishingDestinationRequest](src/models/detector-publishing-destination-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createPublishingDestination(request)`

- **OnSuccess**: <code>[CreatePublishingDestinationResponse](src/models/create-publishing-destination-response.ts)</code>
- **OnError**: throws <code>[Detector.CreatePublishingDestinationError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createPublishingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePublishingDestinationResponse, Detector.CreatePublishingDestinationError&gt;</code>, with `result.value` of type <code>[CreatePublishingDestinationResponse](src/models/create-publishing-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSampleFindings(request: Detector.CreateSampleFindingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.CreateSampleFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for findingTypes, the API generates sample findings of all supported finding types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createSampleFindings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateSampleFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .createSampleFindings({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector for which you need to create sample findings. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsCreateRequest](src/models/detector-findings-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createSampleFindings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.CreateSampleFindingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createSampleFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.CreateSampleFindingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createThreatIntelSet(request: Detector.CreateThreatIntelSetRequest, options?: RequestOptions): ApiPromise&lt;CreateThreatIntelSetResponse, Detector.CreateThreatIntelSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.createThreatIntelSet({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateThreatIntelSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.CreateThreatIntelSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .createThreatIntelSet({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThreatIntelSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create a threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorThreatintelsetRequest](src/models/detector-threatintelset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.createThreatIntelSet(request)`

- **OnSuccess**: <code>[CreateThreatIntelSetResponse](src/models/create-threat-intel-set-response.ts)</code>
- **OnError**: throws <code>[Detector.CreateThreatIntelSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.createThreatIntelSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThreatIntelSetResponse, Detector.CreateThreatIntelSetError&gt;</code>, with `result.value` of type <code>[CreateThreatIntelSetResponse](src/models/create-threat-intel-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDetector(request: Detector.DeleteDetectorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DeleteDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Amazon GuardDuty detector that is specified by the detector ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deleteDetector({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeleteDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.deleteDetector({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that you want to delete. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deleteDetector(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DeleteDetectorError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deleteDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DeleteDetectorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFilter(request: Detector.DeleteFilterRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DeleteFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deleteFilter({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeleteFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .deleteFilter({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deleteFilter(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DeleteFilterError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deleteFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DeleteFilterError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIpSet(request: Detector.DeleteIpSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DeleteIpSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deleteIpSet({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeleteIpSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .deleteIpSet({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID of the IPSet to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deleteIpSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DeleteIpSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deleteIpSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DeleteIpSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMembers(request: Detector.DeleteMembersRequest, options?: RequestOptions): ApiPromise&lt;DeleteMembersResponse, Detector.DeleteMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disable GuardDuty for a member account in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deleteMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DeleteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeleteMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.deleteMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to delete. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDeleteRequest](src/models/detector-member-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deleteMembers(request)`

- **OnSuccess**: <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: throws <code>[Detector.DeleteMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deleteMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMembersResponse, Detector.DeleteMembersError&gt;</code>, with `result.value` of type <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePublishingDestination(request: Detector.DeletePublishingDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DeletePublishingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the publishing definition with the specified destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deletePublishingDestination({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeletePublishingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .deletePublishingDestination({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the publishing destination to delete. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deletePublishingDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DeletePublishingDestinationError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deletePublishingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DeletePublishingDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThreatIntelSet(request: Detector.DeleteThreatIntelSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DeleteThreatIntelSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.deleteThreatIntelSet({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DeleteThreatIntelSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .deleteThreatIntelSet({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID of the threatIntelSet that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.deleteThreatIntelSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DeleteThreatIntelSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.deleteThreatIntelSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DeleteThreatIntelSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMalwareScans(request: Detector.DescribeMalwareScansRequest, options?: RequestOptions): ApiPromise&lt;DescribeMalwareScansResponse, Detector.DescribeMalwareScansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.describeMalwareScans({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DescribeMalwareScansResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.DescribeMalwareScansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .describeMalwareScans({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMalwareScansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that the request is associated with. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMalwareScansRequest](src/models/detector-malware-scans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.describeMalwareScans(request)`

- **OnSuccess**: <code>[DescribeMalwareScansResponse](src/models/describe-malware-scans-response.ts)</code>
- **OnError**: throws <code>[Detector.DescribeMalwareScansError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.describeMalwareScans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMalwareScansResponse, Detector.DescribeMalwareScansError&gt;</code>, with `result.value` of type <code>[DescribeMalwareScansResponse](src/models/describe-malware-scans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationConfiguration2(request: Detector.DescribeOrganizationConfiguration2Request, options?: RequestOptions): ApiPromise&lt;DescribeOrganizationConfigurationResponse, Detector.DescribeOrganizationConfiguration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the account selected as the delegated administrator for GuardDuty. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.describeOrganizationConfiguration2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.DescribeOrganizationConfiguration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .describeOrganizationConfiguration2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID of the delegated administrator for which you need to retrieve the information. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.describeOrganizationConfiguration2(request)`

- **OnSuccess**: <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[Detector.DescribeOrganizationConfiguration2Error](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.describeOrganizationConfiguration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOrganizationConfigurationResponse, Detector.DescribeOrganizationConfiguration2Error&gt;</code>, with `result.value` of type <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePublishingDestination(request: Detector.DescribePublishingDestinationRequest, options?: RequestOptions): ApiPromise&lt;DescribePublishingDestinationResponse, Detector.DescribePublishingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the publishing destination specified by the provided destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.describePublishingDestination({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type DescribePublishingDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.DescribePublishingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .describePublishingDestination({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePublishingDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the publishing destination to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.describePublishingDestination(request)`

- **OnSuccess**: <code>[DescribePublishingDestinationResponse](src/models/describe-publishing-destination-response.ts)</code>
- **OnError**: throws <code>[Detector.DescribePublishingDestinationError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.describePublishingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePublishingDestinationResponse, Detector.DescribePublishingDestinationError&gt;</code>, with `result.value` of type <code>[DescribePublishingDestinationResponse](src/models/describe-publishing-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateFromAdministratorAccount2(request: Detector.DisassociateFromAdministratorAccount2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DisassociateFromAdministratorAccount2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the current GuardDuty member account from its administrator account. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disable GuardDuty in a member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.disassociateFromAdministratorAccount2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DisassociateFromAdministratorAccount2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .disassociateFromAdministratorAccount2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.disassociateFromAdministratorAccount2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DisassociateFromAdministratorAccount2Error](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.disassociateFromAdministratorAccount2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DisassociateFromAdministratorAccount2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateFromMasterAccount(request: Detector.DisassociateFromMasterAccountRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.DisassociateFromMasterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the current GuardDuty member account from its administrator account. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.disassociateFromMasterAccount({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.DisassociateFromMasterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .disassociateFromMasterAccount({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.disassociateFromMasterAccount(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.DisassociateFromMasterAccountError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.disassociateFromMasterAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.DisassociateFromMasterAccountError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMembers(request: Detector.DisassociateMembersRequest, options?: RequestOptions): ApiPromise&lt;DisassociateMembersResponse, Detector.DisassociateMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates GuardDuty member accounts (from the current administrator account) specified by the account IDs. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disassociate a member account before removing them from your organization. If you disassociate a member account that was added by invitation, the member account details obtained from this API, including the associated email addresses, will be retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.disassociateMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DisassociateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.DisassociateMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.disassociateMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to disassociate from the administrator account. |
| <code>body?</code> | <code>[DetectorMemberDisassociateRequest](src/models/detector-member-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.disassociateMembers(request)`

- **OnSuccess**: <code>[DisassociateMembersResponse](src/models/disassociate-members-response.ts)</code>
- **OnError**: throws <code>[Detector.DisassociateMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.disassociateMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateMembersResponse, Detector.DisassociateMembersError&gt;</code>, with `result.value` of type <code>[DisassociateMembersResponse](src/models/disassociate-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAdministratorAccount2(request: Detector.GetAdministratorAccount2Request, options?: RequestOptions): ApiPromise&lt;GetAdministratorAccountResponse, Detector.GetAdministratorAccount2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details of the GuardDuty administrator account associated with the current GuardDuty member account. Based on the type of account that runs this API, the following list shows how the API behavior varies: When the GuardDuty administrator account runs this API, it will return success (HTTP 200) but no content. When a member account runs this API, it will return the details of the GuardDuty administrator account that is associated with this calling member account. When an individual account (not associated with an organization) runs this API, it will return success (HTTP 200) but no content.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getAdministratorAccount2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetAdministratorAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetAdministratorAccount2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getAdministratorAccount2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAdministratorAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getAdministratorAccount2(request)`

- **OnSuccess**: <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: throws <code>[Detector.GetAdministratorAccount2Error](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getAdministratorAccount2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAdministratorAccountResponse, Detector.GetAdministratorAccount2Error&gt;</code>, with `result.value` of type <code>[GetAdministratorAccountResponse](src/models/get-administrator-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoverageStatistics(request: Detector.GetCoverageStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetCoverageStatisticsResponse, Detector.GetCoverageStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled Runtime Monitoring and have the GuardDuty security agent running on their resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getCoverageStatistics({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetCoverageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetCoverageStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getCoverageStatistics({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoverageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorCoverageStatisticsRequest](src/models/detector-coverage-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getCoverageStatistics(request)`

- **OnSuccess**: <code>[GetCoverageStatisticsResponse](src/models/get-coverage-statistics-response.ts)</code>
- **OnError**: throws <code>[Detector.GetCoverageStatisticsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getCoverageStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoverageStatisticsResponse, Detector.GetCoverageStatisticsError&gt;</code>, with `result.value` of type <code>[GetCoverageStatisticsResponse](src/models/get-coverage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDetector(request: Detector.GetDetectorRequest, options?: RequestOptions): ApiPromise&lt;GetDetectorResponse, Detector.GetDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a GuardDuty detector specified by the detectorId. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getDetector({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetDetectorResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getDetector({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDetectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that you want to get. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getDetector(request)`

- **OnSuccess**: <code>[GetDetectorResponse](src/models/get-detector-response.ts)</code>
- **OnError**: throws <code>[Detector.GetDetectorError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDetectorResponse, Detector.GetDetectorError&gt;</code>, with `result.value` of type <code>[GetDetectorResponse](src/models/get-detector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFilter(request: Detector.GetFilterRequest, options?: RequestOptions): ApiPromise&lt;GetFilterResponse, Detector.GetFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getFilter({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type GetFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getFilter({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with this filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getFilter(request)`

- **OnSuccess**: <code>[GetFilterResponse](src/models/get-filter-response.ts)</code>
- **OnError**: throws <code>[Detector.GetFilterError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFilterResponse, Detector.GetFilterError&gt;</code>, with `result.value` of type <code>[GetFilterResponse](src/models/get-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindings(request: Detector.GetFindingsRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsResponse, Detector.GetFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes Amazon GuardDuty findings specified by finding IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getFindings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getFindings({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsGetRequest](src/models/detector-findings-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getFindings(request)`

- **OnSuccess**: <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: throws <code>[Detector.GetFindingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsResponse, Detector.GetFindingsError&gt;</code>, with `result.value` of type <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsStatistics(request: Detector.GetFindingsStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsStatisticsResponse, Detector.GetFindingsStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists GuardDuty findings statistics for the specified detector ID. You must provide either findingStatisticTypes or groupBy parameter, and not both. You can use the maxResults and orderBy parameters only when using groupBy. There might be regional differences because some flags might not be available in all the Regions where GuardDuty is currently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getFindingsStatistics({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetFindingsStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetFindingsStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getFindingsStatistics({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector whose findings statistics you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsStatisticsRequest](src/models/detector-findings-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getFindingsStatistics(request)`

- **OnSuccess**: <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: throws <code>[Detector.GetFindingsStatisticsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getFindingsStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsStatisticsResponse, Detector.GetFindingsStatisticsError&gt;</code>, with `result.value` of type <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIpSet(request: Detector.GetIpSetRequest, options?: RequestOptions): ApiPromise&lt;GetIpSetResponse, Detector.GetIpSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the IPSet specified by the ipSetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getIpSet({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetIpSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetIpSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getIpSet({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIpSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID of the IPSet to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getIpSet(request)`

- **OnSuccess**: <code>[GetIpSetResponse](src/models/get-ip-set-response.ts)</code>
- **OnError**: throws <code>[Detector.GetIpSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getIpSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIpSetResponse, Detector.GetIpSetError&gt;</code>, with `result.value` of type <code>[GetIpSetResponse](src/models/get-ip-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMalwareScanSettings(request: Detector.GetMalwareScanSettingsRequest, options?: RequestOptions): ApiPromise&lt;GetMalwareScanSettingsResponse, Detector.GetMalwareScanSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the malware scan settings. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getMalwareScanSettings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMalwareScanSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetMalwareScanSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getMalwareScanSettings({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMalwareScanSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with this scan. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getMalwareScanSettings(request)`

- **OnSuccess**: <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code>
- **OnError**: throws <code>[Detector.GetMalwareScanSettingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getMalwareScanSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMalwareScanSettingsResponse, Detector.GetMalwareScanSettingsError&gt;</code>, with `result.value` of type <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMasterAccount(request: Detector.GetMasterAccountRequest, options?: RequestOptions): ApiPromise&lt;GetMasterAccountResponse, Detector.GetMasterAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getMasterAccount({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMasterAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetMasterAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getMasterAccount({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMasterAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getMasterAccount(request)`

- **OnSuccess**: <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: throws <code>[Detector.GetMasterAccountError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getMasterAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMasterAccountResponse, Detector.GetMasterAccountError&gt;</code>, with `result.value` of type <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMemberDetectors(request: Detector.GetMemberDetectorsRequest, options?: RequestOptions): ApiPromise&lt;GetMemberDetectorsResponse, Detector.GetMemberDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes which data sources are enabled for the member account's detector. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getMemberDetectors({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMemberDetectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetMemberDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getMemberDetectors({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMemberDetectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID for the administrator account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDetectorGetRequest](src/models/detector-member-detector-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getMemberDetectors(request)`

- **OnSuccess**: <code>[GetMemberDetectorsResponse](src/models/get-member-detectors-response.ts)</code>
- **OnError**: throws <code>[Detector.GetMemberDetectorsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getMemberDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMemberDetectorsResponse, Detector.GetMemberDetectorsError&gt;</code>, with `result.value` of type <code>[GetMemberDetectorsResponse](src/models/get-member-detectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembers(request: Detector.GetMembersRequest, options?: RequestOptions): ApiPromise&lt;GetMembersResponse, Detector.GetMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberGetRequest](src/models/detector-member-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getMembers(request)`

- **OnSuccess**: <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: throws <code>[Detector.GetMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMembersResponse, Detector.GetMembersError&gt;</code>, with `result.value` of type <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRemainingFreeTrialDays(request: Detector.GetRemainingFreeTrialDaysRequest, options?: RequestOptions): ApiPromise&lt;GetRemainingFreeTrialDaysResponse, Detector.GetRemainingFreeTrialDaysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the number of days left for each data source used in the free trial period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getRemainingFreeTrialDays({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetRemainingFreeTrialDaysResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetRemainingFreeTrialDaysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getRemainingFreeTrialDays({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRemainingFreeTrialDaysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFreeTrialDaysRemainingRequest](src/models/detector-free-trial-days-remaining-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getRemainingFreeTrialDays(request)`

- **OnSuccess**: <code>[GetRemainingFreeTrialDaysResponse](src/models/get-remaining-free-trial-days-response.ts)</code>
- **OnError**: throws <code>[Detector.GetRemainingFreeTrialDaysError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getRemainingFreeTrialDays(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRemainingFreeTrialDaysResponse, Detector.GetRemainingFreeTrialDaysError&gt;</code>, with `result.value` of type <code>[GetRemainingFreeTrialDaysResponse](src/models/get-remaining-free-trial-days-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThreatIntelSet(request: Detector.GetThreatIntelSetRequest, options?: RequestOptions): ApiPromise&lt;GetThreatIntelSetResponse, Detector.GetThreatIntelSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getThreatIntelSet({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetThreatIntelSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetThreatIntelSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .getThreatIntelSet({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetThreatIntelSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID of the threatIntelSet that you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getThreatIntelSet(request)`

- **OnSuccess**: <code>[GetThreatIntelSetResponse](src/models/get-threat-intel-set-response.ts)</code>
- **OnError**: throws <code>[Detector.GetThreatIntelSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getThreatIntelSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetThreatIntelSetResponse, Detector.GetThreatIntelSetError&gt;</code>, with `result.value` of type <code>[GetThreatIntelSetResponse](src/models/get-threat-intel-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsageStatistics(request: Detector.GetUsageStatisticsRequest, options?: RequestOptions): ApiPromise&lt;GetUsageStatisticsResponse, Detector.GetUsageStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see Understanding How Usage Costs are Calculated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.getUsageStatistics({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetUsageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.GetUsageStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.getUsageStatistics({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUsageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose usage statistics you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorUsageStatisticsRequest](src/models/detector-usage-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.getUsageStatistics(request)`

- **OnSuccess**: <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: throws <code>[Detector.GetUsageStatisticsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.getUsageStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUsageStatisticsResponse, Detector.GetUsageStatisticsError&gt;</code>, with `result.value` of type <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>inviteMembers(request: Detector.InviteMembersRequest, options?: RequestOptions): ApiPromise&lt;InviteMembersResponse, Detector.InviteMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invites Amazon Web Services accounts to become members of an organization administered by the Amazon Web Services account that invokes this API. If you are using Amazon Web Services Organizations to manage your GuardDuty environment, this step is not needed. For more information, see Managing accounts with organizations. To invite Amazon Web Services accounts, the first step is to ensure that GuardDuty has been enabled in the potential member accounts. You can now invoke this API to add accounts by invitation. The invited accounts can either accept or decline the invitation from their GuardDuty accounts. Each invited Amazon Web Services account can choose to accept the invitation from only one Amazon Web Services account. For more information, see Managing GuardDuty accounts by invitation. After the invite has been accepted and you choose to disassociate a member account (by using DisassociateMembers) from your account, the details of the member account obtained by invoking CreateMembers, including the associated email addresses, will be retained. This is done so that you can invoke InviteMembers without the need to invoke CreateMembers again. To remove the details associated with 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.inviteMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type InviteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.InviteMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.inviteMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InviteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account with which you want to invite members. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberInviteRequest](src/models/detector-member-invite-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.inviteMembers(request)`

- **OnSuccess**: <code>[InviteMembersResponse](src/models/invite-members-response.ts)</code>
- **OnError**: throws <code>[Detector.InviteMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.inviteMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InviteMembersResponse, Detector.InviteMembersError&gt;</code>, with `result.value` of type <code>[InviteMembersResponse](src/models/invite-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoverage(request: Detector.ListCoverageRequest, options?: RequestOptions): ApiPromise&lt;ListCoverageResponse, Detector.ListCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization. Make sure the accounts have Runtime Monitoring enabled and GuardDuty agent running on their resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listCoverage({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListCoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listCoverage({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector whose coverage details you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorCoverageRequest](src/models/detector-coverage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listCoverage(request)`

- **OnSuccess**: <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: throws <code>[Detector.ListCoverageError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoverageResponse, Detector.ListCoverageError&gt;</code>, with `result.value` of type <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDetectors(request?: Detector.ListDetectorsRequest, options?: RequestOptions): ApiPromise&lt;ListDetectorsResponse, Detector.ListDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists detectorIds of all the existing Amazon GuardDuty detector resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listDetectors();
  // TODO: Handle 'response' of type ListDetectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listDetectors().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDetectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listDetectors(request)`

- **OnSuccess**: <code>[ListDetectorsResponse](src/models/list-detectors-response.ts)</code>
- **OnError**: throws <code>[Detector.ListDetectorsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDetectorsResponse, Detector.ListDetectorsError&gt;</code>, with `result.value` of type <code>[ListDetectorsResponse](src/models/list-detectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFilters(request: Detector.ListFiltersRequest, options?: RequestOptions): ApiPromise&lt;ListFiltersResponse, Detector.ListFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the current filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listFilters({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListFiltersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listFilters({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFiltersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listFilters(request)`

- **OnSuccess**: <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: throws <code>[Detector.ListFiltersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFiltersResponse, Detector.ListFiltersError&gt;</code>, with `result.value` of type <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindings(request: Detector.ListFindingsRequest, options?: RequestOptions): ApiPromise&lt;ListFindingsResponse, Detector.ListFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists GuardDuty findings for the specified detector ID. There might be regional differences because some flags might not be available in all the Regions where GuardDuty is currently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listFindings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listFindings({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to list. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsRequest](src/models/detector-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listFindings(request)`

- **OnSuccess**: <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: throws <code>[Detector.ListFindingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsResponse, Detector.ListFindingsError&gt;</code>, with `result.value` of type <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIpSets(request: Detector.ListIpSetsRequest, options?: RequestOptions): ApiPromise&lt;ListIpSetsResponse, Detector.ListIpSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listIpSets({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListIpSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListIpSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listIpSets({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIpSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listIpSets(request)`

- **OnSuccess**: <code>[ListIpSetsResponse](src/models/list-ip-sets-response.ts)</code>
- **OnError**: throws <code>[Detector.ListIpSetsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listIpSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIpSetsResponse, Detector.ListIpSetsError&gt;</code>, with `result.value` of type <code>[ListIpSetsResponse](src/models/list-ip-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers(request: Detector.ListMembersRequest, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, Detector.ListMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists details about all member accounts for the current GuardDuty administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listMembers({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the member. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |
| <code>onlyAssociated?</code> | <code>string</code> | Specifies whether to only return associated members or to return all members (including members who haven't been invited yet or have been disassociated). Member accounts must have been previously associated with the GuardDuty administrator account using Create Members . |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listMembers(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[Detector.ListMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, Detector.ListMembersError&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPublishingDestinations(request: Detector.ListPublishingDestinationsRequest, options?: RequestOptions): ApiPromise&lt;ListPublishingDestinationsResponse, Detector.ListPublishingDestinationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of publishing destinations associated with the specified detectorId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listPublishingDestinations({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListPublishingDestinationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListPublishingDestinationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .listPublishingDestinations({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPublishingDestinationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID for which you want to retrieve the publishing destination. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listPublishingDestinations(request)`

- **OnSuccess**: <code>[ListPublishingDestinationsResponse](src/models/list-publishing-destinations-response.ts)</code>
- **OnError**: throws <code>[Detector.ListPublishingDestinationsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listPublishingDestinations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPublishingDestinationsResponse, Detector.ListPublishingDestinationsError&gt;</code>, with `result.value` of type <code>[ListPublishingDestinationsResponse](src/models/list-publishing-destinations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThreatIntelSets(request: Detector.ListThreatIntelSetsRequest, options?: RequestOptions): ApiPromise&lt;ListThreatIntelSetsResponse, Detector.ListThreatIntelSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.listThreatIntelSets({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListThreatIntelSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.ListThreatIntelSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.listThreatIntelSets({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThreatIntelSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter to paginate results in the response. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.listThreatIntelSets(request)`

- **OnSuccess**: <code>[ListThreatIntelSetsResponse](src/models/list-threat-intel-sets-response.ts)</code>
- **OnError**: throws <code>[Detector.ListThreatIntelSetsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.listThreatIntelSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThreatIntelSetsResponse, Detector.ListThreatIntelSetsError&gt;</code>, with `result.value` of type <code>[ListThreatIntelSetsResponse](src/models/list-threat-intel-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMonitoringMembers(request: Detector.StartMonitoringMembersRequest, options?: RequestOptions): ApiPromise&lt;StartMonitoringMembersResponse, Detector.StartMonitoringMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.startMonitoringMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type StartMonitoringMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.StartMonitoringMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .startMonitoringMembers({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMonitoringMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty administrator account associated with the member accounts to monitor. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberStartRequest](src/models/detector-member-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.startMonitoringMembers(request)`

- **OnSuccess**: <code>[StartMonitoringMembersResponse](src/models/start-monitoring-members-response.ts)</code>
- **OnError**: throws <code>[Detector.StartMonitoringMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.startMonitoringMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMonitoringMembersResponse, Detector.StartMonitoringMembersError&gt;</code>, with `result.value` of type <code>[StartMonitoringMembersResponse](src/models/start-monitoring-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMonitoringMembers(request: Detector.StopMonitoringMembersRequest, options?: RequestOptions): ApiPromise&lt;StopMonitoringMembersResponse, Detector.StopMonitoringMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers operation to restart monitoring for those accounts. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to stop monitoring the member accounts in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.stopMonitoringMembers({ detectorId: "some example string" });
  // TODO: Handle 'response' of type StopMonitoringMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.StopMonitoringMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .stopMonitoringMembers({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopMonitoringMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the GuardDuty administrator account that is monitoring member accounts. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberStopRequest](src/models/detector-member-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.stopMonitoringMembers(request)`

- **OnSuccess**: <code>[StopMonitoringMembersResponse](src/models/stop-monitoring-members-response.ts)</code>
- **OnError**: throws <code>[Detector.StopMonitoringMembersError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.stopMonitoringMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopMonitoringMembersResponse, Detector.StopMonitoringMembersError&gt;</code>, with `result.value` of type <code>[StopMonitoringMembersResponse](src/models/stop-monitoring-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unarchiveFindings(request: Detector.UnarchiveFindingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UnarchiveFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unarchives GuardDuty findings specified by the findingIds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.unarchiveFindings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UnarchiveFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.unarchiveFindings({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector associated with the findings to unarchive. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsUnarchiveRequest](src/models/detector-findings-unarchive-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.unarchiveFindings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UnarchiveFindingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.unarchiveFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UnarchiveFindingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDetector(request: Detector.UpdateDetectorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateDetectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the GuardDuty detector specified by the detector ID. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateDetector({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateDetectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector.updateDetector({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorRequestUpdateDetector](src/models/detector-request-update-detector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateDetector(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateDetectorError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateDetector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateDetectorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFilter(request: Detector.UpdateFilterRequest, options?: RequestOptions): ApiPromise&lt;UpdateFilterResponse, Detector.UpdateFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateFilter({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateFilter({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that specifies the GuardDuty service where you want to update a filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter. |
| <code>body?</code> | <code>[DetectorFilterRequestUpdateFilter](src/models/detector-filter-request-update-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateFilter(request)`

- **OnSuccess**: <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: throws <code>[Detector.UpdateFilterError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFilterResponse, Detector.UpdateFilterError&gt;</code>, with `result.value` of type <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFindingsFeedback(request: Detector.UpdateFindingsFeedbackRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateFindingsFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Marks the specified GuardDuty findings as useful or not useful.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateFindingsFeedback({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateFindingsFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateFindingsFeedback({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that is associated with the findings for which you want to update the feedback. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsFeedbackRequest](src/models/detector-findings-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateFindingsFeedback(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateFindingsFeedbackError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateFindingsFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateFindingsFeedbackError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIpSet(request: Detector.UpdateIpSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateIpSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the IPSet specified by the IPSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateIpSet({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateIpSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateIpSet({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detectorID that specifies the GuardDuty service whose IPSet you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID that specifies the IPSet that you want to update. |
| <code>body?</code> | <code>[DetectorIpsetRequestUpdateIpSet](src/models/detector-ipset-request-update-ip-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateIpSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateIpSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateIpSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateIpSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMalwareScanSettings(request: Detector.UpdateMalwareScanSettingsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateMalwareScanSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the malware scan settings. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateMalwareScanSettings({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateMalwareScanSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateMalwareScanSettings({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that specifies the GuardDuty service where you want to update scan settings. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateMalwareScanSettings(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateMalwareScanSettingsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateMalwareScanSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateMalwareScanSettingsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMemberDetectors(request: Detector.UpdateMemberDetectorsRequest, options?: RequestOptions): ApiPromise&lt;UpdateMemberDetectorsResponse, Detector.UpdateMemberDetectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Contains information on member accounts to be updated. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateMemberDetectors({ detectorId: "some example string" });
  // TODO: Handle 'response' of type UpdateMemberDetectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateMemberDetectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateMemberDetectors({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMemberDetectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID of the administrator account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDetectorUpdateRequest](src/models/detector-member-detector-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateMemberDetectors(request)`

- **OnSuccess**: <code>[UpdateMemberDetectorsResponse](src/models/update-member-detectors-response.ts)</code>
- **OnError**: throws <code>[Detector.UpdateMemberDetectorsError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateMemberDetectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMemberDetectorsResponse, Detector.UpdateMemberDetectorsError&gt;</code>, with `result.value` of type <code>[UpdateMemberDetectorsResponse](src/models/update-member-detectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrganizationConfiguration2(request: Detector.UpdateOrganizationConfiguration2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateOrganizationConfiguration2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures the delegated administrator account with the provided values. You must provide a value for either autoEnableOrganizationMembers or autoEnable, but not both. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateOrganizationConfiguration2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateOrganizationConfiguration2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateOrganizationConfiguration2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that configures the delegated administrator. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorAdminRequest](src/models/detector-admin-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateOrganizationConfiguration2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateOrganizationConfiguration2Error](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateOrganizationConfiguration2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateOrganizationConfiguration2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePublishingDestination(request: Detector.UpdatePublishingDestinationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdatePublishingDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about the publishing destination specified by the destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updatePublishingDestination({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdatePublishingDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updatePublishingDestination({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector associated with the publishing destinations to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to update. |
| <code>body?</code> | <code>[DetectorPublishingDestinationRequestUpdatePublishingDestination](src/models/detector-publishing-destination-request-update-publishing-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updatePublishingDestination(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdatePublishingDestinationError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updatePublishingDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdatePublishingDestinationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThreatIntelSet(request: Detector.UpdateThreatIntelSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Detector.UpdateThreatIntelSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the ThreatIntelSet specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.detector.updateThreatIntelSet({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Detector.UpdateThreatIntelSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.detector
  .updateThreatIntelSet({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detectorID that specifies the GuardDuty service whose ThreatIntelSet you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID that specifies the ThreatIntelSet that you want to update. |
| <code>body?</code> | <code>[DetectorThreatintelsetRequestUpdateThreatIntelSet](src/models/detector-threatintelset-request-update-threat-intel-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.detector.updateThreatIntelSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Detector.UpdateThreatIntelSetError](src/resources/detector.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.detector.updateThreatIntelSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Detector.UpdateThreatIntelSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Filter

> Source: [Filter](src/resources/filter.ts)

<details>
<summary><code>createFilter2(request: Filter.CreateFilter2Request, options?: RequestOptions): ApiPromise&lt;CreateFilterResponse, Filter.CreateFilter2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filter.createFilter2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filter.CreateFilter2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filter.createFilter2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID associated with the GuardDuty account for which you want to create a filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFilterRequest](src/models/detector-filter-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filter.createFilter2(request)`

- **OnSuccess**: <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: throws <code>[Filter.CreateFilter2Error](src/resources/filter.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filter.createFilter2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFilterResponse, Filter.CreateFilter2Error&gt;</code>, with `result.value` of type <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFilter2(request: Filter.DeleteFilter2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Filter.DeleteFilter2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filter.deleteFilter2({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Filter.DeleteFilter2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filter
  .deleteFilter2({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filter.deleteFilter2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Filter.DeleteFilter2Error](src/resources/filter.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filter.deleteFilter2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Filter.DeleteFilter2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFilter2(request: Filter.GetFilter2Request, options?: RequestOptions): ApiPromise&lt;GetFilterResponse, Filter.GetFilter2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filter.getFilter2({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type GetFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filter.GetFilter2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filter
  .getFilter2({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with this filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filter.getFilter2(request)`

- **OnSuccess**: <code>[GetFilterResponse](src/models/get-filter-response.ts)</code>
- **OnError**: throws <code>[Filter.GetFilter2Error](src/resources/filter.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filter.getFilter2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFilterResponse, Filter.GetFilter2Error&gt;</code>, with `result.value` of type <code>[GetFilterResponse](src/models/get-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFilters2(request: Filter.ListFilters2Request, options?: RequestOptions): ApiPromise&lt;ListFiltersResponse, Filter.ListFilters2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of the current filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filter.listFilters2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListFiltersResponse
} catch (err) {
  // TODO: Handle 'err' of type Filter.ListFilters2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filter.listFilters2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFiltersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filter.listFilters2(request)`

- **OnSuccess**: <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: throws <code>[Filter.ListFilters2Error](src/resources/filter.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filter.listFilters2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFiltersResponse, Filter.ListFilters2Error&gt;</code>, with `result.value` of type <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFilter2(request: Filter.UpdateFilter2Request, options?: RequestOptions): ApiPromise&lt;UpdateFilterResponse, Filter.UpdateFilter2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the filter specified by the filter name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filter.updateFilter2({
    detectorId: "some example string",
    filterName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filter.UpdateFilter2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filter
  .updateFilter2({ detectorId: "some example string", filterName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that specifies the GuardDuty service where you want to update a filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>filterName</code> | <code>string</code> | The name of the filter. |
| <code>body?</code> | <code>[DetectorFilterRequestUpdateFilter](src/models/detector-filter-request-update-filter.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filter.updateFilter2(request)`

- **OnSuccess**: <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: throws <code>[Filter.UpdateFilter2Error](src/resources/filter.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filter.updateFilter2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFilterResponse, Filter.UpdateFilter2Error&gt;</code>, with `result.value` of type <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Findings

> Source: [Findings](src/resources/findings.ts)

<details>
<summary><code>archiveFindings2(request: Findings.ArchiveFindings2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findings.ArchiveFindings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Archives GuardDuty findings that are specified by the list of finding IDs. Only the administrator account can archive findings. Member accounts don't have permission to archive findings from their accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.archiveFindings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findings.ArchiveFindings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.archiveFindings2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to archive. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsArchiveRequest](src/models/detector-findings-archive-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.archiveFindings2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findings.ArchiveFindings2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.archiveFindings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findings.ArchiveFindings2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSampleFindings2(request: Findings.CreateSampleFindings2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findings.CreateSampleFindings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for findingTypes, the API generates sample findings of all supported finding types.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.createSampleFindings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findings.CreateSampleFindings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .createSampleFindings2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector for which you need to create sample findings. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsCreateRequest](src/models/detector-findings-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.createSampleFindings2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findings.CreateSampleFindings2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.createSampleFindings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findings.CreateSampleFindings2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindings2(request: Findings.GetFindings2Request, options?: RequestOptions): ApiPromise&lt;GetFindingsResponse, Findings.GetFindings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes Amazon GuardDuty findings specified by finding IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getFindings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetFindings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.getFindings2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsGetRequest](src/models/detector-findings-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getFindings2(request)`

- **OnSuccess**: <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: throws <code>[Findings.GetFindings2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getFindings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsResponse, Findings.GetFindings2Error&gt;</code>, with `result.value` of type <code>[GetFindingsResponse](src/models/get-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsStatistics2(request: Findings.GetFindingsStatistics2Request, options?: RequestOptions): ApiPromise&lt;GetFindingsStatisticsResponse, Findings.GetFindingsStatistics2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists GuardDuty findings statistics for the specified detector ID. You must provide either findingStatisticTypes or groupBy parameter, and not both. You can use the maxResults and orderBy parameters only when using groupBy. There might be regional differences because some flags might not be available in all the Regions where GuardDuty is currently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getFindingsStatistics2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetFindingsStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetFindingsStatistics2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .getFindingsStatistics2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector whose findings statistics you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsStatisticsRequest](src/models/detector-findings-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getFindingsStatistics2(request)`

- **OnSuccess**: <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: throws <code>[Findings.GetFindingsStatistics2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getFindingsStatistics2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsStatisticsResponse, Findings.GetFindingsStatistics2Error&gt;</code>, with `result.value` of type <code>[GetFindingsStatisticsResponse](src/models/get-findings-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindings2(request: Findings.ListFindings2Request, options?: RequestOptions): ApiPromise&lt;ListFindingsResponse, Findings.ListFindings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists GuardDuty findings for the specified detector ID. There might be regional differences because some flags might not be available in all the Regions where GuardDuty is currently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.listFindings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.ListFindings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.listFindings2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose findings you want to list. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsRequest](src/models/detector-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.listFindings2(request)`

- **OnSuccess**: <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: throws <code>[Findings.ListFindings2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.listFindings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsResponse, Findings.ListFindings2Error&gt;</code>, with `result.value` of type <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unarchiveFindings2(request: Findings.UnarchiveFindings2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findings.UnarchiveFindings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unarchives GuardDuty findings specified by the findingIds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.unarchiveFindings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findings.UnarchiveFindings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.unarchiveFindings2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector associated with the findings to unarchive. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsUnarchiveRequest](src/models/detector-findings-unarchive-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.unarchiveFindings2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findings.UnarchiveFindings2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.unarchiveFindings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findings.UnarchiveFindings2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFindingsFeedback2(request: Findings.UpdateFindingsFeedback2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Findings.UpdateFindingsFeedback2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Marks the specified GuardDuty findings as useful or not useful.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.updateFindingsFeedback2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Findings.UpdateFindingsFeedback2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .updateFindingsFeedback2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that is associated with the findings for which you want to update the feedback. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFindingsFeedbackRequest](src/models/detector-findings-feedback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.updateFindingsFeedback2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Findings.UpdateFindingsFeedback2Error](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.updateFindingsFeedback2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Findings.UpdateFindingsFeedback2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InvestigationApi

> Source: [InvestigationApi](src/resources/investigation-api.ts)

<details>
<summary><code>createInvestigation(request: InvestigationApi.CreateInvestigationRequest, options?: RequestOptions): ApiPromise&lt;CreateInvestigationResponse, InvestigationApi.CreateInvestigationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API is currently available as a preview. During the preview, you can initiate up to 10 investigations per account per day, with a total limit of 100 investigations per account. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). Initiates a GuardDuty investigation that automatically analyzes security findings, correlates related activity, performs account-level analysis, and produces a structured investigation summary with recommended next steps. Only the administrator account can create an investigation. Member accounts don't have permission to create investigations from their accounts. To use this operation, the AI_ANALYST feature must be enabled on your detector. This feature uses Amazon Bedrock models that leverage Cross-Region Inference (CRIS), which automatically selects the optimal Amazon Web Services Region within your geography to process the investigation analysis and generate the investigation report. This maximizes available compute resources, model availab

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigationApi.createInvestigation({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateInvestigationResponse
} catch (err) {
  // TODO: Handle 'err' of type InvestigationApi.CreateInvestigationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigationApi
  .createInvestigation({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateInvestigationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector for the account in which the investigation is created. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorInvestigationRequest](src/models/detector-investigation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigationApi.createInvestigation(request)`

- **OnSuccess**: <code>[CreateInvestigationResponse](src/models/create-investigation-response.ts)</code>
- **OnError**: throws <code>[InvestigationApi.CreateInvestigationError](src/resources/investigation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigationApi.createInvestigation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateInvestigationResponse, InvestigationApi.CreateInvestigationError&gt;</code>, with `result.value` of type <code>[CreateInvestigationResponse](src/models/create-investigation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInvestigation(request: InvestigationApi.GetInvestigationRequest, options?: RequestOptions): ApiPromise&lt;GetInvestigationResponse, InvestigationApi.GetInvestigationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). Retrieves the results and status of a specific GuardDuty investigation. An administrator account can retrieve any investigation within the organization. Member accounts can only retrieve investigations that belong to them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigationApi.getInvestigation({
    detectorId: "some example string",
    investigationId: "some example string",
  });
  // TODO: Handle 'response' of type GetInvestigationResponse
} catch (err) {
  // TODO: Handle 'err' of type InvestigationApi.GetInvestigationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigationApi
  .getInvestigation({ detectorId: "some example string", investigationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInvestigationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector associated with the investigation. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>investigationId</code> | <code>string</code> | The unique identifier of the investigation to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigationApi.getInvestigation(request)`

- **OnSuccess**: <code>[GetInvestigationResponse](src/models/get-investigation-response.ts)</code>
- **OnError**: throws <code>[InvestigationApi.GetInvestigationError](src/resources/investigation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigationApi.getInvestigation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInvestigationResponse, InvestigationApi.GetInvestigationError&gt;</code>, with `result.value` of type <code>[GetInvestigationResponse](src/models/get-investigation-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvestigations(request: InvestigationApi.ListInvestigationsRequest, options?: RequestOptions): ApiPromise&lt;ListInvestigationsResponse, InvestigationApi.ListInvestigationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). Returns a list of investigations associated with the specified GuardDuty detector. An administrator account sees all investigations across the organization. Member accounts see only the investigations that belong to them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.investigationApi.listInvestigations({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListInvestigationsResponse
} catch (err) {
  // TODO: Handle 'err' of type InvestigationApi.ListInvestigationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.investigationApi
  .listInvestigations({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInvestigationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector whose investigations you want to list. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorInvestigationListRequest](src/models/detector-investigation-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.investigationApi.listInvestigations(request)`

- **OnSuccess**: <code>[ListInvestigationsResponse](src/models/list-investigations-response.ts)</code>
- **OnError**: throws <code>[InvestigationApi.ListInvestigationsError](src/resources/investigation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.investigationApi.listInvestigations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInvestigationsResponse, InvestigationApi.ListInvestigationsError&gt;</code>, with `result.value` of type <code>[ListInvestigationsResponse](src/models/list-investigations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InvitationApi

> Source: [InvitationApi](src/resources/invitation-api.ts)

<details>
<summary><code>declineInvitations(request?: InvitationApi.DeclineInvitationsRequest, options?: RequestOptions): ApiPromise&lt;DeclineInvitationsResponse, InvitationApi.DeclineInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitationApi.declineInvitations();
  // TODO: Handle 'response' of type DeclineInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type InvitationApi.DeclineInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitationApi.declineInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeclineInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationDeclineRequest](src/models/invitation-decline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitationApi.declineInvitations(request)`

- **OnSuccess**: <code>[DeclineInvitationsResponse](src/models/decline-invitations-response.ts)</code>
- **OnError**: throws <code>[InvitationApi.DeclineInvitationsError](src/resources/invitation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitationApi.declineInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeclineInvitationsResponse, InvitationApi.DeclineInvitationsError&gt;</code>, with `result.value` of type <code>[DeclineInvitationsResponse](src/models/decline-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInvitations(request?: InvitationApi.DeleteInvitationsRequest, options?: RequestOptions): ApiPromise&lt;DeleteInvitationsResponse, InvitationApi.DeleteInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitationApi.deleteInvitations();
  // TODO: Handle 'response' of type DeleteInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type InvitationApi.DeleteInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitationApi.deleteInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[InvitationDeleteRequest](src/models/invitation-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitationApi.deleteInvitations(request)`

- **OnSuccess**: <code>[DeleteInvitationsResponse](src/models/delete-invitations-response.ts)</code>
- **OnError**: throws <code>[InvitationApi.DeleteInvitationsError](src/resources/invitation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitationApi.deleteInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteInvitationsResponse, InvitationApi.DeleteInvitationsError&gt;</code>, with `result.value` of type <code>[DeleteInvitationsResponse](src/models/delete-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInvitationsCount(options?: RequestOptions): ApiPromise&lt;GetInvitationsCountResponse, InvitationApi.GetInvitationsCountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitationApi.getInvitationsCount();
  // TODO: Handle 'response' of type GetInvitationsCountResponse
} catch (err) {
  // TODO: Handle 'err' of type InvitationApi.GetInvitationsCountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitationApi.getInvitationsCount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInvitationsCountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitationApi.getInvitationsCount()`

- **OnSuccess**: <code>[GetInvitationsCountResponse](src/models/get-invitations-count-response.ts)</code>
- **OnError**: throws <code>[InvitationApi.GetInvitationsCountError](src/resources/invitation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitationApi.getInvitationsCount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInvitationsCountResponse, InvitationApi.GetInvitationsCountError&gt;</code>, with `result.value` of type <code>[GetInvitationsCountResponse](src/models/get-invitations-count-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvitations(request?: InvitationApi.ListInvitationsRequest, options?: RequestOptions): ApiPromise&lt;ListInvitationsResponse, InvitationApi.ListInvitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.invitationApi.listInvitations();
  // TODO: Handle 'response' of type ListInvitationsResponse
} catch (err) {
  // TODO: Handle 'err' of type InvitationApi.ListInvitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invitationApi.listInvitations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInvitationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invitationApi.listInvitations(request)`

- **OnSuccess**: <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: throws <code>[InvitationApi.ListInvitationsError](src/resources/invitation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invitationApi.listInvitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInvitationsResponse, InvitationApi.ListInvitationsError&gt;</code>, with `result.value` of type <code>[ListInvitationsResponse](src/models/list-invitations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ipset

> Source: [Ipset](src/resources/ipset.ts)

<details>
<summary><code>createIpSet2(request: Ipset.CreateIpSet2Request, options?: RequestOptions): ApiPromise&lt;CreateIpSetResponse, Ipset.CreateIpSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ipset.createIpSet2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateIpSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Ipset.CreateIpSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ipset.createIpSet2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateIpSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create an IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorIpsetRequest](src/models/detector-ipset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ipset.createIpSet2(request)`

- **OnSuccess**: <code>[CreateIpSetResponse](src/models/create-ip-set-response.ts)</code>
- **OnError**: throws <code>[Ipset.CreateIpSet2Error](src/resources/ipset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ipset.createIpSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateIpSetResponse, Ipset.CreateIpSet2Error&gt;</code>, with `result.value` of type <code>[CreateIpSetResponse](src/models/create-ip-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteIpSet2(request: Ipset.DeleteIpSet2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ipset.DeleteIpSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console user interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ipset.deleteIpSet2({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ipset.DeleteIpSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ipset
  .deleteIpSet2({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID of the IPSet to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ipset.deleteIpSet2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ipset.DeleteIpSet2Error](src/resources/ipset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ipset.deleteIpSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ipset.DeleteIpSet2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIpSet2(request: Ipset.GetIpSet2Request, options?: RequestOptions): ApiPromise&lt;GetIpSetResponse, Ipset.GetIpSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the IPSet specified by the ipSetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ipset.getIpSet2({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetIpSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Ipset.GetIpSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ipset
  .getIpSet2({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIpSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID of the IPSet to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ipset.getIpSet2(request)`

- **OnSuccess**: <code>[GetIpSetResponse](src/models/get-ip-set-response.ts)</code>
- **OnError**: throws <code>[Ipset.GetIpSet2Error](src/resources/ipset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ipset.getIpSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIpSetResponse, Ipset.GetIpSet2Error&gt;</code>, with `result.value` of type <code>[GetIpSetResponse](src/models/get-ip-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIpSets2(request: Ipset.ListIpSets2Request, options?: RequestOptions): ApiPromise&lt;ListIpSetsResponse, Ipset.ListIpSets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ipset.listIpSets2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListIpSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Ipset.ListIpSets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ipset.listIpSets2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIpSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with IPSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ipset.listIpSets2(request)`

- **OnSuccess**: <code>[ListIpSetsResponse](src/models/list-ip-sets-response.ts)</code>
- **OnError**: throws <code>[Ipset.ListIpSets2Error](src/resources/ipset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ipset.listIpSets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIpSetsResponse, Ipset.ListIpSets2Error&gt;</code>, with `result.value` of type <code>[ListIpSetsResponse](src/models/list-ip-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateIpSet2(request: Ipset.UpdateIpSet2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ipset.UpdateIpSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the IPSet specified by the IPSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ipset.updateIpSet2({
    detectorId: "some example string",
    ipSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ipset.UpdateIpSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ipset
  .updateIpSet2({ detectorId: "some example string", ipSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detectorID that specifies the GuardDuty service whose IPSet you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>ipSetId</code> | <code>string</code> | The unique ID that specifies the IPSet that you want to update. |
| <code>body?</code> | <code>[DetectorIpsetRequestUpdateIpSet](src/models/detector-ipset-request-update-ip-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ipset.updateIpSet2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ipset.UpdateIpSet2Error](src/resources/ipset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ipset.updateIpSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ipset.UpdateIpSet2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MalwareProtectionPlan

> Source: [MalwareProtectionPlan](src/resources/malware-protection-plan.ts)

<details>
<summary><code>createMalwareProtectionPlan(request?: MalwareProtectionPlan.CreateMalwareProtectionPlanRequest, options?: RequestOptions): ApiPromise&lt;CreateMalwareProtectionPlanResponse, MalwareProtectionPlan.CreateMalwareProtectionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Malware Protection plan for the protected resource. When you create a Malware Protection plan, the Amazon Web Services service terms for GuardDuty Malware Protection apply. For more information, see Amazon Web Services service terms for GuardDuty Malware Protection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareProtectionPlan.createMalwareProtectionPlan();
  // TODO: Handle 'response' of type CreateMalwareProtectionPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareProtectionPlan.CreateMalwareProtectionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareProtectionPlan.createMalwareProtectionPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMalwareProtectionPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MalwareProtectionPlanRequest](src/models/malware-protection-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareProtectionPlan.createMalwareProtectionPlan(request)`

- **OnSuccess**: <code>[CreateMalwareProtectionPlanResponse](src/models/create-malware-protection-plan-response.ts)</code>
- **OnError**: throws <code>[MalwareProtectionPlan.CreateMalwareProtectionPlanError](src/resources/malware-protection-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareProtectionPlan.createMalwareProtectionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMalwareProtectionPlanResponse, MalwareProtectionPlan.CreateMalwareProtectionPlanError&gt;</code>, with `result.value` of type <code>[CreateMalwareProtectionPlanResponse](src/models/create-malware-protection-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMalwareProtectionPlan(request: MalwareProtectionPlan.DeleteMalwareProtectionPlanRequest, options?: RequestOptions): ApiPromise&lt;string, MalwareProtectionPlan.DeleteMalwareProtectionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the Malware Protection plan ID associated with the Malware Protection plan resource. Use this API only when you no longer want to protect the resource associated with this Malware Protection plan ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareProtectionPlan.deleteMalwareProtectionPlan({
    malwareProtectionPlanId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type MalwareProtectionPlan.DeleteMalwareProtectionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareProtectionPlan
  .deleteMalwareProtectionPlan({ malwareProtectionPlanId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>malwareProtectionPlanId</code> | <code>string</code> | A unique identifier associated with Malware Protection plan resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareProtectionPlan.deleteMalwareProtectionPlan(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[MalwareProtectionPlan.DeleteMalwareProtectionPlanError](src/resources/malware-protection-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareProtectionPlan.deleteMalwareProtectionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, MalwareProtectionPlan.DeleteMalwareProtectionPlanError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMalwareProtectionPlan(request: MalwareProtectionPlan.GetMalwareProtectionPlanRequest, options?: RequestOptions): ApiPromise&lt;GetMalwareProtectionPlanResponse, MalwareProtectionPlan.GetMalwareProtectionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Malware Protection plan details associated with a Malware Protection plan ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareProtectionPlan.getMalwareProtectionPlan({
    malwareProtectionPlanId: "some example string",
  });
  // TODO: Handle 'response' of type GetMalwareProtectionPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareProtectionPlan.GetMalwareProtectionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareProtectionPlan
  .getMalwareProtectionPlan({ malwareProtectionPlanId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMalwareProtectionPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>malwareProtectionPlanId</code> | <code>string</code> | A unique identifier associated with Malware Protection plan resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareProtectionPlan.getMalwareProtectionPlan(request)`

- **OnSuccess**: <code>[GetMalwareProtectionPlanResponse](src/models/get-malware-protection-plan-response.ts)</code>
- **OnError**: throws <code>[MalwareProtectionPlan.GetMalwareProtectionPlanError](src/resources/malware-protection-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareProtectionPlan.getMalwareProtectionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMalwareProtectionPlanResponse, MalwareProtectionPlan.GetMalwareProtectionPlanError&gt;</code>, with `result.value` of type <code>[GetMalwareProtectionPlanResponse](src/models/get-malware-protection-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMalwareProtectionPlans(request?: MalwareProtectionPlan.ListMalwareProtectionPlansRequest, options?: RequestOptions): ApiPromise&lt;ListMalwareProtectionPlansResponse, MalwareProtectionPlan.ListMalwareProtectionPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Malware Protection plan IDs associated with the protected resources in your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareProtectionPlan.listMalwareProtectionPlans();
  // TODO: Handle 'response' of type ListMalwareProtectionPlansResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareProtectionPlan.ListMalwareProtectionPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareProtectionPlan.listMalwareProtectionPlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMalwareProtectionPlansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. The default page size is 100 plans. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareProtectionPlan.listMalwareProtectionPlans(request)`

- **OnSuccess**: <code>[ListMalwareProtectionPlansResponse](src/models/list-malware-protection-plans-response.ts)</code>
- **OnError**: throws <code>[MalwareProtectionPlan.ListMalwareProtectionPlansError](src/resources/malware-protection-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareProtectionPlan.listMalwareProtectionPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMalwareProtectionPlansResponse, MalwareProtectionPlan.ListMalwareProtectionPlansError&gt;</code>, with `result.value` of type <code>[ListMalwareProtectionPlansResponse](src/models/list-malware-protection-plans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMalwareProtectionPlan(request: MalwareProtectionPlan.UpdateMalwareProtectionPlanRequest, options?: RequestOptions): ApiPromise&lt;string, MalwareProtectionPlan.UpdateMalwareProtectionPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing Malware Protection plan resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareProtectionPlan.updateMalwareProtectionPlan({
    malwareProtectionPlanId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type MalwareProtectionPlan.UpdateMalwareProtectionPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareProtectionPlan
  .updateMalwareProtectionPlan({ malwareProtectionPlanId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>malwareProtectionPlanId</code> | <code>string</code> | A unique identifier associated with the Malware Protection plan. |
| <code>body?</code> | <code>[MalwareProtectionPlanRequestUpdateMalwareProtectionPlan](src/models/malware-protection-plan-request-update-malware-protection-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareProtectionPlan.updateMalwareProtectionPlan(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[MalwareProtectionPlan.UpdateMalwareProtectionPlanError](src/resources/malware-protection-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareProtectionPlan.updateMalwareProtectionPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, MalwareProtectionPlan.UpdateMalwareProtectionPlanError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MalwareScanApi

> Source: [MalwareScanApi](src/resources/malware-scan-api.ts)

<details>
<summary><code>describeMalwareScans2(request: MalwareScanApi.DescribeMalwareScans2Request, options?: RequestOptions): ApiPromise&lt;DescribeMalwareScansResponse, MalwareScanApi.DescribeMalwareScans2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareScanApi.describeMalwareScans2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DescribeMalwareScansResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareScanApi.DescribeMalwareScans2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareScanApi
  .describeMalwareScans2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMalwareScansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that the request is associated with. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMalwareScansRequest](src/models/detector-malware-scans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareScanApi.describeMalwareScans2(request)`

- **OnSuccess**: <code>[DescribeMalwareScansResponse](src/models/describe-malware-scans-response.ts)</code>
- **OnError**: throws <code>[MalwareScanApi.DescribeMalwareScans2Error](src/resources/malware-scan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareScanApi.describeMalwareScans2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMalwareScansResponse, MalwareScanApi.DescribeMalwareScans2Error&gt;</code>, with `result.value` of type <code>[DescribeMalwareScansResponse](src/models/describe-malware-scans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMalwareScan(request: MalwareScanApi.GetMalwareScanRequest, options?: RequestOptions): ApiPromise&lt;GetMalwareScanResponse, MalwareScanApi.GetMalwareScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the detailed information for a specific malware scan. Each member account can view the malware scan details for their own account. An administrator can view malware scan details for all accounts in the organization. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareScanApi.getMalwareScan({ scanId: "some example string" });
  // TODO: Handle 'response' of type GetMalwareScanResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareScanApi.GetMalwareScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareScanApi.getMalwareScan({ scanId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMalwareScanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scanId</code> | <code>string</code> | A unique identifier that gets generated when you invoke the API without any error. Each malware scan has a corresponding scan ID. Using this scan ID, you can monitor the status of your malware scan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareScanApi.getMalwareScan(request)`

- **OnSuccess**: <code>[GetMalwareScanResponse](src/models/get-malware-scan-response.ts)</code>
- **OnError**: throws <code>[MalwareScanApi.GetMalwareScanError](src/resources/malware-scan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareScanApi.getMalwareScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMalwareScanResponse, MalwareScanApi.GetMalwareScanError&gt;</code>, with `result.value` of type <code>[GetMalwareScanResponse](src/models/get-malware-scan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMalwareScans(request?: MalwareScanApi.ListMalwareScansRequest, options?: RequestOptions): ApiPromise&lt;ListMalwareScansResponse, MalwareScanApi.ListMalwareScansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all of its members' accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareScanApi.listMalwareScans();
  // TODO: Handle 'response' of type ListMalwareScansResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareScanApi.ListMalwareScansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareScanApi.listMalwareScans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMalwareScansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing results. |
| <code>body?</code> | <code>[MalwareScanRequest](src/models/malware-scan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareScanApi.listMalwareScans(request)`

- **OnSuccess**: <code>[ListMalwareScansResponse](src/models/list-malware-scans-response.ts)</code>
- **OnError**: throws <code>[MalwareScanApi.ListMalwareScansError](src/resources/malware-scan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareScanApi.listMalwareScans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMalwareScansResponse, MalwareScanApi.ListMalwareScansError&gt;</code>, with `result.value` of type <code>[ListMalwareScansResponse](src/models/list-malware-scans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMalwareScan(request?: MalwareScanApi.StartMalwareScanRequest, options?: RequestOptions): ApiPromise&lt;StartMalwareScanResponse, MalwareScanApi.StartMalwareScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates the malware scan. Invoking this API will automatically create the Service-linked role in the corresponding account if the resourceArn belongs to an EC2 instance. When the malware scan starts, you can use the associated scan ID to track the status of the scan. For more information, see ListMalwareScans and GetMalwareScan. When you use this API, the Amazon Web Services service terms for GuardDuty Malware Protection apply. For more information, see Amazon Web Services service terms for GuardDuty Malware Protection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.malwareScanApi.startMalwareScan();
  // TODO: Handle 'response' of type StartMalwareScanResponse
} catch (err) {
  // TODO: Handle 'err' of type MalwareScanApi.StartMalwareScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.malwareScanApi.startMalwareScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMalwareScanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MalwareScanStartRequest](src/models/malware-scan-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.malwareScanApi.startMalwareScan(request)`

- **OnSuccess**: <code>[StartMalwareScanResponse](src/models/start-malware-scan-response.ts)</code>
- **OnError**: throws <code>[MalwareScanApi.StartMalwareScanError](src/resources/malware-scan-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.malwareScanApi.startMalwareScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMalwareScanResponse, MalwareScanApi.StartMalwareScanError&gt;</code>, with `result.value` of type <code>[StartMalwareScanResponse](src/models/start-malware-scan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MasterApi

> Source: [MasterApi](src/resources/master-api.ts)

<details>
<summary><code>acceptInvitation2(request: MasterApi.AcceptInvitation2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, MasterApi.AcceptInvitation2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts the invitation to be monitored by a GuardDuty administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.masterApi.acceptInvitation2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type MasterApi.AcceptInvitation2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.masterApi.acceptInvitation2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMasterRequest](src/models/detector-master-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.masterApi.acceptInvitation2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[MasterApi.AcceptInvitation2Error](src/resources/master-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.masterApi.acceptInvitation2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, MasterApi.AcceptInvitation2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateFromMasterAccount2(request: MasterApi.DisassociateFromMasterAccount2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, MasterApi.DisassociateFromMasterAccount2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the current GuardDuty member account from its administrator account. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.masterApi.disassociateFromMasterAccount2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type MasterApi.DisassociateFromMasterAccount2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.masterApi
  .disassociateFromMasterAccount2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.masterApi.disassociateFromMasterAccount2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[MasterApi.DisassociateFromMasterAccount2Error](src/resources/master-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.masterApi.disassociateFromMasterAccount2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, MasterApi.DisassociateFromMasterAccount2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMasterAccount2(request: MasterApi.GetMasterAccount2Request, options?: RequestOptions): ApiPromise&lt;GetMasterAccountResponse, MasterApi.GetMasterAccount2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.masterApi.getMasterAccount2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMasterAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type MasterApi.GetMasterAccount2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.masterApi.getMasterAccount2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMasterAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.masterApi.getMasterAccount2(request)`

- **OnSuccess**: <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: throws <code>[MasterApi.GetMasterAccount2Error](src/resources/master-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.masterApi.getMasterAccount2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMasterAccountResponse, MasterApi.GetMasterAccount2Error&gt;</code>, with `result.value` of type <code>[GetMasterAccountResponse](src/models/get-master-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MemberApi

> Source: [MemberApi](src/resources/member-api.ts)

<details>
<summary><code>createMembers2(request: MemberApi.CreateMembers2Request, options?: RequestOptions): ApiPromise&lt;CreateMembersResponse, MemberApi.CreateMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization. As a delegated administrator, using CreateMembers will enable GuardDuty in the added member accounts, with the exception of the organization delegated administrator account. A delegated administrator must enable GuardDuty prior to being added as a member. When you use CreateMembers as an Organizations delegated administrator, GuardDuty applies your organization's auto-enable settings to the member accounts in this request, irrespective of the accounts being new or existing members. For more information about the existing auto-enable settings for your organization, see DescribeOrganizationConfiguration. If you disassociate a member account that was added by invitation, the member account details obtained from this API, including the associated email addresses, will be retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associa

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.createMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.CreateMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi.createMembers2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to associate member accounts. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberRequest](src/models/detector-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.createMembers2(request)`

- **OnSuccess**: <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.CreateMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.createMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateMembersResponse, MemberApi.CreateMembers2Error&gt;</code>, with `result.value` of type <code>[CreateMembersResponse](src/models/create-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMembers2(request: MemberApi.DeleteMembers2Request, options?: RequestOptions): ApiPromise&lt;DeleteMembersResponse, MemberApi.DeleteMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disable GuardDuty for a member account in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.deleteMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DeleteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.DeleteMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi.deleteMembers2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to delete. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDeleteRequest](src/models/detector-member-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.deleteMembers2(request)`

- **OnSuccess**: <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.DeleteMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.deleteMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteMembersResponse, MemberApi.DeleteMembers2Error&gt;</code>, with `result.value` of type <code>[DeleteMembersResponse](src/models/delete-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMembers2(request: MemberApi.DisassociateMembers2Request, options?: RequestOptions): ApiPromise&lt;DisassociateMembersResponse, MemberApi.DisassociateMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates GuardDuty member accounts (from the current administrator account) specified by the account IDs. When you disassociate an invited member from a GuardDuty delegated administrator, the member account details obtained from the CreateMembers API, including the associated email addresses, are retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to disassociate a member account before removing them from your organization. If you disassociate a member account that was added by invitation, the member account details obtained from this API, including the associated email addresses, will be retained. This is done so that the delegated administrator can invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove the details associated with a member account, the delegated administrator must invoke the DeleteMembers 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.disassociateMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type DisassociateMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.DisassociateMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi
  .disassociateMembers2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to disassociate from the administrator account. |
| <code>body?</code> | <code>[DetectorMemberDisassociateRequest](src/models/detector-member-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.disassociateMembers2(request)`

- **OnSuccess**: <code>[DisassociateMembersResponse](src/models/disassociate-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.DisassociateMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.disassociateMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateMembersResponse, MemberApi.DisassociateMembers2Error&gt;</code>, with `result.value` of type <code>[DisassociateMembersResponse](src/models/disassociate-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMemberDetectors2(request: MemberApi.GetMemberDetectors2Request, options?: RequestOptions): ApiPromise&lt;GetMemberDetectorsResponse, MemberApi.GetMemberDetectors2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes which data sources are enabled for the member account's detector. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.getMemberDetectors2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMemberDetectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.GetMemberDetectors2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi
  .getMemberDetectors2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMemberDetectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID for the administrator account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDetectorGetRequest](src/models/detector-member-detector-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.getMemberDetectors2(request)`

- **OnSuccess**: <code>[GetMemberDetectorsResponse](src/models/get-member-detectors-response.ts)</code>
- **OnError**: throws <code>[MemberApi.GetMemberDetectors2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.getMemberDetectors2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMemberDetectorsResponse, MemberApi.GetMemberDetectors2Error&gt;</code>, with `result.value` of type <code>[GetMemberDetectorsResponse](src/models/get-member-detectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMembers2(request: MemberApi.GetMembers2Request, options?: RequestOptions): ApiPromise&lt;GetMembersResponse, MemberApi.GetMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.getMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.GetMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi.getMembers2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account whose members you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberGetRequest](src/models/detector-member-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.getMembers2(request)`

- **OnSuccess**: <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.GetMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.getMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMembersResponse, MemberApi.GetMembers2Error&gt;</code>, with `result.value` of type <code>[GetMembersResponse](src/models/get-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>inviteMembers2(request: MemberApi.InviteMembers2Request, options?: RequestOptions): ApiPromise&lt;InviteMembersResponse, MemberApi.InviteMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invites Amazon Web Services accounts to become members of an organization administered by the Amazon Web Services account that invokes this API. If you are using Amazon Web Services Organizations to manage your GuardDuty environment, this step is not needed. For more information, see Managing accounts with organizations. To invite Amazon Web Services accounts, the first step is to ensure that GuardDuty has been enabled in the potential member accounts. You can now invoke this API to add accounts by invitation. The invited accounts can either accept or decline the invitation from their GuardDuty accounts. Each invited Amazon Web Services account can choose to accept the invitation from only one Amazon Web Services account. For more information, see Managing GuardDuty accounts by invitation. After the invite has been accepted and you choose to disassociate a member account (by using DisassociateMembers) from your account, the details of the member account obtained by invoking CreateMembers, including the associated email addresses, will be retained. This is done so that you can invoke InviteMembers without the need to invoke CreateMembers again. To remove the details associated with 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.inviteMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type InviteMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.InviteMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi.inviteMembers2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InviteMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account with which you want to invite members. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberInviteRequest](src/models/detector-member-invite-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.inviteMembers2(request)`

- **OnSuccess**: <code>[InviteMembersResponse](src/models/invite-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.InviteMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.inviteMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InviteMembersResponse, MemberApi.InviteMembers2Error&gt;</code>, with `result.value` of type <code>[InviteMembersResponse](src/models/invite-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers2(request: MemberApi.ListMembers2Request, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, MemberApi.ListMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists details about all member accounts for the current GuardDuty administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.listMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.ListMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi.listMembers2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the member. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |
| <code>onlyAssociated?</code> | <code>string</code> | Specifies whether to only return associated members or to return all members (including members who haven't been invited yet or have been disassociated). Member accounts must have been previously associated with the GuardDuty administrator account using Create Members . |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.listMembers2(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.ListMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.listMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, MemberApi.ListMembers2Error&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMonitoringMembers2(request: MemberApi.StartMonitoringMembers2Request, options?: RequestOptions): ApiPromise&lt;StartMonitoringMembersResponse, MemberApi.StartMonitoringMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.startMonitoringMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type StartMonitoringMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.StartMonitoringMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi
  .startMonitoringMembers2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartMonitoringMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty administrator account associated with the member accounts to monitor. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberStartRequest](src/models/detector-member-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.startMonitoringMembers2(request)`

- **OnSuccess**: <code>[StartMonitoringMembersResponse](src/models/start-monitoring-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.StartMonitoringMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.startMonitoringMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartMonitoringMembersResponse, MemberApi.StartMonitoringMembers2Error&gt;</code>, with `result.value` of type <code>[StartMonitoringMembersResponse](src/models/start-monitoring-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopMonitoringMembers2(request: MemberApi.StopMonitoringMembers2Request, options?: RequestOptions): ApiPromise&lt;StopMonitoringMembersResponse, MemberApi.StopMonitoringMembers2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers operation to restart monitoring for those accounts. With autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an error if you attempt to stop monitoring the member accounts in your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.stopMonitoringMembers2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type StopMonitoringMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.StopMonitoringMembers2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi
  .stopMonitoringMembers2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopMonitoringMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the GuardDuty administrator account that is monitoring member accounts. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberStopRequest](src/models/detector-member-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.stopMonitoringMembers2(request)`

- **OnSuccess**: <code>[StopMonitoringMembersResponse](src/models/stop-monitoring-members-response.ts)</code>
- **OnError**: throws <code>[MemberApi.StopMonitoringMembers2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.stopMonitoringMembers2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopMonitoringMembersResponse, MemberApi.StopMonitoringMembers2Error&gt;</code>, with `result.value` of type <code>[StopMonitoringMembersResponse](src/models/stop-monitoring-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMemberDetectors2(request: MemberApi.UpdateMemberDetectors2Request, options?: RequestOptions): ApiPromise&lt;UpdateMemberDetectorsResponse, MemberApi.UpdateMemberDetectors2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Contains information on member accounts to be updated. Specifying both EKS Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You can add only one of these two features because Runtime Monitoring already includes the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.memberApi.updateMemberDetectors2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type UpdateMemberDetectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type MemberApi.UpdateMemberDetectors2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.memberApi
  .updateMemberDetectors2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateMemberDetectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID of the administrator account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorMemberDetectorUpdateRequest](src/models/detector-member-detector-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.memberApi.updateMemberDetectors2(request)`

- **OnSuccess**: <code>[UpdateMemberDetectorsResponse](src/models/update-member-detectors-response.ts)</code>
- **OnError**: throws <code>[MemberApi.UpdateMemberDetectors2Error](src/resources/member-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.memberApi.updateMemberDetectors2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateMemberDetectorsResponse, MemberApi.UpdateMemberDetectors2Error&gt;</code>, with `result.value` of type <code>[UpdateMemberDetectorsResponse](src/models/update-member-detectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getCoverageStatistics2(request: Operations.GetCoverageStatistics2Request, options?: RequestOptions): ApiPromise&lt;GetCoverageStatisticsResponse, Operations.GetCoverageStatistics2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled Runtime Monitoring and have the GuardDuty security agent running on their resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCoverageStatistics2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetCoverageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCoverageStatistics2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCoverageStatistics2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoverageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorCoverageStatisticsRequest](src/models/detector-coverage-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCoverageStatistics2(request)`

- **OnSuccess**: <code>[GetCoverageStatisticsResponse](src/models/get-coverage-statistics-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCoverageStatistics2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCoverageStatistics2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoverageStatisticsResponse, Operations.GetCoverageStatistics2Error&gt;</code>, with `result.value` of type <code>[GetCoverageStatisticsResponse](src/models/get-coverage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMalwareScanSettings2(request: Operations.GetMalwareScanSettings2Request, options?: RequestOptions): ApiPromise&lt;GetMalwareScanSettingsResponse, Operations.GetMalwareScanSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the malware scan settings. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getMalwareScanSettings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetMalwareScanSettingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetMalwareScanSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getMalwareScanSettings2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMalwareScanSettingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with this scan. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getMalwareScanSettings2(request)`

- **OnSuccess**: <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code>
- **OnError**: throws <code>[Operations.GetMalwareScanSettings2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getMalwareScanSettings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMalwareScanSettingsResponse, Operations.GetMalwareScanSettings2Error&gt;</code>, with `result.value` of type <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationStatistics(options?: RequestOptions): ApiPromise&lt;GetOrganizationStatisticsResponse, Operations.GetOrganizationStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves how many active member accounts have each feature enabled within GuardDuty. Only a delegated GuardDuty administrator of an organization can run this API. When you create a new organization, it might take up to 24 hours to generate the statistics for the entire organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getOrganizationStatistics();
  // TODO: Handle 'response' of type GetOrganizationStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOrganizationStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getOrganizationStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrganizationStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOrganizationStatistics()`

- **OnSuccess**: <code>[GetOrganizationStatisticsResponse](src/models/get-organization-statistics-response.ts)</code>
- **OnError**: throws <code>[Operations.GetOrganizationStatisticsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOrganizationStatistics().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrganizationStatisticsResponse, Operations.GetOrganizationStatisticsError&gt;</code>, with `result.value` of type <code>[GetOrganizationStatisticsResponse](src/models/get-organization-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRemainingFreeTrialDays2(request: Operations.GetRemainingFreeTrialDays2Request, options?: RequestOptions): ApiPromise&lt;GetRemainingFreeTrialDaysResponse, Operations.GetRemainingFreeTrialDays2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides the number of days left for each data source used in the free trial period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRemainingFreeTrialDays2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetRemainingFreeTrialDaysResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRemainingFreeTrialDays2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRemainingFreeTrialDays2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRemainingFreeTrialDaysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty member account. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorFreeTrialDaysRemainingRequest](src/models/detector-free-trial-days-remaining-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRemainingFreeTrialDays2(request)`

- **OnSuccess**: <code>[GetRemainingFreeTrialDaysResponse](src/models/get-remaining-free-trial-days-response.ts)</code>
- **OnError**: throws <code>[Operations.GetRemainingFreeTrialDays2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRemainingFreeTrialDays2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRemainingFreeTrialDaysResponse, Operations.GetRemainingFreeTrialDays2Error&gt;</code>, with `result.value` of type <code>[GetRemainingFreeTrialDaysResponse](src/models/get-remaining-free-trial-days-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsageStatistics2(request: Operations.GetUsageStatistics2Request, options?: RequestOptions): ApiPromise&lt;GetUsageStatisticsResponse, Operations.GetUsageStatistics2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see Understanding How Usage Costs are Calculated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getUsageStatistics2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type GetUsageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetUsageStatistics2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getUsageStatistics2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUsageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector that specifies the GuardDuty service whose usage statistics you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorUsageStatisticsRequest](src/models/detector-usage-statistics-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getUsageStatistics2(request)`

- **OnSuccess**: <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: throws <code>[Operations.GetUsageStatistics2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getUsageStatistics2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUsageStatisticsResponse, Operations.GetUsageStatistics2Error&gt;</code>, with `result.value` of type <code>[GetUsageStatisticsResponse](src/models/get-usage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoverage2(request: Operations.ListCoverage2Request, options?: RequestOptions): ApiPromise&lt;ListCoverageResponse, Operations.ListCoverage2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization. Make sure the accounts have Runtime Monitoring enabled and GuardDuty agent running on their resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCoverage2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListCoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCoverage2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listCoverage2({ detectorId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector whose coverage details you want to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorCoverageRequest](src/models/detector-coverage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCoverage2(request)`

- **OnSuccess**: <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCoverage2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCoverage2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoverageResponse, Operations.ListCoverage2Error&gt;</code>, with `result.value` of type <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendObjectMalwareScan(request?: Operations.SendObjectMalwareScanRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.SendObjectMalwareScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a malware scan for a specific S3 object. This API allows you to perform on-demand malware scanning of individual objects in S3 buckets that have Malware Protection for S3 enabled. When you use this API, the Amazon Web Services service terms for GuardDuty Malware Protection apply. For more information, see Amazon Web Services service terms for GuardDuty Malware Protection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.sendObjectMalwareScan();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendObjectMalwareScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.sendObjectMalwareScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ObjectMalwareScanSendRequest](src/models/object-malware-scan-send-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendObjectMalwareScan(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.SendObjectMalwareScanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendObjectMalwareScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.SendObjectMalwareScanError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMalwareScanSettings2(request: Operations.UpdateMalwareScanSettings2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UpdateMalwareScanSettings2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the malware scan settings. There might be regional differences because some data sources might not be available in all the Amazon Web Services Regions where GuardDuty is presently supported. For more information, see Regions and endpoints.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateMalwareScanSettings2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateMalwareScanSettings2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateMalwareScanSettings2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that specifies the GuardDuty service where you want to update scan settings. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[GetMalwareScanSettingsResponse](src/models/get-malware-scan-settings-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateMalwareScanSettings2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UpdateMalwareScanSettings2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateMalwareScanSettings2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UpdateMalwareScanSettings2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Publishingdestination

> Source: [Publishingdestination](src/resources/publishingdestination.ts)

<details>
<summary><code>createPublishingDestination2(request: Publishingdestination.CreatePublishingDestination2Request, options?: RequestOptions): ApiPromise&lt;CreatePublishingDestinationResponse, Publishingdestination.CreatePublishingDestination2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a publishing destination where you can export your GuardDuty findings. Before you start exporting the findings, the destination resource must exist.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publishingdestination.createPublishingDestination2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type CreatePublishingDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Publishingdestination.CreatePublishingDestination2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publishingdestination
  .createPublishingDestination2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePublishingDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the GuardDuty detector associated with the publishing destination. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorPublishingDestinationRequest](src/models/detector-publishing-destination-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publishingdestination.createPublishingDestination2(request)`

- **OnSuccess**: <code>[CreatePublishingDestinationResponse](src/models/create-publishing-destination-response.ts)</code>
- **OnError**: throws <code>[Publishingdestination.CreatePublishingDestination2Error](src/resources/publishingdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publishingdestination.createPublishingDestination2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePublishingDestinationResponse, Publishingdestination.CreatePublishingDestination2Error&gt;</code>, with `result.value` of type <code>[CreatePublishingDestinationResponse](src/models/create-publishing-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePublishingDestination2(request: Publishingdestination.DeletePublishingDestination2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Publishingdestination.DeletePublishingDestination2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the publishing definition with the specified destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publishingdestination.deletePublishingDestination2({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Publishingdestination.DeletePublishingDestination2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publishingdestination
  .deletePublishingDestination2({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the publishing destination to delete. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publishingdestination.deletePublishingDestination2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Publishingdestination.DeletePublishingDestination2Error](src/resources/publishingdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publishingdestination.deletePublishingDestination2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Publishingdestination.DeletePublishingDestination2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePublishingDestination2(request: Publishingdestination.DescribePublishingDestination2Request, options?: RequestOptions): ApiPromise&lt;DescribePublishingDestinationResponse, Publishingdestination.DescribePublishingDestination2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the publishing destination specified by the provided destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publishingdestination.describePublishingDestination2({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type DescribePublishingDestinationResponse
} catch (err) {
  // TODO: Handle 'err' of type Publishingdestination.DescribePublishingDestination2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publishingdestination
  .describePublishingDestination2({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePublishingDestinationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the publishing destination to retrieve. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publishingdestination.describePublishingDestination2(request)`

- **OnSuccess**: <code>[DescribePublishingDestinationResponse](src/models/describe-publishing-destination-response.ts)</code>
- **OnError**: throws <code>[Publishingdestination.DescribePublishingDestination2Error](src/resources/publishingdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publishingdestination.describePublishingDestination2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePublishingDestinationResponse, Publishingdestination.DescribePublishingDestination2Error&gt;</code>, with `result.value` of type <code>[DescribePublishingDestinationResponse](src/models/describe-publishing-destination-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPublishingDestinations2(request: Publishingdestination.ListPublishingDestinations2Request, options?: RequestOptions): ApiPromise&lt;ListPublishingDestinationsResponse, Publishingdestination.ListPublishingDestinations2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of publishing destinations associated with the specified detectorId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publishingdestination.listPublishingDestinations2({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type ListPublishingDestinationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Publishingdestination.ListPublishingDestinations2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publishingdestination
  .listPublishingDestinations2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPublishingDestinationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detector ID for which you want to retrieve the publishing destination. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publishingdestination.listPublishingDestinations2(request)`

- **OnSuccess**: <code>[ListPublishingDestinationsResponse](src/models/list-publishing-destinations-response.ts)</code>
- **OnError**: throws <code>[Publishingdestination.ListPublishingDestinations2Error](src/resources/publishingdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publishingdestination.listPublishingDestinations2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPublishingDestinationsResponse, Publishingdestination.ListPublishingDestinations2Error&gt;</code>, with `result.value` of type <code>[ListPublishingDestinationsResponse](src/models/list-publishing-destinations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePublishingDestination2(request: Publishingdestination.UpdatePublishingDestination2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Publishingdestination.UpdatePublishingDestination2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates information about the publishing destination specified by the destinationId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.publishingdestination.updatePublishingDestination2({
    detectorId: "some example string",
    destinationId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Publishingdestination.UpdatePublishingDestination2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.publishingdestination
  .updatePublishingDestination2({ detectorId: "some example string", destinationId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The ID of the detector associated with the publishing destinations to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>destinationId</code> | <code>string</code> | The ID of the publishing destination to update. |
| <code>body?</code> | <code>[DetectorPublishingDestinationRequestUpdatePublishingDestination](src/models/detector-publishing-destination-request-update-publishing-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.publishingdestination.updatePublishingDestination2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Publishingdestination.UpdatePublishingDestination2Error](src/resources/publishingdestination.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.publishingdestination.updatePublishingDestination2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Publishingdestination.UpdatePublishingDestination2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, threat intel sets, and publishing destination, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) for the given GuardDuty resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) for the GuardDuty resource to apply a tag to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) for the resource to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Threatentityset

> Source: [Threatentityset](src/resources/threatentityset.ts)

<details>
<summary><code>createThreatEntitySet(request: Threatentityset.CreateThreatEntitySetRequest, options?: RequestOptions): ApiPromise&lt;CreateThreatEntitySetResponse, Threatentityset.CreateThreatEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new threat entity set. In a threat entity set, you can provide known malicious threat entities for your Amazon Web Services environment. GuardDuty generates findings based on the entries in the threat entity sets. Only users of the administrator account can manage entity sets, which automatically apply to member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatentityset.createThreatEntitySet({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateThreatEntitySetResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatentityset.CreateThreatEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatentityset
  .createThreatEntitySet({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThreatEntitySetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create a threat entity set. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorThreatentitysetRequest](src/models/detector-threatentityset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatentityset.createThreatEntitySet(request)`

- **OnSuccess**: <code>[CreateThreatEntitySetResponse](src/models/create-threat-entity-set-response.ts)</code>
- **OnError**: throws <code>[Threatentityset.CreateThreatEntitySetError](src/resources/threatentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatentityset.createThreatEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThreatEntitySetResponse, Threatentityset.CreateThreatEntitySetError&gt;</code>, with `result.value` of type <code>[CreateThreatEntitySetResponse](src/models/create-threat-entity-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThreatEntitySet(request: Threatentityset.DeleteThreatEntitySetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Threatentityset.DeleteThreatEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the threat entity set that is associated with the specified threatEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatentityset.deleteThreatEntitySet({
    detectorId: "some example string",
    threatEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Threatentityset.DeleteThreatEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatentityset
  .deleteThreatEntitySet({ detectorId: "some example string", threatEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the threat entity set resource. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatEntitySetId</code> | <code>string</code> | The unique ID that helps GuardDuty identify which threat entity set needs to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatentityset.deleteThreatEntitySet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Threatentityset.DeleteThreatEntitySetError](src/resources/threatentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatentityset.deleteThreatEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Threatentityset.DeleteThreatEntitySetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThreatEntitySet(request: Threatentityset.GetThreatEntitySetRequest, options?: RequestOptions): ApiPromise&lt;GetThreatEntitySetResponse, Threatentityset.GetThreatEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the threat entity set associated with the specified threatEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatentityset.getThreatEntitySet({
    detectorId: "some example string",
    threatEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type GetThreatEntitySetResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatentityset.GetThreatEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatentityset
  .getThreatEntitySet({ detectorId: "some example string", threatEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetThreatEntitySetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the threat entity set resource. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatEntitySetId</code> | <code>string</code> | The unique ID that helps GuardDuty identify the threat entity set. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatentityset.getThreatEntitySet(request)`

- **OnSuccess**: <code>[GetThreatEntitySetResponse](src/models/get-threat-entity-set-response.ts)</code>
- **OnError**: throws <code>[Threatentityset.GetThreatEntitySetError](src/resources/threatentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatentityset.getThreatEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetThreatEntitySetResponse, Threatentityset.GetThreatEntitySetError&gt;</code>, with `result.value` of type <code>[GetThreatEntitySetResponse](src/models/get-threat-entity-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThreatEntitySets(request: Threatentityset.ListThreatEntitySetsRequest, options?: RequestOptions): ApiPromise&lt;ListThreatEntitySetsResponse, Threatentityset.ListThreatEntitySetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the threat entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the threat entity sets that are returned as a response, belong to the administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatentityset.listThreatEntitySets({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListThreatEntitySetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatentityset.ListThreatEntitySetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatentityset
  .listThreatEntitySets({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThreatEntitySetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector that is associated with this threat entity set. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatentityset.listThreatEntitySets(request)`

- **OnSuccess**: <code>[ListThreatEntitySetsResponse](src/models/list-threat-entity-sets-response.ts)</code>
- **OnError**: throws <code>[Threatentityset.ListThreatEntitySetsError](src/resources/threatentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatentityset.listThreatEntitySets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThreatEntitySetsResponse, Threatentityset.ListThreatEntitySetsError&gt;</code>, with `result.value` of type <code>[ListThreatEntitySetsResponse](src/models/list-threat-entity-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThreatEntitySet(request: Threatentityset.UpdateThreatEntitySetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Threatentityset.UpdateThreatEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the threat entity set associated with the specified threatEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatentityset.updateThreatEntitySet({
    detectorId: "some example string",
    threatEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Threatentityset.UpdateThreatEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatentityset
  .updateThreatEntitySet({ detectorId: "some example string", threatEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector associated with the threat entity set that you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatEntitySetId</code> | <code>string</code> | The ID returned by GuardDuty after updating the threat entity set resource. |
| <code>body?</code> | <code>[DetectorThreatentitysetRequestUpdateThreatEntitySet](src/models/detector-threatentityset-request-update-threat-entity-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatentityset.updateThreatEntitySet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Threatentityset.UpdateThreatEntitySetError](src/resources/threatentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatentityset.updateThreatEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Threatentityset.UpdateThreatEntitySetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Threatintelset

> Source: [Threatintelset](src/resources/threatintelset.ts)

<details>
<summary><code>createThreatIntelSet2(request: Threatintelset.CreateThreatIntelSet2Request, options?: RequestOptions): ApiPromise&lt;CreateThreatIntelSetResponse, Threatintelset.CreateThreatIntelSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatintelset.createThreatIntelSet2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type CreateThreatIntelSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatintelset.CreateThreatIntelSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatintelset
  .createThreatIntelSet2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateThreatIntelSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create a threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorThreatintelsetRequest](src/models/detector-threatintelset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatintelset.createThreatIntelSet2(request)`

- **OnSuccess**: <code>[CreateThreatIntelSetResponse](src/models/create-threat-intel-set-response.ts)</code>
- **OnError**: throws <code>[Threatintelset.CreateThreatIntelSet2Error](src/resources/threatintelset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatintelset.createThreatIntelSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateThreatIntelSetResponse, Threatintelset.CreateThreatIntelSet2Error&gt;</code>, with `result.value` of type <code>[CreateThreatIntelSetResponse](src/models/create-threat-intel-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteThreatIntelSet2(request: Threatintelset.DeleteThreatIntelSet2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Threatintelset.DeleteThreatIntelSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatintelset.deleteThreatIntelSet2({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Threatintelset.DeleteThreatIntelSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatintelset
  .deleteThreatIntelSet2({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID of the threatIntelSet that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatintelset.deleteThreatIntelSet2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Threatintelset.DeleteThreatIntelSet2Error](src/resources/threatintelset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatintelset.deleteThreatIntelSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Threatintelset.DeleteThreatIntelSet2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThreatIntelSet2(request: Threatintelset.GetThreatIntelSet2Request, options?: RequestOptions): ApiPromise&lt;GetThreatIntelSetResponse, Threatintelset.GetThreatIntelSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatintelset.getThreatIntelSet2({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetThreatIntelSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatintelset.GetThreatIntelSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatintelset
  .getThreatIntelSet2({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetThreatIntelSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID of the threatIntelSet that you want to get. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatintelset.getThreatIntelSet2(request)`

- **OnSuccess**: <code>[GetThreatIntelSetResponse](src/models/get-threat-intel-set-response.ts)</code>
- **OnError**: throws <code>[Threatintelset.GetThreatIntelSet2Error](src/resources/threatintelset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatintelset.getThreatIntelSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetThreatIntelSetResponse, Threatintelset.GetThreatIntelSet2Error&gt;</code>, with `result.value` of type <code>[GetThreatIntelSetResponse](src/models/get-threat-intel-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listThreatIntelSets2(request: Threatintelset.ListThreatIntelSets2Request, options?: RequestOptions): ApiPromise&lt;ListThreatIntelSetsResponse, Threatintelset.ListThreatIntelSets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatintelset.listThreatIntelSets2({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListThreatIntelSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Threatintelset.ListThreatIntelSets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatintelset
  .listThreatIntelSets2({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListThreatIntelSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector that is associated with the threatIntelSet. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items that you want in the response. The default value is 50. The maximum value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter to paginate results in the response. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatintelset.listThreatIntelSets2(request)`

- **OnSuccess**: <code>[ListThreatIntelSetsResponse](src/models/list-threat-intel-sets-response.ts)</code>
- **OnError**: throws <code>[Threatintelset.ListThreatIntelSets2Error](src/resources/threatintelset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatintelset.listThreatIntelSets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListThreatIntelSetsResponse, Threatintelset.ListThreatIntelSets2Error&gt;</code>, with `result.value` of type <code>[ListThreatIntelSetsResponse](src/models/list-threat-intel-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThreatIntelSet2(request: Threatintelset.UpdateThreatIntelSet2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Threatintelset.UpdateThreatIntelSet2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the ThreatIntelSet specified by the ThreatIntelSet ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.threatintelset.updateThreatIntelSet2({
    detectorId: "some example string",
    threatIntelSetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Threatintelset.UpdateThreatIntelSet2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.threatintelset
  .updateThreatIntelSet2({ detectorId: "some example string", threatIntelSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The detectorID that specifies the GuardDuty service whose ThreatIntelSet you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>threatIntelSetId</code> | <code>string</code> | The unique ID that specifies the ThreatIntelSet that you want to update. |
| <code>body?</code> | <code>[DetectorThreatintelsetRequestUpdateThreatIntelSet](src/models/detector-threatintelset-request-update-threat-intel-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.threatintelset.updateThreatIntelSet2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Threatintelset.UpdateThreatIntelSet2Error](src/resources/threatintelset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.threatintelset.updateThreatIntelSet2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Threatintelset.UpdateThreatIntelSet2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Trustedentityset

> Source: [Trustedentityset](src/resources/trustedentityset.ts)

<details>
<summary><code>createTrustedEntitySet(request: Trustedentityset.CreateTrustedEntitySetRequest, options?: RequestOptions): ApiPromise&lt;CreateTrustedEntitySetResponse, Trustedentityset.CreateTrustedEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new trusted entity set. In the trusted entity set, you can provide IP addresses and domains that you believe are secure for communication in your Amazon Web Services environment. GuardDuty will not generate findings for the entries that are specified in a trusted entity set. At any given time, you can have only one trusted entity set. Only users of the administrator account can manage the entity sets, which automatically apply to member accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustedentityset.createTrustedEntitySet({
    detectorId: "some example string",
  });
  // TODO: Handle 'response' of type CreateTrustedEntitySetResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustedentityset.CreateTrustedEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedentityset
  .createTrustedEntitySet({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTrustedEntitySetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector of the GuardDuty account for which you want to create a trusted entity set. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>body?</code> | <code>[DetectorTrustedentitysetRequest](src/models/detector-trustedentityset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedentityset.createTrustedEntitySet(request)`

- **OnSuccess**: <code>[CreateTrustedEntitySetResponse](src/models/create-trusted-entity-set-response.ts)</code>
- **OnError**: throws <code>[Trustedentityset.CreateTrustedEntitySetError](src/resources/trustedentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedentityset.createTrustedEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTrustedEntitySetResponse, Trustedentityset.CreateTrustedEntitySetError&gt;</code>, with `result.value` of type <code>[CreateTrustedEntitySetResponse](src/models/create-trusted-entity-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrustedEntitySet(request: Trustedentityset.DeleteTrustedEntitySetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Trustedentityset.DeleteTrustedEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the trusted entity set that is associated with the specified trustedEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustedentityset.deleteTrustedEntitySet({
    detectorId: "some example string",
    trustedEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Trustedentityset.DeleteTrustedEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedentityset
  .deleteTrustedEntitySet({ detectorId: "some example string", trustedEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the detector associated with the trusted entity set resource. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>trustedEntitySetId</code> | <code>string</code> | The unique ID that helps GuardDuty identify which trusted entity set needs to be deleted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedentityset.deleteTrustedEntitySet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Trustedentityset.DeleteTrustedEntitySetError](src/resources/trustedentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedentityset.deleteTrustedEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Trustedentityset.DeleteTrustedEntitySetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrustedEntitySet(request: Trustedentityset.GetTrustedEntitySetRequest, options?: RequestOptions): ApiPromise&lt;GetTrustedEntitySetResponse, Trustedentityset.GetTrustedEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the trusted entity set associated with the specified trustedEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustedentityset.getTrustedEntitySet({
    detectorId: "some example string",
    trustedEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type GetTrustedEntitySetResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustedentityset.GetTrustedEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedentityset
  .getTrustedEntitySet({ detectorId: "some example string", trustedEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTrustedEntitySetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector associated with this trusted entity set. |
| <code>trustedEntitySetId</code> | <code>string</code> | The unique ID that helps GuardDuty identify the trusted entity set. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedentityset.getTrustedEntitySet(request)`

- **OnSuccess**: <code>[GetTrustedEntitySetResponse](src/models/get-trusted-entity-set-response.ts)</code>
- **OnError**: throws <code>[Trustedentityset.GetTrustedEntitySetError](src/resources/trustedentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedentityset.getTrustedEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTrustedEntitySetResponse, Trustedentityset.GetTrustedEntitySetError&gt;</code>, with `result.value` of type <code>[GetTrustedEntitySetResponse](src/models/get-trusted-entity-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTrustedEntitySets(request: Trustedentityset.ListTrustedEntitySetsRequest, options?: RequestOptions): ApiPromise&lt;ListTrustedEntitySetsResponse, Trustedentityset.ListTrustedEntitySetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the trusted entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the trusted entity sets that are returned as a response, belong to the administrator account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustedentityset.listTrustedEntitySets({ detectorId: "some example string" });
  // TODO: Handle 'response' of type ListTrustedEntitySetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Trustedentityset.ListTrustedEntitySetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedentityset
  .listTrustedEntitySets({ detectorId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTrustedEntitySetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector that is associated with this threat entity set. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>maxResults?</code> | <code>number</code> | You can use this parameter to indicate the maximum number of items you want in the response. The default value is 50. |
| <code>nextToken?</code> | <code>string</code> | You can use this parameter when paginating results. Set the value of this parameter to null on your first call to the list action. For subsequent calls to the action, fill nextToken in the request with the value of NextToken from the previous response to continue listing data. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedentityset.listTrustedEntitySets(request)`

- **OnSuccess**: <code>[ListTrustedEntitySetsResponse](src/models/list-trusted-entity-sets-response.ts)</code>
- **OnError**: throws <code>[Trustedentityset.ListTrustedEntitySetsError](src/resources/trustedentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedentityset.listTrustedEntitySets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTrustedEntitySetsResponse, Trustedentityset.ListTrustedEntitySetsError&gt;</code>, with `result.value` of type <code>[ListTrustedEntitySetsResponse](src/models/list-trusted-entity-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTrustedEntitySet(request: Trustedentityset.UpdateTrustedEntitySetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Trustedentityset.UpdateTrustedEntitySetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the trusted entity set associated with the specified trustedEntitySetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.trustedentityset.updateTrustedEntitySet({
    detectorId: "some example string",
    trustedEntitySetId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Trustedentityset.UpdateTrustedEntitySetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.trustedentityset
  .updateTrustedEntitySet({ detectorId: "some example string", trustedEntitySetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>detectorId</code> | <code>string</code> | The unique ID of the GuardDuty detector associated with the threat entity set that you want to update. To find the detectorId in the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API. |
| <code>trustedEntitySetId</code> | <code>string</code> | The ID returned by GuardDuty after updating the trusted entity set resource. |
| <code>body?</code> | <code>[DetectorTrustedentitysetRequestUpdateTrustedEntitySet](src/models/detector-trustedentityset-request-update-trusted-entity-set.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.trustedentityset.updateTrustedEntitySet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Trustedentityset.UpdateTrustedEntitySetError](src/resources/trustedentityset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.trustedentityset.updateTrustedEntitySet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Trustedentityset.UpdateTrustedEntitySetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGuarddutyError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

