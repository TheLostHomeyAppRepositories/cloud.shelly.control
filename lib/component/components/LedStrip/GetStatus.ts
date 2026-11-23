import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { LedStripStatus } from '../LedStrip.js';

/**
 * Obtain the component's status
 */
export default async function GetStatus(
  channel: RpcChannel,
  id: number,
): Promise<ResponseSuccessFrame<LedStripStatus>> {
  const requestFrame = createRequestFrame('LedStrip.GetStatus', { id });
  return channel.sendRequestFrame(requestFrame);
}
