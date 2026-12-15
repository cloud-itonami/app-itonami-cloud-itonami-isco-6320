import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleHouseholdTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedLaborer: {
      displayName: 'AssignedLaborer';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskPriority: {
      displayName: 'TaskPriority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates a new household labor task and assigns it to a household laborer.
   */
  export interface Params {
    readonly assignedLaborer: ActionParam.PrimitiveType<'string'>;

    readonly completionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly householdId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskPriority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new household labor task and assigns it to a household laborer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleHouseholdTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleHouseholdTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new household labor task and assigns it to a household laborer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedLaborer
 * @param {ActionParam.PrimitiveType<"timestamp">} [completionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [householdId]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"integer">} [taskPriority]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleHouseholdTask extends ActionDefinition<scheduleHouseholdTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleHouseholdTask';
    description: 'Creates a new household labor task and assigns it to a household laborer.';
    displayName: 'Schedule Household Task';
    modifiedEntities: {
      HouseholdTask: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleHouseholdTask.ParamsDefinition;
    rid: 'ri.action.schedule-household-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-household-task';

    signatures: scheduleHouseholdTask.Signatures;
  };
  apiName: 'scheduleHouseholdTask';
  type: 'action';
  unsanitizedApiName: 'schedule-household-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleHouseholdTask: scheduleHouseholdTask = {
  apiName: 'scheduleHouseholdTask',
  type: 'action',
  unsanitizedApiName: 'schedule-household-task',
  osdkMetadata: $osdkMetadata,
};
