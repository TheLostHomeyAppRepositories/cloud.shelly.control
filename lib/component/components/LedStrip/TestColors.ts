import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

/**
 * Test LED colors by cycling through red, green, blue, and white at 25% brightness.
 *
 * Not available on all devices. Only available when color order is configurable (not fixed by hardware).
 */
export default async function TestColors(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.TestColors', { id });
  return channel.sendRequestFrame(requestFrame);
}
