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
  createThreatEntitySetResponseSchema,
  type CreateThreatEntitySetResponse,
} from "../models/create-threat-entity-set-response.js";
import {
  detectorThreatentitysetRequestUpdateThreatEntitySetSchema,
  type DetectorThreatentitysetRequestUpdateThreatEntitySet,
} from "../models/detector-threatentityset-request-update-threat-entity-set.js";
import {
  detectorThreatentitysetRequestSchema,
  type DetectorThreatentitysetRequest,
} from "../models/detector-threatentityset-request.js";
import {
  getThreatEntitySetResponseSchema,
  type GetThreatEntitySetResponse,
} from "../models/get-threat-entity-set-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  listThreatEntitySetsResponseSchema,
  type ListThreatEntitySetsResponse,
} from "../models/list-threat-entity-sets-response.js";
import type { Servers } from "../servers.js";

export class Threatentityset {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Threat Entity Set
   *
   * @remarks
   * Creates a new threat entity set. In a threat entity set, you can provide known malicious threat
   * entities for your Amazon Web Services environment. GuardDuty generates findings based on the
   * entries in the threat entity sets. Only users of the administrator account can manage entity
   * sets, which automatically apply to member accounts.
   *
   * @returns Success
   *
   * @throws {@link Threatentityset.CreateThreatEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThreatEntitySet(
    request: Threatentityset.CreateThreatEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThreatEntitySetResponse, Threatentityset.CreateThreatEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatentityset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatentitysetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createThreatEntitySetResponseSchema },
        errorFactory: Threatentityset.CreateThreatEntitySetError,
      },
      options,
    );
  }

  /**
   * Delete Threat Entity Set
   *
   * @remarks
   * Deletes the threat entity set that is associated with the specified threatEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Threatentityset.DeleteThreatEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThreatEntitySet(
    request: Threatentityset.DeleteThreatEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Threatentityset.DeleteThreatEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatentityset/{ThreatEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatEntitySetId", value: request.threatEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Threatentityset.DeleteThreatEntitySetError,
      },
      options,
    );
  }

  /**
   * Get Threat Entity Set
   *
   * @remarks
   * Retrieves the threat entity set associated with the specified threatEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Threatentityset.GetThreatEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThreatEntitySet(
    request: Threatentityset.GetThreatEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetThreatEntitySetResponse, Threatentityset.GetThreatEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatentityset/{ThreatEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatEntitySetId", value: request.threatEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getThreatEntitySetResponseSchema },
        errorFactory: Threatentityset.GetThreatEntitySetError,
      },
      options,
    );
  }

  /**
   * List Threat Entity Sets
   *
   * @remarks
   * Lists the threat entity sets associated with the specified GuardDuty detector ID. If you use
   * this operation from a member account, the threat entity sets that are returned as a response,
   * belong to the administrator account.
   *
   * @returns Success
   *
   * @throws {@link Threatentityset.ListThreatEntitySetsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThreatEntitySets(
    request: Threatentityset.ListThreatEntitySetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThreatEntitySetsResponse, Threatentityset.ListThreatEntitySetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatentityset"),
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
        success: { kind: "json", schema: listThreatEntitySetsResponseSchema },
        errorFactory: Threatentityset.ListThreatEntitySetsError,
      },
      options,
    );
  }

  /**
   * Update Threat Entity Set
   *
   * @remarks
   * Updates the threat entity set associated with the specified threatEntitySetId.
   *
   * @returns Success
   *
   * @throws {@link Threatentityset.UpdateThreatEntitySetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThreatEntitySet(
    request: Threatentityset.UpdateThreatEntitySetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Threatentityset.UpdateThreatEntitySetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatentityset/{ThreatEntitySetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatEntitySetId", value: request.threatEntitySetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatentitysetRequestUpdateThreatEntitySetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Threatentityset.UpdateThreatEntitySetError,
      },
      options,
    );
  }
}

export namespace Threatentityset {
  export type CreateThreatEntitySetRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create a threat
     * entity set. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorThreatentitysetRequest;
  };

  export class CreateThreatEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThreatEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteThreatEntitySetRequest = {
    /**
     * The unique ID of the detector associated with the threat entity set resource. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that helps GuardDuty identify which threat entity set needs to be deleted. */
    threatEntitySetId: string;
  };

  export class DeleteThreatEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThreatEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetThreatEntitySetRequest = {
    /**
     * The unique ID of the detector associated with the threat entity set resource. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that helps GuardDuty identify the threat entity set. */
    threatEntitySetId: string;
  };

  export class GetThreatEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThreatEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListThreatEntitySetsRequest = {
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

  export class ListThreatEntitySetsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThreatEntitySetsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateThreatEntitySetRequest = {
    /**
     * The unique ID of the GuardDuty detector associated with the threat entity set that you want
     * to update. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The ID returned by GuardDuty after updating the threat entity set resource. */
    threatEntitySetId: string;
    body?: DetectorThreatentitysetRequestUpdateThreatEntitySet;
  };

  export class UpdateThreatEntitySetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThreatEntitySetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
