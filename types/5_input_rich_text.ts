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

import type { InputPageBlock } from "./4_input_page_block.ts";
import type { InputRichTextMedia } from "./4_input_rich_text_media.ts";

/** @unlisted */
export interface _InputRichTextCommon {
  isRtl?: boolean;
  isAutomaticLinkDetectionDisabled?: boolean;
}

/** @unlisted */
export interface InputRichTextBlocks extends _InputRichTextCommon {
  type: "blocks";
  blocks: InputPageBlock[];
}

/** @unlisted */
export interface InputRichTextMarkdown extends _InputRichTextCommon {
  type: "markdown";
  markdown: string;
  media?: InputRichTextMedia[];
}

/** @unlisted */
export interface InputRichTextHtml extends _InputRichTextCommon {
  type: "html";
  html: string;
  media?: InputRichTextMedia[];
}

/** Any type of input rich text. */
export type InputRichText = InputRichTextBlocks | InputRichTextMarkdown | InputRichTextHtml;
