import { createHash } from 'crypto';
import { RequestParams } from './request-params.interface.js';

function getCurrentTimestamp(): number {
  return Math.floor(Date.now() / 1000);
}

function generateMD5(input: string): string {
  return createHash('md5').update(input).digest('hex');
}

function objectToQueryString(params: RequestParams): string {
  return Object.entries(params)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
}

function verifyMD5(input: string, expectedHash: string): boolean {
  const actualHash = generateMD5(input);
  return actualHash.toLowerCase() === expectedHash.toLowerCase();
}

export { getCurrentTimestamp, generateMD5, verifyMD5, objectToQueryString };
