import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { LedStripConfig } from '../LedStrip.js';
import type { RecursivePartial } from '../../../util.js';
import type { AllowedPrimitives } from '../../Component.js';

export type LedStripSetConfigParams = {
  config: RecursivePartial<Omit<LedStripConfig, 'id'>, AllowedPrimitives>;
};

export type LedStripSetConfigResponse = {
  restart_required: boolean;
};

/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  id: number,
  params: LedStripSetConfigParams,
): Promise<ResponseSuccessFrame<LedStripSetConfigResponse>> {
  const requestFrame = createRequestFrame('LedStrip.SetConfig', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
