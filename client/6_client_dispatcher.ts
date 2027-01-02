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

import { getLogger, type Logger } from "../1_utilities.ts";
import type { Api, Mtproto } from "../2_tl.ts";
import type { DC } from "../3_transport.ts";
import type { AlbumStoryList, Animation, AppSupport, Audio, AuthorizationSession, AvailableReactions, Birthday, BlockedUserList, BotAccessSettings, BotCommand, BotSettings, BotTokenCheckResult, BusinessAwayMessageSchedule, BusinessConnection, CallbackQueryAnswer, CallbackQueryQuestion, Chat, ChatActionType, ChatJoinResult, ChatListItem, ChatMember, ChatP, ChatPChannel, ChatPGroup, ChatPPrivate, ChatPSupergroup, ChatSettings, ClaimedGifts, CodeCheckResult, Community, CommunityP, ConnectedWebsite, Country, EmojiStatus, FailedInvitation, FileSource, Gift, GiftCollection, GiftPrivacy, ID, InactiveChat, InlineQueryAnswer, InlineQueryResult, InputBusinessRecipients, InputChecklistItem, InputEmojiStatus, InputGift, InputMedia, InputPollOption, InputPrivacyRule, InputRichText, InputSticker, InputStoryContent, InviteLink, JoinRequest, LeftChannelList, LinkPreview, LiveStreamChannel, Message, MessageAnimation, MessageAudio, MessageChecklist, MessageContact, MessageCounters, MessageDice, MessageDocument, MessageInvoice, MessageList, MessageLivePhoto, MessageLocation, MessagePhoto, MessagePoll, MessageReactionList, MessageRichText, MessageSticker, MessageText, MessageVenue, MessageVideo, MessageVideoNote, MessageViewer, MessageVoice, MessageWidget, MiniAppInfo, NetworkStatistics, NewChatPrivacy, NotificationSettings, ParseMode, PasswordCheckResult, Poll, PollVoterList, PremiumSubscriptionDuration, PriceTag, PrivacyRule, PrivacySettingKey, ProfilePhotoList, Reaction, RecentActionsEntry, ReportReason, ReportResult, ResolvedInviteLink, RichText, SavedChats, SavedNotificationSound, SecretChat, SlowModeDuration, StarAmount, StarTransactionList, Sticker, StickerSet, StickerSetP, Story, StoryAlbum, SummarizedText, TextToTranslate, Timezone, TonTransactionList, Topic, TopicList, TopicListItem, TranslatedText, Translation, Update, User, VideoChat, VideoChatActive, VideoChatScheduled, VoiceTranscription, WalletAddress, WalletState } from "../3_types.ts";
import { DOWNLOAD_MAX_CHUNK_SIZE } from "../4_constants.ts";
import type { AddBotToAttachmentsMenuParams, AddChatMemberParams, AddChatToCommunityParams, AddContactParams, AddMusicToProfileParams, AddReactionParams, AddSavedNotificationSoundParams, AddStickerToStickerSetParams, AllowUnpaidMessagesFromUserParams, AnswerCallbackQueryParams, AnswerInlineQueryParams, AnswerPreCheckoutQueryParams, AnswerWidgetQueryParams, ApproveJoinRequestsParams, BanChatMemberParams, BoostChatParams, CheckUsernameParams, CreateChannelParams, CreateCommunityParams, CreateGroupParams, CreateInviteLinkParams, CreateStickerSetParams, CreateStoryParams, CreateSupergroupParams, CreateTopicParams, DeclineJoinRequestsParams, DeleteAccountParams, DeleteMessageParams, DeleteMessagesParams, DeleteMyCommandsParams, DisallowUnpaidMessagesFromUserParams, DownloadLiveStreamSegmentParams, DownloadParams, EditInlineMessageCaptionParams, EditInlineMessageMediaParams, EditInlineMessageRichTextParams, EditInlineMessageTextParams, EditMessageCaptionParams, EditMessageLiveLocationParams, EditMessageMediaParams, EditMessageReplyMarkupParams, EditMessageRichTextParams, EditMessageTextParams, EditMessageWidgetDataParams, EditSharedWidgetDataParams, EditStoryParams, EditTopicParams, EnableSignaturesParams, EndSecretChatParams, EndTakeoutSessionParams, ForwardMessagesParams, GetAdministeredChatsParams, GetBlockedUsersParams, GetChatMembersParams, GetChatsParams, GetClaimedGiftsParams, GetCommonChatsParams, GetCreatedInviteLinksParams, GetHistoryParams, GetJoinRequestsParams, GetLeftChannelsParams, GetLinkPreviewParams, GetMessageReactionsParams, GetMyCommandsParams, GetMyDescriptionParams, GetMyNameParams, GetMyShortDescriptionParams, GetPollVotersParams, GetProfileMusicParams, GetProfilePhotosParams, GetRecentActionsParams, GetSavedChatsParams, GetSavedMessagesParams, GetStarTransactionsParams, GetStoriesInAlbumParams, GetTonTransactionsParams, GetTopicsParams, GetTranslationsParams, GiftPremiumSubscriptionParams, InvokeParams, JoinVideoChatParams, MarkAllMentionsAsReadParams, MarkAllReactionsAsReadParams, OpenChatParams, OpenMiniAppParams, PinMessageParams, PromoteChatMemberParams, RemoveProfilePhotoParams, ReplaceStickerInStickerSetParams, ReportChatParams, ReportEphemeralMessageParams, ReportStoryParams, ResolveUsernameParams, SaveDraftParams, SaveRichTextDraftParams, ScheduleVideoChatParams, SearchMessagesParams, SendAnimationParams, SendAudioParams, SendChatActionParams, SendChecklistParams, SendContactParams, SendDiceParams, SendDocumentParams, SendGiftParams, SendInlineQueryParams, SendInvoiceParams, SendLivePhotoParams, SendLocationParams, SendMediaGroupParams, SendMessageDraftParams, SendMessageParams, SendPhotoParams, SendPollParams, SendRichTextDraftParams, SendRichTextParams, SendSecretAnimationParams, SendSecretAudioParams, SendSecretContactParams, SendSecretDocumentParams, SendSecretLocationParams, SendSecretMessageParams, SendSecretPhotoParams, SendSecretStickerParams, SendSecretVenueParams, SendSecretVideoNoteParams, SendSecretVideoParams, SendSecretVoiceParams, SendSharedWidgetParams, SendStickerParams, SendVenueParams, SendVideoNoteParams, SendVideoParams, SendVoiceParams, SendWidgetParams, SetBirthdayParams, SetBusinessAwayMessageParams, SetBusinessIntroParams, SetChatMemberRightsParams, SetChatMemberTagParams, SetChatPhotoParams, SetContactNoteParams, SetEmojiStatusParams, SetLocationParams, SetManagedBotAccessSettingsParams, SetMyCommandsParams, SetMyDescriptionParams, SetMyNameParams, SetMyShortDescriptionParams, SetNameColorParams, SetNotificationSettingsParams, SetPersonalChannelParams, SetProfileColorParams, SetReactionsParams, SetStickerSetThumbnailParams, SetWorkingHoursParams, SignInParams, SignUpParams, StartBotParams, StartTakeoutSessionParams, StartVideoChatParams, StopPollParams, SummarizeTextParams, TransferGiftParams, TranslateTextParams, UnpinMessageParams, UnpinMessagesParams, UpdateChecklistParams, UpdateProfileParams, UpdateProfilePhotoParams, UpdateProfileVideoParams } from "./0_params.ts";
import { extractTransferrableObjects } from "./0_utilities.ts";
import { deserializeWorkerError, type WorkerError } from "./0_worker_error.ts";
import type { WorkerRequest } from "./0_worker_request.ts";
import type { ClientGeneric } from "./1_client_generic.ts";
import { type InvokeErrorHandler, skipInvoke } from "./1_invoke_middleware.ts";
import type { WorkerResponse } from "./1_worker_response.ts";
import { signIn } from "./2_sign_in.ts";
import type { Context } from "./4_context.ts";
import { Composer } from "./5_composer.ts";

export interface ClientDispatcherParams {
  /** The storage provider to use. Defaults to memory storage. */
  storage?: "memory" | "indexeddb" | "denokv";
  /** App's API ID from [my.telegram.org/apps](https://my.telegram.org/apps). Required if no account was previously authorized. */
  apiId?: number;
  /** App's API hash from [my.telegram.org/apps](https://my.telegram.org/apps). Required if no account was previously authorized. */
  apiHash?: string;
  /** A parse mode to use when the `parseMode` parameter is not specified when sending or editing messages. Defaults to `ParseMode.None`. */
  parseMode?: ParseMode;
  /** The app_version parameter to be passed to initConnection. It is recommended that this parameter is changed if users are authorized. Defaults to _MTKruto_. */
  appVersion?: string;
  /** The device_model parameter to be passed to initConnection. The default varies by the current runtime. */
  deviceModel?: string;
  /** The client's language to be used for fetching translations. Defaults to the runtime's language or `"en"`. */
  language?: string;
  /** The client's platform to be used for fetching translations. Defaults to an empty string. */
  platform?: string;
  /** The system_lang_code parameter to be passed to initConnection. Defaults to the runtime's language or `"en"`. */
  systemLangCode?: string;
  /** The system_version parameter to be passed to initConnection. The default varies by the current runtime. */
  systemVersion?: string;
  /** Whether to use default handlers. Defaults to `true`. */
  defaultHandlers?: boolean;
  /** Whether outgoing messages should be sent as high-level updates. Outgoing bot business messages will never be sent. Defaults to `false`. */
  outgoingMessages?: boolean;
  /** Whether to guarantee that order-sensitive updates are delivered at least once before delivering the next ones. Useful mainly for clients providing a user interface à la Telegram Desktop. Defaults to `false`. */
  guaranteeUpdateDelivery?: boolean;
  /** Whether to ignore updates received while the client was not running. Defaults to `true` for bots and `false` for users. */
  dropPendingUpdates?: boolean;
  /**
   * Whether to persist cache to the provided storage, and not memory. Defaults to `false`.
   *
   * Explicitly setting this option to `true` is highly recommended if:
   *
   * - User accounts are authorized.
   * - Less memory usage is demanded.
   * - The client does not usually have a large uptime.
   *
   * When the provided storage takes advantage of memory, nothing changes, even if set to `true`.
   */
  persistCache?: boolean;
  /** Whether to disable receiving updates. UpdateConnectionState and UpdateAuthorizationState will always be received. Defaults to `false`. */
  disableUpdates?: boolean;
  /** An auth string to automatically import. Can be overridden by a later importAuthString call. */
  authString?: string;
  /** The first DC to connect to. This is commonly used to decide whether to connect to test or production servers. It is not necessarily the DC that the client will directly connect to or is currently connected to. Defaults to the default initial DC. */
  initialDc?: DC;
}

export class ClientDispatcher<C extends Context = Context> extends Composer<C> implements ClientGeneric {
  #worker: Worker | MessagePort;
  #id: string;
  #L: Logger;
  #LsignIn: Logger;

  // deno-lint-ignore no-explicit-any
  #pendingRequests = new Map<string, PromiseWithResolvers<any>>();

  constructor(worker: Worker | MessagePort, id: string) {
    super();

    this.#worker = worker;
    this.#id = id;
    this.#L = getLogger("ClientDispatcher").branch(this.#id);
    this.#LsignIn = this.#L.branch("signIn");
  }

  /** @internal */
  async handleResponse(response: WorkerResponse) {
    if (response.clientId !== this.#id) {
      return;
    }

    this.#L.debug("handling response message", response);

    if (response.isError) {
      this.#pendingRequests.get(response.id)?.reject(deserializeWorkerError(response.data));
      this.#pendingRequests.delete(response.id);
    } else {
      if (response.id === "") {
        try {
          await this.handleUpdate(this, response.data as Update);
        } catch (err) {
          this.#L.error("Error handling update:", err);
        }
      } else {
        this.#pendingRequests.get(response.id)?.resolve(response.data);
        this.#pendingRequests.delete(response.id);
      }
    }
  }

  /** @internal */
  handleWorkerError(error: unknown) {
    for (const { reject } of this.#pendingRequests.values()) {
      reject(error);
    }
    this.#pendingRequests.clear();
  }

  get id(): string {
    return this.#id;
  }

  async #dispatch(method: string, ...args: unknown[]) {
    // deno-lint-ignore no-explicit-any
    const promiseWithResolvers = Promise.withResolvers<any>();

    const id = crypto.randomUUID();
    this.#pendingRequests.set(id, promiseWithResolvers);

    const request: WorkerRequest = {
      type: "request",
      clientId: this.#id,
      id,
      method,
      args,
    };

    try {
      this.#worker.postMessage(request, extractTransferrableObjects(args));
      this.#L.debug("posted message to worker", request);
    } catch (err) {
      this.#L.debug("failed to post message", request, "to worker:", err);
      promiseWithResolvers.reject(err);
      this.#pendingRequests.delete(id);
    }

    return await promiseWithResolvers.promise;
  }

  #isInited = false;
  async init(params?: ClientDispatcherParams): Promise<void> {
    if (this.#isInited) {
      return;
    }
    this.#isInited = true;

    try {
      await this.#dispatch("initClient", params);
    } catch (err) {
      this.#isInited = false;
      throw err;
    }
  }

  async #invoke<T extends Api.AnyFunction | Mtproto.ping, R = T extends Mtproto.ping ? Mtproto.pong : T extends Api.AnyGenericFunction<infer X> ? Api.ReturnType<X> : T["_"] extends keyof Api.Functions ? Api.ReturnType<T> extends never ? Api.ReturnType<Api.Functions[T["_"]]> : never : never>(function_: T, params?: InvokeParams): Promise<R> {
    let n = 1;
    while (true) {
      try {
        return await this.#dispatch("invoke", function_, params);
      } catch (err) {
        if (await this.#handleInvokeError(Object.freeze({ client: this, error: err, function: function_, n: n++ }), () => Promise.resolve(false))) {
          continue;
        } else {
          throw err;
        }
      }
    }
  }

  #handleInvokeError = skipInvoke<ClientDispatcher<C>>();

  /** @internal */
  async handleInvokeError(request: WorkerRequest): Promise<boolean> {
    const args = request.args[0] as { error: WorkerError; function: Api.AnyFunction | Mtproto.ping; n: number };
    return await this.#handleInvokeError({
      client: this,
      error: deserializeWorkerError(args.error),
      function: args.function,
      n: args.n,
    }, () => Promise.resolve(false));
  }

  //
  // ========================= CONNECTION ========================= //
  //

  /**
   * Connect the client.
   *
   * @method cn
   */
  async connect(): Promise<void> {
    return await this.#dispatch("connect");
  }

  /**
   * Disconnect the client.
   *
   * @method cn
   */
  async disconnect(): Promise<void> {
    await this.#dispatch("disconnect");
    this.#isInited = false;
  }

  /**
   * Start the client. Same as calling {@link ClientDispatcher.connect} followed by {@link ClientDispatcher.signIn}.
   *
   * @method cn
   */
  async start(params?: SignInParams) {
    await this.connect();
    await this.signIn(params);
  }

  //
  // ========================= AUTHORIZATION ========================= //
  //

  /**
   * Check whether a bot token is valid.
   *
   * @param botToken The bot token to check
   * @returns The result of the check.
   * @method au
   */
  async checkBotToken(botToken: string): Promise<BotTokenCheckResult> {
    return await this.#dispatch("checkBotToken", botToken);
  }

  /**
   * Check if a code entered by the user was the same as the verification code.
   *
   * @param code A code entered by the user.
   * @method au
   */
  async checkCode(code: string): Promise<CodeCheckResult> {
    return await this.#dispatch("checkCode", code);
  }

  /**
   * Check whether a password entered by the user is the same as the account's password.
   *
   * @param password The password to check.
   * @returns The result of the check.
   * @method au
   */
  async checkPassword(password: string): Promise<PasswordCheckResult> {
    return await this.#dispatch("checkPassword", password);
  }

  /**
   * Export the auth string for the current authorization session.
   *
   * @method au
   */
  async exportAuthString(): Promise<string> {
    return await this.#dispatch("exportAuthString");
  }

  /**
   * Import an auth string.
   *
   * @param authString The auth string to import.
   * @method au
   */
  async importAuthString(authString: string): Promise<void> {
    await this.#dispatch("importAuthString", authString);
    this.resetLastGetMe(this);
  }

  /**
   * Send a user verification code.
   *
   * @param phoneNumber The phone number to send the code to.
   * @method au
   */
  async sendCode(phoneNumber: string): Promise<void> {
    return await this.#dispatch("sendCode", phoneNumber);
  }

  /**
   * Signs in using the provided parameters if not already signed in.
   * If no parameters are provided, the credentials will be prompted in runtime.
   *
   * Notes:
   * 1. Requires the `apiId` and `apiHash` parameters to be passed when constructing the client.
   * 2. Reconnects the client to the appropriate DC in case of MIGRATE_X errors.
   *
   * @method au
   */
  async signIn(params?: SignInParams): Promise<void> {
    await signIn(this, this.#LsignIn, params);
  }

  /**
   * Sign out.
   *
   * @method au
   */
  async signOut(): Promise<void> {
    try {
      await this.#dispatch("signOut");
    } finally {
      this.resetLastGetMe(this);
    }
  }

  /**
   * Sign up.
   *
   * @method au
   * @param firstName The first name to use for the account that is to be created.
   * @returns The user identifier of the new account.
   */
  async signUp(firstName: string, params?: SignUpParams): Promise<number> {
    return await this.#dispatch("signUp", firstName, params);
  }

  //
  // ========================= LOW-LEVEL ========================= //
  //

  /**
   * Invoke a low-level function.
   *
   * @param function_ The function to invoke.
   * @method ll
   */
  invoke: {
    <T extends Api.AnyFunction | Mtproto.ping, R = T extends Mtproto.ping ? Mtproto.pong : T extends Api.AnyGenericFunction<infer X> ? Api.ReturnType<X> : T["_"] extends keyof Api.Functions ? Api.ReturnType<T> extends never ? Api.ReturnType<Api.Functions[T["_"]]> : never : never>(function_: T, params?: InvokeParams): Promise<R>;
    use: (handler: InvokeErrorHandler<ClientDispatcher<C>>) => void;
  } = Object.assign(
    this.#invoke,
    {
      use: (handler: InvokeErrorHandler<ClientDispatcher<C>>) => {
        const handle = this.#handleInvokeError;
        this.#handleInvokeError = async (ctx, next) => {
          let result: boolean | null = null;
          return await handle(ctx, async () => {
            if (result !== null) return result;
            result = await handler(ctx, next);
            return result;
          });
        };
      },
    },
  );

  /**
   * Get a channel or a supergroup's inputChannel. Useful when calling API functions directly.
   *
   * @param id The identifier of the channel or the supergroup.
   * @method ll
   */

  async getInputChannel(id: ID): Promise<Api.inputChannel | Api.inputChannelFromMessage> {
    return await this.#dispatch("getInputChannel", id);
  }

  /**
   * Get a chat's inputPeer. Useful when calling API functions directly.
   *
   * @param id The identifier of a chat.
   * @method ll
   */
  async getInputPeer(id: ID): Promise<Api.InputPeer> {
    return await this.#dispatch("getInputPeer", id);
  }

  /**
   * Get a user's inputUser. Useful when calling API functions directly.
   *
   * @param id The identifier of the user.
   * @method ll
   */
  async getInputUser(id: ID): Promise<Api.inputUserSelf | Api.inputUser | Api.inputUserFromMessage> {
    return await this.#dispatch("getInputUser", id);
  }

  //
  // ========================= ACCOUNT ========================= //
  //

  /**
   * Add a bot to the attachments menu. User-only.
   *
   * @method ac
   * @param botId The identifier of the bot to add to the attachments menu.
   */
  async addBotToAttachmentsMenu(botId: ID, params?: AddBotToAttachmentsMenuParams): Promise<void> {
    return await this.#dispatch("addBotToAttachmentsMenu", botId, params);
  }

  /**
   * Add music to profile. User-only.
   *
   * @method ac
   * @param fileId The identifier of the audio file to add to profile.
   */
  async addMusicToProfile(fileId: string, params?: AddMusicToProfileParams): Promise<void> {
    return await this.#dispatch("addMusicToProfile", fileId, params);
  }

  /**
   * Add a saved notification sound. User-only.
   *
   * @method ac
   * @param sound The sound file to add.
   */
  async addSavedNotificationSound(sound: FileSource, params?: AddSavedNotificationSoundParams): Promise<void> {
    return await this.#dispatch("addSavedNotificationSound", sound, params);
  }

  /**
   * Allow a bot to set custom emoji status. User-only.
   *
   * @param botId The user identifier of the bot.
   * @method ac
   */
  async allowBotToSetCustomEmojiStatus(botId: ID): Promise<void> {
    return await this.#dispatch("allowBotToSetCustomEmojiStatus", botId);
  }

  /**
   * Allow unpaid messages from a user. User-only.
   *
   * @method ac
   * @param userId The identifier of the user.
   */
  async allowUnpaidMessagesFromUser(userId: ID, params?: AllowUnpaidMessagesFromUserParams): Promise<void> {
    return await this.#dispatch("allowUnpaidMessagesFromUser", userId, params);
  }

  /**
   * Block a user. User-only.
   *
   * @method ac
   * @param userId The identifier of the user to block.
   */
  async blockUser(userId: ID): Promise<void> {
    return await this.#dispatch("blockUser", userId);
  }

  /**
   * Check the availability of a username. User-only.
   *
   * @method ac
   * @param username The username to check.
   * @returns Whether the username is available.
   */
  async checkUsername(username: string, params?: CheckUsernameParams): Promise<boolean> {
    return await this.#dispatch("checkUsername", username, params);
  }

  /**
   * Clear recent emoji statuses. User-only.
   *
   * @method ac
   */
  async clearRecentEmojiStatuses(): Promise<void> {
    return await this.#dispatch("clearRecentEmojiStatuses");
  }

  /**
   * Delete the current account. User-only.
   *
   * @method ac
   * @param reason The reason for the deletion.
   */
  async deleteAccount(reason: string, params?: DeleteAccountParams): Promise<void> {
    return await this.#dispatch("deleteAccount", reason, params);
  }

  /**
   * Disable sponsored messages on the current user. User-only.
   *
   * @method ac
   */
  async disableSponsoredMessages(): Promise<void> {
    return await this.#dispatch("disableSponsoredMessages");
  }

  /**
   * Disallow a bot to set custom emoji status. User-only.
   *
   * @param botId The user identifier of the bot.
   * @method ac
   */
  async disallowBotToSetCustomEmojiStatus(botId: ID): Promise<void> {
    return await this.#dispatch("disallowBotToSetCustomEmojiStatus", botId);
  }

  /**
   * Disallow unpaid messages from a user. User-only.
   *
   * @method ac
   * @param userId The identifier of the user.
   */
  async disallowUnpaidMessagesFromUser(userId: ID, params?: DisallowUnpaidMessagesFromUserParams): Promise<void> {
    return await this.#dispatch("disallowUnpaidMessagesFromUser", userId, params);
  }

  /**
   * Disconnect a connected website. User-only.
   *
   * @method ac
   * @param id The identifier of a connected website.
   */
  async disconnectConnectedWebsite(id: string): Promise<void> {
    return await this.#dispatch("disconnectConnectedWebsite", id);
  }

  /**
   * Disconnect all connected websites. User-only.
   *
   * @method ac
   */
  async disconnectConnectedWebsites(): Promise<void> {
    return await this.#dispatch("disconnectConnectedWebsites");
  }

  /**
   * Enable sponsored messages on the current user. User-only.
   *
   * @method ac
   */
  async enableSponsoredMessages(): Promise<void> {
    return await this.#dispatch("enableSponsoredMessages");
  }

  /**
   * Get the current account's TTL. User-only.
   *
   * @method ac
   * @returns The current account's TTL in days.
   */
  async getAccountTtl(): Promise<number> {
    return await this.#dispatch("getAccountTtl");
  }

  /**
   * Get application configuration. User-only.
   *
   * @method ac
   */
  async getApplicationConfiguration(): Promise<
    // deno-lint-ignore no-explicit-any
    any
  > {
    return await this.#dispatch("getApplicationConfiguration");
  }

  /**
   * Get app support. User-only.
   *
   * @method ac
   */
  async getAppSupport(): Promise<AppSupport> {
    return await this.#dispatch("getAppSupport");
  }

  /**
   * Get app support name. User-only.
   *
   * @method ac
   */
  async getAppSupportName(): Promise<string> {
    return await this.#dispatch("getAppSupportName");
  }

  /**
   * Get whether new chats from unknown users are archived and muted. User-only.
   *
   * @method ac
   * @returns Whether new chats from unknown users are archived and muted.
   */
  async getArchiveAndMuteNewChatsFromUnknownUsers(): Promise<boolean> {
    return await this.#dispatch("getArchiveAndMuteNewChatsFromUnknownUsers");
  }

  /**
   * Get the authorization sessions. User-only.
   *
   * @method ac
   */
  async getAuthorizationSessions(): Promise<AuthorizationSession[]> {
    return await this.#dispatch("getAuthorizationSessions");
  }

  /**
   * Get blocked users. User-only.
   *
   * @method ac
   */
  async getBlockedUsers(params?: GetBlockedUsersParams): Promise<BlockedUserList> {
    return await this.#dispatch("getBlockedUsers", params);
  }

  /**
   * Get a business connection. Bot-only.
   *
   * @method ac
   * @param id The identifier of the business connection.
   * @cache
   */
  async getBusinessConnection(id: string): Promise<BusinessConnection> {
    return await this.#dispatch("getBusinessConnection", id);
  }

  /**
   * Get connected websites. User-only.
   *
   * @method ac
   */
  async getConnectedWebsites(): Promise<ConnectedWebsite[]> {
    return await this.#dispatch("getConnectedWebsites");
  }

  /**
   * Get countries. User-only.
   *
   * @method ac
   */
  async getCountries(languageCode: string): Promise<Country[]> {
    return await this.#dispatch("getCountries", languageCode);
  }

  /**
   * Get the country code for the current user based on its IP address. User-only.
   *
   * @method ac
   */
  async getCountryCode(): Promise<string> {
    return await this.#dispatch("getCountryCode");
  }

  /**
   * Get the default message TTL. User-only.
   *
   * @method ac
   * @returns The default message TTL.
   */
  async getDefaultMessageTtl(): Promise<number> {
    return await this.#dispatch("getDefaultMessageTtl");
  }

  /**
   * Get gift privacy setting. User-only.
   *
   * @method ac
   * @returns The current gift privacy setting.
   */
  async getGiftPrivacy(): Promise<GiftPrivacy> {
    return await this.#dispatch("getGiftPrivacy");
  }

  /**
   * Get information on the currently authorized user.
   *
   * @method ac
   * @returns Information on the currently authorized user.
   */
  async getMe(): Promise<User> {
    return await this.#dispatch("getMe");
  }

  /**
   * Get new chat privacy setting. User-only.
   *
   * @method ac
   * @returns The current new chat privacy setting.
   */
  async getNewChatPrivacy(): Promise<NewChatPrivacy> {
    return await this.#dispatch("getNewChatPrivacy");
  }

  /**
   * Get owned bots. User-only.
   *
   * @method ac
   */
  async getOwnedBots(): Promise<User[]> {
    return await this.#dispatch("getOwnedBots");
  }

  /**
   * Get the user account password's hint.
   *
   * @method ac
   */
  async getPasswordHint(): Promise<string | null> {
    return await this.#dispatch("getPasswordHint");
  }

  /**
   * Get a privacy setting. User-only.
   *
   * @param key The key of the privacy setting.
   * @method ac
   */
  async getPrivacySetting(key: PrivacySettingKey): Promise<PrivacyRule[]> {
    return await this.#dispatch("getPrivacySetting", key);
  }

  /**
   * Get a user's profile music. User-only.
   *
   * @method ac
   * @param userId The identifier of the user whose profile music should be fetched.
   */
  async getProfileMusic(userId: ID, params?: GetProfileMusicParams): Promise<Audio[]> {
    return await this.#dispatch("getProfileMusic", userId, params);
  }

  /**
   * Get the profile photos of a user.
   *
   * @method ac
   * @param userId The identifier of a user.
   */
  async getProfilePhotos(userId: ID, params?: GetProfilePhotosParams): Promise<ProfilePhotoList> {
    return await this.#dispatch("getProfilePhotos", userId, params);
  }

  /**
   * Get read date privacy. User-only.
   *
   * @method ac
   * @returns Whether read dates are visible.
   */
  async getReadDatePrivacy(): Promise<boolean> {
    return await this.#dispatch("getReadDatePrivacy");
  }

  /**
   * Get recent emoji statuses. User-only.
   *
   * @method ac
   */
  async getRecentEmojiStatuses(): Promise<EmojiStatus[]> {
    return await this.#dispatch("getRecentEmojiStatuses");
  }

  /**
   * Get saved notification sounds. User-only.
   *
   * @method ac
   */
  async getSavedNotificationSounds(): Promise<SavedNotificationSound[]> {
    return await this.#dispatch("getSavedNotificationSounds");
  }

  /**
   * Get timezones. User-only.
   *
   * @method ac
   */
  async getTimezones(): Promise<Timezone[]> {
    return await this.#dispatch("getTimezones");
  }

  /**
   * Hide a username from the current account, a bot account, a supergroup, or a channel's profile. User-only.
   *
   * @method ac
   * @param id `"me"`, a bot ID, a supergroup ID, or a channel ID.
   * @param username The username to hide.
   */
  async hideUsername(id: ID, username: string): Promise<void> {
    return await this.#dispatch("hideUsername", id, username);
  }

  /**
   * Hide all usernames from a supergroup or a channel's profile. User-only.
   *
   * @method ac
   * @param id A supergroup ID or a channel ID.
   * @returns Whether any username was hidden.
   */
  async hideUsernames(id: ID): Promise<boolean> {
    return await this.#dispatch("hideUsernames", id);
  }

  /**
   * Pause the business bot in a chat. User-only.
   *
   * @method ac
   * @param chatId The identifier of a chat.
   */
  async pauseBusinessBotConnection(chatId: ID): Promise<void> {
    return await this.#dispatch("pauseBusinessBotConnection", chatId);
  }

  /**
   * Remove an authorization session. User-only.
   *
   * @method ac
   * @param id The identifier of the authorization session to remove.
   */
  async removeAuthorizationSession(id: string): Promise<void> {
    return await this.#dispatch("removeAuthorizationSession", id);
  }

  /**
   * Remove all authorization sessions except for the current one. User-only.
   *
   * @method ac
   */
  async removeAuthorizationSessions(): Promise<void> {
    return await this.#dispatch("removeAuthorizationSessions");
  }

  /**
   * Remove a bot from the attachments menu. User-only.
   *
   * @method ac
   * @param botId The identifier of the bot to remove from the attachments menu.
   */
  async removeBotFromAttachmentsMenu(botId: ID): Promise<void> {
    return await this.#dispatch("removeBotFromAttachmentsMenu", botId);
  }

  /**
   * Remove the current user's business away message. User-only.
   *
   * @method ac
   */
  async removeBusinessAwayMessage(): Promise<void> {
    return await this.#dispatch("removeBusinessAwayMessage");
  }

  /**
   * Remove the business greeting message. User-only.
   *
   * @method ac
   */
  async removeBusinessGreetingMessage(): Promise<void> {
    return await this.#dispatch("removeBusinessGreetingMessage");
  }

  /**
   * Remove the business intro. User-only.
   *
   * @method ac
   */
  async removeBusinessIntro(): Promise<void> {
    return await this.#dispatch("removeBusinessIntro");
  }

  /**
   * Remove the emoji status of a channel. User-only.
   *
   * @method ac
   * @param chatId The identifier of a channel.
   */
  async removeChannelEmojiStatus(chatId: ID): Promise<void> {
    return await this.#dispatch("removeChannelEmojiStatus", chatId);
  }

  /**
   * Remove the current account's emoji status. User-only.
   *
   * @method ac
   */
  async removeEmojiStatus(): Promise<void> {
    return await this.#dispatch("removeEmojiStatus");
  }

  /**
   * Remove music from profile. User-only.
   *
   * @method ac
   * @param fileId The identifier of the audio file to remove from profile.
   */
  async removeMusicFromProfile(fileId: string): Promise<void> {
    return await this.#dispatch("removeMusicFromProfile", fileId);
  }

  /**
   * Remove the profile photo of the current user or a bot managed by the current user.
   *
   * @method ac
   */
  async removeProfilePhoto(params?: RemoveProfilePhotoParams): Promise<void> {
    return await this.#dispatch("removeProfilePhoto", params);
  }

  /**
   * Remove a saved notification sound. User-only.
   *
   * @method ac
   * @param fileId The file identifier of the sound to remove.
   */
  async removeSavedNotificationSound(fileId: string): Promise<void> {
    return await this.#dispatch("removeSavedNotificationSound", fileId);
  }

  /**
   * Remove the emoji status of a bot's user. Bot-only.
   *
   * @method ac
   * @param userId The identifier of a user of the bot.
   */
  async removeUserEmojiStatus(userId: ID): Promise<void> {
    return await this.#dispatch("removeUserEmojiStatus", userId);
  }

  /**
   * Remove the current account's username. User-only.
   *
   * @method ac
   */
  async removeUsername(): Promise<void> {
    return await this.#dispatch("removeUsername");
  }

  /**
   * Reorder the usernames of the current account, a bot account, a supergroup, or a channel's profile. User-only.
   *
   * @method ac
   * @param id `"me"`, a bot ID, a supergroup ID, or a channel ID.
   * @param order The new order to use.
   * @returns Whether the order was changed.
   */
  async reorderUsernames(id: ID, order: string[]): Promise<boolean> {
    return await this.#dispatch("reorderUsernames", id, order);
  }

  /**
   * Reset notification settings. User-only.
   *
   * @method ac
   */
  async resetNotificationSettings(): Promise<void> {
    return await this.#dispatch("resetNotificationSettings");
  }

  /**
   * Resolve a phone number. User-only.
   *
   * @method ac
   * @param phoneNumber The phone number to resolve.
   */
  async resolvePhoneNumber(phoneNumber: string): Promise<User> {
    return await this.#dispatch("resolvePhoneNumber", phoneNumber);
  }

  /**
   * Resolve a username.
   *
   * @method ac
   * @param username The username to resolve.
   */
  async resolveUsername(username: string, params?: ResolveUsernameParams): Promise<ChatP> {
    return await this.#dispatch("resolveUsername", username, params);
  }

  /**
   * Resume the business bot in a chat. User-only.
   *
   * @method ac
   * @param chatId The identifier of a chat.
   */
  async resumeBusinessBotConnection(chatId: ID): Promise<void> {
    return await this.#dispatch("resumeBusinessBotConnection", chatId);
  }

  /**
   * Send a custom request. Bot-only.
   *
   * @method ac
   * @param method The name of the method.
   * @param params The parameters of the method.
   */
  async sendCustomRequest(method: string, params: string): Promise<string> {
    return await this.#dispatch("sendCustomRequest", method, params);
  }

  /**
   * Set the current account's TTL. User-only.
   *
   * @method ac
   * @param dayCount The current account's TTL in days.
   */
  async setAccountTtl(dayCount: number): Promise<void> {
    return await this.#dispatch("setAccountTtl", dayCount);
  }

  /**
   * Set whether new chats from unknown users should be archived and muted. User-only.
   *
   * @method ac
   * @param value Whether new chats from unknown users should be archived and muted.
   */
  async setArchiveAndMuteNewChatsFromUnknownUsers(value: boolean): Promise<void> {
    return await this.#dispatch("setArchiveAndMuteNewChatsFromUnknownUsers", value);
  }

  /**
   * Set the birthday of the current user. User-only.
   *
   * @method ac
   */
  async setBirthday(params?: SetBirthdayParams): Promise<void> {
    return await this.#dispatch("setBirthday", params);
  }

  /**
   * Set the current user's business away message. User-only.
   *
   * @method ac
   * @param shortcutId The identifier of the quick reply shortcut to send.
   * @param schedule The schedule on which to send the away message.
   * @param recipients The recipients to send the away message to.
   */
  async setBusinessAwayMessage(shortcutId: number, schedule: BusinessAwayMessageSchedule, recipients: InputBusinessRecipients, params?: SetBusinessAwayMessageParams): Promise<void> {
    return await this.#dispatch("setBusinessAwayMessage", shortcutId, schedule, recipients, params);
  }

  /**
   * Set the business greeting message. User-only.
   *
   * @method ac
   * @param shortcutId The identifier of the quick reply shortcut to send.
   * @param recipients The recipients to send the greeting message to.
   * @param inactivityDayCount Inactivity day count.
   */
  async setBusinessGreetingMessage(shortcutId: number, recipients: InputBusinessRecipients, inactivityDayCount: number): Promise<void> {
    return await this.#dispatch("setBusinessGreetingMessage", shortcutId, recipients, inactivityDayCount);
  }

  /**
   * Set the business intro. User-only.
   *
   * @method ac
   * @param title The title of the intro.
   * @param description The description of the intro.
   */
  async setBusinessIntro(title: string, description: string, params?: SetBusinessIntroParams): Promise<void> {
    return await this.#dispatch("setBusinessIntro", title, description, params);
  }

  /**
   * Set the emoji status of a channel. User-only.
   *
   * @method ac
   * @param chatId The identifier of a channel.
   * @param emojiStatus The emoji or gift to set as the new emoji status.
   */
  async setChannelEmojiStatus(chatId: ID, emojiStatus: InputEmojiStatus, params?: SetEmojiStatusParams): Promise<void> {
    return await this.#dispatch("setChannelEmojiStatus", chatId, emojiStatus, params);
  }

  /**
   * Set the list of close friends. User-only.
   *
   * @method ac
   * @param userIds The identifiers of users to set as close friends.
   */
  async setCloseFriends(userIds: ID[]): Promise<void> {
    return await this.#dispatch("setCloseFriends", userIds);
  }

  /**
   * Set the default message TTL. User-only.
   *
   * @method ac
   * @param ttl The default message TTL in seconds.
   */
  async setDefaultMessageTtl(ttl: number): Promise<void> {
    return await this.#dispatch("setDefaultMessageTtl", ttl);
  }

  /**
   * Set the current account's emoji status. User-only.
   *
   * @method ac
   * @param emojiStatus The emoji or gift to set as the new emoji status.
   */
  async setEmojiStatus(emojiStatus: InputEmojiStatus, params?: SetEmojiStatusParams): Promise<void> {
    return await this.#dispatch("setEmojiStatus", emojiStatus, params);
  }

  /**
   * Set gift privacy setting. User-only.
   *
   * @method ac
   * @param value The gift privacy setting to set.
   */
  async setGiftPrivacy(value: GiftPrivacy): Promise<void> {
    return await this.#dispatch("setGiftPrivacy", value);
  }

  /**
   * Set the current account's online status. User-only.
   *
   * @method ac
   * @param isOnline The new online status.
   */
  async setIsOnline(isOnline: boolean): Promise<void> {
    return await this.#dispatch("setIsOnline", isOnline);
  }

  /**
   * Set the location of the current user. User-only.
   *
   * @method ac
   */
  async setLocation(params?: SetLocationParams): Promise<void> {
    return await this.#dispatch("setLocation", params);
  }

  /**
   * Set the name color of the current user. User-only.
   *
   * @method ac
   * @param color The identifier of the color to set.
   */
  async setNameColor(color: number, params?: SetNameColorParams): Promise<void> {
    return await this.#dispatch("setNameColor", color, params);
  }

  /**
   * Set new chat privacy setting. User-only.
   *
   * @method ac
   * @param value The new chat privacy setting to set.
   */
  async setNewChatPrivacy(value: NewChatPrivacy): Promise<void> {
    return await this.#dispatch("setNewChatPrivacy", value);
  }

  /**
   * Set the personal channel of the current user. User-only.
   *
   * @method ac
   */
  async setPersonalChannel(params?: SetPersonalChannelParams): Promise<void> {
    return await this.#dispatch("setPersonalChannel", params);
  }

  /**
   * Set a privacy setting. User-only.
   *
   * @param key The key of the privacy setting.
   * @param rules The rules to set.
   * @method ac
   */
  async setPrivacySetting(key: PrivacySettingKey, rules: InputPrivacyRule[]): Promise<PrivacyRule[]> {
    return await this.#dispatch("setPrivacySetting", key, rules);
  }

  /**
   * Set the profile color of the current user. User-only.
   *
   * @method ac
   * @param color The identifier of the color to set.
   */
  async setProfileColor(color: number, params?: SetProfileColorParams): Promise<void> {
    return await this.#dispatch("setProfileColor", color, params);
  }

  /**
   * Set read date privacy. User-only.
   *
   * @method ac
   * @param value Whether read dates should be visible.
   */
  async setReadDatePrivacy(value: boolean): Promise<void> {
    return await this.#dispatch("setReadDatePrivacy", value);
  }

  /**
   * Set the emoji status of a bot's user. Bot-only.
   *
   * @method ac
   * @param userId The identifier of a user of the bot.
   * @param emojiStatus The emoji or gift to set as the new emoji status.
   */
  async setUserEmojiStatus(userId: ID, emojiStatus: InputEmojiStatus, params?: SetEmojiStatusParams): Promise<void> {
    return await this.#dispatch("setUserEmojiStatus", userId, emojiStatus, params);
  }

  /**
   * Set the username of the current account. User-only.
   *
   * @method ac
   * @param username The username to set.
   */
  async setUsername(username: string): Promise<void> {
    return await this.#dispatch("setUsername", username);
  }

  /**
   * Set the working hours of the current user. User-only.
   *
   * @method ac
   */
  async setWorkingHours(params?: SetWorkingHoursParams): Promise<void> {
    return await this.#dispatch("setWorkingHours", params);
  }

  /**
   * Show a username in the current account, a bot account, a supergroup, or a channel's profile. User-only.
   *
   * @method ac
   * @param id `"me"`, a bot ID, a supergroup ID, or a channel ID.
   * @param username The username to show.
   */
  async showUsername(id: ID, username: string): Promise<void> {
    return await this.#dispatch("showUsername", id, username);
  }

  /**
   * Suggest a birthday. User-only.
   *
   * @method ac
   * @param userId The identifier of the user to suggest a birthday for.
   * @param birthday The birthday to suggest.
   */
  async suggestBirthday(userId: ID, birthday: Birthday): Promise<void> {
    return await this.#dispatch("suggestBirthday", userId, birthday);
  }

  /**
   * Unblock a user. User-only.
   *
   * @method ac
   * @param userId The identifier of the user to unblock.
   */
  async unblockUser(userId: ID): Promise<void> {
    return await this.#dispatch("unblockUser", userId);
  }

  /**
   * Update the profile of the current user. At least one parameter must be specified. User-only.
   *
   * @method ac
   */
  async updateProfile(params?: UpdateProfileParams): Promise<void> {
    return await this.#dispatch("updateProfile", params);
  }

  /**
   * Update the profile photo of the current user or a bot managed by the current user.
   *
   * @method ac
   * @param photo The photo to set as profile photo.
   */
  async updateProfilePhoto(photo: FileSource, params?: UpdateProfilePhotoParams): Promise<void> {
    return await this.#dispatch("updateProfilePhoto", photo, params);
  }

  /**
   * Update the profile video of the current user or a bot managed by the current user.
   *
   * @method ac
   * @param video The video to set as profile video.
   */
  async updateProfileVideo(video: FileSource, params?: UpdateProfileVideoParams): Promise<void> {
    return await this.#dispatch("updateProfileVideo", video, params);
  }

  //
  // ========================= MESSAGES ========================= //
  //

  /**
   * Add a sticker to favorites. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the sticker.
   */
  async addStickerToFavorites(fileId: string): Promise<void> {
    return await this.#dispatch("addStickerToFavorites", fileId);
  }

  /**
   * Add a sticker to recents. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the sticker.
   */
  async addStickerToRecents(fileId: string): Promise<void> {
    return await this.#dispatch("addStickerToRecents", fileId);
  }

  /**
   * Clear all message drafts. User-only.
   *
   * @method ms
   */
  async clearDrafts(): Promise<void> {
    return await this.#dispatch("clearDrafts");
  }

  /**
   * Clear recent stickers. User-only.
   *
   * @method ms
   */
  async clearRecentStickers(): Promise<void> {
    return await this.#dispatch("clearRecentStickers");
  }

  /**
   * Delete all messages sent by a specific member of a chat. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat. Must be a supergroup.
   * @param memberId The identifier of the member.
   */
  async deleteChatMemberMessages(chatId: ID, memberId: ID): Promise<void> {
    return await this.#dispatch("deleteChatMemberMessages", chatId, memberId);
  }

  /**
   * Delete an ephemeral message.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param receiverUserId The identifier of the user who received the ephemeral message.
   * @param messageId The identifier of the message to delete.
   */
  async deleteEphemeralMessage(chatId: ID, receiverUserId: ID, messageId: number): Promise<void> {
    return await this.#dispatch("deleteEphemeralMessage", chatId, receiverUserId, messageId);
  }

  /**
   * Delete a single message.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message to delete.
   */
  async deleteMessage(chatId: ID, messageId: number, params?: DeleteMessageParams): Promise<void> {
    return await this.#dispatch("deleteMessage", chatId, messageId, params);
  }

  /**
   * Delete multiple messages.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageIds The identifiers of the messages to delete.
   */
  async deleteMessages(chatId: ID, messageIds: number[], params?: DeleteMessagesParams): Promise<void> {
    return await this.#dispatch("deleteMessages", chatId, messageIds, params);
  }

  /**
   * Delete a scheduled message. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the scheduled message to delete.
   */
  async deleteScheduledMessage(chatId: ID, messageId: number): Promise<void> {
    return await this.#dispatch("deleteScheduledMessage", chatId, messageId);
  }

  /**
   * Delete multiple scheduled messages. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageIds The identifiers of the scheduled messages to delete.
   */
  async deleteScheduledMessages(chatId: ID, messageIds: number[]): Promise<void> {
    return await this.#dispatch("deleteScheduledMessages", chatId, messageIds);
  }

  /**
   * Edit an ephemeral message's caption. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param receiverUserId The identifier of the user who received the ephemeral message.
   * @param messageId The identifier of the message.
   * @returns The edited message.
   */
  async editEphemeralMessageCaption(chatId: ID, receiverUserId: ID, messageId: number, params?: EditMessageCaptionParams): Promise<Message> {
    return await this.#dispatch("editEphemeralMessageCaption", chatId, receiverUserId, messageId, params);
  }

  /**
   * Edit an ephemeral message's media. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param receiverUserId The identifier of the user who received the ephemeral message.
   * @param messageId The identifier of the message.
   * @param media The message's new media.
   * @returns The edited message.
   */
  async editEphemeralMessageMedia(chatId: ID, receiverUserId: ID, messageId: number, media: InputMedia, params?: EditMessageMediaParams): Promise<Message> {
    return await this.#dispatch("editEphemeralMessageMedia", chatId, receiverUserId, messageId, media, params);
  }

  /**
   * Edit an ephemeral message's reply markup. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param receiverUserId The identifier of the user who received the ephemeral message.
   * @param messageId The identifier of the message.
   * @returns The edited message.
   */
  async editEphemeralMessageReplyMarkup(chatId: ID, receiverUserId: ID, messageId: number, params?: EditMessageReplyMarkupParams): Promise<Message> {
    return await this.#dispatch("editEphemeralMessageReplyMarkup", chatId, receiverUserId, messageId, params);
  }

  /**
   * Edit an ephemeral message's text. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param receiverUserId The identifier of the user who received the ephemeral message.
   * @param messageId The identifier of the message.
   * @param text The new text of the message.
   * @returns The edited text message.
   */
  async editEphemeralMessageText(chatId: ID, receiverUserId: ID, messageId: number, text: string, params?: EditMessageTextParams): Promise<MessageText> {
    return await this.#dispatch("editEphemeralMessageText", chatId, receiverUserId, messageId, text, params);
  }

  /**
   * Edit an inline message's caption. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   */
  async editInlineMessageCaption(inlineMessageId: string, params?: EditInlineMessageCaptionParams): Promise<void> {
    return await this.#dispatch("editInlineMessageCaption", inlineMessageId, params);
  }

  /**
   * Edit an inline message's live location. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   * @param latitude The new latitude.
   * @param longitude The new longitude.
   * @returns The edited location message.
   */
  async editInlineMessageLiveLocation(inlineMessageId: string, latitude: number, longitude: number, params?: EditMessageLiveLocationParams): Promise<void> {
    return await this.#dispatch("editInlineMessageLiveLocation", inlineMessageId, latitude, longitude, params);
  }

  /**
   * Edit an inline message's media. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   * @param media The new media of the message.
   */
  async editInlineMessageMedia(inlineMessageId: string, media: InputMedia, params?: EditInlineMessageMediaParams): Promise<void> {
    return await this.#dispatch("editInlineMessageMedia", inlineMessageId, media, params);
  }

  /**
   * Edit an inline message's reply markup. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   */
  async editInlineMessageReplyMarkup(inlineMessageId: string, params?: EditMessageReplyMarkupParams): Promise<void> {
    return await this.#dispatch("editInlineMessageReplyMarkup", inlineMessageId, params);
  }

  /**
   * Edit an inline message's rich text. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   * @param richText The new rich text of the message.
   */
  async editInlineMessageRichText(inlineMessageId: string, richText: InputRichText, params?: EditInlineMessageRichTextParams): Promise<void> {
    return await this.#dispatch("editInlineMessageRichText", inlineMessageId, richText, params);
  }

  /**
   * Edit an inline message's text. Bot-only.
   *
   * @method ms
   * @param inlineMessageId The identifier of the inline message.
   * @param text The new text of the message.
   */
  async editInlineMessageText(inlineMessageId: string, text: string, params?: EditInlineMessageTextParams): Promise<void> {
    return await this.#dispatch("editInlineMessageText", inlineMessageId, text, params);
  }

  /**
   * Edit a message's caption.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @returns The edited message.
   */
  async editMessageCaption(chatId: ID, messageId: number, params?: EditMessageCaptionParams): Promise<Message> {
    return await this.#dispatch("editMessageCaption", chatId, messageId, params);
  }

  /**
   * Edit a message's live location.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @param latitude The new latitude.
   * @param longitude The new longitude.
   * @returns The edited location message.
   */
  async editMessageLiveLocation(chatId: ID, messageId: number, latitude: number, longitude: number, params?: EditMessageLiveLocationParams): Promise<MessageLocation> {
    return await this.#dispatch("editMessageLiveLocation", chatId, messageId, latitude, longitude, params);
  }

  /**
   * Edit a message's media.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @param media The new media of the message.
   * @returns The edited message.
   */
  async editMessageMedia(chatId: ID, messageId: number, media: InputMedia, params?: EditMessageMediaParams): Promise<Message> {
    return await this.#dispatch("editMessageMedia", chatId, messageId, media, params);
  }

  /**
   * Edit a message's reply markup.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @returns The edited message.
   */
  async editMessageReplyMarkup(chatId: ID, messageId: number, params?: EditMessageReplyMarkupParams): Promise<Message> {
    return await this.#dispatch("editMessageReplyMarkup", chatId, messageId, params);
  }

  /**
   * Edit a message's rich text.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @param richText The new rich text of the message.
   * @returns The edited rich text message.
   */
  async editMessageRichText(chatId: ID, messageId: number, richText: InputRichText, params?: EditMessageRichTextParams): Promise<MessageRichText> {
    return await this.#dispatch("editMessageRichText", chatId, messageId, richText, params);
  }

  /**
   * Edit a message's text.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @param text The new text of the message.
   * @returns The edited text message.
   */
  async editMessageText(chatId: ID, messageId: number, text: string, params?: EditMessageTextParams): Promise<MessageText> {
    return await this.#dispatch("editMessageText", chatId, messageId, text, params);
  }

  /**
   * Edit a message's widget data. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   */
  async editMessageWidgetData(chatId: ID, messageId: number, params?: EditMessageWidgetDataParams): Promise<void> {
    return await this.#dispatch("editMessageWidgetData", chatId, messageId, params);
  }

  /**
   * Forward a single message.
   *
   * @method ms
   * @param from The identifier of a chat to forward the message from.
   * @param to The identifier of a chat to forward the message to.
   * @param messageId The identifier of the message to forward.
   * @returns The forwarded message.
   */
  async forwardMessage(from: ID, to: ID, messageId: number, params?: ForwardMessagesParams): Promise<Message> {
    return await this.#dispatch("forwardMessage", from, to, messageId, params);
  }

  /**
   * Forward multiple messages.
   *
   * @method ms
   * @param from The identifier of a chat to forward the messages from.
   * @param to The identifier of a chat to forward the messages to.
   * @param messageIds The identifiers of the messages to forward.
   * @returns The forwarded messages.
   */
  async forwardMessages(from: ID, to: ID, messageIds: number[], params?: ForwardMessagesParams): Promise<Message[]> {
    return await this.#dispatch("forwardMessages", from, to, messageIds, params);
  }

  /**
   * Get favorite stickers. User-only.
   *
   * @method ms
   */
  async getFavoriteStickers(): Promise<Sticker[]> {
    return await this.#dispatch("getFavoriteStickers");
  }

  /**
   * Get the link preview for a message that is about to be sent. User-only.
   *
   * @method ms
   * @param text The message's text.
   */
  async getLinkPreview(text: string, params?: GetLinkPreviewParams): Promise<LinkPreview | null> {
    return await this.#dispatch("getLinkPreview", text, params);
  }

  /**
   * Retrieve a single message.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message to retrieve.
   * @example ```ts
   * const message = await client.getMessage("@MTKruto", 212);
   * ```
   * @returns The retrieved message.
   * @cache
   */
  async getMessage(chatId: ID, messageId: number): Promise<Message | null> {
    return await this.#dispatch("getMessage", chatId, messageId);
  }

  /**
   * Get the counters of a single message. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the message.
   * @param messageId The identifier of the message.
   */
  async getMessageCounters(chatId: ID, messageId: number): Promise<MessageCounters> {
    return await this.#dispatch("getMessageCounters", chatId, messageId);
  }

  /**
   * Get a list of reactions made to a message. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message.
   */
  async getMessageReactions(chatId: ID, messageId: number, params?: GetMessageReactionsParams): Promise<MessageReactionList> {
    return await this.#dispatch("getMessageReactions", chatId, messageId, params);
  }

  /**
   * Get a message's read date. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message.
   */
  async getMessageReadDate(chatId: ID, messageId: number): Promise<number> {
    return await this.#dispatch("getMessageReadDate", chatId, messageId);
  }

  /**
   * Retrieve multiple messages.
   *
   * @method ms
   * @param chatId The identifier of a chat to retrieve the messages from.
   * @param messageIds The identifiers of the messages to retrieve.
   * @example ```ts
   * const messages = await client.getMessages("@MTKruto", [210, 212]);
   * ```
   * @returns The retrieved messages.
   * @cache
   */
  async getMessages(chatId: ID, messageIds: number[]): Promise<Message[]> {
    return await this.#dispatch("getMessages", chatId, messageIds);
  }

  /**
   * Get the counters of multiple messages. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the messages.
   * @param messageIds The identifiers of the messages.
   */
  async getMessagesCounters(chatId: ID, messageIds: number[]): Promise<MessageCounters[]> {
    return await this.#dispatch("getMessagesCounters", chatId, messageIds);
  }

  /**
   * Get a message's viewers. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message.
   * @returns The message's viewers.
   */
  async getMessageViewers(chatId: ID, messageId: number): Promise<MessageViewer[]> {
    return await this.#dispatch("getMessageViewers", chatId, messageId);
  }

  /**
   * Get a progress ID that can be passed to relevant send* methods to receive upload progress updates for them.
   *
   * @method ms
   * @cache
   */
  async getProgressId(): Promise<string> {
    return await this.#dispatch("getProgressId");
  }

  /**
   * Get recent stickers. User-only.
   *
   * @method ms
   */
  async getRecentStickers(): Promise<Sticker[]> {
    return await this.#dispatch("getRecentStickers");
  }

  /**
   * Get a message's full rich text. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the message.
   * @param messageId The identifier of the message.
   */
  async getRichText(chatId: ID, messageId: number): Promise<RichText | null> {
    return await this.#dispatch("getRichText", chatId, messageId);
  }

  /**
   * Get saved animations. User-only.
   *
   * @method ms
   */
  async getSavedAnimations(): Promise<Animation[]> {
    return await this.#dispatch("getSavedAnimations");
  }

  /**
   * Get a list of saved chats.
   *
   * @method ms
   */
  async getSavedChats(params?: GetSavedChatsParams): Promise<SavedChats> {
    return await this.#dispatch("getSavedChats", params);
  }

  /**
   * Get messages saved from a specific chat. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   */
  async getSavedMessages(chatId: ID, params?: GetSavedMessagesParams): Promise<Message[]> {
    return await this.#dispatch("getSavedMessages", chatId, params);
  }

  /**
   * Get the scheduled messages of a chat. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the scheduled messages.
   */
  async getScheduledMessages(chatId: ID): Promise<Message[]> {
    return await this.#dispatch("getScheduledMessages", chatId);
  }

  /**
   * Open a mini app. User-only.
   *
   * @method ms
   * @param botId The identifier of a bot with the mini app.
   * @param chatId The identifier of the chat from which the mini app is opened.
   * @cache
   */
  async openMiniApp(botId: ID, chatId: ID, params?: OpenMiniAppParams): Promise<MiniAppInfo> {
    return await this.#dispatch("openMiniApp", botId, chatId, params);
  }

  /**
   * Pin a message in a chat.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message.
   */
  async pinMessage(chatId: ID, messageId: number, params?: PinMessageParams): Promise<void> {
    return await this.#dispatch("pinMessage", chatId, messageId, params);
  }

  /**
   * Mark messages as read. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the messages belong to.
   * @param untilMessageId The identifier of the message that will be marked as read, along with any other unread messages before it.
   */
  async readMessages(chatId: ID, untilMessageId: number): Promise<void> {
    return await this.#dispatch("readMessages", chatId, untilMessageId);
  }

  /**
   * Remove a sticker from favorites. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the sticker.
   */
  async removeStickerFromFavorites(fileId: string): Promise<void> {
    return await this.#dispatch("removeStickerFromFavorites", fileId);
  }

  /**
   * Remove a sticker from recents. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the sticker.
   */
  async removeStickerFromRecents(fileId: string): Promise<void> {
    return await this.#dispatch("removeStickerFromRecents", fileId);
  }

  /**
   * Report an ephemeral message. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat.
   * @param messageId The identifier of the message.
   */
  async reportEphemeralMessage(chatId: ID, messageId: number, params?: ReportEphemeralMessageParams): Promise<ReportResult> {
    return await this.#dispatch("reportEphemeralMessage", chatId, messageId, params);
  }

  /**
   * Report a message reaction. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the messages.
   * @param messageId The identifier of the message.
   * @param reactionActorId The identifier of the chat that made the reaction.
   */
  async reportReaction(chatId: ID, messageId: number, reactionActorId: ID): Promise<void> {
    return await this.#dispatch("reportReaction", chatId, messageId, reactionActorId);
  }

  /**
   * Retrieve a message using its link.
   *
   * @method ms
   * @param link A message link.
   * @example ```ts
   * const message = await client.resolveMessageLink("https://t.me/MTKruto/212");
   * ```
   * @returns The message that was linked to.
   */
  async resolveMessageLink(link: string): Promise<Message | null> {
    return await this.#dispatch("resolveMessageLink", link);
  }

  /**
   * Save an animation. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the animation.
   */
  async saveAnimation(fileId: string): Promise<void> {
    return await this.#dispatch("saveAnimation", fileId);
  }

  /**
   * Save a message draft. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param text The text of the draft.
   */
  async saveDraft(chatId: ID, text: string, params?: SaveDraftParams): Promise<void> {
    return await this.#dispatch("saveDraft", chatId, text, params);
  }

  /**
   * Save a rich text message draft. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param text The text of the draft.
   */
  async saveRichTextDraft(chatId: ID, richText: InputRichText, params?: SaveRichTextDraftParams): Promise<void> {
    return await this.#dispatch("saveRichTextDraft", chatId, richText, params);
  }

  /**
   * Search for messages. User-only.
   *
   * @method ms
   */
  async searchMessages(params?: SearchMessagesParams): Promise<MessageList> {
    return await this.#dispatch("searchMessages", params);
  }

  /**
   * Send an animation.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the animation to.
   * @param animation The animation to send.
   * @returns The sent animation.
   */
  async sendAnimation(chatId: ID, animation: FileSource, params?: SendAnimationParams): Promise<MessageAnimation> {
    return await this.#dispatch("sendAnimation", chatId, animation, params);
  }

  /**
   * Send an audio file.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the audio file to.
   * @param audio The audio to send.
   * @returns The sent audio file.
   */
  async sendAudio(chatId: ID, audio: FileSource, params?: SendAudioParams): Promise<MessageAudio> {
    return await this.#dispatch("sendAudio", chatId, audio, params);
  }

  /**
   * Send a chat action.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the chat action to.
   * @param action The chat action.
   */
  async sendChatAction(chatId: ID, action: ChatActionType, params?: SendChatActionParams): Promise<void> {
    return await this.#dispatch("sendChatAction", chatId, action, params);
  }

  /**
   * Send a checklist.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the checklist to.
   * @param title The checklist's title.
   * @param items The checklist's items.
   * @returns The sent checklist.
   */
  async sendChecklist(chatId: ID, title: string, items: InputChecklistItem[], params?: SendChecklistParams): Promise<MessageChecklist> {
    return await this.#dispatch("sendChecklist", chatId, title, items, params);
  }

  /**
   * Send a contact.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the contact to.
   * @param firstName The contact's first name.
   * @param phoneNumber The contact's phone number.
   * @returns The sent contact.
   */
  async sendContact(chatId: ID, firstName: string, phoneNumber: string, params?: SendContactParams): Promise<MessageContact> {
    return await this.#dispatch("sendContact", chatId, firstName, phoneNumber, params);
  }

  /**
   * Send a dice.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the dice to.
   * @returns The sent dice.
   */
  async sendDice(chatId: ID, params?: SendDiceParams): Promise<MessageDice> {
    return await this.#dispatch("sendDice", chatId, params);
  }

  /**
   * Send a document.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the document to.
   * @param document The document to send.
   * @returns The sent document.
   */
  async sendDocument(chatId: ID, document: FileSource, params?: SendDocumentParams): Promise<MessageDocument> {
    return await this.#dispatch("sendDocument", chatId, document, params);
  }

  /**
   * Send an invoice. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the invoice to.
   * @param title The invoice's title.
   * @param description The invoice's description.
   * @param payload The invoice's payload.
   * @param currency The invoice's currency.
   * @param prices The invoice's price tags.
   * @returns The sent invoice.
   */
  async sendInvoice(chatId: ID, title: string, description: string, payload: string, currency: string, prices: PriceTag[], params?: SendInvoiceParams): Promise<MessageInvoice> {
    return await this.#dispatch("sendInvoice", chatId, title, description, payload, currency, prices, params);
  }

  /**
   * Send a live photo.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the photo to.
   * @param photo The photo to send.
   * @param video The video version of the photo.
   * @returns The sent live photo.
   */
  async sendLivePhoto(chatId: ID, photo: FileSource, video: FileSource, params?: SendLivePhotoParams): Promise<MessageLivePhoto> {
    return await this.#dispatch("sendLivePhoto", chatId, photo, video, params);
  }

  /**
   * Send a location.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the location to.
   * @param latitude The location's latitude.
   * @param longitude The location's longitude.
   * @returns The sent location.
   */
  async sendLocation(chatId: ID, latitude: number, longitude: number, params?: SendLocationParams): Promise<MessageLocation> {
    return await this.#dispatch("sendLocation", chatId, latitude, longitude, params);
  }

  /**
   * Send a media group.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the media group to.
   * @param media The media to include in the media group. Animations are not allowed. All of them must be of the same media type, but an exception is that photos and videos can be mixed.
   * @returns The sent messages.
   */
  async sendMediaGroup(chatId: ID, media: InputMedia[], params?: SendMediaGroupParams): Promise<Message[]> {
    return await this.#dispatch("sendMediaGroup", chatId, media, params);
  }

  /**
   * Send a text message.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the message to.
   * @param text The message's text.
   * @returns The sent text message.
   */
  async sendMessage(chatId: ID, text: string, params?: SendMessageParams): Promise<MessageText> {
    return await this.#dispatch("sendMessage", chatId, text, params);
  }

  /**
   * Stream a drafted text message. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the message to.
   * @param draftId The identifier of the draft.
   * @param text The message's text.
   */
  async sendMessageDraft(chatId: ID, draftId: number, text: string, params?: SendMessageDraftParams): Promise<void> {
    return await this.#dispatch("sendMessageDraft", chatId, draftId, text, params);
  }

  /**
   * Send a photo.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the photo to.
   * @param photo The photo to send.
   * @returns The sent photo.
   */
  async sendPhoto(chatId: ID, photo: FileSource, params?: SendPhotoParams): Promise<MessagePhoto> {
    return await this.#dispatch("sendPhoto", chatId, photo, params);
  }

  /**
   * Send a poll.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the poll to.
   * @param question The poll's question.
   * @param options The poll's options.
   * @returns The sent poll.
   */
  async sendPoll(chatId: ID, question: string, options: InputPollOption[], params?: SendPollParams): Promise<MessagePoll> {
    return await this.#dispatch("sendPoll", chatId, question, options, params);
  }

  /**
   * Send a rich text message.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the message to.
   * @param richText The message's rich text.
   * @returns The sent rich text message.
   */
  async sendRichText(chatId: ID, richText: InputRichText, params?: SendRichTextParams): Promise<MessageRichText> {
    return await this.#dispatch("sendRichText", chatId, richText, params);
  }

  /**
   * Stream a drafted rich text message. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the message to.
   * @param draftId The identifier of the draft.
   * @param richText The message's rich text.
   */
  async sendRichTextDraft(chatId: ID, draftId: number, richText: InputRichText, params?: SendRichTextDraftParams): Promise<void> {
    return await this.#dispatch("sendRichTextDraft", chatId, draftId, richText, params);
  }

  /**
   * Send a scheduled message before its schedule. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the scheduled message to send.
   */
  async sendScheduledMessage(chatId: ID, messageId: number): Promise<Message> {
    return await this.#dispatch("sendScheduledMessage", chatId, messageId);
  }

  /**
   * Send multiple scheduled messages before their schedule. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageIds The identifiers of the scheduled messages to send.
   */
  async sendScheduledMessages(chatId: ID, messageIds: number[]): Promise<Message[]> {
    return await this.#dispatch("sendScheduledMessages", chatId, messageIds);
  }

  /**
   * Send a screenshot notification. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param replyToMessageId The identifier of the message.
   */
  async sendScreenshotNotification(chatId: ID, replyToMessageId: number): Promise<void> {
    return await this.#dispatch("sendScreenshotNotification", chatId, replyToMessageId);
  }

  /**
   * Send a shared widget. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param widgetId The identifier of the shared widget.
   */
  async sendSharedWidget(chatId: ID, widgetId: string, params?: SendSharedWidgetParams): Promise<MessageWidget> {
    return await this.#dispatch("sendSharedWidget", chatId, widgetId, params);
  }

  /**
   * Send a sticker.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the sticker to.
   * @param sticker The sticker to send.
   * @returns The sent sticker.
   */
  async sendSticker(chatId: ID, sticker: FileSource, params?: SendStickerParams): Promise<MessageSticker> {
    return await this.#dispatch("sendSticker", chatId, sticker, params);
  }

  /**
   * Send a venue.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the venue to.
   * @param latitude The latitude of the venue.
   * @param longitude The longitude of the venue.
   * @param title The title of the venue.
   * @param address The written address of the venue.
   * @returns The sent venue.
   */
  async sendVenue(chatId: ID, latitude: number, longitude: number, title: string, address: string, params?: SendVenueParams): Promise<MessageVenue> {
    return await this.#dispatch("sendVenue", chatId, latitude, longitude, title, address, params);
  }

  /**
   * Send a video.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the video to.
   * @param video The video to send.
   * @returns The sent video.
   */
  async sendVideo(chatId: ID, video: FileSource, params?: SendVideoParams): Promise<MessageVideo> {
    return await this.#dispatch("sendVideo", chatId, video, params);
  }

  /**
   * Send a video note.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the video note to.
   * @param videoNote The video note to send.
   * @returns The sent video note.
   */
  async sendVideoNote(chatId: ID, videoNote: FileSource, params?: SendVideoNoteParams): Promise<MessageVideoNote> {
    return await this.#dispatch("sendVideoNote", chatId, videoNote, params);
  }

  /**
   * Send a voice message.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the voice message to.
   * @param voice The voice to send.
   * @returns The sent voice message.
   */
  async sendVoice(chatId: ID, voice: FileSource, params?: SendVoiceParams): Promise<MessageVoice> {
    return await this.#dispatch("sendVoice", chatId, voice, params);
  }

  /**
   * Send a widget message. Bot-only.
   *
   * @method ms
   * @param chatId The identifier of a chat to send the widget message to.
   * @param html The HTML of the widget.
   * @returns The sent widget message.
   */
  async sendWidget(chatId: ID, html: string, params?: SendWidgetParams): Promise<MessageWidget> {
    return await this.#dispatch("sendWidget", chatId, html, params);
  }

  /**
   * Set a reaction as default. User-only.
   *
   * @method ms
   * @param reaction The reaction to set as default.
   */
  async setDefaultReaction(reaction: Reaction): Promise<void> {
    return await this.#dispatch("setDefaultReaction", reaction);
  }

  /**
   * Start a bot. User-only.
   *
   * @method ms
   * @param botId The identifier of the bot to start.
   * @returns The start message.
   */
  async startBot(botId: number, params?: StartBotParams): Promise<Message> {
    return await this.#dispatch("startBot", botId, params);
  }

  /**
   * Stop a poll.
   *
   * @method ms
   * @param chatId The chat that includes the poll.
   * @param messageId The identifier of the poll's message.
   * @returns The new state of the poll.
   */
  async stopPoll(chatId: ID, messageId: number, params?: StopPollParams): Promise<Poll> {
    return await this.#dispatch("stopPoll", chatId, messageId, params);
  }

  /**
   * Summarize a message's text. User-only.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of a message.
   */
  async summarizeText(chatId: ID, messageId: number, params?: SummarizeTextParams): Promise<SummarizedText> {
    return await this.#dispatch("summarizeText", chatId, messageId, params);
  }

  /**
   * Transcribe a voice message. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message.
   * @cache
   */
  async transcribeVoice(chatId: ID, messageId: number): Promise<VoiceTranscription> {
    return await this.#dispatch("transcribeVoice", chatId, messageId);
  }

  /**
   * Translate a single text. User-only.
   *
   * @method ms
   * @param toLanguage The code of the language to translate into.
   * @param chatId The identifier of the chat including the message.
   * @param messageId The identifier of the message to translate.
   */
  async translateMessage(toLanguage: string, chatId: ID, messageId: number, params?: TranslateTextParams): Promise<TranslatedText> {
    return await this.#dispatch("translateMessage", toLanguage, chatId, messageId, params);
  }

  /**
   * Translate multiple texts. User-only.
   *
   * @method ms
   * @param toLanguage The code of the language to translate into.
   * @param chatId The identifier of the chat including the messages.
   * @param messageIds The identifiers of the messages to translate.
   */
  async translateMessages(toLanguage: string, chatId: ID, messageIds: number[], params?: TranslateTextParams): Promise<TranslatedText[]> {
    return await this.#dispatch("translateMessages", toLanguage, chatId, messageIds, params);
  }

  /**
   * Translate a single text. User-only.
   *
   * @method ms
   * @param toLanguage The code of the language to translate into.
   * @param text The text to translate.
   */
  async translateText(toLanguage: string, text: TextToTranslate, params?: TranslateTextParams): Promise<TranslatedText> {
    return await this.#dispatch("translateText", toLanguage, text, params);
  }

  /**
   * Translate multiple texts. User-only.
   *
   * @method ms
   * @param toLanguage The code of the language to translate into.
   * @param texts The texts to translate.
   */
  async translateTexts(toLanguage: string, texts: TextToTranslate[], params?: TranslateTextParams): Promise<TranslatedText[]> {
    return await this.#dispatch("translateTexts", toLanguage, texts, params);
  }

  /**
   * Unpin a pinned message.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the message.
   */
  async unpinMessage(chatId: ID, messageId: number, params?: UnpinMessageParams): Promise<void> {
    return await this.#dispatch("unpinMessage", chatId, messageId, params);
  }

  /**
   * Unpin all pinned messages.
   *
   * @method ms
   * @param chatId The identifier of a chat.
   */
  async unpinMessages(chatId: ID, params?: UnpinMessagesParams): Promise<void> {
    return await this.#dispatch("unpinMessages", chatId, params);
  }

  /**
   * Unsave an animation. User-only.
   *
   * @method ms
   * @param fileId The file identifier of the animation.
   */
  async unsaveAnimation(fileId: string): Promise<void> {
    return await this.#dispatch("unsaveAnimation", fileId);
  }

  /**
   * View a single message. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the message.
   * @param messageId The identifier of the message.
   */
  async viewMessage(chatId: ID, messageId: number): Promise<void> {
    return await this.#dispatch("viewMessage", chatId, messageId);
  }

  /**
   * View multiple messages. User-only.
   *
   * @method ms
   * @param chatId The identifier of the chat including the messages.
   * @param messageIds The identifiers of the messages.
   */
  async viewMessages(chatId: ID, messageIds: number[]): Promise<void> {
    return await this.#dispatch("viewMessages", chatId, messageIds);
  }

  //
  // ========================= POLLS ========================= //
  //

  /**
   * Add an option to a poll. User-only.
   *
   * @method pl
   * @param chatId The identifier of the chat that includes the poll.
   * @param messageId The identifier of the message that includes the poll.
   * @param option The option to add.
   */
  async addPollOption(chatId: ID, messageId: number, option: InputPollOption): Promise<void> {
    return await this.#dispatch("addPollOption", chatId, messageId, option);
  }

  /**
   * Get poll voters. User-only.
   *
   * @method pl
   * @param chatId The identifier of the chat that includes the poll.
   * @param messageId The identifier of the message that includes the poll.
   */
  async getPollVoters(chatId: ID, messageId: number, params?: GetPollVotersParams): Promise<PollVoterList> {
    return await this.#dispatch("getPollVoters", chatId, messageId, params);
  }

  /**
   * Remove an option from a poll. User-only.
   *
   * @method pl
   * @param chatId The identifier of the chat that includes the poll.
   * @param messageId The identifier of the message that includes the poll.
   * @param optionIndex The index of the option to remove.
   */
  async removePollOption(chatId: ID, messageId: number, optionIndex: number): Promise<void> {
    return await this.#dispatch("removePollOption", chatId, messageId, optionIndex);
  }

  /**
   * Retract a vote. User-only.
   *
   * @method pl
   * @param chatId The identifier of the chat that includes the poll.
   * @param messageId The identifier of the message that includes the poll.
   */
  async retractVote(chatId: ID, messageId: number): Promise<void> {
    return await this.#dispatch("retractVote", chatId, messageId);
  }

  /**
   * Cast a vote. User-only.
   *
   * @method pl
   * @param chatId The identifier of the chat that includes the poll.
   * @param messageId The identifier of the message that includes the poll.
   * @param optionIndexes The indexes of the options to cast for.
   */
  async vote(chatId: ID, messageId: number, optionIndexes: number[]): Promise<void> {
    return await this.#dispatch("vote", chatId, messageId, optionIndexes);
  }

  //
  // ========================= CHECKLISTS ========================= //
  //

  /**
   * Add items to a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @param items The items to add.
   * @method cl
   */
  async addToChecklist(chatId: ID, messageId: number, items: InputChecklistItem[]): Promise<void> {
    return await this.#dispatch("addToChecklist", chatId, messageId, items);
  }

  /**
   * Check a single item of a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @param item The identifier of the item to check.
   * @method cl
   */
  async checkChecklistItem(chatId: ID, messageId: number, item: number): Promise<void> {
    return await this.#dispatch("checkChecklistItem", chatId, messageId, item);
  }

  /**
   * Check multiple items of a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @param items The identifiers of the items to check.
   * @method cl
   */
  async checkChecklistItems(chatId: ID, messageId: number, items: number[]): Promise<void> {
    return await this.#dispatch("checkChecklistItems", chatId, messageId, items);
  }

  /**
   * Uncheck a single item of a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @param item The identifier of the item to uncheck.
   * @method cl
   */
  async uncheckChecklistItem(chatId: ID, messageId: number, item: number): Promise<void> {
    return await this.#dispatch("uncheckChecklistItem", chatId, messageId, item);
  }

  /**
   * Uncheck multiple items of a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @param items The identifiers of the items to uncheck.
   * @method cl
   */
  async uncheckChecklistItems(chatId: ID, messageId: number, items: number[]): Promise<void> {
    return await this.#dispatch("uncheckChecklistItems", chatId, messageId, items);
  }

  /**
   * Update a checklist. User-only.
   *
   * @param chatId The identifier of a chat.
   * @param messageId The identifier of the checklist message.
   * @method cl
   */
  async updateChecklist(chatId: ID, messageId: number, params?: UpdateChecklistParams): Promise<void> {
    return await this.#dispatch("updateChecklist", chatId, messageId, params);
  }

  //
  // ========================= FILES ========================= //
  //

  /**
   * Download a file.
   *
   * @method fs
   * @param fileId The identifier of the file to download.
   * @example ```ts
   * for await (const chunk of client.download(fileId, { chunkSize: 256 * 1024 })) {
   *   await outFile.write(chunk);
   * }
   * ```
   * @returns A generator yielding the contents of the file.
   * @cache file
   */
  async *download(fileId: string, params?: DownloadParams): AsyncGenerator<Uint8Array<ArrayBuffer>, void, unknown> {
    let offset = params?.offset ?? 0;
    const chunkSize = params?.chunkSize ?? DOWNLOAD_MAX_CHUNK_SIZE;
    const fileInformation = params?.fileInformation;

    while (true) {
      params?.signal?.throwIfAborted();
      const chunk = await this.downloadChunk(fileId, { chunkSize, offset, fileInformation });
      if (!chunk.byteLength) {
        break;
      }
      yield chunk;

      if (chunk.byteLength < chunkSize) {
        break;
      } else {
        offset += chunk.byteLength;
      }
    }
  }

  /**
   * Download a chunk of a file.
   *
   * @method fs
   * @param fileId The identifier of a file.
   * @example ```ts
   * const chunk = await client.downloadChunk(fileId, { chunkSize: 256 * 1024 });
   * ```
   * @returns The downloaded chunk.
   * @cache file
   */
  async downloadChunk(fileId: string, params?: DownloadParams): Promise<Uint8Array<ArrayBuffer>> {
    return await this.#dispatch("downloadChunk", fileId, params);
  }

  /**
   * Get custom emoji documents for download.
   *
   * @method fs
   * @param id Identifier of one or more custom emojis.
   * @returns The custom emoji documents.
   * @cache
   */
  async getCustomEmojiStickers(id: string | string[]): Promise<Sticker[]> {
    return await this.#dispatch("getCustomEmojiStickers", id);
  }

  //
  // ========================= CHATS ========================= //
  //

  /**
   * Add a single user to a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat to add the user to.
   * @param userId The identifier of the user to add to the chat.
   * @returns An array of FailedInvitation that has at most a length of 1. If empty, it means that the user was added.
   */
  async addChatMember(chatId: ID, userId: ID, params?: AddChatMemberParams): Promise<FailedInvitation[]> {
    return await this.#dispatch("addChatMember", chatId, userId, params);
  }

  /**
   * Add multiple users at once to a channel or a supergroup.
   *
   * @method ch
   * @param chatId The identifier of the channel or supergroup to add the users to.
   * @param userIds The identifiers of the users to add to the channel or supergroup.
   * @returns An array of FailedInvitation that has at most a length that is the same as that of the parameter userIds. If empty, it means that all the provided users were added.
   */
  async addChatMembers(chatId: ID, userIds: ID[]): Promise<FailedInvitation[]> {
    return await this.#dispatch("addChatMembers", chatId, userIds);
  }

  /**
   * Approve a join request.
   *
   * @method ch
   * @param chatId The identifier of a chat with the join request.
   * @param userId The user who made the join request.
   */
  async approveJoinRequest(chatId: ID, userId: ID): Promise<void> {
    return await this.#dispatch("approveJoinRequest", chatId, userId);
  }

  /**
   * Approve all join requests. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat with the join requests.
   */
  async approveJoinRequests(chatId: ID, params?: ApproveJoinRequestsParams): Promise<void> {
    return await this.#dispatch("approveJoinRequests", chatId, params);
  }

  /**
   * Archive a single chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async archiveChat(chatId: ID): Promise<void> {
    return await this.#dispatch("archiveChat", chatId);
  }

  /**
   * Archive multiple chats. User-only.
   *
   * @method ch
   * @param chatIds The identifiers of the chats to archive.
   */
  async archiveChats(chatIds: ID[]): Promise<void> {
    return await this.#dispatch("archiveChats", chatIds);
  }

  /**
   * Ban a member from a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param memberId The identifier of the member.
   */
  async banChatMember(chatId: ID, memberId: ID, params?: BanChatMemberParams): Promise<void> {
    return await this.#dispatch("banChatMember", chatId, memberId, params);
  }

  /**
   * Boost a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat to boost.
   */
  async boostChat(chatId: ID, params?: BoostChatParams): Promise<void> {
    return await this.#dispatch("boostChat", chatId, params);
  }

  /**
   * Close a chat previously opened by openChat.
   *
   * @method ch
   * @param chatId The identifier of a chat to close.
   */
  async closeChat(chatId: ID): Promise<void> {
    return await this.#dispatch("closeChat", chatId);
  }

  /**
   * Close a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param topicId The identifier of the topic.
   */
  async closeTopic(chatId: ID, topicId: number): Promise<void> {
    return await this.#dispatch("closeTopic", chatId, topicId);
  }

  /**
   * Create a channel. User-only.
   *
   * @method ch
   * @param title The title of the channel.
   * @returns The created channel.
   */
  async createChannel(title: string, params?: CreateChannelParams): Promise<ChatPChannel> {
    return await this.#dispatch("createChannel", title, params);
  }

  /**
   * Create a group. User-only.
   *
   * @method ch
   * @param title The title of the group.
   * @returns The created group.
   */
  async createGroup(title: string, params?: CreateGroupParams): Promise<ChatPGroup> {
    return await this.#dispatch("createGroup", title, params);
  }

  /**
   * Create an invite link.
   *
   * @method ch
   * @param chatId The identifier of a chat to create the invite link for.
   * @returns The newly created invite link.
   */
  async createInviteLink(chatId: ID, params?: CreateInviteLinkParams): Promise<InviteLink> {
    return await this.#dispatch("createInviteLink", chatId, params);
  }

  /**
   * Create a supergroup. User-only.
   *
   * @method ch
   * @param title The title of the supergroup.
   * @returns The created supergroup.
   */
  async createSupergroup(title: string, params?: CreateSupergroupParams): Promise<ChatPSupergroup> {
    return await this.#dispatch("createSupergroup", title, params);
  }

  /**
   * Create a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param title The title of the topic.
   * @returns The created topic.
   */
  async createTopic(chatId: ID, title: string, params?: CreateTopicParams): Promise<Topic> {
    return await this.#dispatch("createTopic", chatId, title, params);
  }

  /**
   * Decline a join request.
   *
   * @method ch
   * @param chatId The identifier of a chat with the join request.
   * @param userId The user who made the join request.
   */
  async declineJoinRequest(chatId: ID, userId: ID): Promise<void> {
    return await this.#dispatch("declineJoinRequest", chatId, userId);
  }

  /**
   * Decline all join requests. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat with the join requests.
   */
  async declineJoinRequests(chatId: ID, params?: DeclineJoinRequestsParams): Promise<void> {
    return await this.#dispatch("declineJoinRequests", chatId, params);
  }

  /**
   * Delete a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async deleteChat(chatId: ID): Promise<void> {
    return await this.#dispatch("deleteChat", chatId);
  }

  /**
   * Delete a chat's photo.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async deleteChatPhoto(chatId: ID): Promise<void> {
    return await this.#dispatch("deleteChatPhoto", chatId);
  }

  /**
   * Delete a chat's sticker set.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a supergroup.
   */
  async deleteChatStickerSet(chatId: ID): Promise<void> {
    return await this.#dispatch("deleteChatStickerSet", chatId);
  }

  /**
   * Delete revoked invite links. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   * @param userId The user identifier of a chat admin.
   */
  async deleteRevokedInviteLinks(chatId: ID, userId: ID): Promise<void> {
    return await this.#dispatch("deleteRevokedInviteLinks", chatId, userId);
  }

  /**
   * Delete a forum topic.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   * @param topicId The identifier of the topic.
   */
  async deleteTopic(chatId: ID, topicId: number): Promise<void> {
    return await this.#dispatch("deleteTopic", chatId, topicId);
  }

  /**
   * Disable automatic anti-spam in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   */
  async disableAntispam(chatId: ID): Promise<void> {
    return await this.#dispatch("disableAntispam", chatId);
  }

  /**
   * Disable business bots in a private chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of the private chat to disable business bots in.
   */
  async disableBusinessBots(chatId: ID): Promise<void> {
    return await this.#dispatch("disableBusinessBots", chatId);
  }

  /**
   * Disable chat history for new members. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async disableChatHistoryForNewMembers(chatId: ID): Promise<void> {
    return await this.#dispatch("disableChatHistoryForNewMembers", chatId);
  }

  /**
   * Disable join requests in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a channel or a supergroup.
   */
  async disableJoinRequests(chatId: ID): Promise<void> {
    return await this.#dispatch("disableJoinRequests", chatId);
  }

  /**
   * Disable sharing in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async disableSharing(chatId: ID): Promise<void> {
    return await this.#dispatch("disableSharing", chatId);
  }

  /**
   * Disable post signatures in a channel. User-only.
   *
   * @method ch
   * @param chatId The identifier of the channel.
   */
  async disableSignatures(chatId: ID): Promise<void> {
    return await this.#dispatch("disableSignatures", chatId);
  }

  /**
   * Disable slow mode in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group to disable slow mode in.
   */
  async disableSlowMode(chatId: ID): Promise<void> {
    return await this.#dispatch("disableSlowMode", chatId);
  }

  /**
   * Disable topics in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   */
  async disableTopics(chatId: ID): Promise<void> {
    return await this.#dispatch("disableTopics", chatId);
  }

  /**
   * Edit a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param topicId The identifier of the topic.
   * @param title The new title of the topic.
   * @returns The new topic.
   */
  async editTopic(chatId: ID, topicId: number, title: string, params?: EditTopicParams): Promise<Topic> {
    return await this.#dispatch("editTopic", chatId, topicId, title, params);
  }

  /**
   * Enable automatic anti-spam in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   */
  async enableAntispam(chatId: ID): Promise<void> {
    return await this.#dispatch("enableAntispam", chatId);
  }

  /**
   * Enable business bots in a private chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of the private chat to enable business bots in.
   */
  async enableBusinessBots(chatId: ID): Promise<void> {
    return await this.#dispatch("enableBusinessBots", chatId);
  }

  /**
   * Enable chat history for new members. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async enableChatHistoryForNewMembers(chatId: ID): Promise<void> {
    return await this.#dispatch("enableChatHistoryForNewMembers", chatId);
  }

  /**
   * Enable join requests in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a channel or a supergroup.
   */
  async enableJoinRequests(chatId: ID): Promise<void> {
    return await this.#dispatch("enableJoinRequests", chatId);
  }

  /**
   * Enable sharing in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async enableSharing(chatId: ID): Promise<void> {
    return await this.#dispatch("enableSharing", chatId);
  }

  /**
   * Enable post signatures in a channel. User-only.
   *
   * @method ch
   * @param chatId The identifier of the channel.
   */
  async enableSignatures(chatId: ID, params?: EnableSignaturesParams): Promise<void> {
    return await this.#dispatch("enableSignatures", chatId, params);
  }

  /**
   * Enable topics in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   * @param isShownAsTabs Whether topics should be displayed as tabs.
   */
  async enableTopics(chatId: ID, isShownAsTabs: boolean): Promise<void> {
    return await this.#dispatch("enableTopics", chatId, isShownAsTabs);
  }

  /**
   * Get administered chats. User-only.
   *
   * @method ch
   * @returns A list of administered chats.
   */
  async getAdministeredChats(params?: GetAdministeredChatsParams): Promise<ChatP[]> {
    return await this.#dispatch("getAdministeredChats", params);
  }

  /**
   * Get a chat.
   *
   * @method ch
   * @cache
   */
  async getChat(chatId: ID): Promise<Chat> {
    return await this.#dispatch("getChat", chatId);
  }

  /**
   * Get the administrators of a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @returns The chat's administrators.
   */
  async getChatAdministrators(chatId: ID): Promise<ChatMember[]> {
    return await this.#dispatch("getChatAdministrators", chatId);
  }

  /**
   * Get information on a user's chat membership.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param userId The identifier of the user.
   */
  async getChatMember(chatId: ID, userId: ID): Promise<ChatMember> {
    return await this.#dispatch("getChatMember", chatId, userId);
  }

  /**
   * Get the members of a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async getChatMembers(chatId: ID, params?: GetChatMembersParams): Promise<ChatMember[]> {
    return await this.#dispatch("getChatMembers", chatId, params);
  }

  /**
   * Get a partial chat.
   *
   * @method ch
   * @cache
   */
  async getChatP(chatId: ID): Promise<ChatP> {
    return await this.#dispatch("getChatP", chatId);
  }

  /**
   * Get chats from a chat list. User-only.
   *
   * @method ch
   */
  async getChats(params?: GetChatsParams): Promise<ChatListItem[]> {
    return await this.#dispatch("getChats", params);
  }

  /**
   * Get the settings of a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async getChatSettings(chatId: ID): Promise<ChatSettings> {
    return await this.#dispatch("getChatSettings", chatId);
  }

  /**
   * Get common chats between a user and the current one. User-only.
   *
   * @method ch
   * @param userId The identifier of the user to get the common chats with them.
   */
  async getCommonChats(userId: ID, params?: GetCommonChatsParams): Promise<ChatP[]> {
    return await this.#dispatch("getCommonChats", userId, params);
  }

  /**
   * Get the invite links created for a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @returns The invite links created for the chat. The returned list might be a subset if more than `limit` links exist. The parameters `afterDate` and `afterInviteLink` can be used for pagination.
   */
  async getCreatedInviteLinks(chatId: ID, params?: GetCreatedInviteLinksParams): Promise<InviteLink[]> {
    return await this.#dispatch("getCreatedInviteLinks", chatId, params);
  }

  /**
   * Get discussion chat suggestions. User-only.
   *
   * @method ch
   */
  async getDiscussionChatSuggestions(): Promise<ChatP[]> {
    return await this.#dispatch("getDiscussionChatSuggestions");
  }

  /**
   * Get chat history. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async getHistory(chatId: ID, params?: GetHistoryParams): Promise<Message[]> {
    return await this.#dispatch("getHistory", chatId, params);
  }

  /**
   * Get inactive chats. User-only.
   *
   * @method ch
   * @returns A list of inactive chats the current user is a member of.
   */
  async getInactiveChats(): Promise<InactiveChat[]> {
    return await this.#dispatch("getInactiveChats");
  }

  /**
   * Get pending join requests in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat with the join requests.
   */
  async getJoinRequests(chatId: ID, params?: GetJoinRequestsParams): Promise<JoinRequest[]> {
    return await this.#dispatch("getJoinRequests", chatId, params);
  }

  /**
   * Get a chat's notification settings. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async getNotificationSettings(chatId: ID): Promise<NotificationSettings> {
    return await this.#dispatch("getNotificationSettings", chatId);
  }

  /**
   * Get the count of online members in a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @returns The count of online members in the chat.
   */
  async getOnlineCount(chatId: ID): Promise<number> {
    return await this.#dispatch("getOnlineCount", chatId);
  }

  /**
   * Get pinned chats from a chat list. User-only.
   *
   * @method ch
   * @param from The chat list to get the pinned chats from. Defaults to main.
   */
  async getPinnedChats(from?: "archived" | "main"): Promise<ChatListItem[]> {
    return await this.#dispatch("getPinnedChats", from);
  }

  /**
   * Get the recent actions of a channel or a supergroup. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async getRecentActions(chatId: ID, params?: GetRecentActionsParams): Promise<RecentActionsEntry[]> {
    return await this.#dispatch("getRecentActions", chatId, params);
  }

  /**
   * Get recommended channels. User-only.
   *
   * @method ch
   * @returns A list of recommended channels.
   */
  async getRecommendedChannels(): Promise<ChatPChannel[]> {
    return await this.#dispatch("getRecommendedChannels");
  }

  /**
   * Get similar bots. User-only.
   *
   * @method ch
   * @param chatId The identifier of a bot to get similar bots for.
   * @returns A list of similar bots.
   */
  async getSimilarBots(chatId: ID): Promise<ChatPPrivate[]> {
    return await this.#dispatch("getSimilarBots", chatId);
  }

  /**
   * Get similar channels. User-only.
   *
   * @method ch
   * @param chatId The identifier of a channel to get similar channels for.
   * @returns A list of similar channels.
   */
  async getSimilarChannels(chatId: ID): Promise<ChatPChannel[]> {
    return await this.#dispatch("getSimilarChannels", chatId);
  }

  /**
   * Get a topic of a forum chat by its identifier. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   * @param topicId The identifier of the topic.
   */
  async getTopic(chatId: ID, topicId: number): Promise<TopicListItem | null> {
    return await this.#dispatch("getTopic", chatId, topicId);
  }

  /**
   * Get the topics of a forum chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async getTopics(chatId: ID, params?: GetTopicsParams): Promise<TopicList> {
    return await this.#dispatch("getTopics", chatId, params);
  }

  /**
   * Get topics of a forum chat by their identifiers. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   * @param topicIds The identifiers of the topics.
   */
  async getTopicsById(chatId: ID, topicIds: number[]): Promise<TopicList> {
    return await this.#dispatch("getTopicsById", chatId, topicIds);
  }

  /**
   * Hide the general forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async hideGeneralTopic(chatId: ID): Promise<void> {
    return await this.#dispatch("hideGeneralTopic", chatId);
  }

  /**
   * Hide the member list of a group to non-admins. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   */
  async hideMemberList(chatId: ID): Promise<void> {
    return await this.#dispatch("hideMemberList", chatId);
  }

  /**
   * Invite multiple users to a bot. User-only.
   *
   * @method ch
   * @param botId The identifier of the bot.
   * @param userIds The identifiers of the users to invite.
   */
  async inviteUsersToBot(botId: ID, userIds: ID[]): Promise<void> {
    return await this.#dispatch("inviteUsersToBot", botId, userIds);
  }

  /**
   * Invite a single user to a bot. User-only.
   *
   * @method ch
   * @param botId The identifier of the bot.
   * @param userId The identifier of the user to invite.
   */
  async inviteUserToBot(botId: ID, userId: ID): Promise<void> {
    return await this.#dispatch("inviteUserToBot", botId, userId);
  }

  /**
   * Join a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async joinChat(chatId: ID): Promise<ChatJoinResult> {
    return await this.#dispatch("joinChat", chatId);
  }

  /**
   * Join a chat using an invite link. User-only.
   *
   * @method ch
   * @param inviteLink The chat's invite link.
   */
  async joinChatByInviteLink(inviteLink: string): Promise<ChatJoinResult> {
    return await this.#dispatch("joinChatByInviteLink", inviteLink);
  }

  /**
   * Kick a member from a chat. Same as a banChatMember call followed by unbanChatMember.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a supergroup.
   * @param memberId The identifier of the member.
   */
  async kickChatMember(chatId: ID, memberId: ID): Promise<void> {
    return await this.#dispatch("kickChatMember", chatId, memberId);
  }

  /**
   * Leave a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async leaveChat(chatId: ID): Promise<void> {
    return await this.#dispatch("leaveChat", chatId);
  }

  /**
   * Mark all mentions in a chat as read. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async markAllMentionsAsRead(chatId: ID, params?: MarkAllMentionsAsReadParams): Promise<void> {
    return await this.#dispatch("markAllMentionsAsRead", chatId, params);
  }

  /**
   * Mark all reactions in a chat as read. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async markAllReactionsAsRead(chatId: ID, params?: MarkAllReactionsAsReadParams): Promise<void> {
    return await this.#dispatch("markAllReactionsAsRead", chatId, params);
  }

  /**
   * Mark a chat as read. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async markChatAsRead(chatId: ID): Promise<void> {
    return await this.#dispatch("markChatAsRead", chatId);
  }

  /**
   * Mark a chat as unread. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async markChatAsUnread(chatId: ID): Promise<void> {
    return await this.#dispatch("markChatAsUnread", chatId);
  }

  /**
   * Open a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat to open.
   */
  async openChat(chatId: ID, params?: OpenChatParams): Promise<void> {
    return await this.#dispatch("openChat", chatId, params);
  }

  /**
   * Pin a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param topicId The identifier of the topic.
   */
  async pinTopic(chatId: ID, topicId: number): Promise<void> {
    return await this.#dispatch("pinTopic", chatId, topicId);
  }

  /**
   * Promote a chat member.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param userId The identifier of the user to promote.
   */
  async promoteChatMember(chatId: ID, userId: ID, params?: PromoteChatMemberParams): Promise<void> {
    return await this.#dispatch("promoteChatMember", chatId, userId, params);
  }

  /**
   * Reopen a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param topicId The identifier of the topic.
   */
  async reopenTopic(chatId: ID, topicId: number): Promise<void> {
    return await this.#dispatch("reopenTopic", chatId, topicId);
  }

  /**
   * Report a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat to report.
   * @param reason The reason for the report.
   */
  async reportChat(chatId: ID, reason: ReportReason, params?: ReportChatParams): Promise<void> {
    return await this.#dispatch("reportChat", chatId, reason, params);
  }

  /**
   * Resolve an invite link. User-only.
   *
   * @method ch
   * @param inviteLink The invite link to resolve.
   */
  async resolveInviteLink(inviteLink: string): Promise<ChatP | ResolvedInviteLink> {
    return await this.#dispatch("resolveInviteLink", inviteLink);
  }

  /**
   * Set a chat's available reactions. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param availableReactions The new available reactions.
   */
  async setAvailableReactions(chatId: ID, availableReactions: AvailableReactions): Promise<void> {
    return await this.#dispatch("setAvailableReactions", chatId, availableReactions);
  }

  /**
   * Set the number of boosts required to circumvent a chat's default restrictions. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param boosts The number of boosts required to circumvent its restrictions.
   */
  async setBoostsRequiredToCircumventRestrictions(chatId: ID, boosts: number): Promise<void> {
    return await this.#dispatch("setBoostsRequiredToCircumventRestrictions", chatId, boosts);
  }

  /**
   * Change the description of a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param description The new description.
   */
  async setChatDescription(chatId: ID, description: string): Promise<void> {
    return await this.#dispatch("setChatDescription", chatId, description);
  }

  /**
   * Set the rights of a chat member.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a supergroup.
   * @param memberId The identifier of the member.
   */
  async setChatMemberRights(chatId: ID, memberId: ID, params?: SetChatMemberRightsParams): Promise<void> {
    return await this.#dispatch("setChatMemberRights", chatId, memberId, params);
  }

  /**
   * Change the tag of a chat member.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param userId The identifier of the user that is a member of the chat.
   */
  async setChatMemberTag(chatId: ID, userId: ID, params?: SetChatMemberTagParams): Promise<void> {
    return await this.#dispatch("setChatMemberTag", chatId, userId, params);
  }

  /**
   * Set a chat's photo.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param photo A photo to set as the chat's photo.
   */
  async setChatPhoto(chatId: ID, photo: FileSource, params?: SetChatPhotoParams): Promise<void> {
    return await this.#dispatch("setChatPhoto", chatId, photo, params);
  }

  /**
   * Set a chat's sticker set.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a supergroup.
   * @param setName The name of the set.
   */
  async setChatStickerSet(chatId: ID, setName: string): Promise<void> {
    return await this.#dispatch("setChatStickerSet", chatId, setName);
  }

  /**
   * Change the title of a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param title The new title.
   */
  async setChatTitle(chatId: ID, title: string): Promise<void> {
    return await this.#dispatch("setChatTitle", chatId, title);
  }

  /**
   * Set the default send as chat of a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param sendAs The new default send as chat.
   */
  async setDefaultSendAs(chatId: ID, sendAs: ID): Promise<void> {
    return await this.#dispatch("setDefaultSendAs", chatId, sendAs);
  }

  /**
   * Set a channel's discussion chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a channel.
   * @param discussionChatId The identifier of a chat to use as discussion for the channel.
   */
  async setDiscussionChat(chatId: ID, discussionChatId: ID): Promise<void> {
    return await this.#dispatch("setDiscussionChat", chatId, discussionChatId);
  }

  /**
   * Set the time to live of the messages of a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param messageTtl The time to live of the messages in seconds.
   */
  async setMessageTtl(chatId: ID, messageTtl: number): Promise<void> {
    return await this.#dispatch("setMessageTtl", chatId, messageTtl);
  }

  /**
   * Set a chat's notification settings. User-only.
   *
   * @method ch
   * @param chatId The identifier of the chat.
   */
  async setNotificationSettings(chatId: ID, params?: SetNotificationSettingsParams): Promise<void> {
    return await this.#dispatch("setNotificationSettings", chatId, params);
  }

  /**
   * Change slow mode in a group. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group to change slow mode in.
   * @param duration New slow mode duration.
   */
  async setSlowMode(chatId: ID, duration: SlowModeDuration): Promise<void> {
    return await this.#dispatch("setSlowMode", chatId, duration);
  }

  /**
   * Show the general forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async showGeneralTopic(chatId: ID): Promise<void> {
    return await this.#dispatch("showGeneralTopic", chatId);
  }

  /**
   * Show the member list of a group to non-admins. User-only.
   *
   * @method ch
   * @param chatId The identifier of the group.
   */
  async showMemberList(chatId: ID): Promise<void> {
    return await this.#dispatch("showMemberList", chatId);
  }

  /**
   * Transfer the ownership of a chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param userId The identifier of the new owner.
   * @param password The password of the current account.
   */
  async transferChatOwnership(chatId: ID, userId: ID, password: string): Promise<void> {
    return await this.#dispatch("transferChatOwnership", chatId, userId, password);
  }

  /**
   * Unarchive a single chat. User-only.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   */
  async unarchiveChat(chatId: ID): Promise<void> {
    return await this.#dispatch("unarchiveChat", chatId);
  }

  /**
   * Unarchive multiple chats. User-only.
   *
   * @method ch
   * @param chatIds The identifiers of the chats to unarchive.
   */
  async unarchiveChats(chatIds: ID[]): Promise<void> {
    return await this.#dispatch("unarchiveChats", chatIds);
  }

  /**
   * Unban a member from a chat.
   *
   * @method ch
   * @param chatId The identifier of a chat. Must be a supergroup.
   * @param memberId The identifier of the member.
   */
  async unbanChatMember(chatId: ID, memberId: ID): Promise<void> {
    return await this.#dispatch("unbanChatMember", chatId, memberId);
  }

  /**
   * Unpin a forum topic.
   *
   * @method ch
   * @param chatId The identifier of a chat.
   * @param topicId The identifier of the topic.
   */
  async unpinTopic(chatId: ID, topicId: number): Promise<void> {
    return await this.#dispatch("unpinTopic", chatId, topicId);
  }

  //
  // ========================= CALLBACK QUERIES ========================= //
  //

  /**
   * Answer a callback query. Bot-only.
   *
   * @method cq
   * @param id ID of the callback query to answer.
   */
  async answerCallbackQuery(id: string, params?: AnswerCallbackQueryParams): Promise<void> {
    return await this.#dispatch("answerCallbackQuery", id, params);
  }

  /**
   * Send a callback query. User-only.
   *
   * @method cq
   * @param chatId The identifier of the chat to send the callback query in.
   * @param messageId The identifier of the message that includes a button responsible for the callback query question.
   * @param question The callback query's question.
   * @returns The bot's answer to the callback query.
   * @cache
   */
  async sendCallbackQuery(chatId: ID, messageId: number, question: CallbackQueryQuestion): Promise<CallbackQueryAnswer> {
    return await this.#dispatch("sendCallbackQuery", chatId, messageId, question);
  }

  //
  // ========================= INLINE QUERIES ========================= //
  //

  /**
   * Answer an inline query. Bot-only.
   *
   * @method iq
   * @param id The identifier of the inline query to answer.
   * @param results The results to answer with.
   */
  async answerInlineQuery(id: string, results: InlineQueryResult[], params?: AnswerInlineQueryParams): Promise<void> {
    return await this.#dispatch("answerInlineQuery", id, results, params);
  }

  /**
   * Send an inline query. User-only.
   *
   * @method iq
   * @param botId The identifier of a bot to send the inline query to.
   * @param chatId The identifier of the chat from which the inline query is sent.
   * @returns The bot's answer to the inline query.
   * @cache
   */
  async sendInlineQuery(botId: ID, chatId: ID, params?: SendInlineQueryParams): Promise<InlineQueryAnswer> {
    return await this.#dispatch("sendInlineQuery", botId, chatId, params);
  }

  //
  // ========================= BOTS ========================= //
  //

  /**
   * Delete the bot's commands in the given scope and/or language. Bot-only.
   *
   * @method bo
   */
  async deleteMyCommands(params?: DeleteMyCommandsParams): Promise<void> {
    return await this.#dispatch("deleteMyCommands", params);
  }

  /**
   * Get the bot's commands in the given scope and/or language. Bot-only.
   *
   * @method bo
   * @returns The current bot's commands in the specified language.
   */
  async getMyCommands(params?: GetMyCommandsParams): Promise<BotCommand[]> {
    return await this.#dispatch("getMyCommands", params);
  }

  /**
   * Get the bot's description in the given language. Bot-only.
   *
   * @method bo
   * @returns The current bot's description in the specified language.
   */
  async getMyDescription(params?: GetMyDescriptionParams): Promise<string> {
    return await this.#dispatch("getMyDescription", params);
  }

  /**
   * Get the bot's name in the given language. Bot-only.
   *
   * @method bo
   * @returns The current bot's name in the specified language.
   */
  async getMyName(params?: GetMyNameParams): Promise<string> {
    return await this.#dispatch("getMyName", params);
  }

  /**
   * Get the bot's short description in the given language. Bot-only.
   *
   * @method bo
   * @returns The current bot's short description in the specified language.
   */
  async getMyShortDescription(params?: GetMyShortDescriptionParams): Promise<string> {
    return await this.#dispatch("getMyShortDescription", params);
  }

  /**
   * Set the bot's commands in the given scope and/or language. Bot-only.
   *
   * @method bo
   * @param commands The commands to set.
   */
  async setMyCommands(commands: BotCommand[], params?: SetMyCommandsParams): Promise<void> {
    return await this.#dispatch("setMyCommands", commands, params);
  }

  /**
   * Set the bot's description in the given language. Bot-only.
   *
   * @method bo
   */
  async setMyDescription(params?: SetMyDescriptionParams): Promise<void> {
    return await this.#dispatch("setMyDescription", params);
  }

  /**
   * Set the bot's name in the given language. Bot-only.
   *
   * @method bo
   */
  async setMyName(params?: SetMyNameParams): Promise<void> {
    return await this.#dispatch("setMyName", params);
  }

  /**
   * Set the bot's settings. Bot-only.
   *
   * @method bo
   */
  async setMySettings(settings: BotSettings): Promise<void> {
    return await this.#dispatch("setMySettings", settings);
  }

  /**
   * Set the bot's short description in the given language. Bot-only.
   *
   * @method bo
   */
  async setMyShortDescription(params?: SetMyShortDescriptionParams): Promise<void> {
    return await this.#dispatch("setMyShortDescription", params);
  }

  //
  // ========================= REACTIONS ========================= //
  //

  /**
   * Make a reaction to a message.
   *
   * @method re
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message to add the reaction to.
   * @param reaction The reaction to add.
   */
  async addReaction(chatId: ID, messageId: number, reaction: Reaction, params?: AddReactionParams): Promise<void> {
    return await this.#dispatch("addReaction", chatId, messageId, reaction, params);
  }

  /**
   * Clear recent reactions. User-only.
   *
   * @method re
   */
  async clearRecentReactions(): Promise<void> {
    return await this.#dispatch("clearRecentReactions");
  }

  /**
   * Undo a reaction made to a message.
   *
   * @method re
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message which the reaction was made to.
   * @param reaction The reaction to remove.
   */
  async removeReaction(chatId: ID, messageId: number, reaction: Reaction): Promise<void> {
    return await this.#dispatch("removeReaction", chatId, messageId, reaction);
  }

  /**
   * Undo a reaction by another user.
   *
   * @method re
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message which the reaction was made to.
   * @param userId The identifier of the user who made the reaction.
   */
  async removeUserReaction(chatId: ID, messageId: number, userId: ID): Promise<void> {
    return await this.#dispatch("removeUserReaction", chatId, messageId, userId);
  }

  /**
   * Undo recent reactions to messages made by another user.
   *
   * @method re
   * @param chatId The identifier of the chat which the messages belong to.
   * @param userId The identifier of the user who made the reactions.
   */
  async removeUserReactions(chatId: ID, userId: ID): Promise<void> {
    return await this.#dispatch("removeUserReactions", chatId, userId);
  }

  /**
   * Change reactions made to a message.
   *
   * @method re
   * @param chatId The identifier of the chat which the message belongs to.
   * @param messageId The identifier of the message to add the reaction to.
   * @param reactions The new reactions.
   */
  async setReactions(chatId: ID, messageId: number, reactions: Reaction[], params?: SetReactionsParams): Promise<void> {
    return await this.#dispatch("setReactions", chatId, messageId, reactions, params);
  }

  //
  // ========================= STORIES ========================= //
  //

  /**
   * Add multiple stories to highlights. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyIds The identifiers of the stories to add to highlights.
   */
  async addStoriesToHighlights(chatId: ID, storyIds: number[]): Promise<void> {
    return await this.#dispatch("addStoriesToHighlights", chatId, storyIds);
  }

  /**
   * Add a single story to highlights. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyId The identifier of the story to add to highlights.
   */
  async addStoryToHighlights(chatId: ID, storyId: number): Promise<void> {
    return await this.#dispatch("addStoryToHighlights", chatId, storyId);
  }

  /**
   * Create a story. User-only.
   *
   * @method st
   * @param content The content of the story.
   * @returns The created story.
   */
  async createStory(chatId: ID, content: InputStoryContent, params?: CreateStoryParams): Promise<Story> {
    return await this.#dispatch("createStory", chatId, content, params);
  }

  /**
   * Delete multiple stories. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyIds The identifiers of the stories to delete.
   */
  async deleteStories(chatId: ID, storyIds: number[]): Promise<void> {
    return await this.#dispatch("deleteStories", chatId, storyIds);
  }

  /**
   * Delete a single story. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyId The identifier of the story to delete.
   */
  async deleteStory(chatId: ID, storyId: number): Promise<void> {
    return await this.#dispatch("deleteStory", chatId, storyId);
  }

  /**
   * Edit a story. User-only.
   *
   * @method st
   * @param chatId The identifier of the chat including the story.
   * @param storyId The identifier of the story to edit.
   * @returns The edited story.
   */
  async editStory(chatId: ID, storyId: number, params?: EditStoryParams): Promise<Story> {
    return await this.#dispatch("editStory", chatId, storyId, params);
  }

  /**
   * Retrieve multiple stories. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyIds The identifiers of the stories to retrieve.
   * @returns The retrieved stories.
   */
  async getStories(chatId: ID, storyIds: number[]): Promise<Story[]> {
    return await this.#dispatch("getStories", chatId, storyIds);
  }

  /**
   * Retrieve a single story. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyId The identifier of the story to retrieve.
   * @returns The retrieved story.
   */
  async getStory(chatId: ID, storyId: number): Promise<Story | null> {
    return await this.#dispatch("getStory", chatId, storyId);
  }

  /**
   * Hide stories from a chat. User-only.
   *
   * @method st
   * @param chatId The identifier of the chat.
   */
  async hideStories(chatId: ID): Promise<void> {
    return await this.#dispatch("hideStories", chatId);
  }

  /**
   * Remove multiple stories from highlights. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyIds The identifiers of the stories to remove from highlights.
   */
  async removeStoriesFromHighlights(chatId: ID, storyIds: number[]): Promise<void> {
    return await this.#dispatch("removeStoriesFromHighlights", chatId, storyIds);
  }

  /**
   * Remove a single story from highlights. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat.
   * @param storyId The identifier of the story to remove from highlights.
   */
  async removeStoryFromHighlights(chatId: ID, storyId: number): Promise<void> {
    return await this.#dispatch("removeStoryFromHighlights", chatId, storyId);
  }

  /**
   * Report multiple stories. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat that posted the stories.
   * @param storyIds The identifiers of the stories to report.
   */
  async reportStories(chatId: ID, storyIds: number[], params?: ReportStoryParams): Promise<ReportResult> {
    return await this.#dispatch("reportStories", chatId, storyIds, params);
  }

  /**
   * Report a single story. User-only.
   *
   * @method st
   * @param chatId The identifier of a chat that posted the story.
   * @param storyId The identifier of the story to report.
   */
  async reportStory(chatId: ID, storyId: number, params?: ReportStoryParams): Promise<ReportResult> {
    return await this.#dispatch("reportStory", chatId, storyId, params);
  }

  /**
   * Show stories from a chat. User-only.
   *
   * @method st
   * @param chatId The identifier of the chat.
   */
  async showStories(chatId: ID): Promise<void> {
    return await this.#dispatch("showStories", chatId);
  }

  //
  // ========================= STORY ALBUMS ========================= //
  //

  /**
   * Add multiple stories to an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of an album.
   * @param storyIds The identifiers of the stories to add.
   */
  async addStoriesToAlbum(chatId: ID, albumId: number, storyIds: number[]): Promise<StoryAlbum> {
    return await this.#dispatch("addStoriesToAlbum", chatId, albumId, storyIds);
  }

  /**
   * Add a single story to an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of an album.
   * @param storyId The identifier of the story to add.
   */
  async addStoryToAlbum(chatId: ID, albumId: number, storyId: number): Promise<StoryAlbum> {
    return await this.#dispatch("addStoryToAlbum", chatId, albumId, storyId);
  }

  /**
   * Create a story album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat to create the album in.
   * @param name The name of the album.
   * @param storyIds The initial stories inside the album.
   */
  async createStoryAlbum(chatId: ID, name: string, storyIds: number[]): Promise<StoryAlbum> {
    return await this.#dispatch("createStoryAlbum", chatId, name, storyIds);
  }

  /**
   * Delete a story album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of the album to delete.
   */
  async deleteStoryAlbum(chatId: ID, albumId: number): Promise<void> {
    return await this.#dispatch("deleteStoryAlbum", chatId, albumId);
  }

  /**
   * Get stories inside an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including albums.
   * @param albumId The identifier of an album.
   */
  async getStoriesInAlbum(chatId: ID, albumId: number, params?: GetStoriesInAlbumParams): Promise<AlbumStoryList> {
    return await this.#dispatch("getStoriesInAlbum", chatId, albumId, params);
  }

  /**
   * Get story albums in a chat. User-only.
   *
   * @method sa
   * @param chatId The identifier of a chat including albums.
   */
  async getStoryAlbums(chatId: ID): Promise<StoryAlbum[]> {
    return await this.#dispatch("getStoryAlbums", chatId);
  }

  /**
   * Remove multiple stories from an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of an album.
   * @param storyIds The identifiers of the stories to remove.
   */
  async removeStoriesFromAlbum(chatId: ID, albumId: number, storyIds: number[]): Promise<StoryAlbum> {
    return await this.#dispatch("removeStoriesFromAlbum", chatId, albumId, storyIds);
  }

  /**
   * Remove a single story from an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of an album.
   * @param storyId The identifier of the story to remove.
   */
  async removeStoryFromAlbum(chatId: ID, albumId: number, storyId: number): Promise<StoryAlbum> {
    return await this.#dispatch("removeStoryFromAlbum", chatId, albumId, storyId);
  }

  /**
   * Reorder stories in an album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of an album.
   * @param storyIds The new order of stories.
   */
  async reorderStoriesInAlbum(chatId: ID, albumId: number, storyIds: number[]): Promise<StoryAlbum> {
    return await this.#dispatch("reorderStoriesInAlbum", chatId, albumId, storyIds);
  }

  /**
   * Reorder story albums. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the albums.
   * @param albumIds The new order of the albums.
   */
  async reorderStoryAlbums(chatId: ID, albumIds: number[]): Promise<void> {
    return await this.#dispatch("reorderStoryAlbums", chatId, albumIds);
  }

  /**
   * Set the name of a story album. User-only.
   *
   * @method sa
   * @param chatId The identifier of the chat including the album.
   * @param albumId The identifier of the album to rename.
   * @param name The new name of the album.
   */
  async setStoryAlbumName(chatId: ID, albumId: number, name: string): Promise<StoryAlbum> {
    return await this.#dispatch("setStoryAlbumName", chatId, albumId, name);
  }

  //
  // ========================= NETWORK STATISTICS ========================= //
  //

  /**
   * Get network statistics. This might not always be available.
   *
   * @method ns
   */
  async getNetworkStatistics(): Promise<NetworkStatistics> {
    return await this.#dispatch("getNetworkStatistics");
  }

  //
  // ========================= VIDEO CHATS ========================= //
  //

  /**
   * Download a live stream segment. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   * @param channelId Stream channel ID.
   * @param scale Stream channel scale.
   * @param timestamp Millisecond timestamp of the chunk to download.
   */
  async downloadLiveStreamSegment(id: string, channelId: number, scale: number, timestamp: number, params?: DownloadLiveStreamSegmentParams): Promise<Uint8Array> {
    return await this.#dispatch("downloadLiveStreamSegment", id, channelId, scale, timestamp, params);
  }

  /**
   * Get live stream channels. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   */
  async getLiveStreamChannels(id: string): Promise<LiveStreamChannel[]> {
    return await this.#dispatch("getLiveStreamChannels", id);
  }

  /**
   * Get a video chat. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   * @cache
   */
  async getVideoChat(id: string): Promise<VideoChat> {
    return await this.#dispatch("getVideoChat", id);
  }

  /**
   * Join a live stream. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   */
  async joinLiveStream(id: string): Promise<void> {
    return await this.#dispatch("joinLiveStream", id);
  }

  /**
   * Join a video chat. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   * @param params_ WebRTC connection parameters.
   * @returns Parameters to be passed to the used WebRTC library.
   */
  async joinVideoChat(id: string, params_: string, params?: JoinVideoChatParams): Promise<string> {
    return await this.#dispatch("joinVideoChat", id, params_, params);
  }

  /**
   * Leave a video chat. User-only.
   *
   * @method vc
   * @param id The identifier of a video chat retrieved from getChat, startVideoChat, or scheduleVideoChat.
   */
  async leaveVideoChat(id: string): Promise<void> {
    return await this.#dispatch("leaveVideoChat", id);
  }

  /**
   * Schedule a video chat. User-only.
   *
   * @method vc
   * @param chatId The identifier of a chat to schedule the video chat in.
   * @param startAt A point in time in the future when the video chat will be started.
   * @returns The scheduled video chat.
   */
  async scheduleVideoChat(chatId: ID, startAt: number, params?: ScheduleVideoChatParams): Promise<VideoChatScheduled> {
    return await this.#dispatch("scheduleVideoChat", chatId, startAt, params);
  }

  /**
   * Start a video chat. User-only.
   *
   * @method vc
   * @param chatId The identifier of a chat to start the video chat in.
   * @returns The started video chat.
   */
  async startVideoChat(chatId: ID, params?: StartVideoChatParams): Promise<VideoChatActive> {
    return await this.#dispatch("startVideoChat", chatId, params);
  }

  //
  // ========================= PAYMENTS ========================= //
  //

  /**
   * Answer a pre-checkout query. Bot-only.
   *
   * @method pa
   * @param preCheckoutQueryId The identifier of the pre-checkout query.
   * @param ok Whether the checkout is going to be processed.
   */
  async answerPreCheckoutQuery(preCheckoutQueryId: string, ok: boolean, params?: AnswerPreCheckoutQueryParams): Promise<void> {
    return await this.#dispatch("answerPreCheckoutQuery", preCheckoutQueryId, ok, params);
  }

  /**
   * Get the star balance of a chat.
   *
   * @method pa
   * @param chatId The identifier of the chat to get the star balance for.
   */
  async getStarBalance(chatId: ID): Promise<StarAmount> {
    return await this.#dispatch("getStarBalance", chatId);
  }

  /**
   * Get star transactions.
   *
   * @method pa
   * @param chatId The identifier of the chat to get star transactions for.
   */
  async getStarTransactions(chatId: ID, params?: GetStarTransactionsParams): Promise<StarTransactionList> {
    return await this.#dispatch("getStarTransactions", chatId, params);
  }

  /**
   * Get the TON balance of a chat.
   *
   * @method pa
   * @param chatId The identifier of the chat to get the TON balance for.
   */
  async getTonBalance(chatId: ID): Promise<number> {
    return await this.#dispatch("getTonBalance", chatId);
  }

  /**
   * Get TON transactions.
   *
   * @method pa
   * @param chatId The identifier of the chat to get TON transactions for.
   */
  async getTonTransactions(chatId: ID, params?: GetTonTransactionsParams): Promise<TonTransactionList> {
    return await this.#dispatch("getTonTransactions", chatId, params);
  }

  /**
   * Refund a star payment. Bot-only.
   *
   * @method pa
   * @param userId The identifier of the user that was charged.
   * @param telegramPaymentChargeId The identifier of the charge.
   */
  async refundStarPayment(userId: ID, telegramPaymentChargeId: string): Promise<void> {
    return await this.#dispatch("refundStarPayment", userId, telegramPaymentChargeId);
  }

  //
  // ========================= CONTACTS ========================= //
  //

  /**
   * Add a contact. User-only.
   *
   * @method co
   * @param userId The identifier of the user to add as contact.
   * @param firstName The contact's first name.
   */
  async addContact(userId: ID, firstName: string, params?: AddContactParams): Promise<void> {
    await this.#dispatch("addContact", userId, firstName, params);
  }

  /**
   * Delete a single contact. User-only.
   *
   * @method co
   * @param userId The identifier of the contact to delete.
   */
  async deleteContact(userId: ID): Promise<void> {
    return await this.#dispatch("deleteContact", userId);
  }

  /**
   * Delete multiple contacts. User-only.
   *
   * @method co
   * @param userIds The identifiers of contacts to delete.
   */
  async deleteContacts(userIds: ID[]): Promise<void> {
    return await this.#dispatch("deleteContacts", userIds);
  }

  /**
   * Get contacts. User-only.
   *
   * @method co
   */
  async getContacts(): Promise<User[]> {
    return await this.#dispatch("getContacts");
  }

  /**
   * Set a contact note. User-only.
   *
   * @method co
   * @param userId The identifier of the user to update the note for.
   */
  async setContactNote(userId: ID, params?: SetContactNoteParams) {
    await this.#dispatch("setContactNote", userId, params);
  }

  //
  // ========================= TRANSLATIONS ========================= //
  //

  /**
   * Get translations. User-only.
   *
   * @method ta
   * @cache
   */
  async getTranslations(params?: GetTranslationsParams): Promise<Translation[]> {
    return await this.#dispatch("getTranslations", params);
  }

  //
  // ========================= GIFTS ========================= //
  //

  /**
   * Craft gifts.
   *
   * @method gf
   * @param gifts The gifts to craft.
   */
  async craftGifts(gifts: InputGift[]): Promise<void> {
    return await this.#dispatch("craftGifts", gifts);
  }

  /**
   * Delete a gift. User-only.
   *
   * @method gf
   * @param gift The gift to delete.
   */
  async deleteGift(gift: InputGift): Promise<void> {
    return await this.#dispatch("deleteGift", gift);
  }

  /**
   * Get gifts claimed by a user or a channel.
   *
   * @method gf
   * @param chatId The identifier of a user or a channel to get gifts for.
   */
  async getClaimedGifts(chatId: ID, params?: GetClaimedGiftsParams): Promise<ClaimedGifts> {
    return await this.#dispatch("getClaimedGifts", chatId, params);
  }

  /**
   * Get a gift using its slug. User-only.
   *
   * @method gf
   * @param slug The slug of a gift.
   */
  async getGift(slug: string): Promise<Gift> {
    return await this.#dispatch("getGift", slug);
  }

  /**
   * Get available gifts.
   *
   * @method gf
   */
  async getGifts(): Promise<Gift[]> {
    return await this.#dispatch("getGifts");
  }

  /**
   * Gift a Telegram Premium subscription. Bot-only.
   *
   * @method gf
   * @param userId The identifier of a user to gift the Telegram Premium subscription to.
   * @param duration The duration of the subscription.
   */
  async giftPremiumSubscription(userId: ID, duration: PremiumSubscriptionDuration, params?: GiftPremiumSubscriptionParams): Promise<void> {
    return await this.#dispatch("giftPremiumSubscription", userId, duration, params);
  }

  /**
   * Sell a gift.
   *
   * @method gf
   * @param gift The gift to sell.
   */
  async sellGift(gift: InputGift): Promise<void> {
    return await this.#dispatch("sellGift", gift);
  }

  /**
   * Send a gift.
   *
   * @method gf
   * @param chatId The identifier of a user or a channel to send the gift to.
   * @param giftId The identifier of the gift to send.
   */
  async sendGift(chatId: ID, giftId: string, params?: SendGiftParams): Promise<void> {
    return await this.#dispatch("sendGift", chatId, giftId, params);
  }

  /**
   * Transfer a gift.
   *
   * @method gf
   * @param chatId The identifier of a chat to transfer the gift to.
   * @param gift The gift to transfer.
   */
  async transferGift(chatId: ID, gift: InputGift, params?: TransferGiftParams): Promise<void> {
    return await this.#dispatch("transferGift", chatId, gift, params);
  }

  //
  // ========================= GIFT COLLECTIONS ========================= //
  //

  /**
   * Add gifts to a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collection.
   * @param collectionId The identifier of a gift collection.
   * @param gifts The gifts to add to the collection.
   */
  async addGiftsToCollection(chatId: ID, collectionId: number, gifts: InputGift[]): Promise<GiftCollection> {
    return await this.#dispatch("addGiftsToCollection", chatId, collectionId, gifts);
  }

  /**
   * Create a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of a chat to create the gift collection in.
   * @param name The name of the collection.
   * @param gifts The collection's initial gifts.
   */
  async createGiftCollection(chatId: ID, name: string, gifts: InputGift[]): Promise<GiftCollection> {
    return await this.#dispatch("createGiftCollection", chatId, name, gifts);
  }

  /**
   * Delete a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collection.
   * @param collectionId The identifier of a gift collection.
   */
  async deleteGiftCollection(chatId: ID, collectionId: number): Promise<void> {
    return await this.#dispatch("deleteGiftCollection", chatId, collectionId);
  }

  /**
   * Get gift collections of a chat. User-only.
   *
   * @method gc
   * @param chatId The identifier of a chat to get gift collections for.
   */
  async getGiftCollections(chatId: ID): Promise<GiftCollection[]> {
    return await this.#dispatch("getGiftCollections", chatId);
  }

  /**
   * Remove gifts from a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collection.
   * @param collectionId The identifier of a gift collection.
   * @param gifts The gifts to remove from the collection.
   */
  async removeGiftsFromCollection(chatId: ID, collectionId: number, gifts: InputGift[]): Promise<GiftCollection> {
    return await this.#dispatch("removeGiftsFromCollection", chatId, collectionId, gifts);
  }

  /**
   * Reorder gift collections. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collections.
   * @param collectionIds The identifiers of the gift collections.
   */
  async reorderGiftCollections(chatId: ID, collectionIds: number[]): Promise<void> {
    return await this.#dispatch("reorderGiftCollections", chatId, collectionIds);
  }

  /**
   * Reorder gifts in a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collection.
   * @param collectionId The identifier of a gift collection.
   * @param gifts The new order of gifts.
   */
  async reorderGiftsInCollection(chatId: ID, collectionId: number, gifts: InputGift[]): Promise<GiftCollection> {
    return await this.#dispatch("reorderGiftsInCollection", chatId, collectionId, gifts);
  }

  /**
   * Set the name of a gift collection. User-only.
   *
   * @method gc
   * @param chatId The identifier of the chat that includes the gift collection.
   * @param collectionId The identifier of a gift collection.
   * @param name The gift collection's new name.
   */
  async setGiftCollectionName(chatId: ID, collectionId: number, name: string): Promise<GiftCollection> {
    return await this.#dispatch("setGiftCollectionName", chatId, collectionId, name);
  }

  //
  // ========================= TAKEOUTS ========================= //
  //

  /**
   * End a takeout session. User-only.
   *
   * @method to
   * @param takeoutId The identifier of a takeout session.
   */
  async endTakeoutSession(takeoutId: string, params?: EndTakeoutSessionParams): Promise<void> {
    return await this.#dispatch("endTakeoutSession", takeoutId, params);
  }

  /**
   * Get left channels. User-only.
   *
   * @method to
   * @param takeoutId The identifier of a takeout session.
   */
  async getLeftChannels(takeoutId: string, params?: GetLeftChannelsParams): Promise<LeftChannelList> {
    return await this.#dispatch("getLeftChannels", takeoutId, params);
  }

  /**
   * Start a takeout session. User-only.
   *
   * @method to
   * @returns The identifier of the takeout session.
   */
  async startTakeoutSession(params?: StartTakeoutSessionParams): Promise<string> {
    return await this.#dispatch("startTakeoutSession", params);
  }

  //
  // ========================= STICKER SETS ========================= //
  //

  /**
   * Add a sticker set. User-only.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async addStickerSet(slug: string): Promise<void> {
    return await this.#dispatch("addStickerSet", slug);
  }

  /**
   * Add a sticker to a sticker set.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   * @param sticker The sticker to add.
   */
  async addStickerToStickerSet(slug: string, sticker: InputSticker, params?: AddStickerToStickerSetParams): Promise<void> {
    return await this.#dispatch("addStickerToStickerSet", slug, sticker, params);
  }

  /**
   * Archive a sticker set. User-only.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async archiveStickerSet(slug: string): Promise<void> {
    return await this.#dispatch("archiveStickerSet", slug);
  }

  /**
   * Change the position of a sticker in its set.
   *
   * @method ss
   * @param fileId The identifier of the sticker.
   * @param position The new position of the sticker.
   */
  async changeStickerPositionInStickerSet(fileId: string, position: number): Promise<void> {
    return await this.#dispatch("changeStickerPositionInStickerSet", fileId, position);
  }

  /**
   * Check the availability of a sticker set slug.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   * @returns Whether the slug is available.
   */
  async checkStickerSetSlug(slug: string): Promise<boolean> {
    return await this.#dispatch("checkStickerSetSlug", slug);
  }

  /**
   * Create a sticker set.
   *
   * @method ss
   * @param name The sticker set's name.
   * @param slug The sticker set's slug.
   * @param stickers The initial stickers of the set.
   */
  async createStickerSet(name: string, slug: string, stickers: InputSticker[], params?: CreateStickerSetParams): Promise<StickerSet> {
    return await this.#dispatch("createStickerSet", name, slug, stickers, params);
  }

  /**
   * Delete a sticker set.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async deleteStickerSet(slug: string): Promise<void> {
    return await this.#dispatch("deleteStickerSet", slug);
  }

  /**
   * Get added sticker sets. User-only.
   *
   * @method ss
   */
  async getAddedStickerSets(): Promise<StickerSetP[]> {
    return await this.#dispatch("getAddedStickerSets");
  }

  /**
   * Get a dice sticker set.
   *
   * @method ss
   * @param emoji The emoji of the dice.
   */
  async getDiceStickerSet(emoji: string): Promise<StickerSet> {
    return await this.#dispatch("getDiceStickerSet", emoji);
  }

  /**
   * Get a sticker set.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async getStickerSet(slug: string): Promise<StickerSet> {
    return await this.#dispatch("getStickerSet", slug);
  }

  /**
   * Remove a sticker from its set.
   *
   * @method ss
   * @param fileId The identifier of the sticker.
   */
  async removeStickerFromStickerSet(fileId: string): Promise<void> {
    return await this.#dispatch("removeStickerFromStickerSet", fileId);
  }

  /**
   * Remove a sticker set. User-only.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async removeStickerSet(slug: string): Promise<void> {
    return await this.#dispatch("removeStickerSet", slug);
  }

  /**
   * Replace a sticker's emoji.
   *
   * @method ss
   * @param fileId The identifier of the sticker.
   * @param emoji The new emoji to use for the sticker.
   */
  async replaceStickerEmoji(fileId: string, emoji: string): Promise<void> {
    return await this.#dispatch("replaceStickerEmoji", fileId, emoji);
  }

  /**
   * Replace a sticker in a sticker set.
   *
   * @method ss
   * @param currentStickerFileId The identifier of the current sticker.
   * @param newSticker The new sticker to use.
   */
  async replaceStickerInStickerSet(currentStickerFileId: string, newSticker: InputSticker, params?: ReplaceStickerInStickerSetParams): Promise<void> {
    return await this.#dispatch("replaceStickerInStickerSet", currentStickerFileId, newSticker, params);
  }

  /**
   * Set a custom emoji as a sticker set's thumbnail.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   * @param customEmojiId The identifier of the custom emoji to use as thumbnail.
   */
  async setCustomEmojiAsStickerSetThumbnail(slug: string, customEmojiId: string): Promise<void> {
    return await this.#dispatch("setCustomEmojiAsStickerSetThumbnail", slug, customEmojiId);
  }

  /**
   * Set a sticker set's thumbnail.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   * @param thumbnail The new thumbnail of the sticker set.
   */
  async setStickerSetThumbnail(slug: string, thumbnail: FileSource, params?: SetStickerSetThumbnailParams): Promise<void> {
    return await this.#dispatch("setStickerSetThumbnail", slug, thumbnail, params);
  }

  /**
   * Set the title of a sticker set.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   * @param title The sticker set's new title.
   */
  async setStickerSetTitle(slug: string, title: string): Promise<void> {
    return await this.#dispatch("setStickerSetTitle", slug, title);
  }

  /**
   * Suggest a sticker set slug from its title. User-only.
   *
   * @method ss
   * @param title A sticker set title.
   * @returns The suggested slug.
   */
  async suggestStickerSetSlug(title: string): Promise<string> {
    return await this.#dispatch("suggestStickerSetSlug", title);
  }

  /**
   * Unarchive a sticker set. User-only.
   *
   * @method ss
   * @param slug The slug of the sticker set or its link.
   */
  async unarchiveStickerSet(slug: string): Promise<void> {
    return await this.#dispatch("unarchiveStickerSet", slug);
  }

  //
  // ========================= MANAGED BOTS ========================= //
  //

  /**
   * Get the access settings of a managed bot. Bot-only.
   *
   * @method mb
   * @param userId The identifier of the bot user.
   */
  async getManagedBotAccessSettings(userId: ID): Promise<BotAccessSettings> {
    return await this.#dispatch("getManagedBotAccessSettings", userId);
  }

  /**
   * Get the token of a managed bot. Bot-only.
   *
   * @method mb
   * @param userId The identifier of the bot user.
   * @returns The managed bot's token.
   */
  async getManagedBotToken(userId: ID): Promise<string> {
    return await this.#dispatch("getManagedBotToken", userId);
  }

  /**
   * Revoke the token of a managed bot. Bot-only.
   *
   * @method mb
   * @param userId The identifier of the bot user.
   * @returns The managed bot's new token.
   */
  async revokeManagedBotToken(userId: ID): Promise<string> {
    return await this.#dispatch("revokeManagedBotToken", userId);
  }

  /**
   * Set the access settings of a managed bot. Bot-only.
   *
   * @method mb
   * @param userId The identifier of the bot user.
   * @param isAccessRestricted Whether access is restricted to specific users.
   */
  async setManagedBotAccessSettings(userId: ID, isAccessRestricted: boolean, params?: SetManagedBotAccessSettingsParams): Promise<void> {
    return await this.#dispatch("setManagedBotAccessSettings", userId, isAccessRestricted, params);
  }

  //
  // ========================= GUEST QUERIES ========================= //
  //

  /**
   * Answer a guest query. Bot-only.
   *
   * @method gq
   * @param id The identifier of the guest query to answer.
   * @returns The identifier of the sent message.
   */
  async answerGuestQuery(id: string, result: InlineQueryResult): Promise<string> {
    return await this.#dispatch("answerGuestQuery", id, result);
  }

  //
  // ========================= SECRET CHATS ========================= //
  //

  /**
   * Accept a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   */
  async acceptSecretChat(id: number): Promise<SecretChat> {
    return await this.#dispatch("acceptSecretChat", id);
  }

  /**
   * End a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   */
  async endSecretChat(id: number, params?: EndSecretChatParams): Promise<SecretChat> {
    return await this.#dispatch("endSecretChat", id, params);
  }

  /**
   * Request a secret chat. User-only.
   *
   * @method sc
   * @param chatId The identifier of a chat.
   */
  async requestSecretChat(chatId: ID): Promise<SecretChat> {
    return await this.#dispatch("requestSecretChat", chatId);
  }

  /**
   * Send an animation to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param animation The animation to send.
   */
  async sendSecretAnimation(id: number, animation: FileSource, params?: SendSecretAnimationParams): Promise<void> {
    return await this.#dispatch("sendSecretAnimation", id, animation, params);
  }

  /**
   * Send an audio file to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param audio The audio file to send.
   */
  async sendSecretAudio(id: number, audio: FileSource, params?: SendSecretAudioParams): Promise<void> {
    return await this.#dispatch("sendSecretAudio", id, audio, params);
  }

  /**
   * Send a cancel typing action to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   */
  async sendSecretCancelTypingAction(id: number): Promise<void> {
    return await this.#dispatch("sendSecretCancelTypingAction", id);
  }

  /**
   * Send a contact to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param firstName The contact's first name.
   * @param phoneNumber The contact's phone number.
   */
  async sendSecretContact(id: number, firstName: string, phoneNumber: string, params?: SendSecretContactParams): Promise<void> {
    return await this.#dispatch("sendSecretContact", id, firstName, phoneNumber, params);
  }

  /**
   * Send a document to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param document The document to send.
   */
  async sendSecretDocument(id: number, document: FileSource, params?: SendSecretDocumentParams): Promise<void> {
    return await this.#dispatch("sendSecretDocument", id, document, params);
  }

  /**
   * Send a location to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param latitude The location's latitude.
   * @param longitude The location's longitude.
   */
  async sendSecretLocation(id: number, latitude: number, longitude: number, params?: SendSecretLocationParams): Promise<void> {
    return await this.#dispatch("sendSecretLocation", id, latitude, longitude, params);
  }

  /**
   * Send a message to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param text The message's text.
   */
  async sendSecretMessage(id: number, text: string, params?: SendSecretMessageParams): Promise<void> {
    return await this.#dispatch("sendSecretMessage", id, text, params);
  }

  /**
   * Send a photo to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param photo The photo to send.
   */
  async sendSecretPhoto(id: number, photo: FileSource, params?: SendSecretPhotoParams): Promise<void> {
    return await this.#dispatch("sendSecretPhoto", id, photo, params);
  }

  /**
   * Send a secret chat screenshot notification. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param messageIds Identifiers of messages.
   */
  async sendSecretScreenshotNotification(id: number, messageIds: string[]): Promise<void> {
    return await this.#dispatch("sendSecretScreenshotNotification", id, messageIds);
  }

  /**
   * Send a sticker to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param sticker The sticker to send.
   */
  async sendSecretSticker(id: number, sticker: Sticker, params?: SendSecretStickerParams): Promise<void> {
    return await this.#dispatch("sendSecretSticker", id, sticker, params);
  }

  /**
   * Send a typing action to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   */
  async sendSecretTypingAction(id: number): Promise<void> {
    return await this.#dispatch("sendSecretTypingAction", id);
  }

  /**
   * Send a venue to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param latitude The latitude of the venue.
   * @param longitude The longitude of the venue.
   * @param title The title of the venue.
   * @param address The written address of the venue.
   */
  async sendSecretVenue(id: number, latitude: number, longitude: number, title: string, address: string, params?: SendSecretVenueParams): Promise<void> {
    return await this.#dispatch("sendSecretVenue", id, latitude, longitude, title, address, params);
  }

  /**
   * Send a video to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param video The video to send.
   */
  async sendSecretVideo(id: number, video: FileSource, params?: SendSecretVideoParams): Promise<void> {
    return await this.#dispatch("sendSecretVideo", id, video, params);
  }

  /**
   * Send a video note to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param videoNote The video note to send.
   */
  async sendSecretVideoNote(id: number, videoNote: FileSource, params?: SendSecretVideoNoteParams): Promise<void> {
    return await this.#dispatch("sendSecretVideoNote", id, videoNote, params);
  }

  /**
   * Send a voice message to a secret chat. User-only.
   *
   * @method sc
   * @param id The identifier of the secret chat.
   * @param voice The voice message to send.
   */
  async sendSecretVoice(id: number, voice: FileSource, params?: SendSecretVoiceParams): Promise<void> {
    return await this.#dispatch("sendSecretVoice", id, voice, params);
  }

  //
  // ========================= COMMUNITIES ========================= //
  //

  /**
   * Add a chat to a community. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   * @param chatId The identifier of the chat to add.
   */
  async addChatToCommunity(communityId: number, chatId: ID, params?: AddChatToCommunityParams): Promise<void> {
    return await this.#dispatch("addChatToCommunity", communityId, chatId, params);
  }

  /**
   * Create a community. User-only.
   *
   * @method ct
   * @param name The name of the community.
   * @param chatId The identifier of a chat to add to the community.
   */
  async createCommunity(name: string, chatId: ID, params?: CreateCommunityParams): Promise<CommunityP> {
    return await this.#dispatch("createCommunity", name, chatId, params);
  }

  /**
   * Delete a community. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community to delete.
   */
  async deleteCommunity(communityId: number): Promise<void> {
    return await this.#dispatch("deleteCommunity", communityId);
  }

  /**
   * Get a community. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   */
  async getCommunity(communityId: number): Promise<Community> {
    return await this.#dispatch("getCommunity", communityId);
  }

  /**
   * Get a partial community. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   */
  async getCommunityP(communityId: number): Promise<CommunityP> {
    return await this.#dispatch("getCommunityP", communityId);
  }

  /**
   * Get joined communities. User-only.
   *
   * @method ct
   */
  async getJoinedCommunities(): Promise<CommunityP[]> {
    return await this.#dispatch("getJoinedCommunities");
  }

  /**
   * Remove a chat from a community. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   * @param chatId The identifier of the chat to remove.
   */
  async removeChatFromCommunity(communityId: number, chatId: ID): Promise<void> {
    return await this.#dispatch("removeChatFromCommunity", communityId, chatId);
  }

  /**
   * Show a community as different chats. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   */
  async showCommunityAsDifferentChats(communityId: number): Promise<void> {
    return await this.#dispatch("showCommunityAsDifferentChats", communityId);
  }

  /**
   * Show a community as one chat. User-only.
   *
   * @method ct
   * @param communityId The identifier of the community.
   */
  async showCommunityAsOneChat(communityId: number): Promise<void> {
    return await this.#dispatch("showCommunityAsOneChat", communityId);
  }

  //
  // ========================= WALLETS ========================= //
  //

  /**
   * Get a user's wallet addresses. User-only.
   *
   * @method wl
   * @param userId The identifier of the user.
   */
  async getWalletAddresses(userId: ID): Promise<WalletAddress[]> {
    return await this.#dispatch("getWalletAddresses", userId);
  }

  /**
   * Get the current user's wallet state. User-only.
   *
   * @method wl
   */
  async getWalletState(): Promise<WalletState> {
    return await this.#dispatch("getWalletState");
  }

  //
  // ========================= WIDGETS ========================= //
  //

  /**
   * Answer a widget query. Bot-only.
   *
   * @method wd
   * @param queryId The identifier of the query to answer.
   */
  async answerWidgetQuery(queryId: string, params?: AnswerWidgetQueryParams): Promise<void> {
    return await this.#dispatch("answerWidgetQuery", queryId, params);
  }

  /**
   * Edit a shared widget's data. Bot-only.
   *
   * @method wd
   * @param widgetId The identifier of the shared widget.
   * @param publicData The widget's new public data.
   */
  async editSharedWidgetData(widgetId: string, publicData: string, params?: EditSharedWidgetDataParams): Promise<void> {
    return await this.#dispatch("editSharedWidgetData", widgetId, publicData, params);
  }
}
