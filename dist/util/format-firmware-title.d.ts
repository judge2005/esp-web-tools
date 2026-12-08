/**
 * Turn a manifest name like `esphome.bluetooth_proxy` into a multi-line,
 * title cased dialog heading ("ESPHome\nBluetooth Proxy").
 *
 * - Each `.` starts a new line.
 * - Only hyphens or only underscores: both become spaces.
 * - A mix of both: underscores become spaces, hyphens are kept.
 * - Every word (split on spaces and hyphens) is title cased.
 */
export declare const formatFirmwareTitle: (name: string) => string;
