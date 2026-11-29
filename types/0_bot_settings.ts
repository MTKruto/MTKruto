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

import type { Api } from "../2_tl.ts";

export interface BotSettings {
  isInlineModeEnabled: boolean;
  inlineModePlaceholder: string;
  isInlineModeNeedingLocation: boolean;
  inlineFeedbackShare: number;
  canJoinGroups: boolean;
  isPrivacyModeEnabled: boolean;
  isBusinessModeEnabled: boolean;
  isManagingBots: boolean;
  isGuestModeEnabled: boolean;
  isJoinRequestEnabled: boolean;
  isForumViewEnabled: boolean;
  isAbleToManageTopics: boolean;
  isForumViewSidebar: boolean;
  isAbleToCommunicateWithBots: boolean;
  callbackQueryMode: "default" | "auto" | "inline";
}

export function botSettingsToTlObject(botSettings: BotSettings): Api.bots_setBotSettings {
  return {
    _: "bots.setBotSettings",
    inline_mode: botSettings.isInlineModeEnabled || undefined,
    inline_placeholder: botSettings.inlineModePlaceholder,
    inline_geo: botSettings.isInlineModeNeedingLocation || undefined,
    inline_feedback: botSettings.inlineFeedbackShare || undefined,
    nochats: !botSettings.canJoinGroups || undefined,
    chat_history: !botSettings.isPrivacyModeEnabled || undefined,
    business: botSettings.isBusinessModeEnabled || undefined,
    can_manage_bots: botSettings.isManagingBots || undefined,
    guestchat: botSettings.isGuestModeEnabled || undefined,
    guard: botSettings.isJoinRequestEnabled || undefined,
    forum_view: botSettings.isForumViewEnabled || undefined,
    forum_can_manage_topics: botSettings.isAbleToManageTopics || undefined,
    forum_sidebar: botSettings.isForumViewSidebar || undefined,
    bot_to_bot_communication_mode: botSettings.isAbleToCommunicateWithBots || undefined,
    callback_mode: botSettings.callbackQueryMode || undefined,
  };
}
