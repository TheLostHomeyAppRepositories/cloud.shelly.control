import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

/** Switch to the next effect in the effects list. */
export default async function NextEffect(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.NextEffect', { id });
  return channel.sendRequestFrame(requestFrame);
}
