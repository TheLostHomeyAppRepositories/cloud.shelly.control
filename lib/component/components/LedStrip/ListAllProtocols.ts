import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type ListAllProtocolsResponse = {
  protocols: Array<{
    id: number;
    key: string;
    name: string;
  }>;
};

/**
 * List all available LED protocols supported by the hardware.
 *
 * Not available on all devices. Only available when LED protocol is configurable (not fixed by hardware).
 */
export default async function ListAllProtocols(
  channel: RpcChannel,
  id: number,
): Promise<ResponseSuccessFrame<ListAllProtocolsResponse>> {
  const requestFrame = createRequestFrame('LedStrip.ListAllProtocols', { id });
  return channel.sendRequestFrame(requestFrame);
}
