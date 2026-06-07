export interface EnclaveConfig {
    privateKey: string;
    network?: 'mainnet' | 'testnet';
}
export interface ProtectOptions {
    shards?: number;
}
export interface ProtectResult {
    agentId: string;
    storageRoots: string[];
    shardHashes: string[];
    registerTxHash: string;
    providers: string[];
    teeAttestations: string[];
}
export interface VerifyResult {
    agentId: string;
    totalShards: number;
    executedShards: number;
    active: boolean;
    shards: {
        index: number;
        shardHash: string;
        storageRoot: string;
        executedBy: string;
        executedAt: number;
        executed: boolean;
        destroyed: boolean;
    }[];
}
export declare class Enclave {
    private signer;
    private contract;
    private indexer;
    constructor(config: EnclaveConfig);
    protect(logic: string, options?: ProtectOptions): Promise<ProtectResult>;
    verify(agentId: string): Promise<VerifyResult>;
}
export default Enclave;
