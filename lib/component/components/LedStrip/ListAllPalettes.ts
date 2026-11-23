import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { RGBArray } from '../../../types.js';

export type ListAllPalettesParams = {
  /** Pagination offset. */
  offset?: number;
  /** Preview color for generative palettes as array [r, g, b] with values 0-255 (e.g., [255, 0, 0]). */
  rgb?: RGBArray;
};

export type ListAllPalettesResponse = {
  palettes: Array<{
    key: string;
    name: string;
    colors: string[];
    controls?: string[];
  }>;
};

/** List all available color palettes. */
export default async function ListAllPalettes(
  channel: RpcChannel,
  id: number,
  params: ListAllPalettesParams = {},
): Promise<ResponseSuccessFrame<ListAllPalettesResponse>> {
  const requestFrame = createRequestFrame('LedStrip.ListAllPalettes', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
