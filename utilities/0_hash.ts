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

export type Hash = (payload: Uint8Array<ArrayBuffer>) => Uint8Array<ArrayBuffer> | Promise<Uint8Array<ArrayBuffer>>;

const defaultSha256: Hash = async (payload) => new Uint8Array(await crypto.subtle.digest("SHA-256", payload));
const defaultSha1: Hash = async (payload) => new Uint8Array(await crypto.subtle.digest("SHA-1", payload));

let sha256_: Hash = defaultSha256;
let sha1_: Hash = defaultSha1;

export async function sha256(payload: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  return await sha256_(payload);
}

export async function sha1(payload: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  return await sha1_(payload);
}

export function setSha256(sha256: Hash | undefined) {
  sha256_ = sha256 ?? defaultSha256;
}

export function setSha1(sha1: Hash | undefined) {
  sha1_ = sha1 ?? defaultSha1;
}
