import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordClayBatchReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consumedFlag: {
      displayName: 'ConsumedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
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
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Log the arrival and inspection of a clay material batch.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly consumedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the arrival and inspection of a clay material batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordClayBatchReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordClayBatchReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the arrival and inspection of a clay material batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"boolean">} [consumedFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} weightKg
 */
export interface recordClayBatchReceipt extends ActionDefinition<recordClayBatchReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordClayBatchReceipt';
    description: 'Log the arrival and inspection of a clay material batch.';
    displayName: 'Record Clay Batch Receipt';
    modifiedEntities: {
      ClayBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: recordClayBatchReceipt.ParamsDefinition;
    rid: 'ri.action.record-clay-batch-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-clay-batch-receipt';

    signatures: recordClayBatchReceipt.Signatures;
  };
  apiName: 'recordClayBatchReceipt';
  type: 'action';
  unsanitizedApiName: 'record-clay-batch-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordClayBatchReceipt: recordClayBatchReceipt = {
  apiName: 'recordClayBatchReceipt',
  type: 'action',
  unsanitizedApiName: 'record-clay-batch-receipt',
  osdkMetadata: $osdkMetadata,
};
