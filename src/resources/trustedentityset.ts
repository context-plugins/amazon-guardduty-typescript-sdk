import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createTrustedEntitySetResponseSchema,
  type CreateTrustedEntitySetResponse,
} from "../models/create-trusted-entity-set-response.js";
import {
  detectorTrustedentitysetRequestUpdateTrustedEntitySetSchema,
  type DetectorTrustedentitysetRequestUpdateTrustedEntitySet,
} from "../models/detector-trustedentityset-request-update-trusted-entity-set.js";
import {
  detectorTrustedentitysetRequestSchema,
  type DetectorTrustedentitysetRequest,
} from "../models/detector-trustedentityset-request.js";
import {
  getTrustedEntitySetResponseSchema,
  type GetTrustedEntitySetResponse,
} from "../models/get-trusted-entity-set-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listTrustedEntitySetsResponseSchema,
  type ListTrustedEntitySetsResponse,
} from "../models/list-trusted-entity-sets-response.js";
import type { Servers } from "../servers.js";

export class Trustedentityset {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Trusted Entity Set
   *
   * @remarks
   * Creates a new trusted entity set. In the trusted entity set, you can provide IP addresses and
   * domains that you believe are secure for communication in your Amazon Web Services environment.
   * GuardDuty will not generate findings for the entries that are specified in a trusted entity
   * set. At any given time, you can have only one trusted entity set. Only users of the
   * administrator account can manage the entity sets, which automatically apply to member accounts.
   *
   * @returns Success
   *
   * @throws {@link Trustedentityset.CreateTrustedEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTrustedEntitySet(
    request: Trustedentityset.CreateTrustedEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTrustedEntitySetResponse, Trustedentityset.CreateTrustedEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/trustedentityset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorTrustedentitysetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTrustedEntitySetResponseSchema },
        errorFactory: Trustedentityset.CreateTrustedEntitySetError,
      },
      options,
    );
  }

  /**
   * Delete Trusted Entity Set
   *
   * @remarks
   * Deletes the trusted entity set that is associated with the specified trustedEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Trustedentityset.DeleteTrustedEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTrustedEntitySet(
    request: Trustedentityset.DeleteTrustedEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Trustedentityset.DeleteTrustedEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "TrustedEntitySetId", value: request.trustedEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Trustedentityset.DeleteTrustedEntitySetError,
      },
      options,
    );
  }

  /**
   * Get Trusted Entity Set
   *
   * @remarks
   * Retrieves the trusted entity set associated with the specified trustedEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Trustedentityset.GetTrustedEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTrustedEntitySet(
    request: Trustedentityset.GetTrustedEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTrustedEntitySetResponse, Trustedentityset.GetTrustedEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "TrustedEntitySetId", value: request.trustedEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTrustedEntitySetResponseSchema },
        errorFactory: Trustedentityset.GetTrustedEntitySetError,
      },
      options,
    );
  }

  /**
   * List Trusted Entity Sets
   *
   * @remarks
   * Lists the trusted entity sets associated with the specified GuardDuty detector ID. If you use
   * this operation from a member account, the trusted entity sets that are returned as a response,
   * belong to the administrator account.
   *
   * @returns Success
   *
   * @throws {@link Trustedentityset.ListTrustedEntitySetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTrustedEntitySets(
    request: Trustedentityset.ListTrustedEntitySetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTrustedEntitySetsResponse, Trustedentityset.ListTrustedEntitySetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/trustedentityset"),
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
        success: { kind: "json", schema: listTrustedEntitySetsResponseSchema },
        errorFactory: Trustedentityset.ListTrustedEntitySetsError,
      },
      options,
    );
  }

  /**
   * Update Trusted Entity Set
   *
   * @remarks
   * Updates the trusted entity set associated with the specified trustedEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Trustedentityset.UpdateTrustedEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTrustedEntitySet(
    request: Trustedentityset.UpdateTrustedEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Trustedentityset.UpdateTrustedEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/trustedentityset/{TrustedEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "TrustedEntitySetId", value: request.trustedEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorTrustedentitysetRequestUpdateTrustedEntitySetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Trustedentityset.UpdateTrustedEntitySetError,
      },
      options,
    );
  }
}

export namespace Trustedentityset {
  export type CreateTrustedEntitySetRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create a trusted
     * entity set. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorTrustedentitysetRequest;
  };

  export class CreateTrustedEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustedEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteTrustedEntitySetRequest = {
    /**
     * The unique ID of the detector associated with the trusted entity set resource. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that helps GuardDuty identify which trusted entity set needs to be deleted. */
    trustedEntitySetId: string;
  };

  export class DeleteTrustedEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustedEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetTrustedEntitySetRequest = {
    /** The unique ID of the GuardDuty detector associated with this trusted entity set. */
    detectorId: string;
    /** The unique ID that helps GuardDuty identify the trusted entity set. */
    trustedEntitySetId: string;
  };

  export class GetTrustedEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTrustedEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListTrustedEntitySetsRequest = {
    /**
     * The unique ID of the GuardDuty detector that is associated with this threat entity set. To
     * find the detectorId in the current Region, see the Settings page in the GuardDuty console, or
     * run the ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items you want in the response.
     * The default value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListTrustedEntitySetsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrustedEntitySetsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateTrustedEntitySetRequest = {
    /**
     * The unique ID of the GuardDuty detector associated with the threat entity set that you want
     * to update. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The ID returned by GuardDuty after updating the trusted entity set resource. */
    trustedEntitySetId: string;
    body?: DetectorTrustedentitysetRequestUpdateTrustedEntitySet;
  };

  export class UpdateTrustedEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrustedEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
