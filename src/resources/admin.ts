import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { adminDisableRequestSchema, type AdminDisableRequest } from "../models/admin-disable-request.js";
import { adminEnableRequestSchema, type AdminEnableRequest } from "../models/admin-enable-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  describeOrganizationConfigurationResponseSchema,
  type DescribeOrganizationConfigurationResponse,
} from "../models/describe-organization-configuration-response.js";
import { detectorAdminRequestSchema, type DetectorAdminRequest } from "../models/detector-admin-request.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listOrganizationAdminAccountsResponseSchema,
  type ListOrganizationAdminAccountsResponse,
} from "../models/list-organization-admin-accounts-response.js";
import type { Servers } from "../servers.js";

export class Admin {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Organization Configuration
   *
   * @remarks
   * Returns information about the account selected as the delegated administrator for GuardDuty.
   * There might be regional differences because some data sources might not be available in all the
   * Amazon Web Services Regions where GuardDuty is presently supported. For more information, see
   * Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Admin.DescribeOrganizationConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOrganizationConfiguration(
    request: Admin.DescribeOrganizationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeOrganizationConfigurationResponse, Admin.DescribeOrganizationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/admin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeOrganizationConfigurationResponseSchema },
        errorFactory: Admin.DescribeOrganizationConfigurationError,
      },
      options,
    );
  }

  /**
   * Disable Organization Admin Account
   *
   * @remarks
   * Removes the existing GuardDuty delegated administrator of the organization. Only the
   * organization's management account can run this API operation.
   *
   * @returns Success
   *
   * @throws {@link Admin.DisableOrganizationAdminAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableOrganizationAdminAccount(
    request: Admin.DisableOrganizationAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Admin.DisableOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/admin/disable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => adminDisableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Admin.DisableOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * Enable Organization Admin Account
   *
   * @remarks
   * Designates an Amazon Web Services account within the organization as your GuardDuty delegated
   * administrator. Only the organization's management account can run this API operation.
   *
   * @returns Success
   *
   * @throws {@link Admin.EnableOrganizationAdminAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableOrganizationAdminAccount(
    request: Admin.EnableOrganizationAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Admin.EnableOrganizationAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/admin/enable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => adminEnableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Admin.EnableOrganizationAdminAccountError,
      },
      options,
    );
  }

  /**
   * List Organization Admin Accounts
   *
   * @remarks
   * Lists the accounts designated as GuardDuty delegated administrators. Only the organization's
   * management account can run this API operation.
   *
   * @returns Success
   *
   * @throws {@link Admin.ListOrganizationAdminAccountsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOrganizationAdminAccounts(
    request: Admin.ListOrganizationAdminAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOrganizationAdminAccountsResponse, Admin.ListOrganizationAdminAccountsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/admin"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOrganizationAdminAccountsResponseSchema },
        errorFactory: Admin.ListOrganizationAdminAccountsError,
      },
      options,
    );
  }

  /**
   * Update Organization Configuration
   *
   * @remarks
   * Configures the delegated administrator account with the provided values. You must provide a
   * value for either autoEnableOrganizationMembers or autoEnable, but not both. Specifying both EKS
   * Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will
   * cause an error. You can add only one of these two features because Runtime Monitoring already
   * includes the threat detection for Amazon EKS resources. For more information, see Runtime
   * Monitoring. There might be regional differences because some data sources might not be
   * available in all the Amazon Web Services Regions where GuardDuty is presently supported. For
   * more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Admin.UpdateOrganizationConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateOrganizationConfiguration(
    request: Admin.UpdateOrganizationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Admin.UpdateOrganizationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/admin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorAdminRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Admin.UpdateOrganizationConfigurationError,
      },
      options,
    );
  }
}

export namespace Admin {
  export type DescribeOrganizationConfigurationRequest = {
    /**
     * The detector ID of the delegated administrator for which you need to retrieve the
     * information. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class DescribeOrganizationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisableOrganizationAdminAccountRequest = {
    body?: AdminDisableRequest;
  };

  export class DisableOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableOrganizationAdminAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type EnableOrganizationAdminAccountRequest = {
    body?: AdminEnableRequest;
  };

  export class EnableOrganizationAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableOrganizationAdminAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListOrganizationAdminAccountsRequest = {
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request to a list action. For subsequent calls, use the
     * NextToken value returned from the previous request to continue listing results after the
     * first page.
     */
    nextToken?: string;
  };

  export class ListOrganizationAdminAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOrganizationAdminAccountsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateOrganizationConfigurationRequest = {
    /**
     * The ID of the detector that configures the delegated administrator. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    body?: DetectorAdminRequest;
  };

  export class UpdateOrganizationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOrganizationConfigurationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
