import type { Side } from './types';

/**
 * Tactile stimulation through a game controller's rumble motors (Gamepad API).
 * Controllers with trigger motors (Xbox-style) give a true left/right pulse; others
 * fall back to the two grip motors, which sit in the left and right handles.
 */

interface Actuator {
  effects?: string[];
  playEffect(type: string, params: Record<string, number>): Promise<unknown>;
}

function findActuator(): { actuator: Actuator; name: string } | null {
  if (typeof navigator === 'undefined' || !navigator.getGamepads) return null;
  for (const pad of navigator.getGamepads()) {
    const actuator = (pad as unknown as { vibrationActuator?: Actuator } | null)?.vibrationActuator;
    if (pad && actuator && typeof actuator.playEffect === 'function') return { actuator, name: pad.id };
  }
  return null;
}

export function controllerName(): string | null {
  return findActuator()?.name ?? null;
}

export function pulse(side: Side, strength = 0.8, ms = 110): void {
  const found = findActuator();
  if (!found) return;
  const { actuator } = found;
  const left = side === 'left';
  const run = actuator.effects?.includes('trigger-rumble')
    ? actuator.playEffect('trigger-rumble', {
        duration: ms,
        leftTrigger: left ? strength : 0,
        rightTrigger: left ? 0 : strength,
        strongMagnitude: 0,
        weakMagnitude: 0,
      })
    : actuator.playEffect('dual-rumble', {
        duration: ms,
        // strong motor is in the left grip, weak motor in the right
        strongMagnitude: left ? strength : 0,
        weakMagnitude: left ? 0 : strength,
      });
  run.catch(() => undefined);
}
