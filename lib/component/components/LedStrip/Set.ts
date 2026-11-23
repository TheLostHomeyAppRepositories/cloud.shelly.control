import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { RGBArray } from '../../../types.js';

/**
 * At least one of the parameters (on, brightness, rgb/r/g/b, effect, speed, intensity, palette, or reverse) is required.
 */
export type LedStripSetParams = {
  /** True for LED on, false otherwise. Optional */
  on?: boolean;
  /** Brightness level 0%-100%. Optional */
  brightness?: number;

  /** RGB color as array [r, g, b] with values 0-255 (e.g., [255, 0, 0] for red). Optional */
  rgb?: RGBArray;
  /** Red channel 0-255. Optional */
  r?: number;
  /** Green channel 0-255. Optional */
  g?: number;
  /** Blue channel 0-255. Optional */
  b?: number;

  /** Background RGB color as array [r, g, b] with values 0-255. Optional */
  bg_rgb?: RGBArray;
  /** Background red channel 0-255. Optional */
  bg_r?: number;
  /** Background green channel 0-255. Optional */
  bg_g?: number;
  /** Background blue channel 0-255. Optional */
  bg_b?: number;

  /** Effect key (e.g., "solid", "rainbow"). Optional */
  effect?: string;
  /** Effect speed 0-100. Optional */
  speed?: number;
  /** Effect intensity 0-100. Optional */
  intensity?: number;
  /** Palette name (e.g., "fire", "rainbow"). Optional */
  palette?: string;
  /** Reverse effect direction. Optional */
  reverse?: boolean;
  /** Transition time in seconds for color/brightness changes. Optional */
  transition_duration?: number;

  /** Audio analyzer gain 0-100 (for devices with audio analyzer). Optional */
  audio_gain?: number;
  /** Audio analyzer auto-gain normalization (for devices with audio analyzer). Optional */
  audio_norm?: boolean;

  /** Up to 20 characters used to identify the origin of a state change. Optional */
  tag?: string | null;
};

/**
 * This method sets the output state, brightness, colors, and active effect.
 * It can be used to trigger automations via LNM and webhooks.
 */
export default async function Set(
  channel: RpcChannel,
  id: number,
  params: LedStripSetParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('LedStrip.Set', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
