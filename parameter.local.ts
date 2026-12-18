import type { BusRouteParams } from './parameter';

export const localParams: Record<string, Partial<BusRouteParams>> = {
  dev: {
    allowedIpV4AddressRanges: [
      '57.182.110.2/32',
      '35.74.207.4/32',
      '61.196.199.18/32',
    ],
  },
};
