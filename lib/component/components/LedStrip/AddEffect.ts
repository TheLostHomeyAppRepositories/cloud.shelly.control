import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type AddEffectParams = {
  /** Effect key to add. Must be a built-in effect or script effect (format: "script:N") */
  effect_key: string;
};

/** Add an effect to the effects list. */
export default async function AddEffect(
  channel: RpcChannel,
  id: number,
  params: AddEffectParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.AddEffect', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
