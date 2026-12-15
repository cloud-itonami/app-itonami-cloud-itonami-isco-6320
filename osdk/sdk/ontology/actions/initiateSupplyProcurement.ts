import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSupplyProcurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    householdId: {
      displayName: 'HouseholdId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderTimestamp: {
      displayName: 'OrderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementStatus: {
      displayName: 'ProcurementStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplyType: {
      displayName: 'SupplyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a procurement request for feed or supplies needed by the household.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly procurementStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly supplyType: ActionParam.PrimitiveType<'string'>;

    readonly unitCost: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a procurement request for feed or supplies needed by the household.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSupplyProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSupplyProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a procurement request for feed or supplies needed by the household.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"string">} [procurementStatus]
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} supplyType
 * @param {ActionParam.PrimitiveType<"double">} unitCost
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSupplyProcurement extends ActionDefinition<initiateSupplyProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSupplyProcurement';
    description: 'Initiates a procurement request for feed or supplies needed by the household.';
    displayName: 'Initiate Supply Procurement';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSupplyProcurement.ParamsDefinition;
    rid: 'ri.action.initiate-supply-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-supply-procurement';

    signatures: initiateSupplyProcurement.Signatures;
  };
  apiName: 'initiateSupplyProcurement';
  type: 'action';
  unsanitizedApiName: 'initiate-supply-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSupplyProcurement: initiateSupplyProcurement = {
  apiName: 'initiateSupplyProcurement',
  type: 'action',
  unsanitizedApiName: 'initiate-supply-procurement',
  osdkMetadata: $osdkMetadata,
};
