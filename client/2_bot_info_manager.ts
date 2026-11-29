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

import { Api } from "../2_tl.ts";
import { type BotCommand, botCommandScopeToTlObject, constructBotCommand, type Update } from "../3_types.ts";
import { type BotSettings, botSettingsToTlObject } from "../types/0_bot_settings.ts";
import type { DeleteMyCommandsParams, GetMyCommandsParams, GetMyDescriptionParams, GetMyNameParams, GetMyShortDescriptionParams, SetMyCommandsParams, SetMyDescriptionParams, SetMyNameParams, SetMyShortDescriptionParams } from "./0_params.ts";
import type { UpdateProcessor } from "./0_update_processor.ts";
import type { C } from "./1_types.ts";

const botInfoManagerUpdates = [
  "updateBotCommands",
] as const;

type BotInfoManagerUpdate = Api.Types[(typeof botInfoManagerUpdates)[number]];

export class BotInfoManager implements UpdateProcessor<BotInfoManagerUpdate, false> {
  #c: C;

  constructor(c: C) {
    this.#c = c;
  }

  canHandleUpdate(update: Api.Update): update is BotInfoManagerUpdate {
    return Api.isOneOf(botInfoManagerUpdates, update);
  }

  async #setMyInfo(info: Omit<Api.bots_setBotInfo, "_" | "bot">) {
    await this.#c.invoke({ _: "bots.setBotInfo", ...info });
  }

  async setMyDescription(params?: SetMyDescriptionParams) {
    this.#c.storage.assertBot("setMyDescription");
    await this.#setMyInfo({ description: params?.description, lang_code: params?.languageCode ?? "" });
  }

  async setMyName(params?: SetMyNameParams) {
    this.#c.storage.assertBot("setMyName");
    await this.#setMyInfo({ name: params?.name, lang_code: params?.languageCode ?? "" });
  }

  async setMyShortDescription(params?: SetMyShortDescriptionParams) {
    this.#c.storage.assertBot("setMyShortDescription");
    await this.#setMyInfo({ about: params?.shortDescription, lang_code: params?.languageCode ?? "" });
  }

  #getMyInfo(languageCode?: string | undefined) {
    return this.#c.invoke({ _: "bots.getBotInfo", lang_code: languageCode ?? "" });
  }

  async getMyDescription(params?: GetMyDescriptionParams): Promise<string> {
    this.#c.storage.assertBot("getMyDescription");
    return (await this.#getMyInfo(params?.languageCode)).description;
  }

  async getMyName(params?: GetMyNameParams): Promise<string> {
    this.#c.storage.assertBot("getMyName");
    return (await this.#getMyInfo(params?.languageCode)).name;
  }

  async getMyShortDescription(params?: GetMyShortDescriptionParams): Promise<string> {
    this.#c.storage.assertBot("getMyShortDescription");
    return (await this.#getMyInfo(params?.languageCode)).about;
  }

  async getMyCommands(params?: GetMyCommandsParams): Promise<BotCommand[]> {
    this.#c.storage.assertBot("getMyCommands");
    const commands_ = await this.#c.invoke({
      _: "bots.getBotCommands",
      lang_code: params?.languageCode ?? "",
      scope: await botCommandScopeToTlObject(params?.scope ?? { type: "default" }, this.#c.getInputPeer),
    });
    return commands_.map(constructBotCommand);
  }

  async setMyCommands(commands: BotCommand[], params?: SetMyCommandsParams) {
    this.#c.storage.assertBot("setMyCommands");
    await this.#c.invoke({
      _: "bots.setBotCommands",
      commands: commands.map((v) => ({ _: "botCommand", command: v.command, description: v.description, ephemeral: v.isEphemeral || undefined })),
      lang_code: params?.languageCode ?? "",
      scope: await botCommandScopeToTlObject(params?.scope ?? { type: "default" }, this.#c.getInputPeer),
    });
  }

  async deleteMyCommands(params?: DeleteMyCommandsParams) {
    this.#c.storage.assertBot("deleteMyCommands");
    const scope = await botCommandScopeToTlObject(params?.scope ?? { type: "default" }, this.#c.getInputPeer);
    const lang_code = params?.languageCode ?? "";
    await this.#c.invoke({ _: "bots.resetBotCommands", scope, lang_code });
  }

  handleUpdate(update: BotInfoManagerUpdate): Update {
    const botId = Number(update.bot_id);
    const chatId = Api.peerToChatId(update.peer);
    const commands = update.commands.map(constructBotCommand);

    return { type: "botCommands", botCommands: { botId, chatId, commands } };
  }

  async setMySettings(settings: BotSettings) {
    this.#c.storage.assertBot("setMySettings");
    const call = botSettingsToTlObject(settings);
    await this.#c.invoke(call);
  }
}
