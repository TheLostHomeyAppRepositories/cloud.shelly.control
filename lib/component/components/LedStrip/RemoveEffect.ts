import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type RemoveEffectParams = {
  /** Effect key to remove */
  effect_key: string;
};

/** Remove an effect from the effects list. */
export default async function RemoveEffect(
  channel: RpcChannel,
  id: number,
  params: RemoveEffectParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.RemoveEffect', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
