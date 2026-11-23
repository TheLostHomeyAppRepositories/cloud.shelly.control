import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type ListAllEffectsParams = {
  /** Pagination offset. */
  offset?: number;
};

export type ListAllEffectsResponse = {
  effects: Array<{
    key: string;
    name: string;
    description: string;
    controls?: string[];
  }>;
};

/**
 * List all available effects for the LED strip. Effects can be built-in or user-defined via scripts.
 */
export default async function ListAllEffects(
  channel: RpcChannel,
  id: number,
  params: ListAllEffectsParams = {},
): Promise<ResponseSuccessFrame<ListAllEffectsResponse>> {
  const requestFrame = createRequestFrame('LedStrip.ListAllEffects', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
