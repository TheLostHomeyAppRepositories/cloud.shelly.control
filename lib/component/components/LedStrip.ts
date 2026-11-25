import convert from 'color-convert';
import type ShellyLocalDevice from '../../local/LocalDevice.js';
import type { RpcChannel } from '../../rpc/channel/RpcChannel.js';
import { type RecursivePartial, translate } from '../../util.js';
import { type AllowedPrimitives, ComponentWithId } from '../Component.js';
import type { RGBArray } from '../../types.js';
import AddEffect, { type AddEffectParams } from './LedStrip/AddEffect.js';
import capabilitiesOptions from './LedStrip/capabilitiesOptions.json' with { type: 'json' };
import GetConfig from './LedStrip/GetConfig.js';
import GetStatus from './LedStrip/GetStatus.js';
import ListAllEffects from './LedStrip/ListAllEffects.js';
import ListAllPalettes, { type ListAllPalettesParams } from './LedStrip/ListAllPalettes.js';
import ListAllProtocols from './LedStrip/ListAllProtocols.js';
import NextEffect from './LedStrip/NextEffect.js';
import RemoveEffect from './LedStrip/RemoveEffect.js';
import ResetEffect from './LedStrip/ResetEffect.js';
import Set, { type LedStripSetParams } from './LedStrip/Set.js';
import SetConfig from './LedStrip/SetConfig.js';
import TestColors from './LedStrip/TestColors.js';
import Toggle from './LedStrip/Toggle.js';
import type { ComponentMethod } from './Shelly/ListMethods.js';
import { safeSetCapabilityValue, safeTriggerDeviceCard } from '../../safeFunctions.js';
import type ShellyApp from '../../../app.js';

export type LedStripConfig = {
  /** ID of the LedStrip component instance */
  id: number;
  /** Display name of the LED strip */
  name: string | null;
  /** Enable or disable the LED strip */
  enable?: boolean;
  /** Number of LEDs per module (1-1024). Fixed on some devices. */
  num_leds?: number;
  /** Number of cascaded LED modules (1-256). Fixed on some devices. Total LED count: num_leds × num_modules */
  num_modules?: number;
  /** LED protocol: 0=WS2812, 1=WS2812B (default), 2=WS2811, 3=SK6812, 4=WS2811_W, 5=SK9822 */
  protocol?: 0 | 1 | 2 | 3 | 4 | 5;
  /** Color order for LED protocol. One of: default, rgb, grb, brg, rbg, gbr, bgr. Default depends on protocol. */
  color_order?: 'default' | 'rgb' | 'grb' | 'brg' | 'rbg' | 'gbr' | 'bgr';
  /** State on boot: 0=Off, 1=On, 2=Restore last (default), 3=Toggle */
  initial_state: 0 | 1 | 2 | 3;
  /** List of effect keys (built-in and script effects) */
  effects: string[];
  /** Effect update interval in milliseconds (default: 33ms = 30 FPS) */
  effect_interval_ms: number;
  /** DDP (Distributed Display Protocol) UDP listen port for external pixel control. Set to 0 to disable (default). */
  ddp_port: number;
};

export type LedStripStatus = {
  /** ID of the LedStrip component instance */
  id: number;
  /** Whether the LED strip is on */
  on: boolean;
  /** Current brightness 0-100% */
  brightness: number;
  /** Current RGB color as array [r, g, b] with values 0-255 */
  rgb?: RGBArray;
  /** Red channel current value 0-255 */
  r?: number;
  /** Green channel current value 0-255 */
  g?: number;
  /** Blue channel current value 0-255 */
  b?: number;
  /** Background RGB color as array [r, g, b] with values 0-255 */
  bg_rgb?: RGBArray;
  /** Background red channel 0-255 */
  bg_r?: number;
  /** Background green channel 0-255 */
  bg_g?: number;
  /** Background blue channel 0-255 */
  bg_b?: number;
  /** Currently active effect key */
  effect: string;
  /** Effect speed 0-100 */
  speed?: number;
  /** Effect intensity 0-100 */
  intensity?: number;
  /** Current palette name */
  palette?: string;
  /** Effect direction reversed */
  reverse?: boolean;
  /** Active power in watts (if power monitoring is available) */
  apower?: number;
  /** Internal temperature in Celsius (if temperature sensor is available) */
  temperature?: number;
  /** Audio analyzer gain 0-100 (for devices with audio analyzer) */
  audio_gain?: number;
  /** Audio analyzer auto-gain normalization (for devices with audio analyzer) */
  audio_norm?: boolean;
};

export type LedStripHomeySettings = {
  'LedStrip:initial_state': '0' | '1' | '2' | '3';
  'LedStrip:ddp_port': number;
  'LedStrip:audio_gain': number;
  'LedStrip:audio_norm': boolean;
};

/**
 * The LedStrip component controls addressable LED strips and matrices with an integrated effects engine.
 * It supports a wide range of LED protocols (WS2812, WS2812B, WS2811, SK6812, WS2811_W, SK9822)
 * and provides real-time control via RPC, MQTT, WebSocket, and JavaScript scripting.
 *
 * The component includes effects playback, color control, brightness adjustment,
 * and optional audio analyzer integration for sound-reactive effects. It uses LedStrip as RPC namespace.
 */
export default class LedStrip extends ComponentWithId<
  'LedStrip',
  LedStripStatus,
  LedStripConfig,
  LedStripHomeySettings
> {
  protected _SetConfig = SetConfig;
  protected _GetConfig = GetConfig;
  protected _GetStatus = GetStatus;
  public readonly namespace = 'LedStrip';
  public static readonly uiName = 'LED Strip';
  public static readonly key = 'ledstrip';

  public async Set(channel: RpcChannel, params: LedStripSetParams): ReturnType<typeof Set> {
    return Set(channel, this.id, params);
  }

  public async Toggle(channel: RpcChannel): ReturnType<typeof Toggle> {
    return Toggle(channel, this.id);
  }

  public async ResetEffect(channel: RpcChannel): ReturnType<typeof ResetEffect> {
    return ResetEffect(channel, this.id);
  }

  public async ListAllEffects(channel: RpcChannel): ReturnType<typeof ListAllEffects> {
    return ListAllEffects(channel, this.id);
  }

  public async ListAllPalettes(channel: RpcChannel, params: ListAllPalettesParams): ReturnType<typeof ListAllPalettes> {
    return ListAllPalettes(channel, this.id, params);
  }

  public async AddEffect(channel: RpcChannel, params: AddEffectParams): ReturnType<typeof AddEffect> {
    return AddEffect(channel, this.id, params);
  }

  public async RemoveEffect(channel: RpcChannel, params: AddEffectParams): ReturnType<typeof RemoveEffect> {
    return RemoveEffect(channel, this.id, params);
  }

  public async NextEffect(channel: RpcChannel): ReturnType<typeof NextEffect> {
    return NextEffect(channel, this.id);
  }

  public async ListAllProtocols(channel: RpcChannel): ReturnType<typeof ListAllProtocols> {
    return ListAllProtocols(channel, this.id);
  }

  public async TestColors(channel: RpcChannel): ReturnType<typeof TestColors> {
    return TestColors(channel, this.id);
  }

  public async registerHomeyDevice(
    homeyDevice: ShellyLocalDevice,
    _methods: ComponentMethod<'LedStrip'>[],
  ): Promise<string[]> {
    const componentCapabilities: string[] = [];

    const onOffCapabilityListener = async (value: boolean): Promise<void> => {
      await this.Set(this.device.getChannel(), { on: value });
    };

    const dimCapabilityListener = async (value: number): Promise<void> => {
      await this.Set(this.device.getChannel(), {
        brightness: value * 100,
      });
    };

    for (const [statusKey, homeyCapability, capabilityListener] of [
      ['on', 'onoff', onOffCapabilityListener],
      ['brightness', 'dim', dimCapabilityListener],
      ['apower', 'measure_power'],
      ['temperature', 'measure_temperature.led_strip'],
    ] as const) {
      if (this.status[statusKey] !== undefined) {
        const capabilityOptions = capabilitiesOptions[homeyCapability as never];
        componentCapabilities.push(
          await this.registerCapability(homeyDevice, homeyCapability, capabilityOptions, capabilityListener),
        );
      }
    }

    const hueHomeyCapability = 'light_hue';
    const hueCapabilityId = await this.registerCapability(
      homeyDevice,
      hueHomeyCapability,
      capabilitiesOptions[hueHomeyCapability as never],
    );
    const saturationHomeyCapability = 'light_saturation';
    const saturationCapabilityId = await this.registerCapability(
      homeyDevice,
      saturationHomeyCapability,
      capabilitiesOptions[saturationHomeyCapability as never],
    );
    homeyDevice.registerMultipleCapabilityListener([hueCapabilityId, saturationCapabilityId], async values => {
      await this.Set(this.device.getChannel(), {
        effect: 'solid',
        rgb: convert.hsv.rgb(
          (values[hueCapabilityId] ?? homeyDevice.getCapabilityValue(hueCapabilityId)) * 360,
          (values[saturationCapabilityId] ?? homeyDevice.getCapabilityValue(saturationCapabilityId)) * 100,
          100,
        ),
      });
    });

    componentCapabilities.push(hueCapabilityId, saturationCapabilityId);

    const effects = await this.ListAllEffects(this.device.getChannel());
    const effectValues = effects.result.effects.map(effect => ({
      id: effect.key,
      title: effect.name,
    }));

    const effectsCapabilityId = await this.registerCapability(
      homeyDevice,
      'shelly_led_effect',
      { values: effectValues },
      async value => {
        await this.Set(this.device.getChannel(), { effect: value });
      },
    );

    componentCapabilities.push(effectsCapabilityId);

    if (this.status.temperature !== undefined) {
      componentCapabilities.push('hidden.has_temperature_measurement');
    }

    // todo: implement more

    return componentCapabilities;
  }

  public async onStatusUpdate(
    homeyDevice: ShellyLocalDevice,
    status: RecursivePartial<LedStripStatus, AllowedPrimitives>,
  ): Promise<void> {
    if (status.on !== undefined) {
      await this.setCapabilityValue(homeyDevice, 'onoff', status.on);
    }
    if (status.brightness !== undefined) {
      await this.setCapabilityValue(homeyDevice, 'dim', status.brightness / 100);
    }
    if (status.apower !== undefined) {
      await this.setCapabilityValue(homeyDevice, 'measure_power', status.apower);
    }
    if (status.rgb !== undefined) {
      const hsv = convert.rgb.hsv(status.rgb[0], status.rgb[1], status.rgb[2]);
      await this.setCapabilityValue(homeyDevice, 'light_hue', hsv[0] / 360);
      await this.setCapabilityValue(homeyDevice, 'light_saturation', hsv[1] / 100);
    }

    if (status.effect !== undefined) {
      await this.setCapabilityValue(homeyDevice, 'shelly_led_effect', status.effect);
    }

    const temperature = status.temperature;
    if (temperature !== undefined) {
      await safeSetCapabilityValue(homeyDevice, 'measure_temperature.led_strip', temperature);
      if (temperature !== null) {
        await safeTriggerDeviceCard(
          homeyDevice,
          'measure_temperature_changed',
          { measure_temperature: temperature },
          { component: this.getComponentKey() },
        );
      }
    }

    if (status.audio_gain !== undefined || status.audio_norm !== undefined) {
      const settings: Partial<LedStripHomeySettings> = {
        'LedStrip:audio_gain': status.audio_gain,
        'LedStrip:audio_norm': status.audio_norm,
      };
      await homeyDevice
        .setComponentSettings(this.namespace, this.id, settings)
        .catch(err => homeyDevice.error('Error while setting settings:', err));
    }
  }

  public async onConfigUpdate(homeyDevice: ShellyLocalDevice, config: LedStripConfig): Promise<void> {
    const newSettings: Partial<LedStripHomeySettings> = {};

    if (config.initial_state !== undefined) {
      newSettings['LedStrip:initial_state'] = `${config.initial_state}`;
    }

    if (config.ddp_port !== undefined) {
      newSettings['LedStrip:ddp_port'] = config.ddp_port;
    }

    await homeyDevice.setComponentSettings(this.namespace, this.id, newSettings);
  }

  public async handleSettings(
    _homeyDevice: ShellyLocalDevice,
    { changedKeys, newSettings }: SettingsEvent<LedStripHomeySettings>,
  ): Promise<boolean> {
    const changedConfig: RecursivePartial<LedStripConfig, AllowedPrimitives> = {};

    if (changedKeys.includes('LedStrip:initial_state')) {
      changedConfig.initial_state = parseInt(newSettings['LedStrip:initial_state']) as 0 | 1 | 2 | 3;
    }

    if (changedKeys.includes('LedStrip:ddp_port')) {
      changedConfig.ddp_port = newSettings['LedStrip:ddp_port'];
    }

    if (changedKeys.includes('LedStrip:audio_gain') || changedKeys.includes('LedStrip:audio_norm')) {
      await this.Set(this.device.getChannel(), {
        audio_gain: newSettings['LedStrip:audio_gain'],
        audio_norm: newSettings['LedStrip:audio_norm'],
      });
    }

    if (Object.keys(changedConfig).length <= 0) {
      return false;
    }

    const result = await this.SetConfig(this.device.getChannel(), { config: changedConfig });
    return result.result.restart_required;
  }

  public getAutocompleteTitle(device: ShellyLocalDevice, capability: string): string {
    const displayId = this.id < 100 ? this.id + 1 : this.id;
    const name = this.config.name !== null ? this.config.name : `${displayId}`;
    if (capability === 'measure_temperature') {
      return translate(device.homey.__('locale'), capabilitiesOptions['measure_temperature'].title, {
        name: name,
      });
    }

    return super.getAutocompleteTitle(device, capability);
  }

  public static registerFlowCards(app: ShellyApp): void {
    app.homey.flow
      .getActionCard('set_shelly_led_effect')
      .registerArgumentAutocompleteListener('value', async (query, { device }: { device: ShellyLocalDevice }) => {
        if (device.virtualDevice === undefined) {
          return [];
        }

        const component = device.virtualComponents.values().find(component => component instanceof LedStrip);

        if (component === undefined) {
          return [];
        }

        const effectsResponse = await component.ListAllEffects(device.virtualDevice.getChannel());

        return effectsResponse.result.effects
          .map(effect => ({ id: effect.key, name: effect.name }))
          .filter(effect => effect.name.toLowerCase().includes(query.trim().toLowerCase()));
      })
      .registerRunListener((cardArgs: { device: ShellyLocalDevice; value: { name: string; id: string } }) => {
        const component = cardArgs.device.virtualComponents.values().find(component => component instanceof LedStrip);
        if (component === undefined) {
          throw new Error(app.homey.__('error.component_not_found', { component: `${LedStrip}:0` }));
        }
        const channel = cardArgs.device.virtualDevice?.getChannel();
        if (channel === undefined) {
          throw new Error(app.homey.__('error.host_unreachable'));
        }
        return component.Set(channel, { effect: cardArgs.value.id });
      });

    app.homey.flow
      .getActionCard('next_shelly_led_effect')
      .registerRunListener((cardArgs: { device: ShellyLocalDevice }) => {
        const component = cardArgs.device.virtualComponents.values().find(component => component instanceof LedStrip);
        if (component === undefined) {
          throw new Error(app.homey.__('error.component_not_found', { component: `${LedStrip}:0` }));
        }
        const channel = cardArgs.device.virtualDevice?.getChannel();
        if (channel === undefined) {
          throw new Error(app.homey.__('error.host_unreachable'));
        }
        return component.NextEffect(channel);
      });
  }
}
