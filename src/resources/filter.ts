import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { createFilterResponseSchema, type CreateFilterResponse } from "../models/create-filter-response.js";
import {
  detectorFilterRequestUpdateFilterSchema,
  type DetectorFilterRequestUpdateFilter,
} from "../models/detector-filter-request-update-filter.js";
import {
  detectorFilterRequestSchema,
  type DetectorFilterRequest,
} from "../models/detector-filter-request.js";
import { getFilterResponseSchema, type GetFilterResponse } from "../models/get-filter-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listFiltersResponseSchema, type ListFiltersResponse } from "../models/list-filters-response.js";
import { updateFilterResponseSchema, type UpdateFilterResponse } from "../models/update-filter-response.js";
import type { Servers } from "../servers.js";

export class Filter {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Filter
   *
   * @remarks
   * Creates a filter using the specified finding criteria. The maximum number of saved filters per
   * Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty.
   *
   * @returns Success
   *
   * @throws {@link Filter.CreateFilter2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFilter2(
    request: Filter.CreateFilter2Request,
    options?: RequestOptions,
  ): ApiPromise<CreateFilterResponse, Filter.CreateFilter2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFilterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFilterResponseSchema },
        errorFactory: Filter.CreateFilter2Error,
      },
      options,
    );
  }

  /**
   * Delete Filter
   *
   * @remarks
   * Deletes the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Filter.DeleteFilter2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFilter2(
    request: Filter.DeleteFilter2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Filter.DeleteFilter2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Filter.DeleteFilter2Error,
      },
      options,
    );
  }

  /**
   * Get Filter
   *
   * @remarks
   * Returns the details of the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Filter.GetFilter2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFilter2(
    request: Filter.GetFilter2Request,
    options?: RequestOptions,
  ): ApiPromise<GetFilterResponse, Filter.GetFilter2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFilterResponseSchema },
        errorFactory: Filter.GetFilter2Error,
      },
      options,
    );
  }

  /**
   * List Filters
   *
   * @remarks
   * Returns a paginated list of the current filters.
   *
   * @returns Success
   *
   * @throws {@link Filter.ListFilters2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFilters2(
    request: Filter.ListFilters2Request,
    options?: RequestOptions,
  ): ApiPromise<ListFiltersResponse, Filter.ListFilters2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter"),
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
        success: { kind: "json", schema: listFiltersResponseSchema },
        errorFactory: Filter.ListFilters2Error,
      },
      options,
    );
  }

  /**
   * Update Filter
   *
   * @remarks
   * Updates the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Filter.UpdateFilter2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFilter2(
    request: Filter.UpdateFilter2Request,
    options?: RequestOptions,
  ): ApiPromise<UpdateFilterResponse, Filter.UpdateFilter2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFilterRequestUpdateFilterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFilterResponseSchema },
        errorFactory: Filter.UpdateFilter2Error,
      },
      options,
    );
  }
}

export namespace Filter {
  export type CreateFilter2Request = {
    /**
     * The detector ID associated with the GuardDuty account for which you want to create a filter.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFilterRequest;
  };

  export class CreateFilter2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFilter2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteFilter2Request = {
    /**
     * The unique ID of the detector that is associated with the filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The name of the filter that you want to delete. */
    filterName: string;
  };

  export class DeleteFilter2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFilter2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFilter2Request = {
    /**
     * The unique ID of the detector that is associated with this filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The name of the filter you want to get. */
    filterName: string;
  };

  export class GetFilter2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFilter2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListFilters2Request = {
    /**
     * The unique ID of the detector that is associated with the filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListFilters2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFilters2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateFilter2Request = {
    /**
     * The unique ID of the detector that specifies the GuardDuty service where you want to update a
     * filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty
     * console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The name of the filter. */
    filterName: string;
    body?: DetectorFilterRequestUpdateFilter;
  };

  export class UpdateFilter2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFilter2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
