import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { LedStripConfig } from '../LedStrip.js';

/**
 * Obtain the component's configuration
 */
export default async function GetConfig(
  channel: RpcChannel,
  id: number,
): Promise<ResponseSuccessFrame<LedStripConfig>> {
  const requestFrame = createRequestFrame('LedStrip.GetConfig', { id });
  return channel.sendRequestFrame(requestFrame);
}
