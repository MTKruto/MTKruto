/**
 * MTKruto - Cross-runtime JavaScript library for building Telegram clients
 * Copyright (C) 2023-2026 Roj <https://roj.im/>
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

import { unreachable } from "../0_deps.ts";
import { cleanObject } from "../1_utilities.ts";
import { Api } from "../2_tl.ts";
import type { PeerGetter } from "./1_chat_p.ts";

/** @unlisted */
export interface _MessageEntityBase {
  /** The offset of the entity. */
  offset: number;
  /** The length of the entity. */
  length: number;
}

/**
 * A message entity that highlights a user mention.
 * @unlisted
 */
export interface MessageEntityMention extends _MessageEntityBase {
  type: "mention";
}

/**
 * A message entity that highlights a hashtag.
 * @unlisted
 */
export interface MessageEntityHashtag extends _MessageEntityBase {
  type: "hashtag";
}

/**
 * A message entity that highlights a bot command.
 * @unlisted
 */
export interface MessageEntityBotCommand extends _MessageEntityBase {
  type: "botCommand";
}

/**
 * A message entity that highlights a URL.
 * @unlisted
 */
export interface MessageEntityURL extends _MessageEntityBase {
  type: "url";
}

/**
 * A message entity that marks an email address.
 * @unlisted
 */
export interface MessageEntityEmailAddress extends _MessageEntityBase {
  type: "email";
}

/**
 * A message entity that marks text as bold.
 * @unlisted
 */
export interface MessageEntityBold extends _MessageEntityBase {
  type: "bold";
}

/**
 * A message entity that marks text as italic.
 * @unlisted
 */
export interface MessageEntityItalic extends _MessageEntityBase {
  type: "italic";
}

/**
 * A preformatted message entity.
 * @unlisted
 */
export interface MessageEntityPre extends _MessageEntityBase {
  type: "pre";
  /** The language identifier of the code. */
  language: string;
}

/**
 * A code message entity.
 * @unlisted
 */
export interface MessageEntityCode extends _MessageEntityBase {
  type: "code";
}

/**
 * A hyperlink message entity.
 * @unlisted
 */
export interface MessageEntityTextLink extends _MessageEntityBase {
  type: "textLink";
  /** A URL that will be opened after the text is tapped. */
  url: string;
}

/**
 * A text mention message entity.
 * @unlisted
 */
export interface MessageEntityTextMention extends _MessageEntityBase {
  type: "textMention";
  /** The identifier of the user to mention. */
  userId: number;
}

/**
 * A message entity that highlights a cashtag.
 * @unlisted
 */
export interface MessageEntityCashtag extends _MessageEntityBase {
  type: "cashtag";
}

/**
 * A message entity that highlights a phone number.
 * @unlisted
 */
export interface MessageEntityPhoneNumber extends _MessageEntityBase {
  type: "phoneNumber";
}

/**
 * A message entity that marks text as underline.
 * @unlisted
 */
export interface MessageEntityUnderline extends _MessageEntityBase {
  type: "underline";
}

/**
 * A message entity that marks text as strikethrough.
 * @unlisted
 */
export interface MessageEntityStrikethrough extends _MessageEntityBase {
  type: "strikethrough";
}

/**
 * A blockquote message entity.
 * @unlisted
 */
export interface MessageEntityBlockquote extends _MessageEntityBase {
  type: "blockquote";
  collapsible?: true;
}

/**
 * A message entity that highlights a bank card number.
 * @unlisted
 */
export interface MessageEntityBankCard extends _MessageEntityBase {
  type: "bankCard";
}

/**
 * A message entity that marks text as spoiler.
 * @unlisted
 */
export interface MessageEntitySpoiler extends _MessageEntityBase {
  type: "spoiler";
}

/**
 * A custom emoji message entity.
 * @unlisted
 */
export interface MessageEntityCustomEmoji extends _MessageEntityBase {
  type: "customEmoji";
  /** The identifier of the custom emoji. */
  customEmojiId: string;
}

/**
 * A date time message entity.
 * @unlisted
 */
export interface MessageEntityDateTime extends _MessageEntityBase {
  type: "dateTime";
  /** The format of the date time. */
  format?: string;
  /** A point in time. */
  dateTime: number;
}

/** Any type of a single entity of a message's text or caption. */
export type MessageEntity =
  | MessageEntityMention
  | MessageEntityHashtag
  | MessageEntityBotCommand
  | MessageEntityURL
  | MessageEntityEmailAddress
  | MessageEntityBold
  | MessageEntityItalic
  | MessageEntityCode
  | MessageEntityPre
  | MessageEntityTextLink
  | MessageEntityTextMention
  | MessageEntityCashtag
  | MessageEntityPhoneNumber
  | MessageEntityUnderline
  | MessageEntityStrikethrough
  | MessageEntityBlockquote
  | MessageEntityBankCard
  | MessageEntitySpoiler
  | MessageEntityCustomEmoji
  | MessageEntityDateTime;

export function constructDateTimeFormat(obj: {
  relative?: true;
  day_of_week?: true;
  short_date?: true;
  long_date?: true;
  short_time?: true;
  long_time?: true;
}): string {
  let format = "";
  if (obj.relative) {
    format += "r";
  }
  if (obj.day_of_week) {
    format += "w";
  }
  if (obj.short_date) {
    format += "d";
  } else if (obj.long_date) {
    format += "D";
  }
  if (obj.short_time) {
    format += "t";
  } else if (obj.long_time) {
    format += "T";
  }
  return format;
}

export function timeFormatToTlObject(format: string, obj: {
  relative?: true;
  day_of_week?: true;
  short_date?: true;
  long_date?: true;
  short_time?: true;
  long_time?: true;
}) {
  if (format === "r" || format === "R") {
    obj.relative = true;
  } else {
    for (const character of format) {
      switch (character) {
        case "t":
          obj.short_time = true;
          break;
        case "T":
          obj.long_time = true;
          break;
        case "d":
          obj.short_date = true;
          break;
        case "D":
          obj.long_date = true;
          break;
        case "w":
        case "W":
          obj.day_of_week = true;
          break;
      }
    }
  }
}

export function constructMessageEntity(obj: Api.MessageEntity): MessageEntity | null {
  if (Api.is("messageEntityMention", obj)) {
    return { type: "mention", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityHashtag", obj)) {
    return { type: "hashtag", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityBotCommand", obj)) {
    return { type: "botCommand", offset: obj.offset ?? 0, length: obj.length };
  } else if (Api.is("messageEntityUrl", obj)) {
    return { type: "url", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityEmail", obj)) {
    return { type: "email", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityBold", obj)) {
    return { type: "bold", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityItalic", obj)) {
    return { type: "italic", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityCode", obj)) {
    return { type: "code", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityPre", obj)) {
    return { type: "pre", offset: obj.offset, length: obj.length, language: obj.language };
  } else if (Api.is("messageEntityTextUrl", obj)) {
    return { type: "textLink", offset: obj.offset, length: obj.length, url: obj.url };
  } else if (Api.is("messageEntityMentionName", obj)) {
    return { type: "textMention", offset: obj.offset, length: obj.length, userId: Number(obj.user_id) };
  } else if (Api.is("messageEntityCashtag", obj)) {
    return { type: "cashtag", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityPhone", obj)) {
    return { type: "phoneNumber", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityUnderline", obj)) {
    return { type: "underline", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityStrike", obj)) {
    return { type: "strikethrough", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityBlockquote", obj)) {
    return cleanObject({ type: "blockquote", offset: obj.offset, length: obj.length, collapsible: obj.collapsed || undefined } as const);
  } else if (Api.is("messageEntityBankCard", obj)) {
    return { type: "bankCard", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntitySpoiler", obj)) {
    return { type: "spoiler", offset: obj.offset, length: obj.length };
  } else if (Api.is("messageEntityCustomEmoji", obj)) {
    return { type: "customEmoji", offset: obj.offset, length: obj.length, customEmojiId: String(obj.document_id) };
  } else if (Api.is("messageEntityFormattedDate", obj)) {
    return cleanObject(
      {
        type: "dateTime",
        offset: obj.offset,
        length: obj.length,
        format: constructDateTimeFormat(obj) || undefined,
        dateTime: obj.date,
      } as const,
    );
  } else {
    return null;
  }
}

export function messageEntityToTlObject(entity: MessageEntity, getPeer: PeerGetter, isBot: boolean): Api.MessageEntity {
  const { offset, length } = entity;
  switch (entity.type) {
    case "mention":
      return { _: "messageEntityMention", offset, length };
    case "hashtag":
      return { _: "messageEntityHashtag", offset, length };
    case "botCommand":
      return { _: "messageEntityBotCommand", offset, length };
    case "url":
      return { _: "messageEntityUrl", offset, length };
    case "email":
      return { _: "messageEntityEmail", offset, length };
    case "bold":
      return { _: "messageEntityBold", offset, length };
    case "italic":
      return { _: "messageEntityItalic", offset, length };
    case "code":
      return { _: "messageEntityCode", offset, length };
    case "pre":
      return { _: "messageEntityPre", offset, length, language: entity.language };
    case "textLink": {
      try {
        const url = new URL(entity.url);
        if (url.protocol === "tg:" && url.hostname === "user" && (url.pathname === "/" || url.pathname === "")) {
          const id = Number(url.searchParams.get("id"));
          if (!isNaN(id)) {
            const peer = getPeer({ _: "peerUser", user_id: BigInt(id) });
            if (!peer && !isBot) {
              unreachable();
            }
            return { _: "inputMessageEntityMentionName", offset, length, user_id: { _: "inputUser", user_id: BigInt(peer?.[0].id ?? id), access_hash: peer?.[1] ?? 0n } };
          }
        }
      } catch {
        //
      }
      return { _: "messageEntityTextUrl", offset, length, url: entity.url };
    }
    case "textMention": {
      const peer = getPeer({ _: "peerUser", user_id: BigInt(entity.userId) });
      if (!peer && !isBot) {
        unreachable();
      }
      return { _: "inputMessageEntityMentionName", offset, length, user_id: { _: "inputUser", user_id: BigInt(peer?.[0].id ?? entity.userId), access_hash: peer?.[1] ?? 0n } };
    }
    case "cashtag":
      return { _: "messageEntityCashtag", offset, length };
    case "phoneNumber":
      return { _: "messageEntityPhone", offset, length };
    case "underline":
      return { _: "messageEntityUnderline", offset, length };
    case "strikethrough":
      return { _: "messageEntityStrike", offset, length };
    case "blockquote":
      return { _: "messageEntityBlockquote", offset, length, collapsed: entity.collapsible };
    case "bankCard":
      return { _: "messageEntityBankCard", offset, length };
    case "spoiler":
      return { _: "messageEntitySpoiler", offset, length };
    case "customEmoji":
      return { _: "messageEntityCustomEmoji", offset, length, document_id: BigInt(entity.customEmojiId) };
    case "dateTime": {
      const entity_: Api.messageEntityFormattedDate = { _: "messageEntityFormattedDate", offset, length, date: entity.dateTime };
      if (entity.format) {
        timeFormatToTlObject(entity.format, entity_);
      }
      return entity_;
    }
  }
}

const priorities: Record<MessageEntity["type"], number> = {
  "mention": 50,
  "hashtag": 50,
  "botCommand": 50,
  "url": 50,
  "email": 50,
  "bold": 90,
  "italic": 91,
  "code": 20,
  "pre": 11,
  "textLink": 49,
  "textMention": 49,
  "cashtag": 50,
  "phoneNumber": 50,
  "underline": 92,
  "strikethrough": 93,
  "blockquote": 0,
  "bankCard": 50,
  "spoiler": 94,
  "customEmoji": 99,
  "dateTime": 30,
};
export function sortMessageEntities(entities: MessageEntity[]): MessageEntity[] {
  return entities.sort(({ offset, type, length }, other) => {
    if (offset !== other.offset) {
      return offset < other.offset ? -1 : 1;
    }
    if (length !== other.length) {
      return length > other.length ? -1 : 1;
    }
    const priority = priorities[type];
    const otherPriority = priorities[other.type];
    return priority < otherPriority ? -1 : 1;
  });
}
