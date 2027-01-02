/**
 * MTKruto - Cross-runtime JavaScript library for building Telegram clients
 * Copyright (C) 2023-2027 Roj <https://roj.im/>
 *
 * This file is part of MTKruto.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Lesser General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Lesser General Public License for more details.
 *
 * You should have received a copy of the GNU Lesser General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

export { assert } from "jsr:@std/assert@1.0.19/assert";
export { assertFalse } from "jsr:@std/assert@1.0.19/false";
export { assertEquals } from "jsr:@std/assert@1.0.19/equals";
export { unreachable } from "jsr:@std/assert@1.0.19/unreachable";
export { AssertionError } from "jsr:@std/assert@1.0.19/assertion-error";

export { join } from "jsr:@std/path@1.1.6/join";
export { extname } from "jsr:@std/path@1.1.6/extname";
export { basename } from "jsr:@std/path@1.1.6/basename";
export { toFileUrl } from "jsr:@std/path@1.1.6/to-file-url";
export { isAbsolute } from "jsr:@std/path@1.1.6/is-absolute";

export { delay } from "jsr:@std/async@1.5.1/delay";
export { pooledMap } from "jsr:@std/async@1.5.1/pool";

export { concat } from "jsr:@std/bytes@1.0.6/concat";
export { equals } from "jsr:@std/bytes@1.0.6/equals";
export { startsWith } from "jsr:@std/bytes@1.0.6/starts-with";

export { isIPv4, isIPv6 } from "jsr:@std/net@1.0.7/unstable-ip";

export { LruCache } from "jsr:@std/cache@0.2.4/lru-cache";

export { writeAll } from "jsr:@std/io@0.225.3/write-all";

export { format } from "jsr:@std/datetime@0.225.7/format";
export { MINUTE, SECOND, WEEK } from "jsr:@std/datetime@0.225.7/constants";

export { toArrayBuffer } from "jsr:@std/streams@1.2.0/to-array-buffer";

export { decodeHex, encodeHex } from "jsr:@std/encoding@1.0.11/hex";
export { decodeBase64, encodeBase64 } from "jsr:@std/encoding@1.0.11/base64";

import { contentType as contentType_ } from "jsr:@std/media-types@1.1.0/content-type";
export const contentType: typeof contentType_ = (extensionOrType) => {
  if (extensionOrType === "tgs") {
    return "application/x-tgsticker";
  } else {
    return contentType_(extensionOrType);
  }
};
import { extension as extension_ } from "jsr:@std/media-types@1.1.0/extension";
export function extension(mimeType: string) {
  if (mimeType === "application/x-tgsticker") {
    return "tgs";
  } else {
    return extension_(mimeType) || "unknown";
  }
}

export { crypto } from "jsr:@std/crypto@1.1.0";

import { ige256Decrypt as defaultIge256Decrypt, ige256Encrypt as defaultIge256Encrypt } from "jsr:@roj/tgcrypto@1.0.4";
export { init as initTgCrypto } from "jsr:@roj/tgcrypto@1.0.4";

export type Ige256 = (data: Uint8Array, key: Uint8Array, iv: Uint8Array) => Uint8Array<ArrayBuffer>;
export type Ige256Async = (data: Uint8Array, key: Uint8Array, iv: Uint8Array) => Promise<Uint8Array<ArrayBuffer>>;

let ige256Decrypt_: Ige256 = defaultIge256Decrypt;
let ige256Encrypt_: Ige256 = defaultIge256Encrypt;
let ige256DecryptAsync_: Ige256Async | undefined;
let ige256EncryptAsync_: Ige256Async | undefined;

export function ige256Decrypt(data: Uint8Array, key: Uint8Array, iv: Uint8Array): Uint8Array<ArrayBuffer> {
  return ige256Decrypt_(data, key, iv);
}

export async function ige256DecryptAsync(data: Uint8Array, key: Uint8Array, iv: Uint8Array): Promise<Uint8Array<ArrayBuffer>> {
  return await (ige256DecryptAsync_ ?? ige256Decrypt_)(data, key, iv);
}

export function ige256Encrypt(data: Uint8Array, key: Uint8Array, iv: Uint8Array): Uint8Array<ArrayBuffer> {
  return ige256Encrypt_(data, key, iv);
}

export async function ige256EncryptAsync(data: Uint8Array, key: Uint8Array, iv: Uint8Array): Promise<Uint8Array<ArrayBuffer>> {
  return await (ige256EncryptAsync_ ?? ige256Encrypt_)(data, key, iv);
}

export function setIge256Decrypt(ige256Decrypt: Ige256 | undefined) {
  ige256Decrypt_ = ige256Decrypt ?? defaultIge256Decrypt;
}

export function setIge256DecryptAsync(ige256Decrypt: Ige256Async | undefined) {
  ige256DecryptAsync_ = ige256Decrypt;
}

export function setIge256Encrypt(ige256Encrypt: Ige256 | undefined) {
  ige256Encrypt_ = ige256Encrypt ?? defaultIge256Encrypt;
}

export function setIge256EncryptAsync(ige256Encrypt: Ige256Async | undefined) {
  ige256EncryptAsync_ = ige256Encrypt;
}
