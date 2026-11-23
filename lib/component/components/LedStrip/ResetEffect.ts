import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

/**
 * Resets effect parameters (speed, intensity, palette, reverse, colors) to their default values for the current effect.
 */
export default async function ResetEffect(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.ResetEffect', { id });
  return channel.sendRequestFrame(requestFrame);
}
