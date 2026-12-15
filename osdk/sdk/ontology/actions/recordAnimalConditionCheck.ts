import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAnimalConditionCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalCount: {
      displayName: 'AnimalCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    herdId: {
      displayName: 'HerdId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    herdNotes: {
      displayName: 'HerdNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    herdType: {
      displayName: 'HerdType';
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
    lastConditionCheck: {
      displayName: 'LastConditionCheck';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    welfareFlag: {
      displayName: 'WelfareFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Records a condition check-in for a livestock herd, updating the last check timestamp and welfare flag.
   */
  export interface Params {
    readonly animalCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly herdId: ActionParam.PrimitiveType<'string'>;

    readonly herdNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly herdType: ActionParam.PrimitiveType<'string'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastConditionCheck: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareFlag?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a condition check-in for a livestock herd, updating the last check timestamp and welfare flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAnimalConditionCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAnimalConditionCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a condition check-in for a livestock herd, updating the last check timestamp and welfare flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} animalCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} herdId
 * @param {ActionParam.PrimitiveType<"string">} [herdNotes]
 * @param {ActionParam.PrimitiveType<"string">} herdType
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastConditionCheck
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [welfareFlag]
 */
export interface recordAnimalConditionCheck extends ActionDefinition<recordAnimalConditionCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAnimalConditionCheck';
    description: 'Records a condition check-in for a livestock herd, updating the last check timestamp and welfare flag.';
    displayName: 'Record Animal Condition Check-In';
    modifiedEntities: {
      LivestockHerd: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAnimalConditionCheck.ParamsDefinition;
    rid: 'ri.action.record-animal-condition-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-animal-condition-check';

    signatures: recordAnimalConditionCheck.Signatures;
  };
  apiName: 'recordAnimalConditionCheck';
  type: 'action';
  unsanitizedApiName: 'record-animal-condition-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAnimalConditionCheck: recordAnimalConditionCheck = {
  apiName: 'recordAnimalConditionCheck',
  type: 'action',
  unsanitizedApiName: 'record-animal-condition-check',
  osdkMetadata: $osdkMetadata,
};
