import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

/**
 * Toggle the LED strip on/off. If the strip is currently on, it will turn off; if it is off, it will turn on.
 */
export default async function Toggle(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.Toggle', { id });
  return channel.sendRequestFrame(requestFrame);
}
