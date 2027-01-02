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

import { Mutex } from "./0_mutex.ts";
import type { MaybePromise } from "./0_types.ts";

export class CTR {
  #key: CryptoKey;
  #iv: Uint8Array<ArrayBuffer>;
  #bytesUntilNextBlock = 0;

  get _state(): { iv: Uint8Array; state: number } {
    return { iv: new Uint8Array(this.#iv), state: this.#bytesUntilNextBlock };
  }

  constructor(key: CryptoKey, iv: Uint8Array) {
    this.#key = key;
    this.#iv = new Uint8Array(iv);
  }

  static async importKey(key: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
    return await crypto.subtle.importKey("raw", key, "AES-CTR", false, ["encrypt"]);
  }

  #callMutex = new Mutex();
  async call(data: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
    const unlock = await this.#callMutex.lock();
    try {
      return await this.#call(data);
    } finally {
      unlock();
    }
  }

  async #call(data: Uint8Array<ArrayBuffer>) {
    const skippedBytes = this.#bytesUntilNextBlock;
    let input = data;
    if (skippedBytes !== 0) {
      input = new Uint8Array(skippedBytes + data.byteLength);
      input.set(data, skippedBytes);
    }

    const encrypted = await this.#encrypt(input);
    this.#bytesUntilNextBlock = encrypted.byteLength % this.#iv.byteLength;
    this.#increaseIv((encrypted.byteLength - this.#bytesUntilNextBlock) / this.#iv.byteLength);
    return skippedBytes === 0 ? encrypted : encrypted.subarray(skippedBytes);
  }

  async #encrypt(data: Uint8Array<ArrayBuffer>) {
    return new Uint8Array(
      await crypto.subtle.encrypt(
        {
          name: "AES-CTR",
          counter: this.#iv,
          length: this.#iv.byteLength * 8,
        },
        this.#key,
        data,
      ),
    );
  }

  #increaseIv(amount: number) {
    for (let i = this.#iv.byteLength - 1; i >= 0 && amount > 0; --i) {
      amount += this.#iv[i];
      this.#iv[i] = amount & 0xFF;
      amount = Math.floor(amount / 0x100);
    }
  }
}

async function defaultHmacSha256(data: Uint8Array<ArrayBuffer>, secret: Uint8Array<ArrayBuffer>) {
  const key = await crypto.subtle.importKey(
    "raw",
    secret,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, data));
}

export interface Ctr256 {
  call(data: Uint8Array<ArrayBuffer>): MaybePromise<Uint8Array<ArrayBuffer>>;
}

export type Ctr256Factory = (key: Uint8Array<ArrayBuffer>, iv: Uint8Array<ArrayBuffer>) => MaybePromise<Ctr256>;
export type HmacSha256 = (data: Uint8Array<ArrayBuffer>, secret: Uint8Array<ArrayBuffer>) => MaybePromise<Uint8Array<ArrayBuffer>>;

export type Pbkdf2 = (password: Uint8Array<ArrayBuffer>, salt: Uint8Array<ArrayBuffer>, iterations: number) => MaybePromise<Uint8Array<ArrayBuffer>>;

const defaultCtr256Factory: Ctr256Factory = async (key, iv) => new CTR(await CTR.importKey(key), iv);

async function defaultPbkdf2(password: Uint8Array<ArrayBuffer>, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<Uint8Array<ArrayBuffer>> {
  const key = await crypto.subtle.importKey("raw", password, "PBKDF2", false, ["deriveBits"]);
  const buffer = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-512" }, key, 512);
  return new Uint8Array(buffer);
}

let ctr256Factory_: Ctr256Factory = defaultCtr256Factory;
let hmacSha256_: HmacSha256 = defaultHmacSha256;
let pbkdf2_: Pbkdf2 = defaultPbkdf2;

export async function createCtr256(key: Uint8Array<ArrayBuffer>, iv: Uint8Array<ArrayBuffer>): Promise<Ctr256> {
  return await ctr256Factory_(key, iv);
}

export async function hmacSha256(data: Uint8Array<ArrayBuffer>, secret: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  return await hmacSha256_(data, secret);
}

export async function pbkdf2(password: Uint8Array<ArrayBuffer>, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<Uint8Array<ArrayBuffer>> {
  return await pbkdf2_(password, salt, iterations);
}

export function setCtr256Factory(factory: Ctr256Factory | undefined) {
  ctr256Factory_ = factory ?? defaultCtr256Factory;
}

export function setHmacSha256(hmacSha256: HmacSha256 | undefined) {
  hmacSha256_ = hmacSha256 ?? defaultHmacSha256;
}

export function setPbkdf2(pbkdf2: Pbkdf2 | undefined) {
  pbkdf2_ = pbkdf2 ?? defaultPbkdf2;
}
