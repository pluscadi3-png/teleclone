/* === js/store.js === */
/* =========================================================
   TELECLONE CENTRAL STATE STORE (BOT & BACKEND READY)
   ========================================================= */

(function () {
  const STORAGE_KEY = "teleclone_state_v1";

  const DEFAULT_STATE = {
    theme: "dark",
    activeAccountId: "acc_1",
    activeFolder: "all",
    activeChatId: null,
    viewingArchive: false,
    searchQuery: "",
    searchFilter: "all",

    // Dynamic UI Settings (Module 4 mein live controls connect honge)
    settings: {
      fontSize: 15,
      bubbleRadius: 14,
      accentColor: "#8774e1",
      sendByEnter: true,
      passcodeEnabled: false
    },

    // Multi-Account Support
    accounts: [
      {
        id: "acc_1",
        name: "Developer Account",
        username: "@dev_user",
        phone: "+92 300 1234567",
        initials: "DA",
        color: "linear-gradient(135deg, #667eea, #764ba2)",
        bio: "Building TeleClone & Bots"
      },
      {
        id: "acc_2",
        name: "Testing Account",
        username: "@test_acc",
        phone: "+92 311 7654321",
        initials: "TA",
        color: "linear-gradient(135deg, #11998e, #38ef7d)",
        bio: "Secondary test profile"
      }
    ],

    // Stories Bar Data
    stories: [
      { id: "st_1", name: "My Story", initials: "DA", color: "#54a9eb", isMine: true, seen: false },
      { id: "st_2", name: "BotFather", initials: "🤖", color: "#8774e1", isMine: false, seen: false },
      { id: "st_3", name: "Hamza", initials: "HA", color: "#e17055", isMine: false, seen: false },
      { id: "st_4", name: "Dev Hub", initials: "DH", color: "#00b894", isMine: false, seen: false },
      { id: "st_5", name: "Tech News", initials: "TN", color: "#0984e3", isMine: false, seen: true },
      { id: "st_6", name: "Bilal", initials: "BI", color: "#fdcb6e", isMine: false, seen: true }
    ],

    // Chat Folders
    folders: [
      { id: "all", label: "All" },
      { id: "personal", label: "Personal" },
      { id: "bots", label: "Bots" },
      { id: "groups", label: "Groups" },
      { id: "channels", label: "Channels" },
      { id: "unread", label: "Unread" }
    ],

    // Chats (Personal, Groups, Channels, Saved Messages & Bots)
    chats: [
      {
        id: "chat_botfather",
        type: "bot",
        name: "BotFather",
        username: "@BotFather",
        initials: "🤖",
        avatarColor: "linear-gradient(135deg, #3390ec, #6c5ce7)",
        verified: true,
        isBot: true,
        online: false,
        statusText: "bot",
        description: "Official system bot to create and manage new bots & API tokens.",
        botCommands: [
          { command: "/newbot", description: "Create a new bot" },
          { command: "/mybots", description: "Edit your bots & tokens" },
          { command: "/setcommands", description: "Change bot command list" },
          { command: "/help", description: "Show bot creation guide" }
        ],
        pinned: true,
        muted: false,
        archived: false,
        unreadCount: 1,
        lastMessage: "Send /newbot to create your first bot!",
        lastSender: "",
        lastTime: "7:30 PM",
        lastTimestamp: 1763821800000,
        messages: [
          {
            id: "m_bf_1",
            sender: "them",
            text: "Welcome to BotFather! I can help you create a new bot and API token. Send /newbot to get started.",
            time: "7:30 PM",
            status: "read"
          }
        ]
      },
      {
        id: "chat_saved",
        type: "saved",
        name: "Saved Messages",
        username: "@saved",
        initials: "🔖",
        avatarColor: "linear-gradient(135deg, #2b86c5, #4facfe)",
        verified: false,
        isBot: false,
        online: false,
        statusText: "Personal cloud storage",
        pinned: true,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "Project roadmap & API keys notes",
        lastSender: "",
        lastTime: "6:45 PM",
        lastTimestamp: 1763819100000,
        messages: [
          {
            id: "m_sv_1",
            sender: "me",
            text: "Project roadmap & API keys notes",
            time: "6:45 PM",
            status: "read"
          }
        ]
      },
      {
        id: "chat_hamza",
        type: "personal",
        name: "Hamza Khan",
        username: "@hamza_k",
        initials: "HK",
        avatarColor: "linear-gradient(135deg, #ff7675, #d63031)",
        verified: false,
        isBot: false,
        online: true,
        statusText: "online",
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 3,
        lastMessage: "Hey, how is the app coming along?",
        lastSender: "",
        lastTime: "7:15 PM",
        lastTimestamp: 1763820900000,
        messages: [
          {
            id: "m_hk_1",
            sender: "them",
            text: "Hey! How is the app coming along?",
            time: "7:15 PM",
            status: "read"
          }
        ]
      },
      {
        id: "chat_lobby_bot",
        type: "bot",
        name: "Media Lobby Bot",
        username: "@MediaLobbyBot",
        initials: "ML",
        avatarColor: "linear-gradient(135deg, #00b894, #00cec9)",
        verified: false,
        isBot: true,
        online: false,
        statusText: "bot",
        botToken: "7042918:AAH_demo_lobby_token_9821",
        description: "Broadcast media & manage active lobby members.",
        botCommands: [
          { command: "/start", description: "Join the media lobby" },
          { command: "/stats", description: "Check lobby status" },
          { command: "/broadcast", description: "Admin broadcast" }
        ],
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "✅ Broadcast delivered to 48 members.",
        lastSender: "",
        lastTime: "5:20 PM",
        lastTimestamp: 1763814000000,
        messages: [
          {
            id: "m_lb_1",
            sender: "them",
            text: "✅ Broadcast delivered to 48 members.",
            time: "5:20 PM",
            status: "read"
          }
        ]
      },
      {
        id: "chat_dev_group",
        type: "group",
        name: "TeleClone Builders",
        username: "@teleclone_dev",
        initials: "TB",
        avatarColor: "linear-gradient(135deg, #f093fb, #f5576c)",
        verified: false,
        isBot: false,
        online: false,
        statusText: "14 members, 4 online",
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 5,
        lastMessage: "We are adding real-time WebSockets and webhook support.",
        lastSender: "Zain",
        lastTime: "4:10 PM",
        lastTimestamp: 1763809800000,
        messages: [
          {
            id: "m_dg_1",
            sender: "them",
            senderName: "Zain",
            text: "We are adding real-time WebSockets and webhook support.",
            time: "4:10 PM",
            status: "read"
          }
        ]
      },
      {
        id: "chat_channel_news",
        type: "channel",
        name: "TeleClone Updates",
        username: "@teleclone_news",
        initials: "📢",
        avatarColor: "linear-gradient(135deg, #4facfe, #00f2fe)",
        verified: true,
        isBot: false,
        online: false,
        statusText: "12.4K subscribers",
        pinned: false,
        muted: true,
        archived: false,
        unreadCount: 2,
        lastMessage: "🚀 v1.0 UI Core is live with Multi-Account & Bot support!",
        lastSender: "",
        lastTime: "Yesterday",
        lastTimestamp: 1763730000000,
        messages: [
          {
            id: "m_cn_1",
            sender: "them",
            text: "🚀 v1.0 UI Core is live with Multi-Account & Bot support!",
            time: "Yesterday",
            status: "read"
          }
        ]
      },
      {
        id: "chat_archived_promo",
        type: "channel",
        name: "Old Deals & Alerts",
        username: "@old_deals",
        initials: "OD",
        avatarColor: "linear-gradient(135deg, #636e72, #2d3436)",
        verified: false,
        isBot: false,
        online: false,
        statusText: "3.1K subscribers",
        pinned: false,
        muted: true,
        archived: true,
        unreadCount: 4,
        lastMessage: "Archived chat test — click back arrow to return.",
        lastSender: "",
        lastTime: "Mon",
        lastTimestamp: 1763500000000,
        messages: []
      }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
      };
    } catch (err) {
      console.warn("Store load failed, resetting state:", err);
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Store save failed:", err);
    }
  }

  window.Store = {
    getState() {
      return state;
    },

    save,

    getActiveAccount() {
      return state.accounts.find((a) => a.id === state.activeAccountId) || state.accounts[0];
    },

    getChatById(chatId) {
      return state.chats.find((c) => c.id === chatId) || null;
    },

    setTheme(theme) {
      state.theme = theme;
      save();
    },

    switchAccount(accountId) {
      if (state.accounts.some((a) => a.id === accountId)) {
        state.activeAccountId = accountId;
        save();
      }
    },

    setFolder(folderId) {
      state.activeFolder = folderId;
      state.viewingArchive = false;
      save();
    },

    selectChat(chatId) {
      state.activeChatId = chatId;
      const chat = this.getChatById(chatId);
      if (chat) {
        chat.unreadCount = 0;
      }
      save();
    },

    togglePin(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return false;
      chat.pinned = !chat.pinned;
      save();
      return chat.pinned;
    },

    toggleMute(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return false;
      chat.muted = !chat.muted;
      save();
      return chat.muted;
    },

    toggleRead(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return 0;
      chat.unreadCount = chat.unreadCount > 0 ? 0 : 1;
      save();
      return chat.unreadCount;
    },

    toggleArchive(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return false;
      chat.archived = !chat.archived;
      if (chat.archived && state.activeChatId === chatId) {
        state.activeChatId = null;
      }
      save();
      return chat.archived;
    },

    deleteChat(chatId) {
      state.chats = state.chats.filter((c) => c.id !== chatId);
      if (state.activeChatId === chatId) {
        state.activeChatId = null;
      }
      save();
    },

    markStorySeen(storyId) {
      const story = state.stories.find((s) => s.id === storyId);
      if (story && !story.isMine) {
        story.seen = true;
        save();
      }
    },
// ==================== MODULE 2: MESSAGES & BOTS ====================
    formatTime(date = new Date()) {
      return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    },

    addMessage(chatId, msgData) {
      const chat = this.getChatById(chatId);
      if (!chat) return null;
      if (!Array.isArray(chat.messages)) chat.messages = [];

      const now = new Date();
      const msg = {
        id: "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        sender: msgData.sender || "me",
        senderName: msgData.senderName || "",
        text: msgData.text || "",
        time: msgData.time || this.formatTime(now),
        status: msgData.sender === "me" ? (msgData.silent ? "sent" : "read") : "read",
        silent: !!msgData.silent,
        edited: false,
        replyTo: msgData.replyTo || null,
        attachment: msgData.attachment || null,
        poll: msgData.poll || null,
        reactions: msgData.reactions || {},
        inlineKeyboard: msgData.inlineKeyboard || null
      };

      chat.messages.push(msg);

      // Chat list preview update
      const previewText =
        msg.text ||
        (msg.attachment ? `📎 ${msg.attachment.label || msg.attachment.name || "Media"}` : "") ||
        (msg.poll ? `📊 Poll: ${msg.poll.question}` : "Message");

      chat.lastMessage = previewText.replace(/\n/g, " ").slice(0, 70);
      chat.lastSender = msg.sender === "me" ? "You" : msg.senderName || "";
      chat.lastTime = msg.time;
      chat.lastTimestamp = now.getTime();

      if (state.activeChatId !== chatId && msg.sender !== "me") {
        chat.unreadCount = (chat.unreadCount || 0) + 1;
      }

      save();
      return msg;
    },

    editMessage(chatId, msgId, newText, newInlineKeyboard = undefined) {
      const chat = this.getChatById(chatId);
      if (!chat || !chat.messages) return null;
      const msg = chat.messages.find((m) => m.id === msgId);
      if (!msg) return null;

      if (typeof newText === "string") {
        msg.text = newText;
        msg.edited = true;
      }
      if (newInlineKeyboard !== undefined) {
        msg.inlineKeyboard = newInlineKeyboard;
      }

      const last = chat.messages[chat.messages.length - 1];
      if (last && last.id === msgId) {
        chat.lastMessage = msg.text.replace(/\n/g, " ").slice(0, 70);
      }

      save();
      return msg;
    },

    deleteMessage(chatId, msgId) {
      const chat = this.getChatById(chatId);
      if (!chat || !chat.messages) return;
      chat.messages = chat.messages.filter((m) => m.id !== msgId);

      if (chat.pinnedMessageId === msgId) {
        chat.pinnedMessageId = null;
      }

      const last = chat.messages[chat.messages.length - 1];
      chat.lastMessage = last ? (last.text || "Media").slice(0, 70) : "No messages";
      save();
    },

    toggleReaction(chatId, msgId, emoji) {
      const chat = this.getChatById(chatId);
      if (!chat || !chat.messages) return;
      const msg = chat.messages.find((m) => m.id === msgId);
      if (!msg) return;
      if (!msg.reactions) msg.reactions = {};

      const current = msg.reactions[emoji];
      if (current && current.mine) {
        current.count -= 1;
        current.mine = false;
        if (current.count <= 0) delete msg.reactions[emoji];
      } else if (current) {
        current.count += 1;
        current.mine = true;
      } else {
        msg.reactions[emoji] = { count: 1, mine: true };
      }
      save();
    },

    pinMessage(chatId, msgId) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      chat.pinnedMessageId = msgId;
      save();
    },

    votePoll(chatId, msgId, optionIndex) {
      const chat = this.getChatById(chatId);
      if (!chat || !chat.messages) return;
      const msg = chat.messages.find((m) => m.id === msgId);
      if (!msg || !msg.poll) return;

      const prev = msg.poll.myVote;
      if (prev !== null && prev !== undefined && msg.poll.options[prev]) {
        msg.poll.options[prev].votes = Math.max(0, msg.poll.options[prev].votes - 1);
      }
      if (prev === optionIndex) {
        msg.poll.myVote = null;
      } else {
        msg.poll.options[optionIndex].votes += 1;
        msg.poll.myVote = optionIndex;
      }
      save();
    },

    clearHistory(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      chat.messages = [];
      chat.pinnedMessageId = null;
      chat.lastMessage = "History cleared";
      chat.replyKeyboard = null;
      save();
    },

    setReplyKeyboard(chatId, keyboard) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      chat.replyKeyboard = keyboard;
      save();
    },

    markBotStarted(chatId) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      chat.botStarted = true;
      save();
    },

    createBotChat({ name, username, token }) {
      const cleanUser = username.startsWith("@") ? username : "@" + username;
      const initials = name
        .split(/\s+/)
        .map((w) => w[0] || "")
        .join("")
        .toUpperCase()
        .slice(0, 2) || "BT";

      const colors = [
        "linear-gradient(135deg, #6c5ce7, #a29bfe)",
        "linear-gradient(135deg, #00b894, #55efc4)",
        "linear-gradient(135deg, #0984e3, #74b9ff)",
        "linear-gradient(135deg, #e84393, #fd79a8)",
        "linear-gradient(135deg, #f39c12, #f1c40f)"
      ];
      const avatarColor = colors[state.chats.length % colors.length];

      const newBot = {
        id: "chat_bot_" + Date.now(),
        type: "bot",
        name,
        username: cleanUser,
        initials,
        avatarColor,
        verified: false,
        isBot: true,
        botStarted: false,
        botToken: token,
        online: false,
        statusText: "bot",
        description: `Custom bot created via @BotFather. Click START to test commands, inline buttons & Mini App.`,
        botCommands: [
          { command: "/start", description: "Start this bot" },
          { command: "/help", description: "Show available commands" },
          { command: "/status", description: "Check bot API status" }
        ],
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "Tap START to launch your new bot",
        lastSender: "",
        lastTime: this.formatTime(),
        lastTimestamp: Date.now(),
        messages: []
      };

      state.chats.unshift(newBot);
      save();
      return newBot;
    },

    getUserBots() {
      return state.chats.filter((c) => c.isBot && c.id !== "chat_botfather");
    },

    updateBotToken(chatId, newToken) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      chat.botToken = newToken;
      save();
    },

    addBotCommand(chatId, command, description) {
      const chat = this.getChatById(chatId);
      if (!chat) return;
      if (!Array.isArray(chat.botCommands)) chat.botCommands = [];
      const cmd = command.startsWith("/") ? command : "/" + command;
      if (!chat.botCommands.some((c) => c.command === cmd)) {
        chat.botCommands.push({ command: cmd, description });
      }
      save();
    },
// ==================== MODULE 3: SOCIAL, GROUPS, CONTACTS & CALLS ====================
    ensureSocialData() {
      if (!Array.isArray(state.contacts)) {
        state.contacts = [
          { id: "ct_1", name: "Hamza Khan", username: "@hamza_k", phone: "+92 300 5511223", initials: "HK", color: "linear-gradient(135deg, #ff7675, #d63031)", chatId: "chat_hamza" },
          { id: "ct_2", name: "Zain Ahmed", username: "@zain_dev", phone: "+92 321 8844110", initials: "ZA", color: "linear-gradient(135deg, #6c5ce7, #a29bfe)" },
          { id: "ct_3", name: "Bilal Raza", username: "@bilal_r", phone: "+92 333 9021345", initials: "BR", color: "linear-gradient(135deg, #fdcb6e, #e17055)" },
          { id: "ct_4", name: "Sara Ali", username: "@sara_ui", phone: "+92 345 7712098", initials: "SA", color: "linear-gradient(135deg, #00b894, #00cec9)" }
        ];
      }
      if (!Array.isArray(state.calls)) {
        state.calls = [
          { id: "call_1", chatId: "chat_hamza", name: "Hamza Khan", initials: "HK", color: "linear-gradient(135deg, #ff7675, #d63031)", direction: "outgoing", duration: "2:14", time: "Today, 6:10 PM" },
          { id: "call_2", chatId: "chat_dev_group", name: "TeleClone Builders", initials: "TB", color: "linear-gradient(135deg, #f093fb, #f5576c)", direction: "incoming", duration: "11:45", time: "Yesterday" }
        ];
      }
      // Default group members agar pehle se set na hon
      const devGroup = this.getChatById("chat_dev_group");
      if (devGroup && !Array.isArray(devGroup.members)) {
        devGroup.members = [
          { id: "m_you", name: this.getActiveAccount().name, username: this.getActiveAccount().username, initials: this.getActiveAccount().initials, color: this.getActiveAccount().color, role: "Owner", isBot: false },
          { id: "ct_2", name: "Zain Ahmed", username: "@zain_dev", initials: "ZA", color: "linear-gradient(135deg, #6c5ce7, #a29bfe)", role: "Admin", isBot: false },
          { id: "ct_3", name: "Bilal Raza", username: "@bilal_r", initials: "BR", color: "linear-gradient(135deg, #fdcb6e, #e17055)", role: "Member", isBot: false },
          { id: "chat_lobby_bot", name: "Media Lobby Bot", username: "@MediaLobbyBot", initials: "ML", color: "linear-gradient(135deg, #00b894, #00cec9)", role: "Admin", isBot: true }
        ];
      }
    },

    getContacts() {
      this.ensureSocialData();
      return state.contacts;
    },

    addContact({ name, username, phone }) {
      this.ensureSocialData();
      const initials = name.split(/\s+/).map((w) => w[0] || "").join("").toUpperCase().slice(0, 2) || "CT";
      const colors = [
        "linear-gradient(135deg, #0984e3, #74b9ff)",
        "linear-gradient(135deg, #00b894, #55efc4)",
        "linear-gradient(135deg, #e84393, #fd79a8)",
        "linear-gradient(135deg, #f39c12, #f1c40f)"
      ];
      const contact = {
        id: "ct_" + Date.now(),
        name: name.trim(),
        username: username ? (username.startsWith("@") ? username : "@" + username) : "@" + name.toLowerCase().replace(/\s+/g, "_"),
        phone: phone || "+92 300 0000000",
        initials,
        color: colors[state.contacts.length % colors.length]
      };
      state.contacts.unshift(contact);
      save();
      return contact;
    },

    openOrCreateDirectChat(contact) {
      let existing = contact.chatId ? this.getChatById(contact.chatId) : null;
      if (!existing) {
        existing = state.chats.find(
          (c) => c.type === "personal" && !c.isSecret && (c.username || "").toLowerCase() === (contact.username || "").toLowerCase()
        );
      }
      if (existing) return existing;

      const newChat = {
        id: "chat_dm_" + Date.now(),
        type: "personal",
        name: contact.name,
        username: contact.username,
        initials: contact.initials,
        avatarColor: contact.color,
        verified: false,
        isBot: false,
        online: true,
        statusText: "online",
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "Start a conversation",
        lastSender: "",
        lastTime: this.formatTime(),
        lastTimestamp: Date.now(),
        messages: []
      };
      state.chats.unshift(newChat);
      contact.chatId = newChat.id;
      save();
      return newChat;
    },

    getCalls() {
      this.ensureSocialData();
      return state.calls;
    },

    logCall({ chatId, name, initials, color, direction = "outgoing", duration = "0:05" }) {
      this.ensureSocialData();
      state.calls.unshift({
        id: "call_" + Date.now(),
        chatId,
        name,
        initials,
        color,
        direction,
        duration,
        time: "Today, " + this.formatTime()
      });
      save();
    },

    updateMyStory(text, bg) {
      const mine = state.stories.find((s) => s.isMine);
      if (!mine) return null;
      mine.text = text;
      mine.bg = bg;
      mine.time = "Just now";
      mine.seen = false;
      save();
      return mine;
    },

    toggleStoryLike(storyId) {
      const st = state.stories.find((s) => s.id === storyId);
      if (!st) return false;
      st.liked = !st.liked;
      save();
      return st.liked;
    },

    createGroupChat({ name, description, members }) {
      const me = this.getActiveAccount();
      const initials = name.split(/\s+/).map((w) => w[0] || "").join("").toUpperCase().slice(0, 2) || "GR";
      const allMembers = [
        { id: "m_you", name: me.name, username: me.username, initials: me.initials, color: me.color, role: "Owner", isBot: false },
        ...members
      ];

      const group = {
        id: "chat_grp_" + Date.now(),
        type: "group",
        name: name.trim(),
        username: "@" + name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_"),
        description: description || "Group chat created on TeleClone",
        initials,
        avatarColor: "linear-gradient(135deg, #f093fb, #f5576c)",
        verified: false,
        isBot: false,
        online: false,
        statusText: `${allMembers.length} members, 1 online`,
        members: allMembers,
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: `Group "${name.trim()}" created`,
        lastSender: "",
        lastTime: this.formatTime(),
        lastTimestamp: Date.now(),
        messages: [
          {
            id: "m_grp_init_" + Date.now(),
            sender: "them",
            senderName: "System",
            text: `👥 Group **${name.trim()}** created with ${allMembers.length} member(s).`,
            time: this.formatTime(),
            status: "read"
          }
        ]
      };
      state.chats.unshift(group);
      save();
      return group;
    },

    createChannelChat({ name, username, description }) {
      const cleanUser = username ? (username.startsWith("@") ? username : "@" + username) : "@" + name.toLowerCase().replace(/[^a-z0-9]+/g, "_");
      const initials = name.split(/\s+/).map((w) => w[0] || "").join("").toUpperCase().slice(0, 2) || "CH";

      const channel = {
        id: "chat_ch_" + Date.now(),
        type: "channel",
        name: name.trim(),
        username: cleanUser,
        description: description || "Broadcast channel",
        initials,
        avatarColor: "linear-gradient(135deg, #4facfe, #00f2fe)",
        verified: false,
        isBot: false,
        online: false,
        statusText: "1 subscriber",
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "Channel created",
        lastSender: "",
        lastTime: this.formatTime(),
        lastTimestamp: Date.now(),
        messages: [
          {
            id: "m_ch_init_" + Date.now(),
            sender: "me",
            text: `📢 Channel **${name.trim()}** (${cleanUser}) is now live!`,
            time: this.formatTime(),
            status: "read"
          }
        ]
      };
      state.chats.unshift(channel);
      save();
      return channel;
    },

    createSecretChat(contact) {
      const secret = {
        id: "chat_sec_" + Date.now(),
        type: "personal",
        isSecret: true,
        selfDestruct: "1 minute",
        name: `🔒 ${contact.name}`,
        username: contact.username,
        initials: contact.initials,
        avatarColor: "linear-gradient(135deg, #27ae60, #2ecc71)",
        verified: false,
        isBot: false,
        online: true,
        statusText: "End-to-End Encrypted • Self-Destruct On",
        pinned: false,
        muted: false,
        archived: false,
        unreadCount: 0,
        lastMessage: "🔒 Secret chat started",
        lastSender: "",
        lastTime: this.formatTime(),
        lastTimestamp: Date.now(),
        messages: [
          {
            id: "m_sec_init_" + Date.now(),
            sender: "them",
            text: `🔒 **Secret Chat Established**\n• End-to-End Encrypted\n• No cloud storage\n• Self-destruct timer: **1 minute**\n• Forwarding disabled`,
            time: this.formatTime(),
            status: "read"
          }
        ]
      };
      state.chats.unshift(secret);
      save();
      return secret;
    },

    addMemberToGroup(chatId, member) {
      const chat = this.getChatById(chatId);
      if (!chat || chat.type !== "group") return false;
      if (!Array.isArray(chat.members)) chat.members = [];
      if (chat.members.some((m) => m.id === member.id)) return false;

      chat.members.push({
        id: member.id,
        name: member.name,
        username: member.username,
        initials: member.initials,
        color: member.color || member.avatarColor,
        role: member.isBot ? "Admin" : "Member",
        isBot: !!member.isBot
      });
      chat.statusText = `${chat.members.length} members, 2 online`;
      this.addMessage(chatId, {
        sender: "them",
        senderName: "System",
        text: `➕ **${member.name}** (${member.username})${member.isBot ? " [BOT]" : ""} was added to the group.`
      });
      save();
      return true;
    },

    toggleMemberAdmin(chatId, memberId) {
      const chat = this.getChatById(chatId);
      if (!chat || !Array.isArray(chat.members)) return null;
      const member = chat.members.find((m) => m.id === memberId);
      if (!member || member.role === "Owner") return null;
      member.role = member.role === "Admin" ? "Member" : "Admin";
      save();
      return member.role;
    },
    // ==================== MODULE 4: SETTINGS, SECURITY, FOLDERS & WALLET ====================
    ensureSettingsData() {
      const defaults = {
        fontSize: 15,
        bubbleRadius: 14,
        accentColor: "#8774e1",
        wallpaper: "wp-default",
        sendByEnter: true,
        passcodeEnabled: false,
        passcodePin: "",
        appLocked: false,
        twoFactorEnabled: false,
        twoFactorHint: "",
        powerSavingThreshold: 20,
        reduceAnimations: false,
        privacy: {
          phoneNumber: "My Contacts",
          lastSeen: "Everybody",
          profilePhoto: "Everybody",
          forwardedMessages: "Everybody",
          callsP2P: "My Contacts",
          groupsInvite: "My Contacts",
          selfDestruct: "6 months"
        },
        notifications: {
          privateChats: true,
          groups: true,
          channels: false,
          inAppSounds: true,
          showPreview: true
        },
        storage: {
          photosMB: 142,
          videosMB: 318,
          filesMB: 96,
          maxCacheGB: 5,
          autoRemove: "1 week",
          autoDownloadWifi: true,
          autoDownloadMobile: false,
          proxyEnabled: false,
          proxyServer: "mtproto.teleclone.net:443"
        },
        devices: [
          { id: "dev_1", name: "TeleClone Web (Current)", platform: "Browser • Chrome", location: "Pakistan", active: true, time: "Online" },
          { id: "dev_2", name: "Android Phone", platform: "TeleClone Android 10.4", location: "Lahore, PK", active: false, time: "2 hours ago" },
          { id: "dev_3", name: "Linux Desktop", platform: "TeleClone Desktop 5.2", location: "Islamabad, PK", active: false, time: "Yesterday" }
        ],
        wallet: {
          tonBalance: 24.5,
          starsBalance: 350,
          address: "UQBx7k9TeleCloneDemoWallet89vPqR2nM4xL",
          transactions: [
            { id: "tx_1", title: "Received TON", sub: "From @hamza_k", amount: "+10.0 TON", positive: true, time: "Today" },
            { id: "tx_2", title: "Telegram Stars Top-Up", sub: "In-App Purchase", amount: "+350 ⭐", positive: true, time: "Yesterday" },
            { id: "tx_3", title: "Bot Hosting Tip", sub: "To @MediaLobbyBot", amount: "-2.5 TON", positive: false, time: "2 days ago" }
          ]
        }
      };

      state.settings = {
        ...defaults,
        ...(state.settings || {}),
        privacy: { ...defaults.privacy, ...(state.settings?.privacy || {}) },
        notifications: { ...defaults.notifications, ...(state.settings?.notifications || {}) },
        storage: { ...defaults.storage, ...(state.settings?.storage || {}) },
        devices: Array.isArray(state.settings?.devices) ? state.settings.devices : defaults.devices,
        wallet: {
          ...defaults.wallet,
          ...(state.settings?.wallet || {}),
          transactions: Array.isArray(state.settings?.wallet?.transactions)
            ? state.settings.wallet.transactions
            : defaults.wallet.transactions
        }
      };
    },

    getSettings() {
      this.ensureSettingsData();
      return state.settings;
    },

    updateSettings(partial) {
      this.ensureSettingsData();
      Object.assign(state.settings, partial);
      save();
      return state.settings;
    },

    updateNestedSetting(section, key, value) {
      this.ensureSettingsData();
      if (!state.settings[section]) state.settings[section] = {};
      state.settings[section][key] = value;
      save();
    },

    updateActiveProfile({ name, username, phone, bio }) {
      const acc = this.getActiveAccount();
      if (!acc) return null;
      if (name && name.trim()) {
        acc.name = name.trim();
        acc.initials = acc.name
          .split(/\s+/)
          .map((w) => w[0] || "")
          .join("")
          .toUpperCase()
          .slice(0, 2) || acc.initials;
      }
      if (username && username.trim()) {
        const clean = username.trim();
        acc.username = clean.startsWith("@") ? clean : "@" + clean;
      }
      if (phone && phone.trim()) acc.phone = phone.trim();
      acc.bio = (bio || "").trim();
      save();
      return acc;
    },

    addCustomFolder(label) {
      const clean = label.trim();
      if (!clean) return null;
      const id = "custom_" + Date.now();
      state.folders.push({ id, label: clean, custom: true });
      save();
      return id;
    },

    deleteCustomFolder(folderId) {
      state.folders = state.folders.filter((f) => !(f.custom && f.id === folderId));
      if (state.activeFolder === folderId) state.activeFolder = "all";
      save();
    },

    clearCacheStorage() {
      this.ensureSettingsData();
      const total =
        state.settings.storage.photosMB +
        state.settings.storage.videosMB +
        state.settings.storage.filesMB;
      state.settings.storage.photosMB = 0;
      state.settings.storage.videosMB = 0;
      state.settings.storage.filesMB = 0;
      save();
      return total;
    },

    terminateDevice(deviceId) {
      this.ensureSettingsData();
      state.settings.devices = state.settings.devices.filter((d) => d.active || d.id !== deviceId);
      save();
    },

    walletTransaction({ title, sub, deltaTon = 0, deltaStars = 0 }) {
      this.ensureSettingsData();
      const w = state.settings.wallet;
      if (deltaTon < 0 && w.tonBalance + deltaTon < 0) return false;
      w.tonBalance = Number((w.tonBalance + deltaTon).toFixed(2));
      w.starsBalance = Math.max(0, w.starsBalance + deltaStars);
      w.transactions.unshift({
        id: "tx_" + Date.now(),
        title,
        sub,
        amount:
          deltaTon !== 0
            ? `${deltaTon > 0 ? "+" : ""}${deltaTon} TON`
            : `${deltaStars > 0 ? "+" : ""}${deltaStars} ⭐`,
        positive: deltaTon > 0 || deltaStars > 0,
        time: "Just now"
      });
      save();
      return true;
    },

    resetDemo() {
      state = structuredClone(DEFAULT_STATE);
      save();
    }
  };
})();
;
/* === js/main.js === */
/* =========================================================
   TELECLONE MAIN UI CONTROLLER (MODULE 1)
   ========================================================= */

(function () {
  const $ = (id) => document.getElementById(id);

  // DOM References
  const els = {
    app: $("app"),
    // Drawer
    menuBtn: $("menu-btn"),
    drawer: $("nav-drawer"),
    drawerOverlay: $("drawer-overlay"),
    drawerAvatar: $("drawer-avatar"),
    drawerUserName: $("drawer-user-name"),
    drawerUserPhone: $("drawer-user-phone"),
    themeToggleBtn: $("theme-toggle-btn"),
    themeIcon: $("theme-icon"),
    accountTrigger: $("account-switcher-trigger"),
    accountList: $("account-list"),
    // Search
    searchInput: $("global-search"),
    searchClearBtn: $("search-clear-btn"),
    searchTabs: $("search-tabs"),
    // Main Screen Sections
    storiesBar: $("stories-bar"),
    foldersBar: $("folders-bar"),
    archiveHeader: $("archive-view-header"),
    exitArchiveBtn: $("exit-archive-btn"),
    archivedBanner: $("archived-banner"),
    archivedPreview: $("archived-preview"),
    archivedCountBadge: $("archived-count-badge"),
    chatList: $("chat-list"),
    // FAB & Context Menu
    fabBtn: $("fab-btn"),
    fabMenu: $("fab-menu"),
    contextMenu: $("chat-context-menu"),
    ctxPinLabel: $("ctx-pin-label"),
    ctxMuteLabel: $("ctx-mute-label"),
    ctxReadLabel: $("ctx-read-label"),
    ctxArchiveLabel: $("ctx-archive-label"),
    // Right Workspace Preview
    emptyState: $("chat-empty-state"),
    activeChatShell: $("active-chat-shell"),
    mobileBackBtn: $("mobile-back-btn"),
    previewAvatar: $("preview-chat-avatar"),
    previewTitle: $("preview-chat-title"),
    previewStatus: $("preview-chat-status"),
    previewDesc: $("preview-chat-desc"),
    // Toast
    toastContainer: $("toast-container")
  };

  let contextTargetChatId = null;
  let longPressTimer = null;

  // ==================== UTILITIES ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  // ==================== THEME ENGINE ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "dark") {
      // Sun icon (switch to Light)
      els.themeIcon.innerHTML = `
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      `;
    } else {
      // Moon icon (switch to Dark)
      els.themeIcon.innerHTML = `
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      `;
    }
  }

  // ==================== DRAWER & ACCOUNTS ====================
  function openDrawer() {
    els.drawerOverlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      els.drawerOverlay.classList.add("show");
      els.drawer.classList.add("open");
    });
  }

  function closeDrawer() {
    els.drawer.classList.remove("open");
    els.drawerOverlay.classList.remove("show");
    setTimeout(() => {
      if (!els.drawer.classList.contains("open")) {
        els.drawerOverlay.classList.add("hidden");
      }
    }, 250);
  }

  function renderDrawerProfile() {
    const state = Store.getState();
    const activeAcc = Store.getActiveAccount();

    els.drawerAvatar.textContent = activeAcc.initials;
    els.drawerUserName.textContent = activeAcc.name;
    els.drawerUserPhone.textContent = activeAcc.phone;

    els.accountList.innerHTML = state.accounts
      .map(
        (acc) => `
      <button class="account-item" data-account-id="${escapeHtml(acc.id)}">
        <div class="avatar avatar-sm" style="background:${acc.color}">${escapeHtml(acc.initials)}</div>
        <div class="account-item-meta">
          <div class="account-item-name">${escapeHtml(acc.name)}</div>
          <div class="account-item-sub">${escapeHtml(acc.username)}</div>
        </div>
        ${acc.id === activeAcc.id ? '<span class="account-active-check">✓</span>' : ""}
      </button>
    `
      )
      .join("");
  }

  // ==================== STORIES BAR ====================
  function renderStories() {
    const state = Store.getState();
    const hideStories = state.viewingArchive || state.searchQuery.trim().length > 0;
    els.storiesBar.classList.toggle("hidden", hideStories);
    if (hideStories) return;

    els.storiesBar.innerHTML = state.stories
      .map((st) => {
        const ringClass = st.isMine ? "my-story" : st.seen ? "seen" : "";
        return `
        <div class="story-item" data-story-id="${escapeHtml(st.id)}">
          <div class="story-ring ${ringClass}">
            <div class="story-avatar" style="background:${st.color}">
              ${escapeHtml(st.initials)}
            </div>
            ${st.isMine ? '<span class="story-add-badge">+</span>' : ""}
          </div>
          <span class="story-name">${escapeHtml(st.name)}</span>
        </div>
      `;
      })
      .join("");
  }

  // ==================== FOLDERS BAR ====================
  function matchesFolder(chat, folderId) {
    if (chat.archived) return false;
    switch (folderId) {
      case "personal":
        return chat.type === "personal" || chat.type === "saved";
      case "bots":
        return chat.isBot || chat.type === "bot";
      case "groups":
        return chat.type === "group";
      case "channels":
        return chat.type === "channel";
      case "unread":
        return chat.unreadCount > 0;
      default:
        return true;
    }
  }

  function renderFolders() {
    const state = Store.getState();
    const hideFolders = state.viewingArchive || state.searchQuery.trim().length > 0;
    els.foldersBar.classList.toggle("hidden", hideFolders);
    if (hideFolders) return;

    els.foldersBar.innerHTML = state.folders
      .map((folder) => {
        const unreadInFolder = state.chats.filter(
          (c) => matchesFolder(c, folder.id) && c.unreadCount > 0
        ).length;
        const isActive = state.activeFolder === folder.id;
        return `
        <button class="folder-tab ${isActive ? "active" : ""}" data-folder-id="${escapeHtml(folder.id)}">
          <span>${escapeHtml(folder.label)}</span>
          ${unreadInFolder > 0 ? `<span class="folder-badge">${unreadInFolder}</span>` : ""}
        </button>
      `;
      })
      .join("");
  }

  // ==================== ARCHIVE & CHAT LIST ====================
  function renderArchivedBanner() {
    const state = Store.getState();
    const archivedChats = state.chats.filter((c) => c.archived);

    els.archiveHeader.classList.toggle("hidden", !state.viewingArchive);

    const showBanner =
      !state.viewingArchive &&
      state.activeFolder === "all" &&
      state.searchQuery.trim().length === 0 &&
      archivedChats.length > 0;

    els.archivedBanner.classList.toggle("hidden", !showBanner);

    if (showBanner) {
      els.archivedCountBadge.textContent = archivedChats.length;
      els.archivedPreview.textContent = archivedChats.map((c) => c.name).join(", ");
    }
  }

  function getFilteredChats() {
    const state = Store.getState();
    const query = state.searchQuery.trim().toLowerCase();

    let list = state.chats.filter((chat) => {
      if (query) {
        const inText =
          chat.name.toLowerCase().includes(query) ||
          (chat.username || "").toLowerCase().includes(query) ||
          (chat.lastMessage || "").toLowerCase().includes(query);

        if (!inText) return false;
        if (state.searchFilter === "bot") return chat.isBot || chat.type === "bot";
        if (state.searchFilter === "channel") return chat.type === "channel";
        if (state.searchFilter === "group") return chat.type === "group";
        return true;
      }

      if (state.viewingArchive) {
        return chat.archived;
      }

      return matchesFolder(chat, state.activeFolder);
    });

    // Sort: Pinned chats on top, then newest timestamp
    list.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return (b.lastTimestamp || 0) - (a.lastTimestamp || 0);
    });

    return list;
  }

  function renderChatList() {
    const state = Store.getState();
    const chats = getFilteredChats();

    if (chats.length === 0) {
      els.chatList.innerHTML = `
        <div class="chat-list-empty">
          ${state.searchQuery ? "No matching chats or @bots found." : "No chats in this folder."}
        </div>
      `;
      return;
    }

    els.chatList.innerHTML = chats
      .map((chat) => {
        const isActive = state.activeChatId === chat.id;
        const senderPrefix = chat.lastSender
          ? `<span class="msg-sender">${escapeHtml(chat.lastSender)}: </span>`
          : "";

        return `
        <div class="chat-item ${isActive ? "active" : ""}" data-chat-id="${escapeHtml(chat.id)}">
          <div class="chat-avatar-wrap">
            <div class="avatar avatar-md" style="background:${chat.avatarColor}">
              ${escapeHtml(chat.initials)}
            </div>
            ${chat.online ? '<span class="online-indicator"></span>' : ""}
          </div>

          <div class="chat-content">
            <div class="chat-top-row">
              <div class="chat-name-wrap">
                <span class="chat-name">${escapeHtml(chat.name)}</span>
                ${chat.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                ${chat.verified ? '<span class="verified-badge" title="Verified">✔</span>' : ""}
                ${chat.muted ? '<span class="mute-icon" title="Muted">🔇</span>' : ""}
              </div>
              <span class="chat-time">${escapeHtml(chat.lastTime)}</span>
            </div>

            <div class="chat-bottom-row">
              <div class="chat-last-msg">${senderPrefix}${escapeHtml(chat.lastMessage)}</div>
              <div class="chat-meta-right">
                ${chat.pinned && !state.viewingArchive ? '<span class="pin-icon" title="Pinned">📌</span>' : ""}
                ${
                  chat.unreadCount > 0
                    ? `<span class="badge ${chat.muted ? "badge-muted" : ""}">${chat.unreadCount}</span>`
                    : ""
                }
              </div>
            </div>
          </div>
        </div>
      `;
      })
      .join("");
  }

  // ==================== RIGHT WORKSPACE PREVIEW (MODULE 2 HOOK) ====================
  function renderActiveChatPreview() {
    const state = Store.getState();
    const chat = Store.getChatById(state.activeChatId);

    if (!chat) {
      els.emptyState.classList.remove("hidden");
      els.activeChatShell.classList.add("hidden");
      els.app.classList.remove("mobile-chat-open");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.activeChatShell.classList.remove("hidden");

    const avSig = `${chat.id}|${chat.initials}|${chat.avatarColor}|${chat.avatarUrl || ""}`;
    if (els.previewAvatar.dataset.tcPreviewAvSig !== avSig) {
      els.previewAvatar.dataset.tcPreviewAvSig = avSig;
      if (chat.avatarUrl) {
        els.previewAvatar.innerHTML = `<img src="${escapeHtml(chat.avatarUrl)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />`;
      } else {
        els.previewAvatar.textContent = chat.initials;
      }
      els.previewAvatar.style.background = chat.avatarColor;
    }

    const titleSig = `${chat.id}|${chat.name}|${chat.isBot ? 1 : 0}|${chat.verified ? 1 : 0}`;
    if (els.previewTitle.dataset.tcPreviewTitleSig !== titleSig) {
      els.previewTitle.dataset.tcPreviewTitleSig = titleSig;
      els.previewTitle.innerHTML = `
        ${escapeHtml(chat.name)}
        ${chat.isBot ? '<span class="bot-badge">BOT</span>' : ""}
        ${chat.verified ? '<span class="verified-badge">&#10004;</span>' : ""}
      `;
    }

    const nextStatus = chat.statusText || "last seen recently";
    if (els.previewStatus.textContent !== nextStatus) {
      els.previewStatus.textContent = nextStatus;
    }

    if (chat.isBot) {
      const cmds = (chat.botCommands || []).map((c) => c.command).join(", ");
      els.previewDesc.textContent =
        `${chat.name} (${chat.username}) selected! Registered Bot Commands: ${cmds || "None"}. ` +
        `Interactive chat, /Menu commands, and live @BotFather features appear here.`;
    } else {
      els.previewDesc.textContent =
        `${chat.name} (${chat.username}) selected!`;
    }
  }

  function openChat(chatId) {
    // v89: auto-clear sidebar search so returning from @BotFather or any search result shows all chats
    const st = Store.getState();
    if (st && (st.searchQuery || st.searchFilter !== "all")) {
      st.searchQuery = "";
      st.searchFilter = "all";
      if (els.searchInput) els.searchInput.value = "";
      if (els.searchClearBtn) els.searchClearBtn.classList.add("hidden");
      if (els.searchTabs) els.searchTabs.classList.add("hidden");
      const sbHead = document.querySelector("header.sidebar-header");
      if (sbHead) sbHead.classList.remove("tc-search-open");
    }
    Store.selectChat(chatId);
    renderAll();
    els.app.classList.add("mobile-chat-open");

    // Hook for Module 2
    if (typeof window.onChatOpened === "function") {
      window.onChatOpened(chatId);
    }
  }

  // ==================== CONTEXT MENU (RIGHT-CLICK / LONG-PRESS) ====================
  function showContextMenu(chatId, x, y) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;

    contextTargetChatId = chatId;
    els.ctxPinLabel.textContent = chat.pinned ? "Unpin Chat" : "Pin Chat";
    els.ctxMuteLabel.textContent = chat.muted ? "Unmute" : "Mute";
    els.ctxReadLabel.textContent = chat.unreadCount > 0 ? "Mark as Read" : "Mark as Unread";
    els.ctxArchiveLabel.textContent = chat.archived ? "Unarchive" : "Archive";

    els.contextMenu.classList.remove("hidden");

    // Viewport clamping taake menu screen se bahar na jaye
    const menuW = els.contextMenu.offsetWidth || 195;
    const menuH = els.contextMenu.offsetHeight || 210;
    const posX = Math.min(x, window.innerWidth - menuW - 10);
    const posY = Math.min(y, window.innerHeight - menuH - 10);

    els.contextMenu.style.left = `${Math.max(10, posX)}px`;
    els.contextMenu.style.top = `${Math.max(10, posY)}px`;
  }

  function hideContextMenu() {
    els.contextMenu.classList.add("hidden");
    contextTargetChatId = null;
  }

  // ==================== QUICK ACTIONS (DRAWER & FAB) ====================
  function handleAction(action) {
    closeDrawer();
    els.fabMenu.classList.add("hidden");
    if (window.SocialUI && window.SocialUI.handleAction(action)) return;
    if (window.SettingsUI && window.SettingsUI.handleAction(action)) return;

    switch (action) {
      case "saved-messages":
        openChat("chat_saved");
        break;
      case "open-botfather":
        openChat("chat_botfather");
        showToast("Opened @BotFather");
        break;
      case "my-profile":
        showToast("Opening My Profile...");
        break;
      case "wallet":
        showToast("Wallet feature coming soon");
        break;
      case "new-group":
        showToast("Opening New Group...");
        break;
      case "new-channel":
        showToast("Opening New Channel...");
        break;
      case "new-secret":
        showToast("Secret Chat coming soon");
        break;
      case "contacts":
        showToast("Opening Contacts...");
        break;
      case "calls":
        showToast("Opening Calls...");
        break;
      case "settings":
        showToast("Opening Settings...");
        break;
      default:
        break;
    }
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Drawer Open / Close
    els.menuBtn.addEventListener("click", openDrawer);
    els.drawerOverlay.addEventListener("click", closeDrawer);

    // Theme Toggle
    els.themeToggleBtn.addEventListener("click", () => {
      const nextTheme = Store.getState().theme === "dark" ? "light" : "dark";
      Store.setTheme(nextTheme);
      applyTheme(nextTheme);
      showToast(nextTheme === "dark" ? "Dark Mode enabled" : "Light Mode enabled");
    });

    // Multi-Account Switcher
    els.accountTrigger.addEventListener("click", () => {
      els.accountTrigger.classList.toggle("expanded");
      els.accountList.classList.toggle("hidden");
    });

    els.accountList.addEventListener("click", (e) => {
      const item = e.target.closest(".account-item");
      if (!item) return;
      Store.switchAccount(item.dataset.accountId);
      renderDrawerProfile();
      showToast(`Switched to ${Store.getActiveAccount().name}`);
    });

    // Drawer Menu Actions
    document.querySelectorAll(".drawer-item[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => handleAction(btn.dataset.action));
    });

    // Global Search
    els.searchInput.addEventListener("input", (e) => {
      const state = Store.getState();
      state.searchQuery = e.target.value;
      const hasQuery = state.searchQuery.trim().length > 0;
      els.searchClearBtn.classList.toggle("hidden", !hasQuery);
      els.searchTabs.classList.toggle("hidden", !hasQuery);
      renderAll();
    });

    els.searchClearBtn.addEventListener("click", () => {
      const state = Store.getState();
      state.searchQuery = "";
      state.searchFilter = "all";
      els.searchInput.value = "";
      els.searchClearBtn.classList.add("hidden");
      els.searchTabs.classList.add("hidden");
      els.searchTabs.querySelectorAll(".search-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.searchType === "all");
      });
      renderAll();
    });

    els.searchTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".search-tab");
      if (!tab) return;
      Store.getState().searchFilter = tab.dataset.searchType;
      els.searchTabs.querySelectorAll(".search-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderChatList();
    });

    // Stories Click
    els.storiesBar.addEventListener("click", (e) => {
      const item = e.target.closest(".story-item");
      if (!item) return;
      if (window.SocialUI) {
        window.SocialUI.openStory(id);
        return;
      }
      const id = item.dataset.storyId;
      const story = Store.getState().stories.find((s) => s.id === id);
      if (!story) return;

      if (story.isMine) {
        showToast("Opening Story Viewer...");
      } else {
        Store.markStorySeen(id);
        renderStories();
        showToast(`Viewed ${story.name}'s story`);
      }
    });

    // Folders Click
    els.foldersBar.addEventListener("click", (e) => {
      const tab = e.target.closest(".folder-tab");
      if (!tab) return;
      Store.setFolder(tab.dataset.folderId);
      renderAll();
    });

    // Archive Banner & Exit
    els.archivedBanner.addEventListener("click", () => {
      Store.getState().viewingArchive = true;
      renderAll();
    });

    els.exitArchiveBtn.addEventListener("click", () => {
      Store.getState().viewingArchive = false;
      renderAll();
    });

    // Chat List Click, Right-Click & Mobile Long-Press
    els.chatList.addEventListener("click", (e) => {
      const item = e.target.closest(".chat-item");
      if (!item) return;
      openChat(item.dataset.chatId);
    });

    els.chatList.addEventListener("contextmenu", (e) => {
      const item = e.target.closest(".chat-item");
      if (!item) return;
      e.preventDefault();
      showContextMenu(item.dataset.chatId, e.clientX, e.clientY);
    });

    els.chatList.addEventListener("touchstart", (e) => {
      const item = e.target.closest(".chat-item");
      if (!item) return;
      const touch = e.touches[0];
      longPressTimer = setTimeout(() => {
        showContextMenu(item.dataset.chatId, touch.clientX, touch.clientY);
      }, 500);
    }, { passive: true });

    els.chatList.addEventListener("touchend", () => clearTimeout(longPressTimer));
    els.chatList.addEventListener("touchmove", () => clearTimeout(longPressTimer));

    // Context Menu Actions
    els.contextMenu.addEventListener("click", (e) => {
      const btn = e.target.closest(".context-item");
      if (!btn || !contextTargetChatId) return;
      const action = btn.dataset.ctx;

      if (action === "pin") {
        const pinned = Store.togglePin(contextTargetChatId);
        showToast(pinned ? "Chat pinned" : "Chat unpinned");
      } else if (action === "mute") {
        const muted = Store.toggleMute(contextTargetChatId);
        showToast(muted ? "Notifications muted" : "Notifications unmuted");
      } else if (action === "read") {
        const count = Store.toggleRead(contextTargetChatId);
        showToast(count > 0 ? "Marked as unread" : "Marked as read");
      } else if (action === "archive") {
        const archived = Store.toggleArchive(contextTargetChatId);
        showToast(archived ? "Moved to Archived Chats" : "Removed from Archive");
      } else if (action === "delete") {
        Store.deleteChat(contextTargetChatId);
        showToast("Chat deleted");
      }

      hideContextMenu();
      renderAll();
    });

    // FAB Toggle & Items
    els.fabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      els.fabMenu.classList.toggle("hidden");
    });

    els.fabMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".fab-menu-item");
      if (!item) return;
      handleAction(item.dataset.action);
    });

    // Mobile Back Button
    els.mobileBackBtn.addEventListener("click", () => {
      els.app.classList.remove("mobile-chat-open");
      Store.getState().activeChatId = null;
      renderChatList();
    });

    // Global Click / Escape Close Menus
    document.addEventListener("click", (e) => {
      if (!els.contextMenu.contains(e.target)) hideContextMenu();
      if (!els.fabMenu.contains(e.target) && e.target !== els.fabBtn) {
        els.fabMenu.classList.add("hidden");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        hideContextMenu();
        els.fabMenu.classList.add("hidden");
      }
    });
  }

  // ==================== RENDER ALL & INIT ====================
  function renderAll() {
    renderDrawerProfile();
    renderStories();
    renderFolders();
    renderArchivedBanner();
    renderChatList();
    renderActiveChatPreview();
  }

  function init() {
    applyTheme(Store.getState().theme);
    bindEvents();
    renderAll();
  }

  // Export public API for Modules 2, 3, 4
  window.App = {
    renderAll,
    renderChatList,
    openChat,
    showToast,
    applyTheme,
    escapeHtml
  };

  init();
})();
;
/* === js/botEngine.js === */
/* =========================================================
   TELECLONE BOT ENGINE (@BotFather, INLINE KB & MINI APPS)
   ========================================================= */

(function () {
  // @BotFather multi-step state
  let bfSession = { step: null, tempName: "" };

  function generateBotToken() {
    const botId = Math.floor(100000000 + Math.random() * 899999999);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-";
    let secret = "AA";
    for (let i = 0; i < 28; i++) {
      secret += chars[Math.floor(Math.random() * chars.length)];
    }
    return `${botId}:${secret}`;
  }

  function refreshUI(chatId) {
    if (window.App) window.App.renderAll();
    if (window.ChatUI && Store.getState().activeChatId === chatId) {
      window.ChatUI.renderActiveChat();
    }
  }

  function sendBotReply(chatId, text, extra = {}, delay = 380) {
    // Typing status show karein
    if (window.ChatUI && Store.getState().activeChatId === chatId) {
      window.ChatUI.setTempStatus("typing...");
    }

    setTimeout(() => {
      Store.addMessage(chatId, {
        sender: "them",
        senderName: extra.senderName || "",
        text,
        inlineKeyboard: extra.inlineKeyboard || null
      });
      if (extra.replyKeyboard !== undefined) {
        Store.setReplyKeyboard(chatId, extra.replyKeyboard);
      }
      refreshUI(chatId);
    }, delay);
  }

  // ==================== 1. @BotFather LOGIC ====================
  function handleBotFather(text) {
    const chatId = "chat_botfather";
    const trimmed = text.trim();
    const lower = trimmed.toLowerCase();

    if (lower === "/cancel") {
      bfSession = { step: null, tempName: "" };
      sendBotReply(chatId, "Current operation cancelled. Send /newbot or /mybots to continue.");
      return;
    }

    if (lower === "/start" || lower === "/help") {
      bfSession = { step: null, tempName: "" };
      sendBotReply(
        chatId,
        "I can help you create and manage **TeleClone bots**.\n\n" +
          "Commands:\n" +
          "/newbot - Create a new bot\n" +
          "/mybots - Manage your bots & API tokens\n" +
          "/setcommands - Update bot command menu\n" +
          "/cancel - Cancel current action",
        {
          inlineKeyboard: [
            [
              { text: "➕ Create New Bot", callback_data: "bf:newbot" },
              { text: "🤖 My Bots", callback_data: "bf:mybots" }
            ],
            [{ text: "📖 Bot API Format", callback_data: "bf:api_docs" }]
          ]
        }
      );
      return;
    }

    if (lower === "/newbot") {
      bfSession = { step: "await_name", tempName: "" };
      sendBotReply(
        chatId,
        "Alright, a new bot! How are we going to call it?\nPlease choose a **name** for your bot (e.g. `My Shop Bot`)."
      );
      return;
    }

    if (lower === "/mybots") {
      bfSession = { step: null, tempName: "" };
      showMyBotsMessage(chatId);
      return;
    }

    if (lower === "/setcommands") {
      bfSession = { step: null, tempName: "" };
      const bots = Store.getUserBots();
      if (bots.length === 0) {
        sendBotReply(chatId, "You don't have any bots yet. Send /newbot first.");
        return;
      }
      sendBotReply(chatId, "Choose a bot from /mybots to add custom slash commands directly into its Menu button.");
      return;
    }

    // Step 1: Receive Bot Display Name
    if (bfSession.step === "await_name") {
      if (trimmed.length < 2) {
        sendBotReply(chatId, "Name is too short. Please enter at least 2 characters.");
        return;
      }
      bfSession.tempName = trimmed;
      bfSession.step = "await_username";
      sendBotReply(
        chatId,
        `Good! Now choose a **username** for **${trimmed}**.\n` +
          `It must end in \`bot\` (for example: \`TetrisBot\` or \`my_helper_bot\`).`
      );
      return;
    }

    // Step 2: Receive Bot Username & Create Bot
    if (bfSession.step === "await_username") {
      const clean = trimmed.replace(/^@/, "");
      const valid = /^[a-zA-Z][a-zA-Z0-9_]{3,31}$/.test(clean) && clean.toLowerCase().endsWith("bot");
      if (!valid) {
        sendBotReply(
          chatId,
          "❌ Invalid username. Use only letters, numbers, and underscores, and it must end with `bot` (e.g. `NewsAlertBot`)."
        );
        return;
      }

      const exists = Store.getState().chats.some(
        (c) => (c.username || "").toLowerCase() === ("@" + clean).toLowerCase()
      );
      if (exists) {
        sendBotReply(chatId, "Sorry, this username is already taken. Please try another username.");
        return;
      }

      const token = generateBotToken();
      const newBot = Store.createBotChat({
        name: bfSession.tempName,
        username: clean,
        token
      });

      bfSession = { step: null, tempName: "" };

      sendBotReply(
        chatId,
        `✅ Done! Congratulations on your new bot **${newBot.name}** (${newBot.username}).\n\n` +
          `Use this token to access the HTTP Bot API (tap token to copy):\n` +
          `\`${token}\`\n\n` +
          `Your new bot has been added to the sidebar. Tap the button below to test it right away!`,
        {
          inlineKeyboard: [
            [{ text: `💬 Open ${newBot.username}`, callback_data: `bf:open:${newBot.id}` }],
            [{ text: "⚙️ Manage My Bots", callback_data: "bf:mybots" }]
          ]
        }
      );
      return;
    }

    sendBotReply(chatId, "Unrecognized command. Send /newbot to create a bot, or /mybots to manage existing bots.");
  }

  function showMyBotsMessage(chatId, editMsgId = null) {
    const bots = Store.getUserBots();
    if (bots.length === 0) {
      const txt = "You currently have no bots. Send /newbot to create one.";
      if (editMsgId) {
        Store.editMessage(chatId, editMsgId, txt, [[{ text: "➕ Create New Bot", callback_data: "bf:newbot" }]]);
        refreshUI(chatId);
      } else {
        sendBotReply(chatId, txt, {
          inlineKeyboard: [[{ text: "➕ Create New Bot", callback_data: "bf:newbot" }]]
        });
      }
      return;
    }

    const rows = bots.map((b) => [{ text: `🤖 ${b.name} (${b.username})`, callback_data: `bf:manage:${b.id}` }]);
    rows.push([{ text: "➕ Create Another Bot", callback_data: "bf:newbot" }]);

    const txt = "Choose a bot from the list below to view its **API Token** or edit settings:";
    if (editMsgId) {
      Store.editMessage(chatId, editMsgId, txt, rows);
      refreshUI(chatId);
    } else {
      sendBotReply(chatId, txt, { inlineKeyboard: rows });
    }
  }

  // ==================== 2. MEDIA LOBBY BOT DEMO ====================
  function handleLobbyBot(text) {
    const chatId = "chat_lobby_bot";
    const lower = text.trim().toLowerCase();

    if (lower === "/start") {
      sendBotReply(
        chatId,
        "👋 Welcome to **Media Lobby Bot**!\n" +
          "Test both **Inline Buttons** and **Custom Reply Keyboard** live below:",
        {
          inlineKeyboard: [
            [
              { text: "✅ Join Active Lobby", callback_data: "lobby:join" },
              { text: "📊 Live Stats", callback_data: "lobby:refresh" }
            ],
            [{ text: "🚀 Launch Lobby Mini App", callback_data: "miniapp:Lobby Dashboard" }]
          ],
          replyKeyboard: [
            ["📊 Lobby Stats", "📢 Broadcast Demo"],
            ["🚀 Open Mini App", "❌ Hide Keyboard"]
          ]
        }
      );
      return;
    }

    if (lower === "/stats" || lower.includes("lobby stats")) {
      const online = 42 + Math.floor(Math.random() * 18);
      sendBotReply(
        chatId,
        `📊 **Lobby Live Statistics**\n• Active Members: **${online}**\n• Shared Media Today: **184**\n• Worker Threads: **8 Active**`,
        {
          inlineKeyboard: [[{ text: "🔄 Refresh Stats", callback_data: "lobby:refresh" }]]
        }
      );
      return;
    }

    if (lower === "/broadcast" || lower.includes("broadcast demo")) {
      const msg = Store.addMessage(chatId, {
        sender: "them",
        text: "📡 Starting parallel broadcast to 48 members... (0%)"
      });
      refreshUI(chatId);

      setTimeout(() => {
        Store.editMessage(chatId, msg.id, "📡 Broadcasting media... 55% (26/48 delivered)");
        refreshUI(chatId);
      }, 700);

      setTimeout(() => {
        Store.editMessage(chatId, msg.id, "✅ Broadcast Complete! 48/48 members received your message in 1.3s.");
        refreshUI(chatId);
      }, 1500);
      return;
    }

    if (lower.includes("open mini app")) {
      openMiniApp(Store.getChatById(chatId), "Lobby Dashboard");
      return;
    }

    if (lower.includes("hide keyboard")) {
      sendBotReply(chatId, "Custom keyboard hidden. Send /start anytime to bring it back.", {
        replyKeyboard: null
      });
      return;
    }

    sendBotReply(chatId, `📥 Media Lobby Bot received: "${text}"\nTry /start, /stats or /broadcast.`);
  }

  // ==================== 3. USER-CREATED CUSTOM BOTS ====================
  function handleCustomBot(chat, text) {
    const lower = text.trim().toLowerCase();

    if (lower === "/start") {
      sendBotReply(
        chat.id,
        `🤖 Hello! I am **${chat.name}** (${chat.username}).\n` +
          `Status: **Online (Local Bot Engine)**\n\n` +
          `Once connected to the backend, you can run a Python or JS webhook using my token.`,
        {
          inlineKeyboard: [
            [
              { text: "🏓 Ping Bot", callback_data: "bot:ping" },
              { text: "🔌 Webhook JSON", callback_data: "bot:webhook" }
            ],
            [{ text: "🚀 Open Mini App", callback_data: `miniapp:${chat.name} App` }]
          ]
        }
      );
      return;
    }

    if (lower === "/help") {
      const list = (chat.botCommands || [])
        .map((c) => `${c.command} — ${c.description}`)
        .join("\n");
      sendBotReply(chat.id, `📋 **Available Commands:**\n${list}`);
      return;
    }

    if (lower === "/status" || lower === "/ping") {
      sendBotReply(
        chat.id,
        `🟢 **${chat.name}** is running smoothly.\nLatency: \`14ms\`\nToken: \`${(chat.botToken || "").slice(0, 14)}...\``
      );
      return;
    }

    // Echo + simulated Bot API Update JSON
    const payload = JSON.stringify(
      {
        update_id: Math.floor(100000 + Math.random() * 900000),
        message: { from: Store.getActiveAccount().username, text }
      },
      null,
      2
    );
    sendBotReply(
      chat.id,
      `⚡ **Webhook Event Preview:**\n\`${payload}\`\n\n(This JSON payload will be POSTed directly to your bot server.)`
    );
  }

  // ==================== 4. NORMAL CHAT SIMULATED REPLY ====================
  function handleHumanReply(chat, text) {
    if (chat.type === "saved" || chat.type === "channel") return;

    const replies =
      chat.type === "group"
        ? [
            { senderName: "Zain", text: "Awesome! The UI feels super clean and smooth 🔥" },
            { senderName: "Ali", text: "Agreed, everything is coming together nicely." }
          ]
        : [
            { senderName: "", text: `Got it: "${text.slice(0, 40)}" 👍` },
            { senderName: "", text: "Nice! Did you try the @BotFather feature?" }
          ];

    const pick = replies[Math.floor(Math.random() * replies.length)];
    sendBotReply(chat.id, pick.text, { senderName: pick.senderName }, 1100);
  }

  // ==================== 5. INLINE CALLBACK QUERY HANDLER ====================
  function handleCallbackQuery(chatId, msgId, data) {
    const showToast = (t) => window.App && window.App.showToast(t);

    if (data === "bf:newbot") {
      handleBotFather("/newbot");
      return;
    }

    if (data === "bf:mybots") {
      showMyBotsMessage(chatId, msgId);
      return;
    }

    if (data === "bf:api_docs") {
      sendBotReply(
        chatId,
        "📘 **Planned Phase 2 Bot API Endpoints:**\n" +
          "• `POST /bot<TOKEN>/sendMessage`\n" +
          "• `POST /bot<TOKEN>/editMessageText`\n" +
          "• `POST /bot<TOKEN>/setWebhook`\n" +
          "• `GET  /bot<TOKEN>/getUpdates`"
      );
      return;
    }

    if (data.startsWith("bf:open:")) {
      const targetId = data.replace("bf:open:", "");
      if (window.App) window.App.openChat(targetId);
      return;
    }

    if (data.startsWith("bf:manage:")) {
      const targetId = data.replace("bf:manage:", "");
      const bot = Store.getChatById(targetId);
      if (!bot) return showToast("Bot not found");

      Store.editMessage(
        chatId,
        msgId,
        `⚙️ **Manage ${bot.name}** (${bot.username})\n\n` +
          `🔑 API Token (tap to copy):\n\`${bot.botToken || "No token"}\`\n\n` +
          `📋 Registered Commands: **${(bot.botCommands || []).length}**`,
        [
          [
            { text: "🔄 Revoke Token", callback_data: `bf:revoke:${bot.id}` },
            { text: "➕ Add /ping Cmd", callback_data: `bf:addcmd:${bot.id}` }
          ],
          [{ text: `💬 Open ${bot.username}`, callback_data: `bf:open:${bot.id}` }],
          [{ text: "« Back to My Bots", callback_data: "bf:mybots" }]
        ]
      );
      refreshUI(chatId);
      return;
    }

    if (data.startsWith("bf:revoke:")) {
      const targetId = data.replace("bf:revoke:", "");
      const bot = Store.getChatById(targetId);
      if (!bot) return;
      const newToken = generateBotToken();
      Store.updateBotToken(targetId, newToken);
      showToast("New API token generated!");
      handleCallbackQuery(chatId, msgId, `bf:manage:${targetId}`);
      return;
    }

    if (data.startsWith("bf:addcmd:")) {
      const targetId = data.replace("bf:addcmd:", "");
      Store.addBotCommand(targetId, "/ping", "Check bot response speed");
      showToast("Added /ping to bot Menu!");
      handleCallbackQuery(chatId, msgId, `bf:manage:${targetId}`);
      return;
    }

    if (data === "lobby:join") {
      showToast("✅ You joined the Active Lobby!");
      Store.editMessage(
        chatId,
        msgId,
        "🎉 **Joined!** You are now a member of the Active Lobby and can receive live media broadcasts.",
        [
          [
            { text: "✅ Joined", callback_data: "lobby:refresh" },
            { text: "📊 Live Stats", callback_data: "lobby:refresh" }
          ],
          [{ text: "🚀 Launch Lobby Mini App", callback_data: "miniapp:Lobby Dashboard" }]
        ]
      );
      refreshUI(chatId);
      return;
    }

    if (data === "lobby:refresh") {
      const online = 42 + Math.floor(Math.random() * 25);
      const msgs = 180 + Math.floor(Math.random() * 40);
      Store.editMessage(
        chatId,
        msgId,
        `📊 **Lobby Live Statistics** (Updated ${Store.formatTime()})\n` +
          `• Active Members: **${online}**\n` +
          `• Shared Media Today: **${msgs}**\n` +
          `• Worker Threads: **8 Active**`,
        [[{ text: "🔄 Refresh Stats", callback_data: "lobby:refresh" }]]
      );
      refreshUI(chatId);
      showToast("Stats refreshed");
      return;
    }

    if (data === "bot:ping") {
      const ms = 9 + Math.floor(Math.random() * 22);
      showToast(`🏓 Pong! (${ms}ms)`);
      return;
    }

    if (data === "bot:webhook") {
      const bot = Store.getChatById(chatId);
      sendBotReply(
        chatId,
        `🔌 **Sample Webhook Endpoint:**\n\`POST https://your-server.com/webhook\`\n` +
          `Header: \`X-TeleClone-Bot-Token: ${(bot?.botToken || "").slice(0, 12)}...\``
      );
      return;
    }

    if (data.startsWith("miniapp:")) {
      const title = data.replace("miniapp:", "");
      const bot = Store.getChatById(chatId);
      openMiniApp(bot, title);
    }
  }

  // ==================== 6. INTERACTIVE MINI APP MODAL ====================
  function openMiniApp(botChat, title = "Bot Mini App") {
    const modal = document.getElementById("mini-app-modal");
    const titleEl = document.getElementById("mini-app-title");
    const subEl = document.getElementById("mini-app-subtitle");
    const bodyEl = document.getElementById("mini-app-body");

    if (!modal || !bodyEl) return;

    titleEl.textContent = title;
    subEl.textContent = botChat ? botChat.username : "@TeleCloneApp";

    bodyEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="padding:16px;border-radius:14px;background:var(--bg-secondary);border:1px solid var(--border-color);">
          <div style="font-size:13px;color:var(--text-secondary);margin-bottom:4px;">Connected Bot</div>
          <div style="font-size:17px;font-weight:700;">${botChat ? botChat.name : "TeleClone"}</div>
          <div style="font-size:12.5px;color:var(--accent-color);margin-top:2px;">WebView Bridge Active ✓</div>
        </div>

        <div style="padding:16px;border-radius:14px;background:var(--bg-secondary);border:1px solid var(--border-color);">
          <div style="font-weight:600;margin-bottom:8px;">Send Data Back to Bot (Telegram WebApp.sendData demo)</div>
          <input id="miniapp-payload-input" type="text" placeholder="Type order ID or command..."
            style="width:100%;padding:10px 12px;border-radius:10px;background:var(--bg-primary);border:1px solid var(--border-color);margin-bottom:10px;color:var(--text-primary);" />
          <button id="miniapp-send-btn"
            style="width:100%;padding:11px;border-radius:10px;background:var(--accent-color);color:#fff;font-weight:700;">
            Send Data to Bot Chat
          </button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    const sendBtn = document.getElementById("miniapp-send-btn");
    const input = document.getElementById("miniapp-payload-input");
    sendBtn.onclick = () => {
      const val = input.value.trim() || "MiniApp Action Confirmed";
      modal.classList.add("hidden");
      if (botChat) {
        Store.addMessage(botChat.id, { sender: "me", text: `📲 [Mini App Data]: ${val}` });
        refreshUI(botChat.id);
        window.BotEngine.onUserMessage(botChat.id, val);
      }
    };
  }

  // ==================== PUBLIC API ====================
  window.BotEngine = {
    onUserMessage(chatId, text) {
      const chat = Store.getChatById(chatId);
      if (!chat) return;

      if (chatId === "chat_botfather") {
        handleBotFather(text);
      } else if (chatId === "chat_lobby_bot") {
        handleLobbyBot(text);
      } else if (chat.isBot) {
        handleCustomBot(chat, text);
      } else {
        handleHumanReply(chat, text);
      }
    },

    onCallbackQuery(chatId, msgId, callbackData) {
      handleCallbackQuery(chatId, msgId, callbackData);
    },

    openMiniApp
  };
})();
;
/* === js/chat.js === */
/* =========================================================
   TELECLONE INTERACTIVE CHAT CONTROLLER (MODULE 2)
   ========================================================= */

(function () {
  const $ = (id) => document.getElementById(id);

  const EMOJIS = [
    "😀", "😂", "😍", "🔥", "👍", "❤️", "🎉", "⚡",
    "🤖", "🚀", "💎", "📌", "😎", "🙏", "👏", "🤔",
    "😅", "🥳", "💯", "✨", "📢", "🔒", "📊", "💻"
  ];

  const els = {
    // Header
    statusEl: $("preview-chat-status"),
    searchToggleBtn: $("chat-search-toggle"),
    callBtn: $("chat-call-btn"),
    moreBtn: $("chat-more-btn"),
    moreMenu: $("chat-more-menu"),
    menuMuteLabel: $("chat-menu-mute-label"),
    // In-chat Search & Pin
    searchBar: $("in-chat-search-bar"),
    searchInput: $("in-chat-search-input"),
    searchCount: $("in-chat-search-count"),
    searchCloseBtn: $("in-chat-search-close"),
    pinnedBar: $("pinned-bar"),
    pinnedBarText: $("pinned-bar-text"),
    unpinBarBtn: $("unpin-bar-btn"),
    // Messages
    messagesContainer: $("messages-container"),
    scrollBottomBtn: $("scroll-bottom-btn"),
    // Reply/Edit Banner
    banner: $("composer-banner"),
    bannerTitle: $("composer-banner-title"),
    bannerText: $("composer-banner-text"),
    bannerClose: $("composer-banner-close"),
    // Popups
    botCmdPopup: $("bot-commands-popup"),
    botCmdList: $("bot-commands-list"),
    emojiPopup: $("emoji-popup"),
    emojiGrid: $("emoji-grid"),
    attachMenu: $("attach-menu"),
    sendOptionsMenu: $("send-options-menu"),
    fileInput: $("chat-file-input"),
    // Composer & Bot Bars
    botStartBar: $("bot-start-bar"),
    botStartBtn: $("bot-start-btn"),
    composer: $("chat-composer"),
    botMenuBtn: $("bot-menu-btn"),
    inputWrap: $("composer-input-wrap"),
    emojiBtn: $("emoji-btn"),
    msgInput: $("msg-input"),
    replyKbToggleBtn: $("reply-kb-toggle-btn"),
    attachBtn: $("attach-btn"),
    recordingBar: $("recording-bar"),
    recTimer: $("rec-timer"),
    recCancelBtn: $("rec-cancel-btn"),
    actionBtn: $("composer-action-btn"),
    botReplyKeyboard: $("bot-reply-keyboard"),
    // Message Context Menu
    msgContextMenu: $("msg-context-menu"),
    msgCtxEdit: $("msg-ctx-edit"),
    // Mini App Modal
    miniAppModal: $("mini-app-modal"),
    miniAppClose: $("mini-app-close")
  };

  // Local Chat State
  let replyingToMsg = null;
  let editingMsgId = null;
  let contextMsgId = null;
  let isRecording = false;
  let recSeconds = 0;
  let recInterval = null;
  let replyKbVisible = true;
  let inChatSearchQuery = "";
  let fileAttachMode = "file";
  let statusResetTimer = null;

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return window.App
      ? window.App.escapeHtml(str)
      : String(str || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  function getActiveChat() {
    return Store.getChatById(Store.getState().activeChatId);
  }

  function formatMessageText(rawText) {
    let html = escapeHtml(rawText || "");
    // Code blocks / inline code `...` (tap to copy)
    html = html.replace(/`([^`]+)`/g, '<code class="copyable-code" title="Tap to copy">$1</code>');
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *...*
    html = html.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    // Spoiler ||...||
    html = html.replace(/\|\|([^|]+)\|\|/g, '<span class="spoiler" title="Tap to reveal">$1</span>');
    // Clickable Bot Slash Commands (/newbot, /start, etc.)
    html = html.replace(/(^|\s)(\/[a-zA-Z0-9_]+)/g, '$1<span class="bot-cmd-link" data-cmd="$2">$2</span>');
    return html;
  }

  function closeAllPopups() {
    els.moreMenu.classList.add("hidden");
    els.botCmdPopup.classList.add("hidden");
    els.emojiPopup.classList.add("hidden");
    els.attachMenu.classList.add("hidden");
    els.sendOptionsMenu.classList.add("hidden");
    els.msgContextMenu.classList.add("hidden");
  }

  function resetComposerModes() {
    replyingToMsg = null;
    editingMsgId = null;
    els.banner.classList.add("hidden");
  }

  function updateActionButton() {
    const hasText = els.msgInput.value.trim().length > 0;
    if (isRecording || hasText || editingMsgId) {
      els.actionBtn.innerHTML = editingMsgId
        ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
        : '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></svg>';
      els.actionBtn.title = editingMsgId ? "Save edit" : "Send (Right-click for Silent/Schedule)";
    } else {
      els.actionBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>';
      els.actionBtn.title = "Record Voice Note";
    }
  }

  function autoResizeInput() {
    els.msgInput.style.height = "auto";
    els.msgInput.style.height = Math.min(els.msgInput.scrollHeight, 120) + "px";
  }

  function scrollToBottom(instant = false) {
    els.messagesContainer.scrollTo({
      top: els.messagesContainer.scrollHeight,
      behavior: instant ? "auto" : "smooth"
    });
  }

  function setTempStatus(text) {
    if (!els.statusEl) return;
    clearTimeout(statusResetTimer);
    els.statusEl.textContent = text;
    els.statusEl.style.color = "var(--accent-color)";
    statusResetTimer = setTimeout(() => {
      const chat = getActiveChat();
      if (chat) {
        els.statusEl.textContent = chat.statusText || "online";
        els.statusEl.style.color = "";
      }
    }, 1800);
  }

  // ==================== RENDERING ====================
  function renderPinnedBar(chat) {
    if (!chat.pinnedMessageId) {
      els.pinnedBar.classList.add("hidden");
      return;
    }
    const pinnedMsg = (chat.messages || []).find((m) => m.id === chat.pinnedMessageId);
    if (!pinnedMsg) {
      els.pinnedBar.classList.add("hidden");
      return;
    }
    els.pinnedBar.classList.remove("hidden");
    els.pinnedBarText.textContent =
      pinnedMsg.text || (pinnedMsg.attachment ? `📎 ${pinnedMsg.attachment.name || "Media"}` : "Pinned message");
  }

function renderAttachmentHtml(att, msg) {
    if (!att) return "";
    const srcStr = String(att.src || "");
    const nameStr = String(att.name || "");
    const isUploading = Boolean(att._uploading);
    const ttlSec = msg && msg.ttlSeconds ? Number(msg.ttlSeconds) : 0;
    const expAt = msg && msg.expiresAt ? Number(msg.expiresAt) : 0;
    const isTimed = Boolean(ttlSec > 0 || expAt > 0);
    const fmtTtl = (sec) => {
      const s = Math.max(0, Math.ceil(sec));
      if (s < 60) return s + "s";
      if (s < 3600) return Math.floor(s / 60) + "m";
      return Math.floor(s / 3600) + "h";
    };
    const timedAttrs = isTimed
      ? `data-protected="1" data-msg-id="${escapeHtml(String(msg.id || ""))}" data-chat-id="${escapeHtml(String(msg.chatId || ""))}" data-ttl-sec="${ttlSec}" data-expires-at="${expAt}" data-sender="${escapeHtml(String(msg.sender || "them"))}"`
      : "";
    const timedLabel = expAt
      ? `⏱️ ${fmtTtl((expAt - Date.now()) / 1000)} left`
      : `⏱️ ${fmtTtl(ttlSec)}`;
    const isVideo =
      att.type === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi)(\?.*)?$/i.test(srcStr) ||
      /\.(mp4|mov|m4v|mkv|3gp|avi)$/i.test(nameStr);

    const fmtAttSize = (item) => {
      if (!item) return "";
      if (typeof item.size === "string" && item.size.trim()) return item.size.trim();
      const b = Number(item.sizeBytes || item.size || 0);
      if (!Number.isFinite(b) || b <= 0) return "";
      if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + " MB";
      if (b >= 1024) return Math.round(b / 1024) + " KB";
      return b + " B";
    };

    if (att.type === "album" && Array.isArray(att.items) && att.items.length > 0) {
      const items = att.items.slice(0, 10);
      const count = items.length;
      const rowLayouts = {
        1: [1],
        2: [2],
        3: [1, 2],
        4: [2, 2],
        5: [2, 3],
        6: [3, 3],
        7: [2, 3, 2],
        8: [2, 3, 3],
        9: [3, 3, 3],
        10: [3, 4, 3]
      };
      const pattern = rowLayouts[count] || [3, 3, 4];
      let ptr = 0;
      const rowsHtml = pattern
        .map((cols) => {
          const slice = items.slice(ptr, ptr + cols);
          ptr += cols;
          const tilesHtml = slice
            .map((it, idxOffset) => {
              const globalIdx = ptr - slice.length + idxOffset;
              const itSrc = String(it.src || "");
              const itName = String(it.name || (it.type === "video" ? "video.mp4" : "photo.jpg"));
              const itIsVid =
                it.type === "video" ||
                /\.(mp4|mov|m4v|mkv|3gp|avi|webm)(\?.*)?$/i.test(itSrc) ||
                /\.(mp4|mov|m4v|mkv|3gp|avi|webm)$/i.test(itName);
              if (itIsVid) {
                return `
                  <div class="tc-album-tile msg-media-wrap msg-video-wrap" data-media-type="video" data-media-src="${escapeHtml(itSrc)}" data-media-name="${escapeHtml(itName)}" data-album-idx="${globalIdx}">
                    <video src="${escapeHtml(itSrc)}#t=0.1" class="msg-media-video tc-album-vid" preload="none" data-tc-lazy-vid="1" playsinline webkit-playsinline muted controlsList="nodownload"></video>
                    <div class="tc-album-center-ctrl">
                      <div class="msg-video-play-badge tc-album-play" aria-label="Play video">&#9654;</div>
                      <button type="button" class="tc-vid-dl-btn tc-album-dl" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" data-dl-size="${escapeHtml(fmtAttSize(it))}" title="Download video" aria-label="Download video">
                        <svg class="tc-dl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>
                      </button>
                    </div>
                    <button type="button" class="tc-album-more-btn" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" data-dl-size="${escapeHtml(fmtAttSize(it))}" title="Download options" aria-label="More">&#8942;</button>
                  </div>
                `;
              }
              return `
                <div class="tc-album-tile msg-media-wrap" data-media-type="photo" data-media-src="${escapeHtml(itSrc)}" data-media-name="${escapeHtml(itName)}" data-album-idx="${globalIdx}">
                  <img src="${escapeHtml(itSrc)}" alt="${escapeHtml(itName)}" class="msg-media-img tc-album-img" loading="lazy" decoding="async" draggable="false" />
                  <button type="button" class="tc-album-more-btn" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" title="Download" aria-label="More">&#8942;</button>
                </div>
              `;
            })
            .join("");
          return `<div class="tc-album-row tc-album-cols-${cols}">${tilesHtml}</div>`;
        })
        .join("");
      return `<div class="tc-album-grid ${isUploading ? "is-uploading" : ""}">${rowsHtml}</div>`;
    }

    if (att.type === "photo" && att.src) {
      return `
        <div class="msg-media-wrap ${isUploading ? "is-uploading" : ""} ${isTimed ? "is-timed-protected" : ""}" data-media-type="photo" data-media-src="${escapeHtml(att.src)}" data-media-name="${escapeHtml(att.name || "photo.jpg")}" ${timedAttrs}>
          <img src="${escapeHtml(att.src)}" alt="${escapeHtml(att.name || "Photo")}" class="msg-media-img" loading="lazy" decoding="async" draggable="false" />
          ${
            isUploading
              ? '<div class="msg-upload-overlay"><div class="msg-upload-spinner"></div></div>'
              : isTimed
              ? `<div class="tc-blur-shield"><div class="tc-blur-sparkles"></div><div class="tc-blur-center"><div class="tc-blur-orb"><svg class="tc-blur-ring" viewBox="0 0 60 60" aria-hidden="true"><circle class="tc-blur-ring-bg" cx="30" cy="30" r="27"/><circle class="tc-blur-ring-fg" cx="30" cy="30" r="27"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg></div><span class="tc-blur-sub">${timedLabel}</span></div></div>`
              : ""
          }
        </div>
      `;
    }
    if (isVideo && att.src) {
      return `
        <div class="msg-media-wrap msg-video-wrap ${isUploading ? "is-uploading" : ""} ${isTimed ? "is-timed-protected" : ""}" data-media-type="video" data-media-src="${escapeHtml(att.src)}" data-media-name="${escapeHtml(att.name || "video.mp4")}" ${timedAttrs}>
          <video src="${escapeHtml(att.src)}#t=0.1" class="msg-media-video" preload="none" data-tc-lazy-vid="1" playsinline webkit-playsinline muted controlsList="nodownload"></video>
          ${
            isUploading
              ? '<div class="msg-upload-overlay"><div class="msg-upload-spinner"></div></div>'
              : isTimed
              ? `<div class="tc-blur-shield"><div class="tc-blur-sparkles"></div><span class="tc-blur-kind">VIDEO</span><div class="tc-blur-center"><div class="tc-blur-orb"><svg class="tc-blur-ring" viewBox="0 0 60 60" aria-hidden="true"><circle class="tc-blur-ring-bg" cx="30" cy="30" r="27"/><circle class="tc-blur-ring-fg" cx="30" cy="30" r="27"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="9 7 19 12 9 17 9 7"/></svg></div><span class="tc-blur-sub">${timedLabel}</span></div></div>`
              : `<div class="msg-video-play-badge" aria-label="Play video">&#9654;</div><button type="button" class="tc-vid-dl-btn tc-vid-dl-pill" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "video.mp4")}" data-dl-size="${escapeHtml(fmtAttSize(att))}" data-dl-dur="${escapeHtml(att.duration || "")}" title="Download video" aria-label="Download video"><span class="tc-vid-dl-icon"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg></span><span class="tc-vid-dl-meta"><span class="tc-vid-dl-dur">${escapeHtml(att.duration || "Video")}</span><span class="tc-vid-dl-size">${escapeHtml(fmtAttSize(att) || "Download")}</span></span></button><button type="button" class="tc-vid-more-btn" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "video.mp4")}" data-dl-size="${escapeHtml(fmtAttSize(att))}" title="Downloads" aria-label="More">&#8942;</button>`
          }
        </div>
      `;
    }
    if (att.type === "voice") {
      const safeSrc = escapeHtml(att.src || "");
      const seedStr = String(att.src || "") + "|" + String(att.duration || "") + "|" + String((msg && msg.id) || "");
      let h = 2166136261;
      for (let i = 0; i < seedStr.length; i++) {
        h ^= seedStr.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const barCount = 28;
      let barsHtml = "";
      for (let i = 0; i < barCount; i++) {
        h ^= h << 13;
        h ^= h >>> 17;
        h ^= h << 5;
        const n = (h >>> 0) % 100;
        const env = Math.sin(((i + 1) / (barCount + 1)) * Math.PI);
        const pct = Math.max(18, Math.min(96, Math.round(22 + env * 34 + (n / 100) * 44)));
        barsHtml += `<span class="tc-v-bar" style="height:${pct}%"></span>`;
      }
      const playSvg = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="margin-left:2px"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
      return `
        <div class="msg-voice-card tc-tg-voice ${isUploading ? "is-uploading" : ""}" data-voice-src="${safeSrc}">
          <button class="voice-play-btn" type="button" data-voice-src="${safeSrc}" aria-label="Play voice">
            ${isUploading ? '<span class="msg-upload-mini-spin"></span>' : playSvg}
          </button>
          <div class="tc-v-body">
            <div class="voice-wave" role="slider" aria-label="Voice waveform" tabindex="0">
              <div class="tc-v-bars">${barsHtml}</div>
              <div class="voice-wave-progress"></div>
            </div>
            <div class="tc-v-foot">
              <span class="voice-duration">${escapeHtml(att.duration || "0:01")}</span>
              <span class="tc-v-dot"></span>
              <button class="tc-v-speed" type="button" title="Playback speed">1x</button>
            </div>
          </div>
        </div>
      `;
    }
    if (att.type === "location") {
      return `
        <div class="msg-file-card">
          <div class="msg-file-icon">📍</div>
          <div>
            <div class="msg-file-name">Shared Location</div>
            <div class="msg-file-size">${escapeHtml(att.coords || "Live Pin • Open Map")}</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="msg-file-card ${isUploading ? "is-uploading" : ""}">
        <div class="msg-file-icon">${isUploading ? '<span class="msg-upload-mini-spin"></span>' : "📄"}</div>
        <div style="flex:1;min-width:0;">
          <div class="msg-file-name">${escapeHtml(att.name || "Document.pdf")}</div>
          <div class="msg-file-size">${escapeHtml(isUploading ? "Uploading..." : (att.size || "File"))}</div>
        </div>
        ${
          att.src && !isUploading && !isTimed
            ? `<button type="button" class="msg-file-dl-btn" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "file")}" title="Download">⬇</button>`
            : ""
        }
      </div>
    `;
  }
  function renderPollHtml(msg) {
    if (!msg.poll) return "";

    const totalVotes = msg.poll.options.reduce((sum, o) => sum + o.votes, 0);
    const optionsHtml = msg.poll.options
      .map((opt, idx) => {
        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
        const isVoted = msg.poll.myVote === idx;
        return `
          <button class="poll-option-btn ${isVoted ? "voted" : ""}" data-poll-msg="${msg.id}" data-poll-opt="${idx}">
            <span>${isVoted ? "✓ " : ""}${escapeHtml(opt.text)}</span>
            <span style="font-size:12px;opacity:0.8;">${pct}% (${opt.votes})</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="msg-poll-card">
        <div class="poll-question">📊 ${escapeHtml(msg.poll.question)}</div>
        ${optionsHtml}
        <div style="font-size:11.5px;opacity:0.7;margin-top:4px;">${totalVotes} vote${totalVotes === 1 ? "" : "s"}</div>
      </div>
    `;
  }

  function renderReactionsHtml(msg) {
    const entries = Object.entries(msg.reactions || {});
    if (entries.length === 0) return "";
    return `
      <div class="msg-reactions">
        ${entries
          .map(
            ([emoji, info]) => `
            <button class="reaction-chip ${info.mine ? "mine" : ""}" data-react-msg="${msg.id}" data-react-emoji="${emoji}">
              <span>${emoji}</span><span>${info.count}</span>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  function renderInlineKeyboardHtml(msg) {
    if (!Array.isArray(msg.inlineKeyboard) || msg.inlineKeyboard.length === 0) return "";
    return `
      <div class="inline-keyboard">
        ${msg.inlineKeyboard
          .map(
            (row) => `
            <div class="inline-kb-row">
              ${row
                .map(
                  (btn) => `
                  <button class="inline-kb-btn" data-cb-msg="${msg.id}" data-cb-data="${escapeHtml(btn.callback_data || "")}">
                    ${escapeHtml(btn.text)}
                  </button>
                `
                )
                .join("")}
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  function renderBotCommandsList(chat, filter = "") {
    const cmds = (chat.botCommands || []).filter((c) =>
      c.command.toLowerCase().includes(filter.toLowerCase())
    );
    if (cmds.length === 0) {
      els.botCmdPopup.classList.add("hidden");
      return;
    }
    els.botCmdList.innerHTML = cmds
      .map(
        (c) => `
        <button class="bot-cmd-item" data-cmd-pick="${escapeHtml(c.command)}">
          <span class="bot-cmd-name">${escapeHtml(c.command)}</span>
          <span class="bot-cmd-desc">${escapeHtml(c.description)}</span>
        </button>
      `
      )
      .join("");
  }

  function renderReplyKeyboard(chat) {
    const kb = chat.replyKeyboard;
    const hasKb = Array.isArray(kb) && kb.length > 0;
    els.replyKbToggleBtn.classList.toggle("hidden", !hasKb);

    if (!hasKb || !replyKbVisible) {
      els.botReplyKeyboard.classList.add("hidden");
      return;
    }

    els.botReplyKeyboard.classList.remove("hidden");
    els.botReplyKeyboard.innerHTML = kb
      .map(
        (row) => `
        <div class="reply-kb-row">
          ${row.map((label) => `<button class="reply-kb-btn" data-reply-kb="${escapeHtml(label)}">${escapeHtml(label)}</button>`).join("")}
        </div>
      `
      )
      .join("");
  }

  function renderActiveChat(keepScroll = false) {
    const chat = getActiveChat();
    if (!chat) return;

    // Header mute label & status
    els.menuMuteLabel.textContent = chat.muted ? "Unmute Notifications" : "Mute Notifications";
    els.statusEl.style.color = "";
    els.statusEl.textContent = chat.statusText || "online";

    renderPinnedBar(chat);

    // Bot START bar vs Normal Composer
    const needsStart = chat.isBot && chat.botStarted === false && (!chat.messages || chat.messages.length === 0);
    const isChReadOnly = chat.type === "channel" && chat.myRole !== "owner" && chat.myRole !== "admin";
    els.botStartBar.classList.toggle("hidden", !needsStart);
    els.composer.classList.toggle("hidden", needsStart || isChReadOnly);
    if (window.TCChannelPro) window.TCChannelPro.syncChannelUI(chat);

    // Bot Menu button visibility
    const hasBotMenu = chat.isBot && Array.isArray(chat.botCommands) && chat.botCommands.length > 0;
    els.botMenuBtn.classList.toggle("hidden", !hasBotMenu);
    if (hasBotMenu) renderBotCommandsList(chat);

    renderReplyKeyboard(chat);

    // Render Messages
    const msgs = chat.messages || [];
    const searchQ = inChatSearchQuery.trim().toLowerCase();
    let matchCount = 0;

    if (msgs.length === 0) {
      if (chat.isBot) {
        els.messagesContainer.innerHTML = `
          <div class="bot-intro-card">
            <div style="font-size:34px;margin-bottom:8px;">🤖</div>
            <h3>What can ${escapeHtml(chat.name)} do?</h3>
            <p>${escapeHtml(chat.description || "Press START below to interact with this bot.")}</p>
          </div>
        `;
      } else {
        if (chat.type === "channel") {
          const isAdm = chat.myRole === "owner" || chat.myRole === "admin";
          els.messagesContainer.innerHTML = `
            <div class="bot-intro-card ch-empty-card">
              <div style="font-size:34px;margin-bottom:8px;">&#128226;</div>
              <h3>${escapeHtml(chat.name)}</h3>
              <p>${escapeHtml(chat.description || (isAdm ? "Channel created. Broadcast your first post below!" : "No posts in this channel yet."))}</p>
            </div>
          `;
        } else {
          els.messagesContainer.innerHTML = `<div class="date-divider">No messages here yet. Say hello!</div>`;
        }
      }
      els.searchCount.textContent = "";
      return;
    }

    /* TC_FAST_APPEND */
    const isChannel = chat.type === "channel";
    const buildMsgRowHtml = (msg) => {
      const isMe = !isChannel && msg.sender === "me";
      const isMatch = searchQ && (msg.text || "").toLowerCase().includes(searchQ);
      if (isMatch) matchCount++;

      const replyHtml = msg.replyTo
        ? `
          <div class="msg-reply-box" data-reply-id="${escapeHtml(String(msg.replyTo.id || ""))}" data-reply-text="${escapeHtml(msg.replyTo.text || "")}" data-reply-author="${escapeHtml(msg.replyTo.author || "")}">
            <span class="msg-reply-author">${escapeHtml(msg.replyTo.author)}</span>
            <span class="msg-reply-snippet">${escapeHtml(msg.replyTo.text)}</span>
          </div>
        `
        : "";

      const fwdInfo = window.TCChatEnhancements
        ? window.TCChatEnhancements.parseForwarded(msg.text)
        : null;
      const forwardHtml = fwdInfo
        ? window.TCChatEnhancements.renderForwardHeader(fwdInfo)
        : "";
      const displayText = fwdInfo ? fwdInfo.body : (msg.text || "");
      const ticks = isMe
        ? msg.status === "sending"
          ? '<span class="msg-tick-sending" title="Sending">&#128338;</span>'
          : msg.status === "failed"
          ? '<span class="msg-tick-failed" title="Failed">&#10071;</span>'
          : msg.status === "read"
          ? "&#10003;&#10003;"
          : "&#10003;"
        : "";

      const chAuthorHtml = isChannel
        ? `<div class="ch-post-author">${escapeHtml(chat.name)}</div>`
        : (!isMe && chat.type === "group" && msg.senderName ? `<div class="msg-sender-name">${escapeHtml(msg.senderName)}</div>` : "");

      const chViewsHtml = isChannel
        ? `<span class="ch-post-views">&#128065; ${Number(msg.viewsCount || 1)}</span>`
        : "";
      const chSignHtml = isChannel && chat.signMessages && msg.senderName
        ? `<span class="ch-post-sign">${escapeHtml(msg.senderName)},</span>`
        : "";
      const chCommentsHtml = isChannel && chat.commentsEnabled !== false && !String(msg.id).startsWith("temp_")
        ? `<button type="button" class="ch-comments-bar" data-ch-comments="${escapeHtml(String(msg.id))}">
             <span>&#128172; ${Number(msg.commentsCount || 0) > 0 ? (Number(msg.commentsCount) + (Number(msg.commentsCount) === 1 ? " Comment" : " Comments")) : "Leave a comment"}</span>
             <span class="ch-comments-arrow">&rsaquo;</span>
           </button>`
        : "";
      const chShareHtml = isChannel && !String(msg.id).startsWith("temp_")
        ? `<button type="button" class="ch-share-fab" data-ch-share="${escapeHtml(String(msg.id))}" title="Forward">&#8618;</button>`
        : "";

      return `
        <div class="msg-row ${isMe ? "outgoing" : "incoming"} ${isChannel ? "channel-post" : ""} ${isMatch ? "highlight" : ""} ${msg.status === "sending" ? "is-sending" : ""} ${msg.status === "failed" ? "is-failed" : ""}" data-msg-id="${msg.id}">
          <div class="msg-bubble" data-msg-id="${msg.id}">
            ${chAuthorHtml}
            ${forwardHtml}
            ${replyHtml}
            ${renderAttachmentHtml(msg.attachment, msg)}
            ${renderPollHtml(msg)}
            ${displayText ? `<div class="msg-text">${formatMessageText(displayText)}</div>` : ""}
            ${renderReactionsHtml(msg)}
            <div class="msg-meta">
              ${chViewsHtml}
              ${chSignHtml}
              ${msg.silent ? '<span title="Sent silently">&#128277;</span>' : ""}
              ${msg.edited ? "<span>edited</span>" : ""}
              <span>${escapeHtml(msg.time)}</span>
              ${ticks ? `<span>${ticks}</span>` : ""}
            </div>
            ${chCommentsHtml}
          </div>
          ${chShareHtml}
          ${renderInlineKeyboardHtml(msg)}
        </div>
      `;
    };

    // Fast-path: same chat + only new message(s) added at bottom -> append ONLY the new node(s) with ZERO full DOM diff/blink
    const mc = els.messagesContainer;
    const sameChat = mc.dataset.tcChatId === String(chat.id);
    if (sameChat && !searchQ) {
      const domRows = mc.querySelectorAll(":scope > .msg-row[data-msg-id]");
      if (domRows.length > 0 && msgs.length > domRows.length) {
        let prefixOk = true;
        for (let i = 0; i < domRows.length; i++) {
          if (domRows[i].getAttribute("data-msg-id") !== String(msgs[i].id)) {
            prefixOk = false;
            break;
          }
        }
        if (prefixOk) {
          const distFromBottom = mc.scrollHeight - mc.scrollTop - mc.clientHeight;
          const wasNearBottom = distFromBottom < 140;
          const tmp = document.createElement("div");
          const frag = document.createDocumentFragment();
          for (let i = domRows.length; i < msgs.length; i++) {
            tmp.innerHTML = buildMsgRowHtml(msgs[i]);
            const rowEl = tmp.firstElementChild;
            if (rowEl) {
              rowEl.dataset.tcRawHtml = rowEl.innerHTML;
              frag.appendChild(rowEl);
            }
          }
          mc.appendChild(frag);
          const lastNew = msgs[msgs.length - 1];
          if (!keepScroll && (wasNearBottom || (lastNew && lastNew.sender === "me"))) {
            mc.scrollTop = mc.scrollHeight;
          }
          els.searchCount.textContent = "";
          updateActionButton();
          return;
        }
      }
    }

    const htmlParts = [`<div class="date-divider">Today</div>`];
    msgs.forEach((msg) => htmlParts.push(buildMsgRowHtml(msg)));

    mc.dataset.tcChatId = String(chat.id);
    els.messagesContainer.innerHTML = htmlParts.join("");
    els.searchCount.textContent = searchQ ? `${matchCount} found` : "";

    if (!keepScroll) {
      scrollToBottom(true);
    }
    updateActionButton();
  }

  // ==================== SENDING MESSAGES ====================
  function sendCurrentMessage({ silent = false, scheduleMs = 0, customText = null } = {}) {
    const chat = getActiveChat();
    if (!chat) return;

    const text = (customText !== null ? customText : els.msgInput.value).trim();
    if (!text) return;

    // Edit Mode
    if (editingMsgId && customText === null) {
      Store.editMessage(chat.id, editingMsgId, text);
      els.msgInput.value = "";
      autoResizeInput();
      resetComposerModes();
      if (window.App) window.App.renderAll();
      renderActiveChat(true);
      toast("Message edited");
      return;
    }

    // Scheduled Send
    if (scheduleMs > 0) {
      const targetChatId = chat.id;
      const replySnapshot = replyingToMsg;
      els.msgInput.value = "";
      autoResizeInput();
      resetComposerModes();
      toast(`Scheduled! Auto-sending in ${Math.round(scheduleMs / 1000)}s...`);

      setTimeout(() => {
        Store.addMessage(targetChatId, {
          sender: "me",
          text: `📅 ${text}`,
          replyTo: replySnapshot
        });
        if (window.App) window.App.renderAll();
        if (Store.getState().activeChatId === targetChatId) renderActiveChat();
        if (window.BotEngine) window.BotEngine.onUserMessage(targetChatId, text);
        toast("Scheduled message sent!");
      }, scheduleMs);
      return;
    }

    // Standard / Silent Send
    if (!silent && chat.type === "channel" && window.TCChannelPro && window.TCChannelPro.isSilentMode(chat.id)) {
      silent = true;
    }
    Store.addMessage(chat.id, {
      sender: "me",
      text,
      silent,
      replyTo: replyingToMsg
    });

    if (customText === null) {
      els.msgInput.value = "";
      autoResizeInput();
    }
    resetComposerModes();
    closeAllPopups();

    if (window.App) window.App.renderAll();
    renderActiveChat();

    if (silent) toast("Sent without sound 🔕");

    // Pass to BotEngine / Auto-reply
    if (window.BotEngine) {
      window.BotEngine.onUserMessage(chat.id, text);
    }
  }

  // ==================== REAL VOICE RECORDER ====================
  async function startVoiceRecording() {
    if (isRecording) return;
    const ok = window.TCVoice ? await window.TCVoice.start() : false;
    if (!ok) return;

    isRecording = true;
    recSeconds = 0;
    els.recTimer.textContent = "0:00";
    els.inputWrap.classList.add("hidden");
    els.recordingBar.classList.remove("hidden");
    updateActionButton();

    recInterval = setInterval(() => {
      recSeconds++;
      const mins = Math.floor(recSeconds / 60);
      const secs = String(recSeconds % 60).padStart(2, "0");
      els.recTimer.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  async function stopVoiceRecording(send = false) {
    if (!isRecording) return;
    clearInterval(recInterval);
    const duration = els.recTimer.textContent;
    isRecording = false;
    els.recordingBar.classList.add("hidden");
    els.inputWrap.classList.remove("hidden");
    updateActionButton();

    if (!send) {
      if (window.TCVoice) await window.TCVoice.cancel();
      toast("Recording cancelled");
      return;
    }

    const chat = getActiveChat();
    if (!chat) {
      if (window.TCVoice) await window.TCVoice.cancel();
      return;
    }

    toast("Uploading voice note...");
    const finalDur = duration === "0:00" ? "0:01" : duration;
    const attachment = window.TCVoice ? await window.TCVoice.stopAndUpload(finalDur) : null;
    if (!attachment || !attachment.src) {
      toast("Could not record or upload voice note");
      return;
    }

    Store.addMessage(chat.id, {
      sender: "me",
      text: "",
      attachment
    });
    if (window.App) window.App.renderAll();
    renderActiveChat();
    toast("Voice message sent");
  }
  // ==================== MESSAGE CONTEXT MENU ====================
  function openMsgContextMenu(msgId, x, y) {
    const chat = getActiveChat();
    if (!chat) return;
    const msg = (chat.messages || []).find((m) => m.id === msgId);
    if (!msg) return;

    contextMsgId = msgId;
    // Sirf apne text messages edit ho sakte hain
    els.msgCtxEdit.classList.toggle("hidden", msg.sender !== "me" || !msg.text);

    els.msgContextMenu.classList.remove("hidden");
    const w = els.msgContextMenu.offsetWidth || 225;
    const h = els.msgContextMenu.offsetHeight || 290;
    els.msgContextMenu.style.left = `${Math.max(10, Math.min(x, window.innerWidth - w - 10))}px`;
    els.msgContextMenu.style.top = `${Math.max(10, Math.min(y, window.innerHeight - h - 10))}px`;
  }

  // ==================== EVENT BINDINGS ====================
  function initEmojiGrid() {
    els.emojiGrid.innerHTML = EMOJIS.map(
      (e) => `<button class="emoji-cell" type="button" data-emoji="${e}">${e}</button>`
    ).join("");
  }

  function bindEvents() {
    // Header Actions
    els.callBtn.addEventListener("click", () => {
      const chat = getActiveChat();
      toast(`Calling ${chat ? chat.name : "..."} (Voice Call UI — Module 3)`);
    });

    els.searchToggleBtn.addEventListener("click", () => {
      els.searchBar.classList.toggle("hidden");
      if (!els.searchBar.classList.contains("hidden")) {
        els.searchInput.focus();
      } else {
        inChatSearchQuery = "";
        els.searchInput.value = "";
        renderActiveChat(true);
      }
    });

    els.searchInput.addEventListener("input", (e) => {
      inChatSearchQuery = e.target.value;
      renderActiveChat(true);
    });

    els.searchCloseBtn.addEventListener("click", () => {
      inChatSearchQuery = "";
      els.searchInput.value = "";
      els.searchBar.classList.add("hidden");
      renderActiveChat(true);
    });

    els.moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.moreMenu.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.moreMenu.classList.remove("hidden");
    });

    els.moreMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".chat-dropdown-item");
      if (!item) return;
      const chat = getActiveChat();
      if (!chat) return;
      const act = item.dataset.chatAction;
      closeAllPopups();

      if (act === "mute") {
        const muted = Store.toggleMute(chat.id);
        if (window.App) window.App.renderAll();
        renderActiveChat(true);
        toast(muted ? "Chat muted" : "Chat unmuted");
      } else if (act === "search") {
        els.searchBar.classList.remove("hidden");
        els.searchInput.focus();
      } else if (act === "auto-delete") {
        toast("Auto-Delete Timer set to 24 hours (Demo)");
      } else if (act === "clear") {
        Store.clearHistory(chat.id);
        if (window.App) window.App.renderAll();
        renderActiveChat();
        toast("Chat history cleared");
      }
    });

    // Pinned Bar Click / Unpin
    els.pinnedBar.addEventListener("click", (e) => {
      if (e.target === els.unpinBarBtn) return;
      const chat = getActiveChat();
      if (!chat || !chat.pinnedMessageId) return;
      const row = els.messagesContainer.querySelector(`.msg-row[data-msg-id="${chat.pinnedMessageId}"]`);
      if (row) {
        row.scrollIntoView({ behavior: "smooth", block: "center" });
        row.classList.add("highlight");
        setTimeout(() => row.classList.remove("highlight"), 1400);
      }
    });

    els.unpinBarBtn.addEventListener("click", () => {
      const chat = getActiveChat();
      if (!chat) return;
      Store.pinMessage(chat.id, null);
      renderPinnedBar(chat);
      toast("Message unpinned");
    });

    // Scroll to bottom button
    els.messagesContainer.addEventListener("scroll", () => {
      const dist =
        els.messagesContainer.scrollHeight -
        els.messagesContainer.scrollTop -
        els.messagesContainer.clientHeight;
      els.scrollBottomBtn.classList.toggle("hidden", dist < 160);
    });
    els.scrollBottomBtn.addEventListener("click", () => scrollToBottom(false));

    // Messages Container Interactive Clicks
    els.messagesContainer.addEventListener("click", (e) => {
      const chat = getActiveChat();
      if (!chat) return;

      // 1. Copyable code / token
      const codeEl = e.target.closest(".copyable-code");
      if (codeEl) {
        navigator.clipboard?.writeText(codeEl.textContent).catch(() => {});
        toast("Copied to clipboard! 📋");
        return;
      }

      // 2. Spoiler toggle
      const spoilerEl = e.target.closest(".spoiler");
      if (spoilerEl) {
        spoilerEl.classList.toggle("revealed");
        return;
      }

      // 3. Clickable /command inside message
      const cmdLink = e.target.closest(".bot-cmd-link");
      if (cmdLink) {
        sendCurrentMessage({ customText: cmdLink.dataset.cmd });
        return;
      }

      // 4. Inline Keyboard Callback Button
      const kbBtn = e.target.closest(".inline-kb-btn");
      if (kbBtn) {
        if (window.BotEngine) {
          window.BotEngine.onCallbackQuery(chat.id, kbBtn.dataset.cbMsg, kbBtn.dataset.cbData);
        }
        return;
      }

      // 5. Poll Vote
      const pollBtn = e.target.closest(".poll-option-btn");
      if (pollBtn) {
        Store.votePoll(chat.id, pollBtn.dataset.pollMsg, Number(pollBtn.dataset.pollOpt));
        renderActiveChat(true);
        return;
      }

      // 6. Reaction Chip Toggle
      const reactChip = e.target.closest(".reaction-chip");
      if (reactChip) {
        Store.toggleReaction(chat.id, reactChip.dataset.reactMsg, reactChip.dataset.reactEmoji);
        renderActiveChat(true);
        return;
      }

      // 7. Voice Play Simulation
      const playBtn = e.target.closest(".voice-play-btn");
      if (playBtn) {
        const playing = playBtn.textContent === "⏸";
        playBtn.textContent = playing ? "▶" : "⏸";
        if (!playing) {
          setTimeout(() => (playBtn.textContent = "▶"), 2500);
        }
        return;
      }

      // 8. Message Bubble Click -> Open Context Menu (Mobile & Desktop friendly)
      const bubble = e.target.closest(".msg-bubble");
      if (bubble) {
        e.stopPropagation();
        openMsgContextMenu(bubble.dataset.msgId, e.clientX, e.clientY);
      }
    });

    // Double-Click Quick ❤️ Reaction
    els.messagesContainer.addEventListener("dblclick", (e) => {
      const bubble = e.target.closest(".msg-bubble");
      const chat = getActiveChat();
      if (!bubble || !chat) return;
      closeAllPopups();
      Store.toggleReaction(chat.id, bubble.dataset.msgId, "❤️");
      renderActiveChat(true);
    });

    // Right-Click on Message Bubble
    els.messagesContainer.addEventListener("contextmenu", (e) => {
      const bubble = e.target.closest(".msg-bubble");
      if (!bubble) return;
      e.preventDefault();
      openMsgContextMenu(bubble.dataset.msgId, e.clientX, e.clientY);
    });

    // Message Context Menu Actions
    els.msgContextMenu.addEventListener("click", (e) => {
      const chat = getActiveChat();
      if (!chat || !contextMsgId) return;
      const msg = (chat.messages || []).find((m) => m.id === contextMsgId);
      if (!msg) return;

      const reactBtn = e.target.closest(".quick-react-btn");
      if (reactBtn) {
        Store.toggleReaction(chat.id, contextMsgId, reactBtn.dataset.react);
        closeAllPopups();
        renderActiveChat(true);
        return;
      }

      const item = e.target.closest(".context-item");
      if (!item) return;
      const act = item.dataset.msgCtx;
      closeAllPopups();

     if (act === "reply") {
        editingMsgId = null;
        replyingToMsg = {
          id: msg.id,
          author: msg.sender === "me" ? "You" : msg.senderName || chat.name,
          text: msg.text || (msg.attachment ? `📎 ${msg.attachment.label || msg.attachment.name}` : "Message")
        };
        els.bannerTitle.textContent = `Reply to ${replyingToMsg.author}`;
        els.bannerText.textContent = replyingToMsg.text;
        els.banner.classList.remove("hidden");
        els.msgInput.focus();
      }
       else if (act === "edit") {
        replyingToMsg = null;
        editingMsgId = msg.id;
        els.bannerTitle.textContent = "Edit Message";
        els.bannerText.textContent = msg.text;
        els.banner.classList.remove("hidden");
        els.msgInput.value = msg.text;
        autoResizeInput();
        updateActionButton();
        els.msgInput.focus();
      } else if (act === "pin") {
        Store.pinMessage(chat.id, msg.id);
        renderPinnedBar(chat);
        toast("Message pinned 📌");
      } else if (act === "copy") {
        const parsed = window.TCChatEnhancements
          ? window.TCChatEnhancements.parseForwarded(msg.text)
          : null;
        const cleanCopy = parsed ? parsed.body : (msg.text || "");
        navigator.clipboard?.writeText(cleanCopy).catch(() => {});
        toast("Text copied!");
      } else if (act === "forward") {
        if (window.TCChatEnhancements) {
          window.TCChatEnhancements.openForwardModal([msg], chat);
        }
      } else if (act === "select") {
        if (window.TCChatEnhancements) {
          window.TCChatEnhancements.enterSelectMode(msg.id);
        }
      } else if (act === "delete") {
        Store.deleteMessage(chat.id, msg.id);
        if (window.App) window.App.renderAll();
        renderActiveChat(true);
        toast("Message deleted");
      }
    });

    // Banner Cancel
    els.bannerClose.addEventListener("click", () => {
      if (editingMsgId) els.msgInput.value = "";
      resetComposerModes();
      autoResizeInput();
      updateActionButton();
    });

    // Bot START Button
    els.botStartBtn.addEventListener("click", () => {
      const chat = getActiveChat();
      if (!chat) return;
      Store.markBotStarted(chat.id);
      sendCurrentMessage({ customText: "/start" });
    });

    // Bot Menu Button (/)
    els.botMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const chat = getActiveChat();
      if (!chat) return;
      const willOpen = els.botCmdPopup.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) {
        renderBotCommandsList(chat, "");
        els.botCmdPopup.classList.remove("hidden");
      }
    });

    els.botCmdList.addEventListener("click", (e) => {
      const item = e.target.closest(".bot-cmd-item");
      if (!item) return;
      els.botCmdPopup.classList.add("hidden");
      sendCurrentMessage({ customText: item.dataset.cmdPick });
    });

    // Composer Input Typing & Enter Key
    els.msgInput.addEventListener("input", () => {
      autoResizeInput();
      updateActionButton();

      const chat = getActiveChat();
      const val = els.msgInput.value;
      if (chat && chat.isBot && val.startsWith("/")) {
        renderBotCommandsList(chat, val);
        if (els.botCmdList.children.length > 0) {
          els.botCmdPopup.classList.remove("hidden");
        }
      } else {
        els.botCmdPopup.classList.add("hidden");
      }
    });

    els.msgInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendCurrentMessage();
      }
    });

    // Emoji Popup
    els.emojiBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.emojiPopup.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.emojiPopup.classList.remove("hidden");
    });

    els.emojiGrid.addEventListener("click", (e) => {
      const cell = e.target.closest(".emoji-cell");
      if (!cell) return;
      els.msgInput.value += cell.dataset.emoji;
      updateActionButton();
      els.msgInput.focus();
    });

    // Attachment Menu & File Picker
    els.attachBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.attachMenu.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.attachMenu.classList.remove("hidden");
    });

    els.attachMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".attach-item");
      if (!item) return;
      const chat = getActiveChat();
      if (!chat) return;
      const type = item.dataset.attach;
      closeAllPopups();

      if (type === "photo" || type === "file") {
        fileAttachMode = type;
        els.fileInput.accept = type === "photo" ? "image/*" : "*/*";
        els.fileInput.click();
      } else if (type === "poll") {
        const question = prompt("Poll Question:", "How do you like TeleClone?");
        if (!question) return;
        const optRaw = prompt("Options (separated by commas):", "Awesome 🔥, Looks great 👍, Need more features");
        const opts = (optRaw || "Yes,No")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 5)
          .map((text) => ({ text, votes: 0 }));
        Store.addMessage(chat.id, {
          sender: "me",
          text: "",
          poll: { question, options: opts, myVote: null }
        });
        if (window.App) window.App.renderAll();
        renderActiveChat();
      } else if (type === "location") {
        Store.addMessage(chat.id, {
          sender: "me",
          text: "",
          attachment: { type: "location", coords: "31.1497° N, 72.6832° E", label: "Location" }
        });
        if (window.App) window.App.renderAll();
        renderActiveChat();
        toast("Location shared 📍");
      }
    });

    els.fileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      const chat = getActiveChat();
      if (!file || !chat) return;

      const sizeKB = file.size > 1024 * 1024
        ? (file.size / (1024 * 1024)).toFixed(1) + " MB"
        : Math.max(1, Math.round(file.size / 1024)) + " KB";

      if (fileAttachMode === "photo" && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          Store.addMessage(chat.id, {
            sender: "me",
            text: els.msgInput.value.trim(),
            attachment: { type: "photo", name: file.name, size: sizeKB, src: reader.result, label: "Photo" }
          });
          els.msgInput.value = "";
          if (window.App) window.App.renderAll();
          renderActiveChat();
        };
        reader.readAsDataURL(file);
      } else {
        Store.addMessage(chat.id, {
          sender: "me",
          text: els.msgInput.value.trim(),
          attachment: { type: "file", name: file.name, size: sizeKB, label: file.name }
        });
        els.msgInput.value = "";
        if (window.App) window.App.renderAll();
        renderActiveChat();
      }
      e.target.value = "";
    });

    // Main Action Button (Send OR Record Voice) + Right-Click Send Options
    els.actionBtn.addEventListener("click", () => {
      if (isRecording) {
        stopVoiceRecording(true);
      } else if (els.msgInput.value.trim().length > 0 || editingMsgId) {
        sendCurrentMessage();
      } else {
        startVoiceRecording();
      }
    });

    els.actionBtn.addEventListener("contextmenu", (e) => {
      if (els.msgInput.value.trim().length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      closeAllPopups();
      els.sendOptionsMenu.classList.remove("hidden");
    });

    els.sendOptionsMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".attach-item");
      if (!item) return;
      const mode = item.dataset.sendMode;
      closeAllPopups();
      if (mode === "silent") sendCurrentMessage({ silent: true });
      if (mode === "schedule") sendCurrentMessage({ scheduleMs: 10000 });
    });

    els.recCancelBtn.addEventListener("click", () => stopVoiceRecording(false));

    // Bot Reply Keyboard Toggle & Button Clicks
    els.replyKbToggleBtn.addEventListener("click", () => {
      replyKbVisible = !replyKbVisible;
      const chat = getActiveChat();
      if (chat) renderReplyKeyboard(chat);
    });

    els.botReplyKeyboard.addEventListener("click", (e) => {
      const btn = e.target.closest(".reply-kb-btn");
      if (!btn) return;
      sendCurrentMessage({ customText: btn.dataset.replyKb });
    });

    // Mini App Close
    els.miniAppClose.addEventListener("click", () => {
      els.miniAppModal.classList.add("hidden");
    });

    els.miniAppModal.addEventListener("click", (e) => {
      if (e.target === els.miniAppModal) {
        els.miniAppModal.classList.add("hidden");
      }
    });

    // Global click closes popups
    document.addEventListener("click", (e) => {
      if (
        !els.moreMenu.contains(e.target) &&
        !els.botCmdPopup.contains(e.target) &&
        !els.emojiPopup.contains(e.target) &&
        !els.attachMenu.contains(e.target) &&
        !els.sendOptionsMenu.contains(e.target) &&
        !els.msgContextMenu.contains(e.target)
      ) {
        closeAllPopups();
      }
    });
  }

  // ==================== HOOK INTO MODULE 1 ====================
  window.onChatOpened = function () {
    resetComposerModes();
    closeAllPopups();
    if (isRecording) stopVoiceRecording(false);
    inChatSearchQuery = "";
    els.searchInput.value = "";
    els.searchBar.classList.add("hidden");
    replyKbVisible = true;
    renderActiveChat();
  };

  window.ChatUI = {
    renderActiveChat,
    setTempStatus
  };

  initEmojiGrid();
  bindEvents();
  if (Store.getState().activeChatId) {
    renderActiveChat();
  }
})();
;
/* === js/social.js === */
/* =========================================================
   TELECLONE SOCIAL, STORIES, INFO PANEL & CALLS (MODULE 3)
   ========================================================= */

(function () {
  const $ = (id) => document.getElementById(id);

  const STORY_GRADIENTS = [
    "linear-gradient(155deg, #667eea, #764ba2)",
    "linear-gradient(155deg, #11998e, #38ef7d)",
    "linear-gradient(155deg, #fc466b, #3f5efb)",
    "linear-gradient(155deg, #f7971e, #ffd200)",
    "linear-gradient(155deg, #0f2027, #203a43, #2c5364)"
  ];

  const DEFAULT_STORY_CONTENT = {
    st_2: { text: "🤖 Create unlimited bots & API tokens right inside TeleClone with /newbot!", time: "25m ago", bg: STORY_GRADIENTS[0] },
    st_3: { text: "🔥 TeleClone Stories are now live!", time: "1h ago", bg: STORY_GRADIENTS[2] },
    st_4: { text: "💻 Tip: You can now add your custom @bots directly into any Group and assign Admin rights!", time: "2h ago", bg: STORY_GRADIENTS[1] },
    st_5: { text: "📢 Tech News: WebSockets + Webhook engine coming in Phase 2!", time: "4h ago", bg: STORY_GRADIENTS[4] },
    st_6: { text: "☕ Late night coding session...", time: "6h ago", bg: STORY_GRADIENTS[3] }
  };

  const els = {
    // Chat Info Panel
    infoPanel: $("info-panel"),
    infoCloseBtn: $("info-panel-close"),
    infoHeading: $("info-panel-heading"),
    infoBody: $("info-panel-body"),
    // Story Viewer
    storyViewer: $("story-viewer"),
    storyProgressFill: $("story-progress-fill"),
    storyAvatar: $("story-viewer-avatar"),
    storyName: $("story-viewer-name"),
    storyTime: $("story-viewer-time"),
    storyCloseBtn: $("story-viewer-close"),
    storyCanvas: $("story-viewer-canvas"),
    storyText: $("story-viewer-text"),
    storyReplyInput: $("story-reply-input"),
    storyLikeBtn: $("story-like-btn"),
    storySendReplyBtn: $("story-send-reply-btn"),
    // Generic Modal
    modal: $("app-modal"),
    modalTitle: $("app-modal-title"),
    modalCloseBtn: $("app-modal-close"),
    modalBody: $("app-modal-body"),
    // Call Overlay
    callOverlay: $("call-overlay"),
    callAvatar: $("call-avatar"),
    callName: $("call-name"),
    callStatus: $("call-status"),
    callMuteBtn: $("call-mute-btn"),
    callSpeakerBtn: $("call-speaker-btn"),
    callVideoBtn: $("call-video-btn"),
    callEndBtn: $("call-end-btn")
  };

  let activeInfoTab = "members";
  let storyTimer = null;
  let currentStoryId = null;
  let callState = null;
  let callTimer = null;
  let callSeconds = 0;

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  function openModal(title, html) {
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = html;
    els.modal.classList.remove("hidden");
  }

  function closeModal() {
    els.modal.classList.add("hidden");
  }

  // ==================== 1. STORIES VIEWER & CREATOR ====================
  function openAddStoryModal() {
    let selectedBg = STORY_GRADIENTS[0];
    openModal(
      "Create Your Story",
      `
      <div class="form-group">
        <label class="form-label">Story Caption / Status</label>
        <textarea id="new-story-text" class="form-textarea" rows="3" placeholder="What's on your mind?"></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Background Gradient</label>
        <div id="story-bg-picker" style="display:flex;gap:10px;">
          ${STORY_GRADIENTS.map(
            (g, i) => `
            <button type="button" data-bg-idx="${i}" style="width:38px;height:38px;border-radius:50%;background:${g};border:${i === 0 ? "3px solid var(--accent-color)" : "2px solid transparent"};"></button>
          `
          ).join("")}
        </div>
      </div>
      <button id="publish-story-btn" class="primary-btn">Publish Story</button>
    `
    );

    const picker = $("story-bg-picker");
    picker.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-bg-idx]");
      if (!btn) return;
      selectedBg = STORY_GRADIENTS[Number(btn.dataset.bgIdx)];
      picker.querySelectorAll("button").forEach((b) => (b.style.border = "2px solid transparent"));
      btn.style.border = "3px solid var(--accent-color)";
    });

    $("publish-story-btn").addEventListener("click", () => {
      const text = $("new-story-text").value.trim();
      if (!text) return toast("Please write something for your story");
      const st = Store.updateMyStory(text, selectedBg);
      closeModal();
      if (window.App) window.App.renderAll();
      toast("Story published! ✨");
      if (st) viewStoryCard(st);
    });
  }

  function closeStoryViewer() {
    clearInterval(storyTimer);
    storyTimer = null;
    currentStoryId = null;
    els.storyViewer.classList.add("hidden");
    els.storyReplyInput.value = "";
  }

  function viewStoryCard(story) {
    currentStoryId = story.id;
    const fallback = DEFAULT_STORY_CONTENT[story.id] || {
      text: `✨ ${story.name}'s Story`,
      time: "Recently",
      bg: STORY_GRADIENTS[0]
    };

    const text = story.text || fallback.text;
    const bg = story.bg || fallback.bg;
    const time = story.time || fallback.time;

    els.storyAvatar.textContent = story.initials;
    els.storyAvatar.style.background = story.color;
    els.storyName.textContent = story.name;
    els.storyTime.textContent = time;
    els.storyCanvas.style.background = bg;
    els.storyText.textContent = text;
    els.storyLikeBtn.textContent = story.liked ? "❤️" : "🤍";
    els.storyProgressFill.style.width = "0%";
    els.storyViewer.classList.remove("hidden");

    if (!story.isMine) {
      Store.markStorySeen(story.id);
      if (window.App) window.App.renderAll();
    }

    clearInterval(storyTimer);
    let pct = 0;
    storyTimer = setInterval(() => {
      if (document.activeElement === els.storyReplyInput) return; // Pause while typing reply
      pct += 1.6;
      els.storyProgressFill.style.width = Math.min(pct, 100) + "%";
      if (pct >= 100) {
        closeStoryViewer();
      }
    }, 100);
  }

  function openStory(storyId) {
    const story = Store.getState().stories.find((s) => s.id === storyId);
    if (!story) return;
    if (story.isMine && !story.text) {
      openAddStoryModal();
    } else if (story.isMine) {
      viewStoryCard(story);
    } else {
      viewStoryCard(story);
    }
  }

  // ==================== 2. CHAT / GROUP / BOT INFO PANEL ====================
  function renderInfoPanel() {
    const chat = Store.getChatById(Store.getState().activeChatId);
    if (!chat) {
      els.infoPanel.classList.add("hidden");
      return;
    }

    Store.ensureSocialData();

    els.infoHeading.textContent =
      chat.type === "group"
        ? "Group Info"
        : chat.type === "channel"
        ? "Channel Info"
        : chat.isBot
        ? "Bot Info"
        : "User Info";

    // Build available tabs
    const tabs = [];
    if (chat.type === "group") tabs.push({ id: "members", label: "Members" });
    if (chat.isBot) tabs.push({ id: "commands", label: "Commands" });
    tabs.push({ id: "media", label: "Media" }, { id: "files", label: "Files" }, { id: "links", label: "Links" });

    if (!tabs.some((t) => t.id === activeInfoTab)) {
      activeInfoTab = tabs[0].id;
    }

    const secretBlock = chat.isSecret
      ? `
        <div class="secret-banner">
          <strong>🔒 End-to-End Encrypted Secret Chat</strong><br/>
          Self-Destruct Timer: <strong>${esc(chat.selfDestruct || "1 minute")}</strong><br/>
          Messages stay only on this device.
        </div>
      `
      : "";

    const tokenBlock =
      chat.isBot && chat.botToken
        ? `
          <div class="info-row">
            <div class="info-row-val" style="font-family:monospace;font-size:12.5px;color:var(--accent-color);cursor:pointer;" id="info-copy-token" title="Tap to copy">
              ${esc(chat.botToken)}
            </div>
            <div class="info-row-label">Bot API Token (Tap to copy)</div>
          </div>
        `
        : "";

    els.infoBody.innerHTML = `
      <div class="info-hero">
        <div class="avatar info-hero-avatar" style="background:${chat.avatarColor}">${esc(chat.initials)}</div>
        <div class="info-hero-name">
          <span>${esc(chat.name)}</span>
          ${chat.isBot ? '<span class="bot-badge">BOT</span>' : ""}
          ${chat.verified ? '<span class="verified-badge">✔</span>' : ""}
        </div>
        <div class="info-hero-sub">${esc(chat.statusText || "last seen recently")}</div>

        <div class="info-quick-actions">
          ${!chat.isBot && chat.type !== "saved" ? '<button class="info-action-pill" data-info-act="call"><span>📞</span><span>Call</span></button>' : ""}
          <button class="info-action-pill" data-info-act="mute"><span>${chat.muted ? "🔔" : "🔇"}</span><span>${chat.muted ? "Unmute" : "Mute"}</span></button>
          ${chat.type === "group" ? '<button class="info-action-pill" data-info-act="add-member"><span>➕</span><span>Add Bot/User</span></button>' : ""}
          ${chat.type === "personal" && !chat.isSecret ? '<button class="info-action-pill" data-info-act="secret"><span>🔒</span><span>Secret</span></button>' : ""}
        </div>
      </div>

      ${secretBlock}

      <div class="info-section">
        <div class="info-row">
          <div class="info-row-val">${esc(chat.username || "@user")}</div>
          <div class="info-row-label">Username</div>
        </div>
        ${
          chat.description
            ? `<div class="info-row">
                 <div class="info-row-val">${esc(chat.description)}</div>
                 <div class="info-row-label">About</div>
               </div>`
            : ""
        }
        ${tokenBlock}
      </div>

      <div class="info-tabs">
        ${tabs
          .map(
            (t) => `<button class="info-tab ${activeInfoTab === t.id ? "active" : ""}" data-info-tab="${t.id}">${t.label}</button>`
          )
          .join("")}
      </div>

      <div id="info-tab-content" class="info-tab-content">
        ${renderInfoTabBody(chat, activeInfoTab)}
      </div>
    `;
  }

  function renderInfoTabBody(chat, tabId) {
    const msgs = chat.messages || [];

    if (tabId === "members") {
      const members = chat.members || [];
      return `
        <button class="secondary-btn" data-info-act="add-member" style="margin-bottom:10px;">➕ Add Member or @Bot to Group</button>
        ${
          members.length === 0
            ? '<div style="color:var(--text-secondary);font-size:13px;text-align:center;padding:16px;">No members loaded.</div>'
            : members
                .map(
                  (m) => `
              <div class="member-row">
                <div class="avatar avatar-sm" style="background:${m.color}">${esc(m.initials)}</div>
                <div class="member-meta">
                  <div class="member-name">
                    <span>${esc(m.name)}</span>
                    ${m.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                  </div>
                  <div class="member-role">${esc(m.username)}</div>
                </div>
                <button class="role-pill" data-toggle-admin="${esc(m.id)}" title="${m.role === "Owner" ? "Group Owner" : "Click to toggle Admin rights"}">
                  ${esc(m.role)}
                </button>
              </div>
            `
                )
                .join("")
        }
      `;
    }

    if (tabId === "commands") {
      const cmds = chat.botCommands || [];
      return cmds.length === 0
        ? '<div style="color:var(--text-secondary);font-size:13px;">No commands registered.</div>'
        : cmds
            .map(
              (c) => `
          <div class="info-row" style="border-bottom:1px solid var(--border-color);padding:8px 0;">
            <div class="info-row-val" style="color:var(--accent-color);font-weight:600;">${esc(c.command)}</div>
            <div class="info-row-label">${esc(c.description)}</div>
          </div>
        `
            )
            .join("");
    }

    if (tabId === "media") {
      const photos = msgs.filter((m) => m.attachment && m.attachment.type === "photo" && m.attachment.src);
      if (photos.length === 0) {
        return '<div style="color:var(--text-secondary);font-size:13px;text-align:center;padding:20px;">No shared photos yet. Attach an image in chat to see it here.</div>';
      }
      return `<div class="media-grid">${photos.map((p) => `<img class="media-thumb" src="${p.attachment.src}" alt="Media" />`).join("")}</div>`;
    }

    if (tabId === "files") {
      const files = msgs.filter((m) => m.attachment && m.attachment.type === "file");
      if (files.length === 0) {
        return '<div style="color:var(--text-secondary);font-size:13px;text-align:center;padding:20px;">No shared files yet.</div>';
      }
      return files
        .map(
          (f) => `
        <div class="list-card-row">
          <div class="msg-file-icon">📄</div>
          <div>
            <div style="font-weight:600;font-size:13.5px;">${esc(f.attachment.name)}</div>
            <div style="font-size:12px;color:var(--text-secondary);">${esc(f.attachment.size)} • ${esc(f.time)}</div>
          </div>
        </div>
      `
        )
        .join("");
    }

    if (tabId === "links") {
      const links = msgs.filter((m) => /(https?:\/\/|@\w+)/i.test(m.text || ""));
      if (links.length === 0) {
        return '<div style="color:var(--text-secondary);font-size:13px;text-align:center;padding:20px;">No shared links or @mentions yet.</div>';
      }
      return links
        .map(
          (l) => `
        <div class="info-row" style="border-bottom:1px solid var(--border-color);padding:8px 0;">
          <div class="info-row-val" style="font-size:13px;">${esc(l.text.slice(0, 90))}</div>
          <div class="info-row-label">${esc(l.time)}</div>
        </div>
      `
        )
        .join("");
    }

    return "";
  }

  function openAddMemberToGroupModal(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;
    const existingIds = new Set((chat.members || []).map((m) => m.id));
    const contacts = Store.getContacts().filter((c) => !existingIds.has(c.id));
    const bots = Store.getUserBots().filter((b) => !existingIds.has(b.id));

    const candidates = [
      ...bots.map((b) => ({ id: b.id, name: b.name, username: b.username, initials: b.initials, color: b.avatarColor, isBot: true })),
      ...contacts.map((c) => ({ id: c.id, name: c.name, username: c.username, initials: c.initials, color: c.color, isBot: false }))
    ];

    if (candidates.length === 0) {
      toast("All contacts & bots are already in this group!");
      return;
    }

    openModal(
      `Add to ${chat.name}`,
      `
      <div style="font-size:13px;color:var(--text-secondary);">Tap any Contact or custom @Bot to add them to this group (Bots get Admin rights automatically):</div>
      <div style="display:flex;flex-direction:column;gap:4px;">
        ${candidates
          .map(
            (c, i) => `
          <div class="list-card-row" data-pick-cand="${i}">
            <div class="avatar avatar-sm" style="background:${c.color}">${esc(c.initials)}</div>
            <div style="flex:1;">
              <div style="font-weight:600;display:flex;align-items:center;gap:6px;">
                <span>${esc(c.name)}</span>
                ${c.isBot ? '<span class="bot-badge">BOT</span>' : ""}
              </div>
              <div style="font-size:12px;color:var(--text-secondary);">${esc(c.username)}</div>
            </div>
            <span style="color:var(--accent-color);font-weight:700;">+ Add</span>
          </div>
        `
          )
          .join("")}
      </div>
    `
    );

    els.modalBody.addEventListener("click", function onPick(e) {
      const row = e.target.closest("[data-pick-cand]");
      if (!row) return;
      const picked = candidates[Number(row.dataset.pickCand)];
      if (picked && Store.addMemberToGroup(chatId, picked)) {
        closeModal();
        if (window.App) window.App.renderAll();
        if (window.ChatUI) window.ChatUI.renderActiveChat();
        renderInfoPanel();
        toast(`${picked.name} added to group!`);
      }
      els.modalBody.removeEventListener("click", onPick);
    });
  }

  // ==================== 3. CREATOR MODALS (GROUP / CHANNEL / SECRET / CONTACTS / CALLS) ====================
  function openNewGroupModal() {
    const contacts = Store.getContacts();
    const bots = Store.getUserBots();
    const allOptions = [
      ...bots.map((b) => ({ id: b.id, name: b.name, username: b.username, initials: b.initials, color: b.avatarColor, role: "Admin", isBot: true })),
      ...contacts.map((c) => ({ id: c.id, name: c.name, username: c.username, initials: c.initials, color: c.color, role: "Member", isBot: false }))
    ];

    openModal(
      "New Group",
      `
      <div class="form-group">
        <label class="form-label">Group Name</label>
        <input id="grp-name-input" class="form-input" type="text" placeholder="e.g. Bug Bounty Team" />
      </div>
      <div class="form-group">
        <label class="form-label">Description (Optional)</label>
        <input id="grp-desc-input" class="form-input" type="text" placeholder="What is this group about?" />
      </div>
      <div class="form-group">
        <label class="form-label">Add Members & Bots</label>
        <div class="checklist-box">
          ${allOptions
            .map(
              (o, i) => `
            <label class="check-row">
              <input type="checkbox" value="${i}" ${i < 2 ? "checked" : ""} />
              <div class="avatar avatar-sm" style="background:${o.color};width:32px;height:32px;font-size:12px;">${esc(o.initials)}</div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:5px;">
                  <span>${esc(o.name)}</span>
                  ${o.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);">${esc(o.username)}</div>
              </div>
            </label>
          `
            )
            .join("")}
        </div>
      </div>
      <button id="create-grp-submit" class="primary-btn">Create Group</button>
    `
    );

    $("create-grp-submit").addEventListener("click", () => {
      const name = $("grp-name-input").value.trim();
      if (!name) return toast("Please enter a group name");
      const desc = $("grp-desc-input").value.trim();
      const selected = Array.from(els.modalBody.querySelectorAll('input[type="checkbox"]:checked')).map(
        (cb) => allOptions[Number(cb.value)]
      );
      const grp = Store.createGroupChat({ name, description: desc, members: selected });
      closeModal();
      if (window.App) window.App.openChat(grp.id);
      toast(`Group "${grp.name}" created!`);
    });
  }

  function openNewChannelModal() {
    openModal(
      "New Channel",
      `
      <div class="form-group">
        <label class="form-label">Channel Name</label>
        <input id="ch-name-input" class="form-input" type="text" placeholder="e.g. Security Alerts" />
      </div>
      <div class="form-group">
        <label class="form-label">Public @username</label>
        <input id="ch-user-input" class="form-input" type="text" placeholder="@security_alerts" />
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea id="ch-desc-input" class="form-textarea" rows="2" placeholder="Broadcast updates to unlimited subscribers..."></textarea>
      </div>
      <button id="create-ch-submit" class="primary-btn">Create Channel</button>
    `
    );

    $("create-ch-submit").addEventListener("click", () => {
      const name = $("ch-name-input").value.trim();
      if (!name) return toast("Please enter a channel name");
      const ch = Store.createChannelChat({
        name,
        username: $("ch-user-input").value.trim(),
        description: $("ch-desc-input").value.trim()
      });
      closeModal();
      if (window.App) window.App.openChat(ch.id);
      toast(`Channel "${ch.name}" created!`);
    });
  }

  function openNewSecretChatModal() {
    const contacts = Store.getContacts();
    openModal(
      "🔒 New Secret Chat",
      `
      <div style="font-size:13px;color:var(--text-secondary);">Choose a contact to start an End-to-End Encrypted Secret Chat with self-destructing messages:</div>
      <div style="display:flex;flex-direction:column;gap:4px;">
        ${contacts
          .map(
            (c, i) => `
          <div class="list-card-row" data-sec-idx="${i}">
            <div class="avatar avatar-sm" style="background:${c.color}">${esc(c.initials)}</div>
            <div style="flex:1;">
              <div style="font-weight:600;">${esc(c.name)}</div>
              <div style="font-size:12px;color:var(--text-secondary);">${esc(c.username)}</div>
            </div>
            <span style="color:var(--online-dot);font-size:16px;">🔒</span>
          </div>
        `
          )
          .join("")}
      </div>
    `
    );

    els.modalBody.querySelectorAll("[data-sec-idx]").forEach((row) => {
      row.addEventListener("click", () => {
        const contact = contacts[Number(row.dataset.secIdx)];
        const chat = Store.createSecretChat(contact);
        closeModal();
        if (window.App) window.App.openChat(chat.id);
        toast("Encrypted Secret Chat started 🔒");
      });
    });
  }

  function openContactsModal() {
    const renderList = (query = "") => {
      const list = Store.getContacts().filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.username.toLowerCase().includes(query.toLowerCase())
      );
      const container = $("contacts-list-wrap");
      if (!container) return;
      container.innerHTML =
        list.length === 0
          ? '<div style="text-align:center;color:var(--text-secondary);padding:16px;">No contacts found.</div>'
          : list
              .map(
                (c) => `
            <div class="list-card-row" data-open-contact="${esc(c.id)}">
              <div class="avatar avatar-sm" style="background:${c.color}">${esc(c.initials)}</div>
              <div style="flex:1;">
                <div style="font-weight:600;">${esc(c.name)}</div>
                <div style="font-size:12px;color:var(--text-secondary);">${esc(c.username)} • ${esc(c.phone)}</div>
              </div>
              <span style="color:var(--accent-color);font-size:13px;font-weight:600;">Chat</span>
            </div>
          `
              )
              .join("");
    };

    openModal(
      "Contacts",
      `
      <input id="contact-search-input" class="form-input" type="text" placeholder="Search contacts..." />
      <div id="contacts-list-wrap" style="max-height:240px;overflow-y:auto;"></div>
      <div style="border-top:1px solid var(--border-color);padding-top:12px;display:flex;flex-direction:column;gap:8px;">
        <div class="form-label">➕ Add New Contact</div>
        <div style="display:flex;gap:8px;">
          <input id="new-ct-name" class="form-input" type="text" placeholder="Name" />
          <input id="new-ct-user" class="form-input" type="text" placeholder="@username" />
        </div>
        <button id="add-ct-btn" class="secondary-btn">Save Contact</button>
      </div>
    `
    );

    renderList();

    $("contact-search-input").addEventListener("input", (e) => renderList(e.target.value));

    $("contacts-list-wrap").addEventListener("click", (e) => {
      const row = e.target.closest("[data-open-contact]");
      if (!row) return;
      const contact = Store.getContacts().find((c) => c.id === row.dataset.openContact);
      if (!contact) return;
      const chat = Store.openOrCreateDirectChat(contact);
      closeModal();
      if (window.App) window.App.openChat(chat.id);
    });

    $("add-ct-btn").addEventListener("click", () => {
      const name = $("new-ct-name").value.trim();
      if (!name) return toast("Enter contact name");
      Store.addContact({ name, username: $("new-ct-user").value.trim() });
      $("new-ct-name").value = "";
      $("new-ct-user").value = "";
      renderList();
      toast("Contact saved!");
    });
  }

  function openCallsModal() {
    const calls = Store.getCalls();
    openModal(
      "Recent Calls",
      `
      <div style="display:flex;flex-direction:column;gap:4px;">
        ${
          calls.length === 0
            ? '<div style="text-align:center;color:var(--text-secondary);padding:20px;">No recent calls.</div>'
            : calls
                .map(
                  (c, i) => `
              <div class="list-card-row" data-redial-idx="${i}">
                <div class="avatar avatar-sm" style="background:${c.color}">${esc(c.initials)}</div>
                <div style="flex:1;">
                  <div style="font-weight:600;">${esc(c.name)}</div>
                  <div style="font-size:12px;color:var(--text-secondary);">
                    ${c.direction === "outgoing" ? "↗ Outgoing" : "↙ Incoming"} • ${esc(c.duration)} • ${esc(c.time)}
                  </div>
                </div>
                <button class="icon-btn" title="Call again">📞</button>
              </div>
            `
                )
                .join("")
        }
      </div>
    `
    );

    els.modalBody.querySelectorAll("[data-redial-idx]").forEach((row) => {
      row.addEventListener("click", () => {
        const entry = calls[Number(row.dataset.redialIdx)];
        closeModal();
        startCall({
          chatId: entry.chatId,
          name: entry.name,
          initials: entry.initials,
          color: entry.color
        });
      });
    });
  }

  function openMyProfileModal() {
    const acc = Store.getActiveAccount();
    openModal(
      "My Profile",
      `
      <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:10px 0;">
        <div class="avatar info-hero-avatar" style="background:${acc.color}">${esc(acc.initials)}</div>
        <div style="font-size:18px;font-weight:700;">${esc(acc.name)}</div>
        <div style="font-size:13.5px;color:var(--accent-color);">${esc(acc.username)}</div>
        <div style="font-size:13px;color:var(--text-secondary);">${esc(acc.phone)}</div>
        <div style="font-size:13.5px;margin-top:6px;padding:10px 14px;border-radius:10px;background:var(--bg-secondary);width:100%;">
          ${esc(acc.bio || "No bio set")}
        </div>
        <button id="profile-add-story-btn" class="primary-btn" style="margin-top:8px;">✨ Post a Story</button>
      </div>
    `
    );
    $("profile-add-story-btn").addEventListener("click", () => {
      closeModal();
      openAddStoryModal();
    });
  }

  // ==================== 4. LIVE CALL OVERLAY ====================
  function startCall(target) {
    if (!target) return;
    callState = target;
    callSeconds = 0;

    els.callAvatar.textContent = target.initials || "CL";
    els.callAvatar.style.background = target.color || target.avatarColor || "var(--accent-color)";
    els.callName.textContent = target.name || "Unknown";
    els.callStatus.textContent = "Ringing...";

    els.callMuteBtn.classList.remove("active");
    els.callSpeakerBtn.classList.remove("active");
    els.callVideoBtn.classList.remove("active");
    els.callOverlay.classList.remove("hidden");

    clearInterval(callTimer);
    setTimeout(() => {
      if (!callState) return;
      els.callStatus.textContent = "Connected • 0:00";
      callTimer = setInterval(() => {
        callSeconds++;
        const m = Math.floor(callSeconds / 60);
        const s = String(callSeconds % 60).padStart(2, "0");
        els.callStatus.textContent = `Connected • ${m}:${s}`;
      }, 1000);
    }, 1500);
  }

  function endCall() {
    clearInterval(callTimer);
    callTimer = null;
    if (callState) {
      const m = Math.floor(callSeconds / 60);
      const s = String(callSeconds % 60).padStart(2, "0");
      Store.logCall({
        chatId: callState.chatId || callState.id,
        name: callState.name,
        initials: callState.initials,
        color: callState.color || callState.avatarColor,
        direction: "outgoing",
        duration: callSeconds > 0 ? `${m}:${s}` : "Cancelled"
      });
      toast(`Call ended (${callSeconds > 0 ? `${m}:${s}` : "Cancelled"})`);
    }
    callState = null;
    els.callOverlay.classList.add("hidden");
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Chat Header Click -> Toggle Info Panel
    const headerLeft = document.querySelector(".chat-header-left");
    if (headerLeft) {
      headerLeft.style.cursor = "pointer";
      headerLeft.addEventListener("click", (e) => {
        if (e.target.closest("#mobile-back-btn")) return;
        const willOpen = els.infoPanel.classList.contains("hidden");
        els.infoPanel.classList.toggle("hidden", !willOpen);
        if (willOpen) renderInfoPanel();
      });
    }

    els.infoCloseBtn.addEventListener("click", () => els.infoPanel.classList.add("hidden"));

    // Intercept Chat Header Call Button cleanly (override Module 2 placeholder toast)
    const headerActions = document.querySelector(".chat-header-actions");
    if (headerActions) {
      headerActions.addEventListener(
        "click",
        (e) => {
          const btn = e.target.closest("#chat-call-btn");
          if (!btn) return;
          e.stopPropagation();
          const chat = Store.getChatById(Store.getState().activeChatId);
          if (!chat) return;
          if (chat.isBot || chat.type === "saved") {
            toast("Voice calls are not available for Bots or Saved Messages");
            return;
          }
          startCall(chat);
        },
        true
      );
    }

    // Info Panel Internal Clicks
    els.infoBody.addEventListener("click", (e) => {
      const chat = Store.getChatById(Store.getState().activeChatId);
      if (!chat) return;

      if (e.target.id === "info-copy-token") {
        navigator.clipboard?.writeText(chat.botToken || "").catch(() => {});
        toast("Bot API Token copied! 📋");
        return;
      }

      const tabBtn = e.target.closest("[data-info-tab]");
      if (tabBtn) {
        activeInfoTab = tabBtn.dataset.infoTab;
        renderInfoPanel();
        return;
      }

      const adminBtn = e.target.closest("[data-toggle-admin]");
      if (adminBtn) {
        const newRole = Store.toggleMemberAdmin(chat.id, adminBtn.dataset.toggleAdmin);
        if (newRole) {
          renderInfoPanel();
          toast(`Member role updated to ${newRole}`);
        }
        return;
      }

      const actBtn = e.target.closest("[data-info-act]");
      if (actBtn) {
        const act = actBtn.dataset.infoAct;
        if (act === "call") startCall(chat);
        else if (act === "mute") {
          const muted = Store.toggleMute(chat.id);
          if (window.App) window.App.renderAll();
          renderInfoPanel();
          toast(muted ? "Muted" : "Unmuted");
        } else if (act === "add-member") {
          openAddMemberToGroupModal(chat.id);
        } else if (act === "secret") {
          const sec = Store.createSecretChat({
            name: chat.name,
            username: chat.username,
            initials: chat.initials,
            color: chat.avatarColor
          });
          if (window.App) window.App.openChat(sec.id);
          els.infoPanel.classList.add("hidden");
          toast("Secret Chat created 🔒");
        }
      }
    });

    // Story Viewer Controls
    els.storyCloseBtn.addEventListener("click", closeStoryViewer);
    els.storyViewer.addEventListener("click", (e) => {
      if (e.target === els.storyViewer) closeStoryViewer();
    });

    els.storyLikeBtn.addEventListener("click", () => {
      if (!currentStoryId) return;
      const liked = Store.toggleStoryLike(currentStoryId);
      els.storyLikeBtn.textContent = liked ? "❤️" : "🤍";
      if (liked) toast("Liked story ❤️");
    });

    const sendStoryReply = () => {
      const text = els.storyReplyInput.value.trim();
      if (!text || !currentStoryId) return;
      const st = Store.getState().stories.find((s) => s.id === currentStoryId);
      const targetChat =
        Store.getState().chats.find((c) => c.name.toLowerCase().includes((st?.name || "").toLowerCase())) ||
        Store.getChatById("chat_saved");
      if (targetChat) {
        Store.addMessage(targetChat.id, {
          sender: "me",
          text: `💬 Replied to ${st ? st.name : "story"}'s story:\n${text}`
        });
        if (window.App) window.App.renderAll();
        if (window.ChatUI && Store.getState().activeChatId === targetChat.id) {
          window.ChatUI.renderActiveChat();
        }
      }
      toast("Story reply sent!");
      closeStoryViewer();
    };

    els.storySendReplyBtn.addEventListener("click", sendStoryReply);
    els.storyReplyInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendStoryReply();
    });

    // Generic Modal Close
    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });

    // Call Controls
    els.callMuteBtn.addEventListener("click", () => {
      els.callMuteBtn.classList.toggle("active");
      toast(els.callMuteBtn.classList.contains("active") ? "Microphone muted" : "Microphone on");
    });
    els.callSpeakerBtn.addEventListener("click", () => {
      els.callSpeakerBtn.classList.toggle("active");
      toast(els.callSpeakerBtn.classList.contains("active") ? "Speaker on" : "Speaker off");
    });
    els.callVideoBtn.addEventListener("click", () => {
      els.callVideoBtn.classList.toggle("active");
      toast(els.callVideoBtn.classList.contains("active") ? "Camera enabled 📹" : "Camera off");
    });
    els.callEndBtn.addEventListener("click", endCall);

    // Wrap Module 2's onChatOpened so Info Panel stays in sync when switching chats
    const prevOnChatOpened = window.onChatOpened;
    window.onChatOpened = function (chatId) {
      if (typeof prevOnChatOpened === "function") prevOnChatOpened(chatId);
      if (!els.infoPanel.classList.contains("hidden")) {
        renderInfoPanel();
      }
    };
  }

  // ==================== PUBLIC API ====================
  window.SocialUI = {
    openStory,
    renderInfoPanel,
    startCall,
    handleAction(action) {
      if (action === "new-group") { openNewGroupModal(); return true; }
      if (action === "new-channel") { openNewChannelModal(); return true; }
      if (action === "new-secret") { openNewSecretChatModal(); return true; }
      if (action === "contacts") { openContactsModal(); return true; }
      if (action === "calls") { openCallsModal(); return true; }
      if (action === "my-profile") { openMyProfileModal(); return true; }
      return false;
    }
  };

  Store.ensureSocialData();
  bindEvents();
})();
;
/* === js/settings.js === */
/* =========================================================
   TELECLONE FULL SETTINGS, APPEARANCE, WALLET & LOCK (MODULE 4)
   ========================================================= */

(function () {
  const $ = (id) => document.getElementById(id);

  const ACCENT_PRESETS = [
    { name: "Telegram Purple", color: "#8774e1", hover: "#7662d6" },
    { name: "Classic Blue", color: "#3390ec", hover: "#287dd1" },
    { name: "Emerald Green", color: "#00b894", hover: "#009d7e" },
    { name: "Coral Red", color: "#ff5e57", hover: "#e04841" },
    { name: "Sunset Orange", color: "#f39c12", hover: "#d68910" },
    { name: "Neon Pink", color: "#e84393", hover: "#cc337e" }
  ];

  const WALLPAPER_PRESETS = [
    { id: "wp-default", label: "Default", bg: "#141414" },
    { id: "wp-midnight", label: "Midnight", bg: "linear-gradient(155deg, #0f172a, #1e1b4b)" },
    { id: "wp-emerald", label: "Emerald", bg: "linear-gradient(145deg, #064e3b, #0f2922)" },
    { id: "wp-sunset", label: "Sunset", bg: "linear-gradient(145deg, #4c1d95, #9d174d)" },
    { id: "wp-ocean", label: "Ocean", bg: "linear-gradient(145deg, #0c4a6e, #164e63)" },
    { id: "wp-classic", label: "Classic", bg: "linear-gradient(145deg, #8babd8, #6d94b8)" }
  ];

  const els = {
    overlay: $("settings-overlay"),
    backBtn: $("settings-back-btn"),
    title: $("settings-title"),
    lockNowBtn: $("lock-now-btn"),
    closeBtn: $("settings-close-btn"),
    body: $("settings-body"),
    workspace: $("chat-workspace"),
    // Passcode Lock Screen
    lockScreen: $("passcode-lock-screen"),
    lockSubtitle: $("passcode-subtitle"),
    lockDots: $("passcode-dots"),
    lockError: $("passcode-error"),
    lockKeypad: $("passcode-keypad")
  };

  let currentPage = "home";
  let enteredPin = "";

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  // ==================== APPLY LIVE VISUAL SETTINGS ====================
  function applyVisualSettings() {
    const s = Store.getSettings();
    const root = document.documentElement;
    const preset = ACCENT_PRESETS.find((p) => p.color === s.accentColor) || ACCENT_PRESETS[0];

    root.style.setProperty("--chat-font-size", `${s.fontSize}px`);
    root.style.setProperty("--bubble-radius", `${s.bubbleRadius}px`);
    root.style.setProperty("--accent-color", preset.color);
    root.style.setProperty("--accent-hover", preset.hover);
    root.style.setProperty("--badge-bg", preset.color);
    root.style.setProperty("--bg-active-chat", preset.color);

    if (els.workspace) {
      WALLPAPER_PRESETS.forEach((wp) => els.workspace.classList.remove(wp.id));
      els.workspace.classList.add(s.wallpaper || "wp-default");
    }

    if (els.lockNowBtn) {
      els.lockNowBtn.classList.toggle("hidden", !s.passcodeEnabled);
    }
  }

  // ==================== SETTINGS NAVIGATION ====================
  function openSettings(page = "home") {
    if (!page || page === "home") {
      if (els.overlay) els.overlay.classList.add("hidden");
      if (window.TCAccountUX && typeof window.TCAccountUX.goToSettingsTab === "function") {
        window.TCAccountUX.goToSettingsTab();
        return;
      }
      const b = document.querySelector('.bottom-nav-item[data-btab="settings"]');
      if (b) { b.click(); return; }
    }
    currentPage = page;
    els.overlay.classList.remove("hidden");
    renderPage();
  }

  function closeSettings() {
    els.overlay.classList.add("hidden");
  }

  function navigateTo(page) {
    currentPage = page;
    renderPage();
  }

  function renderPage() {
    const titles = {
      home: "Settings",
      profile: "Edit Profile",
      appearance: "Chat Settings",
      privacy: "Privacy and Security",
      notifications: "Notifications & Sounds",
      storage: "Data and Storage",
      folders: "Chat Folders",
      devices: "Devices",
      power: "Power Saving",
      wallet: "TON Wallet & Stars"
    };

    els.title.textContent = titles[currentPage] || "Settings";
    els.backBtn.classList.toggle("hidden", currentPage === "home");
    els.body.scrollTop = 0;

    switch (currentPage) {
      case "profile": renderProfilePage(); break;
      case "appearance": renderAppearancePage(); break;
      case "privacy": renderPrivacyPage(); break;
      case "notifications": renderNotificationsPage(); break;
      case "storage": renderStoragePage(); break;
      case "folders": renderFoldersPage(); break;
      case "devices": renderDevicesPage(); break;
      case "power": renderPowerPage(); break;
      case "wallet": renderWalletPage(); break;
      default: renderHomePage(); break;
    }
  }

  // ==================== 1. SETTINGS HOME ====================
  function renderHomePage() {
    const acc = Store.getActiveAccount();
    const s = Store.getSettings();
    const totalCache = s.storage.photosMB + s.storage.videosMB + s.storage.filesMB;
    const isDark = Store.getState().theme === "dark";

    els.body.innerHTML = `
      <div class="settings-profile-card" data-nav="profile">
        <div class="avatar avatar-lg" style="background:${acc.color}">${esc(acc.initials)}</div>
        <div class="settings-profile-meta">
          <div class="settings-profile-name">${esc(acc.name)}</div>
          <div class="settings-profile-sub">${esc(acc.phone)} • ${esc(acc.username)}</div>
        </div>
        <span class="settings-row-arrow">✏️</span>
      </div>

      <div class="settings-group">
        <button class="settings-row" data-nav="appearance">
          <div class="settings-row-icon">🎨</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Chat Settings</div>
            <div class="settings-row-sub">Themes, Wallpapers, Font (${s.fontSize}px), Corners</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="privacy">
          <div class="settings-row-icon">🔒</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Privacy and Security</div>
            <div class="settings-row-sub">Passcode (${s.passcodeEnabled ? "On" : "Off"}), 2FA (${s.twoFactorEnabled ? "On" : "Off"})</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="notifications">
          <div class="settings-row-icon">🔔</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Notifications and Sounds</div>
            <div class="settings-row-sub">Private chats, Groups, Channels, Previews</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="storage">
          <div class="settings-row-icon">💾</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Data and Storage</div>
            <div class="settings-row-sub">Cache: ${totalCache} MB • Proxy: ${s.storage.proxyEnabled ? "On" : "Off"}</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="folders">
          <div class="settings-row-icon">📁</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Chat Folders</div>
            <div class="settings-row-sub">${Store.getState().folders.length} active tabs</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="devices">
          <div class="settings-row-icon">💻</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Devices</div>
            <div class="settings-row-sub">${s.devices.length} active sessions</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <button class="settings-row" data-nav="power">
          <div class="settings-row-icon">🔋</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Power Saving</div>
            <div class="settings-row-sub">Threshold: ${s.powerSavingThreshold}% battery</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>
      </div>

      <div class="settings-group">
        <button class="settings-row" data-nav="wallet">
          <div class="settings-row-icon">💎</div>
          <div class="settings-row-body">
            <div class="settings-row-title">TON Wallet & Stars</div>
            <div class="settings-row-sub">${s.wallet.tonBalance} TON • ${s.wallet.starsBalance} ⭐</div>
          </div>
          <span class="settings-row-arrow">›</span>
        </button>

        <div class="settings-row">
          <div class="settings-row-icon">🌙</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Night Mode</div>
            <div class="settings-row-sub">Switch between Dark and Light UI</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="settings-dark-toggle" ${isDark ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <button id="reset-demo-btn" class="danger-btn">♻️ Reset All Demo Data</button>
    `;

    $("settings-dark-toggle").addEventListener("change", (e) => {
      const next = e.target.checked ? "dark" : "light";
      Store.setTheme(next);
      if (window.App) window.App.applyTheme(next);
      toast(next === "dark" ? "Night Mode On" : "Day Mode On");
    });

    $("reset-demo-btn").addEventListener("click", () => {
      if (!confirm("Reset all chats, custom bots, and settings back to default demo state?")) return;
      Store.resetDemo();
      Store.ensureSocialData();
      Store.ensureSettingsData();
      applyVisualSettings();
      if (window.App) {
        window.App.applyTheme(Store.getState().theme);
        window.App.renderAll();
      }
      closeSettings();
      toast("Demo data reset!");
    });
  }

  // ==================== 2. EDIT PROFILE ====================
  function renderProfilePage() {
    const acc = Store.getActiveAccount();
    els.body.innerHTML = `
      <div style="display:flex;justify-content:center;padding:8px 0;">
        <div class="avatar info-hero-avatar" style="background:${acc.color}">${esc(acc.initials)}</div>
      </div>
      <div class="form-group">
        <label class="form-label">Display Name</label>
        <input id="prof-name" class="form-input" type="text" value="${esc(acc.name)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Username</label>
        <input id="prof-user" class="form-input" type="text" value="${esc(acc.username)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Phone Number</label>
        <input id="prof-phone" class="form-input" type="text" value="${esc(acc.phone)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Bio</label>
        <textarea id="prof-bio" class="form-textarea" rows="3">${esc(acc.bio || "")}</textarea>
      </div>
      <button id="save-profile-btn" class="primary-btn">Save Profile Changes</button>
    `;

    $("save-profile-btn").addEventListener("click", () => {
      Store.updateActiveProfile({
        name: $("prof-name").value,
        username: $("prof-user").value,
        phone: $("prof-phone").value,
        bio: $("prof-bio").value
      });
      if (window.App) window.App.renderAll();
      toast("Profile updated! ✓");
      navigateTo("home");
    });
  }

  // ==================== 3. CHAT SETTINGS (LIVE APPEARANCE) ====================
  function renderAppearancePage() {
    const s = Store.getSettings();
    els.body.innerHTML = `
      <div class="live-preview-box">
        <div class="preview-bubble in">Hi! Font size, accent color, and bubble corners update live 🎨</div>
        <div class="preview-bubble out">Awesome! Smooth and clean settings preview ⚡</div>
      </div>

      <div class="settings-group-title">Text & Bubbles</div>
      <div class="settings-group">
        <div class="range-block">
          <div class="range-header">
            <span>Message Text Size</span>
            <span id="font-size-val">${s.fontSize}px</span>
          </div>
          <input id="font-size-slider" class="range-input" type="range" min="12" max="20" value="${s.fontSize}" />
        </div>
        <div class="range-block">
          <div class="range-header">
            <span>Message Bubble Corners</span>
            <span id="bubble-rad-val">${s.bubbleRadius}px</span>
          </div>
          <input id="bubble-rad-slider" class="range-input" type="range" min="4" max="22" value="${s.bubbleRadius}" />
        </div>
      </div>

      <div class="settings-group-title">Accent Color</div>
      <div class="settings-group">
        <div id="accent-swatches" class="swatch-grid">
          ${ACCENT_PRESETS.map(
            (p) => `
            <button class="color-swatch ${s.accentColor === p.color ? "active" : ""}"
              style="background:${p.color}" data-accent="${p.color}" title="${p.name}"></button>
          `
          ).join("")}
        </div>
      </div>

      <div class="settings-group-title">Chat Wallpaper</div>
      <div class="settings-group">
        <div id="wallpaper-grid" class="wallpaper-grid">
          ${WALLPAPER_PRESETS.map(
            (wp) => `
            <button class="wallpaper-swatch ${s.wallpaper === wp.id ? "active" : ""}"
              style="background:${wp.bg}" data-wp="${wp.id}">${wp.label}</button>
          `
          ).join("")}
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-row">
          <div class="settings-row-body">
            <div class="settings-row-title">Send by Enter</div>
            <div class="settings-row-sub">Press Enter to send message, Shift+Enter for new line</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="send-enter-toggle" ${s.sendByEnter ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>
    `;

    $("font-size-slider").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      $("font-size-val").textContent = `${val}px`;
      Store.updateSettings({ fontSize: val });
      applyVisualSettings();
    });

    $("bubble-rad-slider").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      $("bubble-rad-val").textContent = `${val}px`;
      Store.updateSettings({ bubbleRadius: val });
      applyVisualSettings();
    });

    $("accent-swatches").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-accent]");
      if (!btn) return;
      Store.updateSettings({ accentColor: btn.dataset.accent });
      applyVisualSettings();
      renderAppearancePage();
    });

    $("wallpaper-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wp]");
      if (!btn) return;
      Store.updateSettings({ wallpaper: btn.dataset.wp });
      applyVisualSettings();
      renderAppearancePage();
      toast("Chat wallpaper updated!");
    });

    $("send-enter-toggle").addEventListener("change", (e) => {
      Store.updateSettings({ sendByEnter: e.target.checked });
      toast(e.target.checked ? "Send by Enter enabled" : "Send by Enter disabled");
    });
  }

  // ==================== 4. PRIVACY & SECURITY ====================
  function renderPrivacyPage() {
    const s = Store.getSettings();
    const p = s.privacy;
    const opts = ["Everybody", "My Contacts", "Nobody"];

    const selectHtml = (key, current) => `
      <select class="form-select" data-priv-key="${key}" style="width:auto;padding:5px 8px;font-size:12.5px;">
        ${opts.map((o) => `<option value="${o}" ${current === o ? "selected" : ""}>${o}</option>`).join("")}
      </select>
    `;

    els.body.innerHTML = `
      <div class="settings-group-title">Security</div>
      <div class="settings-group">
        <div class="settings-row">
          <div class="settings-row-icon">🔑</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Passcode Lock (4-Digit PIN)</div>
            <div class="settings-row-sub">${s.passcodeEnabled ? "Active — click 🔒 to lock app" : "Protect app with a PIN"}</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="passcode-toggle" ${s.passcodeEnabled ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>

        ${
          s.passcodeEnabled
            ? `<button class="settings-row" id="trigger-lock-row">
                 <div class="settings-row-icon">🔒</div>
                 <div class="settings-row-body">
                   <div class="settings-row-title">Lock TeleClone Now</div>
                   <div class="settings-row-sub">Test your 4-digit passcode screen immediately</div>
                 </div>
                 <span class="settings-row-value">Lock</span>
               </button>`
            : ""
        }

        <div class="settings-row">
          <div class="settings-row-icon">🛡️</div>
          <div class="settings-row-body">
            <div class="settings-row-title">Two-Step Verification (2FA)</div>
            <div class="settings-row-sub">${s.twoFactorEnabled ? `Enabled • Hint: ${esc(s.twoFactorHint || "Set")}` : "Extra Cloud Password on login"}</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="twofa-toggle" ${s.twoFactorEnabled ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <div class="settings-group-title">Privacy</div>
      <div class="settings-group">
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Phone Number</div></div>
          ${selectHtml("phoneNumber", p.phoneNumber)}
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Last Seen & Online</div></div>
          ${selectHtml("lastSeen", p.lastSeen)}
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Profile Photos</div></div>
          ${selectHtml("profilePhoto", p.profilePhoto)}
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Forwarded Messages</div></div>
          ${selectHtml("forwardedMessages", p.forwardedMessages)}
        </div>
        <div class="settings-row">
          <div class="settings-row-body">
            <div class="settings-row-title">Calls (Peer-to-Peer)</div>
            <div class="settings-row-sub">Set to Nobody to hide your IP address</div>
          </div>
          ${selectHtml("callsP2P", p.callsP2P)}
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Groups & Channels Invites</div></div>
          ${selectHtml("groupsInvite", p.groupsInvite)}
        </div>
      </div>

      <div class="settings-group-title">Delete My Account</div>
      <div class="settings-group">
        <div class="settings-row">
          <div class="settings-row-body">
            <div class="settings-row-title">If Away For</div>
            <div class="settings-row-sub">Auto self-destruct inactive account</div>
          </div>
          <select class="form-select" data-priv-key="selfDestruct" style="width:auto;padding:5px 8px;font-size:12.5px;">
            ${["1 month", "3 months", "6 months", "12 months", "24 months"]
              .map((m) => `<option value="${m}" ${p.selfDestruct === m ? "selected" : ""}>${m}</option>`)
              .join("")}
          </select>
        </div>
      </div>
    `;

    $("passcode-toggle").addEventListener("change", (e) => {
      if (e.target.checked) {
        const pin = prompt("Set a 4-digit PIN passcode (e.g. 1234):", "1234");
        if (!pin || !/^\d{4}$/.test(pin.trim())) {
          e.target.checked = false;
          toast("Passcode must be exactly 4 digits");
          return;
        }
        Store.updateSettings({ passcodeEnabled: true, passcodePin: pin.trim() });
        applyVisualSettings();
        toast("Passcode Lock enabled! 🔒");
        renderPrivacyPage();
      } else {
        Store.updateSettings({ passcodeEnabled: false, passcodePin: "", appLocked: false });
        applyVisualSettings();
        toast("Passcode Lock disabled");
        renderPrivacyPage();
      }
    });

    const lockRow = $("trigger-lock-row");
    if (lockRow) {
      lockRow.addEventListener("click", () => lockApp());
    }

    $("twofa-toggle").addEventListener("change", (e) => {
      if (e.target.checked) {
        const pass = prompt("Enter a Cloud Password for 2FA:");
        if (!pass || pass.trim().length < 4) {
          e.target.checked = false;
          toast("Password must be at least 4 characters");
          return;
        }
        const hint = prompt("Optional password hint:", "My secret phrase") || "Configured";
        Store.updateSettings({ twoFactorEnabled: true, twoFactorHint: hint.trim() });
        toast("Two-Step Verification enabled 🛡️");
        renderPrivacyPage();
      } else {
        Store.updateSettings({ twoFactorEnabled: false, twoFactorHint: "" });
        toast("Two-Step Verification disabled");
        renderPrivacyPage();
      }
    });

    els.body.querySelectorAll("[data-priv-key]").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        Store.updateNestedSetting("privacy", sel.dataset.privKey, e.target.value);
        toast("Privacy setting saved");
      });
    });
  }

  // ==================== 5. NOTIFICATIONS ====================
  function renderNotificationsPage() {
    const n = Store.getSettings().notifications;
    const rows = [
      { key: "privateChats", title: "Private Chats", sub: "Alert for direct personal messages" },
      { key: "groups", title: "Groups", sub: "Alert for group messages & mentions" },
      { key: "channels", title: "Channels", sub: "Broadcast notifications from channels" },
      { key: "inAppSounds", title: "In-App Sounds", sub: "Play sound while chatting" },
      { key: "showPreview", title: "Message Preview", sub: "Show message text inside notifications" }
    ];

    els.body.innerHTML = `
      <div class="settings-group">
        ${rows
          .map(
            (r) => `
          <div class="settings-row">
            <div class="settings-row-body">
              <div class="settings-row-title">${r.title}</div>
              <div class="settings-row-sub">${r.sub}</div>
            </div>
            <label class="switch">
              <input type="checkbox" data-notif-key="${r.key}" ${n[r.key] ? "checked" : ""} />
              <span class="switch-slider"></span>
            </label>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    els.body.querySelectorAll("[data-notif-key]").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        Store.updateNestedSetting("notifications", chk.dataset.notifKey, e.target.checked);
        toast("Notification preference updated");
      });
    });
  }

  // ==================== 6. DATA & STORAGE ====================
  function renderStoragePage() {
    const st = Store.getSettings().storage;
    const total = st.photosMB + st.videosMB + st.filesMB;
    const pPct = total ? (st.photosMB / total) * 100 : 0;
    const vPct = total ? (st.videosMB / total) * 100 : 0;
    const fPct = total ? (st.filesMB / total) * 100 : 0;

    els.body.innerHTML = `
      <div class="settings-group" style="padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <div style="font-size:15px;font-weight:700;">Local Cache Usage</div>
          <div style="font-size:18px;font-weight:800;color:var(--accent-color);">${total} MB</div>
        </div>
        <div class="storage-bar-track">
          <div class="storage-seg-photos" style="width:${pPct}%"></div>
          <div class="storage-seg-videos" style="width:${vPct}%"></div>
          <div class="storage-seg-files" style="width:${fPct}%"></div>
        </div>
        <div class="storage-legend">
          <span>🔵 Photos: ${st.photosMB} MB</span>
          <span>🟣 Videos: ${st.videosMB} MB</span>
          <span>🟢 Files: ${st.filesMB} MB</span>
        </div>
        <button id="clear-cache-btn" class="primary-btn" style="margin-top:14px;" ${total === 0 ? "disabled" : ""}>
          ${total === 0 ? "✓ Cache is Clean" : `🧹 Clear Cache (${total} MB)`}
        </button>
      </div>

      <div class="settings-group-title">Auto-Download & Limits</div>
      <div class="settings-group">
        <div class="range-block">
          <div class="range-header">
            <span>Maximum Cache Size</span>
            <span id="max-cache-val">${st.maxCacheGB} GB</span>
          </div>
          <input id="max-cache-slider" class="range-input" type="range" min="1" max="32" value="${st.maxCacheGB}" />
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Auto-Download on Wi-Fi</div></div>
          <label class="switch">
            <input type="checkbox" id="dl-wifi-toggle" ${st.autoDownloadWifi ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="settings-row">
          <div class="settings-row-body"><div class="settings-row-title">Auto-Download on Mobile Data</div></div>
          <label class="switch">
            <input type="checkbox" id="dl-mob-toggle" ${st.autoDownloadMobile ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <div class="settings-group-title">Connection Proxy (MTProto / SOCKS5)</div>
      <div class="settings-group">
        <div class="settings-row">
          <div class="settings-row-body">
            <div class="settings-row-title">Use Proxy Server</div>
            <div class="settings-row-sub">${esc(st.proxyServer)}</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="proxy-toggle" ${st.proxyEnabled ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>
    `;

    $("clear-cache-btn").addEventListener("click", () => {
      const freed = Store.clearCacheStorage();
      toast(`Freed ${freed} MB! Cloud messages remain safe.`);
      renderStoragePage();
    });

    $("max-cache-slider").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      $("max-cache-val").textContent = `${val} GB`;
      Store.updateNestedSetting("storage", "maxCacheGB", val);
    });

    $("dl-wifi-toggle").addEventListener("change", (e) => {
      Store.updateNestedSetting("storage", "autoDownloadWifi", e.target.checked);
    });

    $("dl-mob-toggle").addEventListener("change", (e) => {
      Store.updateNestedSetting("storage", "autoDownloadMobile", e.target.checked);
    });

    $("proxy-toggle").addEventListener("change", (e) => {
      Store.updateNestedSetting("storage", "proxyEnabled", e.target.checked);
      toast(e.target.checked ? "MTProto Proxy connected 🔌" : "Proxy disconnected");
    });
  }

  // ==================== 7. CHAT FOLDERS ====================
  function renderFoldersPage() {
    const folders = Store.getState().folders;
    els.body.innerHTML = `
      <div style="font-size:13px;color:var(--text-secondary);">
        Create custom tabs for your main chat list. Changes appear immediately on the top bar.
      </div>
      <div class="settings-group">
        ${folders
          .map(
            (f) => `
          <div class="settings-row">
            <div class="settings-row-icon">📁</div>
            <div class="settings-row-body">
              <div class="settings-row-title">${esc(f.label)}</div>
              <div class="settings-row-sub">${f.custom ? "Custom Folder" : "System Folder"}</div>
            </div>
            ${
              f.custom
                ? `<button class="icon-btn" data-del-folder="${esc(f.id)}" title="Delete Folder" style="color:var(--danger-color);">🗑️</button>`
                : '<span class="settings-row-sub">Default</span>'
            }
          </div>
        `
          )
          .join("")}
      </div>

      <div style="display:flex;gap:8px;">
        <input id="new-folder-input" class="form-input" type="text" placeholder="New folder name (e.g. Work, VIP)" />
        <button id="add-folder-btn" class="primary-btn" style="width:auto;padding:0 18px;">Add</button>
      </div>
    `;

    $("add-folder-btn").addEventListener("click", () => {
      const val = $("new-folder-input").value.trim();
      if (!val) return toast("Enter a folder name");
      Store.addCustomFolder(val);
      if (window.App) window.App.renderAll();
      renderFoldersPage();
      toast(`Folder "${val}" created!`);
    });

    els.body.querySelectorAll("[data-del-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.deleteCustomFolder(btn.dataset.delFolder);
        if (window.App) window.App.renderAll();
        renderFoldersPage();
        toast("Folder removed");
      });
    });
  }

  // ==================== 8. DEVICES ====================
  function renderDevicesPage() {
    const devices = Store.getSettings().devices;
    els.body.innerHTML = `
      <button id="link-desktop-btn" class="primary-btn">📷 Link Desktop Device (QR Login)</button>
      <div class="settings-group-title">Active Sessions (${devices.length})</div>
      <div class="settings-group">
        ${devices
          .map(
            (d) => `
          <div class="settings-row">
            <div class="settings-row-icon">${d.active ? "🟢" : "💻"}</div>
            <div class="settings-row-body">
              <div class="settings-row-title">${esc(d.name)}</div>
              <div class="settings-row-sub">${esc(d.platform)} • ${esc(d.location)} • ${esc(d.time)}</div>
            </div>
            ${
              d.active
                ? '<span class="settings-row-value">Current</span>'
                : `<button class="secondary-btn" data-term-dev="${esc(d.id)}" style="width:auto;padding:5px 10px;color:var(--danger-color);">Terminate</button>`
            }
          </div>
        `
          )
          .join("")}
      </div>
    `;

    $("link-desktop-btn").addEventListener("click", () => {
      toast("QR Scanner ready — Phase 2 backend will issue WebSocket session tokens");
    });

    els.body.querySelectorAll("[data-term-dev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.terminateDevice(btn.dataset.termDev);
        renderDevicesPage();
        toast("Session terminated!");
      });
    });
  }

  // ==================== 9. POWER SAVING ====================
  function renderPowerPage() {
    const s = Store.getSettings();
    els.body.innerHTML = `
      <div class="settings-group">
        <div class="range-block">
          <div class="range-header">
            <span>Auto Power Saving Below</span>
            <span id="power-val">${s.powerSavingThreshold}%</span>
          </div>
          <input id="power-slider" class="range-input" type="range" min="0" max="100" step="5" value="${s.powerSavingThreshold}" />
        </div>
        <div class="settings-row">
          <div class="settings-row-body">
            <div class="settings-row-title">Disable Smooth Animations</div>
            <div class="settings-row-sub">Reduce GPU & battery usage on older devices</div>
          </div>
          <label class="switch">
            <input type="checkbox" id="reduce-anim-toggle" ${s.reduceAnimations ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>
    `;

    $("power-slider").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      $("power-val").textContent = `${val}%`;
      Store.updateSettings({ powerSavingThreshold: val });
    });

    $("reduce-anim-toggle").addEventListener("change", (e) => {
      Store.updateSettings({ reduceAnimations: e.target.checked });
      toast(e.target.checked ? "Animations reduced" : "Full animations enabled");
    });
  }

  // ==================== 10. TON WALLET & STARS ====================
  function renderWalletPage() {
    const w = Store.getSettings().wallet;
    els.body.innerHTML = `
      <div class="wallet-hero">
        <div class="wallet-label">Total TON Balance</div>
        <div class="wallet-balance">${w.tonBalance} TON</div>
        <div class="wallet-sub">⭐ ${w.starsBalance} TeleClone Stars</div>
        <div class="wallet-actions">
          <button id="wallet-send-btn" class="wallet-action-btn">↗ Send</button>
          <button id="wallet-recv-btn" class="wallet-action-btn">↙ Receive</button>
          <button id="wallet-topup-btn" class="wallet-action-btn">➕ +10 TON</button>
        </div>
      </div>

      <div class="settings-group-title">Recent Activity</div>
      <div class="settings-group">
        ${w.transactions
          .map(
            (tx) => `
          <div class="settings-row">
            <div class="settings-row-icon">${tx.positive ? "↙" : "↗"}</div>
            <div class="settings-row-body">
              <div class="settings-row-title">${esc(tx.title)}</div>
              <div class="settings-row-sub">${esc(tx.sub)} • ${esc(tx.time)}</div>
            </div>
            <span class="settings-row-value" style="color:${tx.positive ? "var(--online-dot)" : "var(--danger-color)"};">
              ${esc(tx.amount)}
            </span>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    $("wallet-recv-btn").addEventListener("click", () => {
      navigator.clipboard?.writeText(w.address).catch(() => {});
      toast("TON Wallet address copied! 📋");
    });

    $("wallet-topup-btn").addEventListener("click", () => {
      Store.walletTransaction({ title: "Demo Faucet Top-Up", sub: "Testnet Deposit", deltaTon: 10 });
      renderWalletPage();
      toast("+10 TON added to wallet! 💎");
    });

    $("wallet-send-btn").addEventListener("click", () => {
      const to = prompt("Recipient @username or TON address:", "@hamza_k");
      if (!to) return;
      const amtStr = prompt("Amount in TON:", "2.5");
      const amt = parseFloat(amtStr);
      if (isNaN(amt) || amt <= 0) return toast("Invalid amount");
      const ok = Store.walletTransaction({ title: "Sent TON", sub: `To ${to.trim()}`, deltaTon: -amt });
      if (!ok) return toast("Insufficient TON balance!");
      renderWalletPage();
      toast(`Sent ${amt} TON to ${to.trim()}`);
    });
  }

  // ==================== PASSCODE LOCK SCREEN ENGINE ====================
  function updatePinDots() {
    const dots = els.lockDots.querySelectorAll(".pin-dot");
    dots.forEach((d, idx) => d.classList.toggle("filled", idx < enteredPin.length));
  }

  function lockApp() {
    const s = Store.getSettings();
    if (!s.passcodeEnabled || !s.passcodePin) {
      toast("Enable Passcode Lock in Privacy settings first");
      return;
    }
    Store.updateSettings({ appLocked: true });
    enteredPin = "";
    els.lockError.textContent = "";
    updatePinDots();
    closeSettings();
    els.lockScreen.classList.remove("hidden");
  }

  function handlePinKey(key) {
    if (key === "clear") {
      enteredPin = "";
      els.lockError.textContent = "";
      updatePinDots();
      return;
    }
    if (key === "back") {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots();
      return;
    }
    if (enteredPin.length >= 4) return;

    enteredPin += key;
    els.lockError.textContent = "";
    updatePinDots();

    if (enteredPin.length === 4) {
      const correctPin = Store.getSettings().passcodePin;
      if (enteredPin === correctPin) {
        Store.updateSettings({ appLocked: false });
        els.lockScreen.classList.add("hidden");
        enteredPin = "";
        updatePinDots();
        toast("Unlocked ✓");
      } else {
        els.lockError.textContent = "Incorrect PIN. Try again.";
        setTimeout(() => {
          enteredPin = "";
          updatePinDots();
        }, 350);
      }
    }
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    els.closeBtn.addEventListener("click", closeSettings);
    els.backBtn.addEventListener("click", () => navigateTo("home"));
    els.lockNowBtn.addEventListener("click", lockApp);

    els.overlay.addEventListener("click", (e) => {
      if (e.target === els.overlay) closeSettings();
    });

    els.body.addEventListener("click", (e) => {
      const navTarget = e.target.closest("[data-nav]");
      if (navTarget) {
        navigateTo(navTarget.dataset.nav);
      }
    });

    els.lockKeypad.addEventListener("click", (e) => {
      const btn = e.target.closest(".pin-key");
      if (!btn) return;
      handlePinKey(btn.dataset.pin);
    });

    document.addEventListener("keydown", (e) => {
      if (!els.lockScreen.classList.contains("hidden")) {
        if (/^\d$/.test(e.key)) handlePinKey(e.key);
        else if (e.key === "Backspace") handlePinKey("back");
        return;
      }
      if (e.key === "Escape" && !els.overlay.classList.contains("hidden")) {
        closeSettings();
      }
    });
  }

  // ==================== PUBLIC API & INIT ====================
  window.SettingsUI = {
    openSettings,
    applyVisualSettings,
    lockApp,
    handleAction(action) {
      if (action === "settings") {
        if (window.TCAccountUX && typeof window.TCAccountUX.goToSettingsTab === "function") {
          window.TCAccountUX.goToSettingsTab();
          return true;
        }
        const b = document.querySelector('.bottom-nav-item[data-btab="settings"]');
        if (b) { b.click(); return true; }
        openSettings("home");
        return true;
      }
      if (action === "wallet") { openSettings("wallet"); return true; }
      return false;
    }
  };

  Store.ensureSettingsData();
  applyVisualSettings();
  bindEvents();

  // Agar app locked chhori gayi thi to refresh par bhi lock screen dikhao
  if (Store.getSettings().passcodeEnabled && Store.getSettings().appLocked) {
    els.lockScreen.classList.remove("hidden");
  }
})();
;
/* === js/liveBridge.js === */
/* =========================================================
   TELECLONE LIVE BACKEND & WEBSOCKET BRIDGE (STEP 4)
   Replaces all local demo/fake data with live FastAPI server
   ========================================================= */

(function () {
  const JWT_KEY = "teleclone_live_jwt";
  const $ = (id) => document.getElementById(id);

  const authEls = {
    screen: $("auth-screen"),
    heading: $("auth-heading"),
    sub: $("auth-sub"),
    stepPhone: $("auth-step-phone"),
    stepOtp: $("auth-step-otp"),
    phoneInput: $("auth-phone-input"),
    sendOtpBtn: $("auth-send-otp-btn"),
    demoOtpBox: $("auth-demo-otp-box"),
    otpInput: $("auth-otp-input"),
    regFields: $("auth-register-fields"),
    nameInput: $("auth-name-input"),
    userInput: $("auth-username-input"),
    verifyBtn: $("auth-verify-otp-btn"),
    backBtn: $("auth-back-phone-btn"),
    error: $("auth-error")
  };

  let currentUser = null;
  let ws = null;
  let wsReconnectTimer = null;
  let wsPingTimer = null;
  let lastTypingSent = 0;
  let searchDebounce = null;
  let pendingPhone = "";
  let isNewUserFlow = false;

  // ==================== 1. IMMEDIATELY WIPE ALL FAKE DUMMY DATA ====================
  function clearFakeDummyData() {
    const state = Store.getState();
    state.chats = [];
    state.stories = [];
    state.contacts = [];
    state.calls = [];
    state.activeChatId = null;
    state.accounts = [
      {
        id: "loading",
        name: "Signing in...",
        username: "@user",
        phone: "",
        initials: "TC",
        color: "linear-gradient(135deg, #667eea, #764ba2)",
        bio: ""
      }
    ];
    state.activeAccountId = "loading";
    if (window.App) window.App.renderAll();
  }

  // ==================== 2. HTTP API CLIENT ====================
  function getToken() {
    return localStorage.getItem(JWT_KEY) || "";
  }

  function setToken(token) {
    if (token) localStorage.setItem(JWT_KEY, token);
    else localStorage.removeItem(JWT_KEY);
  }

  async function api(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }

    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: isFormData ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });

    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      setToken("");
      showAuthScreen("Session expired. Please sign in again.");
      throw new Error(data.detail || "Unauthorized");
    }
    if (!res.ok) {
      throw new Error(data.detail || `Request failed (${res.status})`);
    }
    return data;
  }

  // ==================== 3. NORMALIZERS (STRING IDS FOR UI COMPATIBILITY) ====================
  function normalizeMessage(m) {
    const myId = currentUser ? String(currentUser.id) : "";
    return {
      ...m,
      id: String(m.id),
      chatId: String(m.chatId),
      senderId: String(m.senderId),
      sender: myId && String(m.senderId) === myId ? "me" : "them",
      viewsCount: Number(m.viewsCount || 1),
      commentsCount: Number(m.commentsCount || 0)
    };
  }

  function normalizeChat(c, existingMessages = null) {
    return {
      ...c,
      id: String(c.id),
      peerUserId: c.peerUserId ? String(c.peerUserId) : null,
      pinnedMessageId: c.pinnedMessageId ? String(c.pinnedMessageId) : null,
      blockedByMe: Boolean(c.blockedByMe),
      blockedMe: Boolean(c.blockedMe),
      myRole: c.myRole || "member",
      commentsEnabled: c.commentsEnabled !== false,
      signMessages: Boolean(c.signMessages),
      botStarted: true,
      messages: existingMessages !== null ? existingMessages : []
    };
  }

  function resolveChatId(chatId) {
    if (!chatId) return null;
    const chats = Store.getState().chats;
    if (chatId === "chat_saved") {
      const saved = chats.find((c) => c.type === "saved");
      return saved ? saved.id : null;
    }
    if (chatId === "chat_botfather") {
      const bf = chats.find((c) => (c.username || "").toLowerCase() === "@botfather");
      return bf ? bf.id : null;
    }
    return String(chatId);
  }

  // ==================== 4. SYNC CHATS & MESSAGES FROM SERVER ====================
  let _renderAllRaf = 0;
  let _syncChatsPromise = null;
  let _msgReqSeq = 0;
  const _renderedMsgSig = new Map();

  function scheduleRenderAll() {
    if (_renderAllRaf || !window.App) return;
    _renderAllRaf = requestAnimationFrame(() => {
      _renderAllRaf = 0;
      if (window.App) window.App.renderAll();
    });
  }

  function msgListSignature(msgs) {
    if (!Array.isArray(msgs) || !msgs.length) return "0";
    const first = msgs[0];
    const last = msgs[msgs.length - 1];
    return [
      msgs.length,
      first && first.id,
      last && last.id,
      last && last.status,
      last && last.edited ? 1 : 0,
      last && (last.text || "").length
    ].join("|");
  }

  function getMsgScrollEl() {
    return (
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages") ||
      document.querySelector(".messages-container") ||
      document.querySelector(".chat-messages")
    );
  }

  function setChatLoadingNotice(show) {
    const el = getMsgScrollEl();
    if (!el) return;
    let loader = document.getElementById("tcMsgLoadNotice");
    if (!show) {
      if (loader) loader.remove();
      return;
    }
    if (!loader) {
      loader = document.createElement("div");
      loader.id = "tcMsgLoadNotice";
      loader.style.cssText =
        "text-align:center;padding:18px 12px;color:#8e94a5;font-size:13px;font-weight:500;";
      loader.textContent = "Loading messages...";
      el.prepend(loader);
    }
  }

  function ensureChatInStore(rawChat) {
    if (!rawChat || rawChat.id === undefined || rawChat.id === null) return null;
    const state = Store.getState();
    if (!Array.isArray(state.chats)) state.chats = [];
    const cid = String(rawChat.id);
    const idx = state.chats.findIndex((c) => String(c.id) === cid);
    const prevMsgs = idx !== -1 && Array.isArray(state.chats[idx].messages) ? state.chats[idx].messages : [];
    const normalized = normalizeChat(rawChat, prevMsgs);
    if (idx !== -1) {
      normalized._messagesLoaded = Boolean(state.chats[idx]._messagesLoaded);
      normalized._hasMore = state.chats[idx]._hasMore !== undefined ? state.chats[idx]._hasMore : true;
      state.chats[idx] = normalized;
    } else {
      normalized._messagesLoaded = false;
      normalized._hasMore = true;
      state.chats.unshift(normalized);
    }
    return normalized;
  }

  async function syncChats(force = false) {
    if (_syncChatsPromise) {
      await _syncChatsPromise;
      if (!force) return;
    }
    _syncChatsPromise = (async () => {
      const res = await api("/api/chats");
      const state = Store.getState();
      const oldMap = new Map(state.chats.map((c) => [String(c.id), c]));

      state.chats = (res.chats || []).map((c) => {
        const prev = oldMap.get(String(c.id));
        const normalized = normalizeChat(c, (prev && prev.messages) || []);
        if (prev) {
          normalized._messagesLoaded = Boolean(prev._messagesLoaded);
          normalized._hasMore = prev._hasMore !== undefined ? prev._hasMore : true;
        }
        return normalized;
      });

      scheduleRenderAll();

      if (state.activeChatId) {
        const active = Store.getChatById(state.activeChatId);
        if (active && (!active._messagesLoaded || !active.messages || !active.messages.length)) {
          loadChatMessages(state.activeChatId);
        }
      }
    })();

    try {
      await _syncChatsPromise;
    } finally {
      _syncChatsPromise = null;
    }
  }

  const _inFlightMsgLoad = new Set();

  async function loadChatMessages(chatId, retryAttempt = 0) {
    const cid = resolveChatId(chatId);
    if (!cid) return;
    if (retryAttempt === 0 && _inFlightMsgLoad.has(cid)) return;

    const preChat = Store.getChatById(cid);
    const hadLocalMsgs = Boolean(preChat && Array.isArray(preChat.messages) && preChat.messages.length > 0);
    const wsOpen = typeof ws !== "undefined" && ws && ws.readyState === WebSocket.OPEN;
    if (
      retryAttempt === 0 &&
      hadLocalMsgs &&
      preChat._messagesLoaded &&
      wsOpen &&
      Number(preChat.unreadCount || 0) === 0 &&
      preChat._lastSyncedAt &&
      Date.now() - preChat._lastSyncedAt < 8000
    ) {
      bindOlderHistoryScroll();
      return;
    }

    const mySeq = ++_msgReqSeq;
    _inFlightMsgLoad.add(cid);
    if (!hadLocalMsgs && String(Store.getState().activeChatId) === String(cid)) {
      setChatLoadingNotice(true);
    }

    try {
      const res = await api(`/api/chats/${cid}/messages?limit=50`);
      _inFlightMsgLoad.delete(cid);
      const chat = Store.getChatById(cid);
      if (!chat) return;

      const serverMsgs = (res.messages || []).map(normalizeMessage);
      const merged =
        window.TCOptimistic && typeof window.TCOptimistic.reconcileWithServerList === "function"
          ? window.TCOptimistic.reconcileWithServerList(cid, chat.messages || [], serverMsgs)
          : serverMsgs;

      const newSig = msgListSignature(merged);
      const prevSig = _renderedMsgSig.get(cid);

      const prevUnread = Number(chat.unreadCount || 0);
      chat.messages = merged;
      chat.unreadCount = 0;
      chat._messagesLoaded = true;
      chat._lastSyncedAt = Date.now();
      chat._hasMore = res.hasMore !== undefined ? Boolean(res.hasMore) : serverMsgs.length >= 50;

      setChatLoadingNotice(false);
      const msgsChanged = !hadLocalMsgs || prevSig !== newSig;
      if (msgsChanged || prevUnread > 0) {
        scheduleRenderAll();
      }

      if (window.ChatUI && String(Store.getState().activeChatId) === String(cid) && mySeq === _msgReqSeq) {
        if (msgsChanged) {
          _renderedMsgSig.set(cid, newSig);
          window.ChatUI.renderActiveChat(hadLocalMsgs);
        }
        bindOlderHistoryScroll();
      }
    } catch (err) {
      _inFlightMsgLoad.delete(cid);
      if (retryAttempt < 1) {
        setTimeout(() => {
          if (String(Store.getState().activeChatId) === String(cid)) {
            loadChatMessages(cid, retryAttempt + 1);
          }
        }, 1200);
      } else {
        setChatLoadingNotice(false);
        console.error("Failed to load messages:", err);
      }
    }
  }

  async function loadOlderMessages(chatId) {
    const cid = resolveChatId(chatId);
    const chat = Store.getChatById(cid);
    if (!chat || chat._loadingOlder || chat._hasMore === false) return;

    const firstReal = (chat.messages || []).find((m) => m && /^\d+$/.test(String(m.id)));
    if (!firstReal) {
      chat._hasMore = false;
      return;
    }

    chat._loadingOlder = true;
    const scroller = getMsgScrollEl();
    const prevHeight = scroller ? scroller.scrollHeight : 0;
    const prevTop = scroller ? scroller.scrollTop : 0;

    try {
      const res = await api(`/api/chats/${cid}/messages?limit=60&beforeId=${encodeURIComponent(firstReal.id)}`);
      const older = (res.messages || []).map(normalizeMessage);
      chat._hasMore = Boolean(res.hasMore);

      if (older.length) {
        const existingIds = new Set((chat.messages || []).map((m) => String(m.id)));
        const freshOlder = older.filter((m) => !existingIds.has(String(m.id)));
        if (freshOlder.length) {
          chat.messages = freshOlder.concat(chat.messages || []);
          _renderedMsgSig.set(cid, msgListSignature(chat.messages));
          if (window.ChatUI && String(Store.getState().activeChatId) === String(cid)) {
            window.ChatUI.renderActiveChat(true);
            const afterEl = getMsgScrollEl();
            if (afterEl && prevHeight > 0) {
              afterEl.scrollTop = afterEl.scrollHeight - prevHeight + prevTop;
            }
          }
        }
      }
    } catch (err) {
      console.error("Failed to load older messages:", err);
    } finally {
      chat._loadingOlder = false;
    }
  }

  function bindOlderHistoryScroll() {
    const scroller = getMsgScrollEl();
    if (!scroller || scroller._tcOldBound) return;
    scroller._tcOldBound = true;
    scroller.addEventListener(
      "scroll",
      () => {
        if (scroller.scrollTop > 140) return;
        const cid = Store.getState().activeChatId;
        if (cid) loadOlderMessages(cid);
      },
      { passive: true }
    );
  }

  window.TCLiveHistory = {
    loadOlder: loadOlderMessages,
    reloadActive: () => {
      const cid = Store.getState().activeChatId;
      if (cid) loadChatMessages(cid);
    }
  };

  // ==================== 5. REAL-TIME WEBSOCKET ENGINE ====================
  window.TCWS = {
    send(payload) {
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(payload));
        return true;
      }
      return false;
    },
    isOpen() {
      return Boolean(ws && ws.readyState === WebSocket.OPEN);
    }
  };

  function connectWebSocket() {
    const token = getToken();
    if (!token) return;
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;

    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${proto}//${window.location.host}/ws?token=${encodeURIComponent(token)}`;
    ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      clearInterval(wsPingTimer);
      wsPingTimer = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "ping" }));
        }
      }, 25000);
    };

    ws.onmessage = async (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }

      const state = Store.getState();

      if (data && typeof data.type === "string" && data.type.startsWith("call_")) {
        window.dispatchEvent(new CustomEvent("tc-call-signal", { detail: data }));
        return;
      }

      if (data.type === "new_message") {
        const cid = String(data.chatId);
        const msg = normalizeMessage(data.message);
        let chat = Store.getChatById(cid);

        if (!chat) {
          await syncChats();
          chat = Store.getChatById(cid);
        }
        if (!chat) return;

        if (!Array.isArray(chat.messages)) chat.messages = [];
        const reconciled =
          msg.sender === "me" && window.TCOptimistic
            ? window.TCOptimistic.reconcileIncoming(cid, msg)
            : false;
        if (!reconciled && !chat.messages.some((m) => String(m.id) === msg.id)) {
          msg._justConfirmedAt = Date.now();
          chat.messages.push(msg);
          if (window.TCOptimistic && typeof window.TCOptimistic.sortMessagesClean === "function") {
            window.TCOptimistic.sortMessagesClean(chat.messages);
          }
        }
        _renderedMsgSig.set(cid, msgListSignature(chat.messages));

        const preview =
          msg.text ||
          (msg.attachment ? `📎 ${msg.attachment.label || msg.attachment.name || "Media"}` : "Message");
        chat.lastMessage = preview.replace(/\n/g, " ").slice(0, 70);
        chat.lastSender = msg.sender === "me" ? "You" : chat.type === "group" ? msg.senderName : "";
        chat.lastTime = msg.time;
        chat.lastTimestamp = msg.timestamp || Date.now();

        if (String(state.activeChatId) === cid) {
          chat.unreadCount = 0;
          if (msg.sender !== "me") {
            // Mark read on server silently
            api(`/api/chats/${cid}/messages?limit=1`).catch(() => {});
          }
          if (window.ChatUI) window.ChatUI.renderActiveChat();
          if (window.App && typeof window.App.renderChatList === "function") {
            window.App.renderChatList();
          } else if (window.App) {
            scheduleRenderAll();
          }
        } else {
          if (msg.sender !== "me") {
            chat.unreadCount = (chat.unreadCount || 0) + 1;
          }
          scheduleRenderAll();
        }
      } else if (data.type === "message_edited") {
        const chat = Store.getChatById(String(data.chatId));
        if (!chat) return;
        const m = (chat.messages || []).find((x) => String(x.id) === String(data.msgId));
        if (m) {
          m.text = data.text;
          m.edited = true;
          if (window.ChatUI && state.activeChatId === chat.id) window.ChatUI.renderActiveChat(true);
        }
      } else if (data.type === "message_updated") {
        const cid = String(data.chatId);
        const updated = normalizeMessage(data.message);
        const chat = Store.getChatById(cid);
        if (!chat) return;
        const idx = (chat.messages || []).findIndex((x) => String(x.id) === updated.id);
        if (idx !== -1) {
          chat.messages[idx] = updated;
          if (window.ChatUI && state.activeChatId === cid) window.ChatUI.renderActiveChat(true);
        }
      } else if (data.type === "message_deleted") {
        window.dispatchEvent(new CustomEvent("tc:msg_deleted", { detail: { chatId: String(data.chatId), msgId: String(data.msgId) } }));
        const chat = Store.getChatById(String(data.chatId));
        if (!chat) return;
        chat.messages = (chat.messages || []).filter((x) => String(x.id) !== String(data.msgId));
        scheduleRenderAll();
        if (window.ChatUI && state.activeChatId === chat.id) window.ChatUI.renderActiveChat(true);
      } else if (data.type === "messages_read") {
        const chat = Store.getChatById(String(data.chatId));
        if (!chat) return;
        (chat.messages || []).forEach((m) => {
          if (m.sender === "me") m.status = "read";
        });
        if (window.ChatUI && state.activeChatId === chat.id) window.ChatUI.renderActiveChat(true);
      } else if (data.type === "chat_pinned") {
        const chat = Store.getChatById(String(data.chatId));
        if (!chat) return;
        chat.pinnedMessageId = data.pinnedMessageId ? String(data.pinnedMessageId) : null;
        if (window.ChatUI && state.activeChatId === chat.id) window.ChatUI.renderActiveChat(true);
      } else if (data.type === "channel_comment") {
        const chat = Store.getChatById(String(data.chatId));
        if (chat) {
          const msg = (chat.messages || []).find((m) => String(m.id) === String(data.msgId));
          if (msg) {
            msg.commentsCount = Number(data.commentsCount || 0);
            const lbl = document.querySelector(`.ch-comments-bar[data-ch-comments="${String(data.msgId)}"] span:first-child`);
            if (lbl) {
              lbl.innerHTML = msg.commentsCount > 0
                ? `&#128172; ${msg.commentsCount} ${msg.commentsCount === 1 ? "Comment" : "Comments"}`
                : "&#128172; Leave a comment";
            }
          }
        }
      } else if (data.type === "chat_cleared") {
        const chat = Store.getChatById(String(data.chatId));
        if (chat) {
          chat.messages = [];
          chat.unreadCount = 0;
          chat.lastMessage = "No messages yet";
          chat.lastSender = "";
          chat.pinnedMessageId = null;
          scheduleRenderAll();
          if (window.ChatUI && String(state.activeChatId) === String(chat.id)) window.ChatUI.renderActiveChat(false);
        }
      } else if (data.type === "chat_deleted") {
        const cid = String(data.chatId);
        state.chats = (state.chats || []).filter((c) => String(c.id) !== cid);
        if (String(state.activeChatId) === cid && window.TCChatActions) {
          window.TCChatActions.closeActiveChatUI();
        }
        scheduleRenderAll();
      } else if (data.type === "block_updated") {
        const chat = Store.getChatById(String(data.chatId));
        const myId = currentUser ? String(currentUser.id) : "";
        if (chat) {
          if (String(data.blockerId) === myId) chat.blockedByMe = Boolean(data.blocked);
          else if (String(data.blockedId) === myId) chat.blockedMe = Boolean(data.blocked);
          if (chat.blockedByMe) { chat.online = false; chat.statusText = "blocked"; }
          else if (chat.blockedMe) { chat.online = false; chat.statusText = "last seen a long time ago"; }
          else { chat.statusText = "last seen recently"; }
          if (String(state.activeChatId) === String(chat.id)) {
            const stEl = document.getElementById("preview-chat-status");
            if (stEl) stEl.textContent = chat.statusText;
            if (window.TCChatActions) window.TCChatActions.syncBlockBanner();
          }
        }
      } else if (data.type === "chat_created" || data.type === "chat_updated") {
        await syncChats();
      } else if (data.type === "user_status") {
        const uid = String(data.userId);
        let changed = false;
        let activeHit = false;
        state.chats.forEach((c) => {
          if (c.peerUserId === uid && !c.isBot) {
            const nextOn = !!data.online;
            const nextTxt = nextOn ? "online" : "last seen recently";
            if (c.online !== nextOn || c.statusText !== nextTxt) {
              c.online = nextOn;
              c.statusText = nextTxt;
              changed = true;
              if (String(state.activeChatId) === String(c.id)) activeHit = true;
            }
          }
        });
        if (changed) scheduleRenderAll();
        if (activeHit) {
          const stEl = document.getElementById("preview-chat-status");
          if (stEl) stEl.textContent = data.online ? "online" : "last seen recently";
        }
        } else if (data.type === "story_posted") {
        await loadLiveStories();
      } else if (data.type === "typing") {
        if (state.activeChatId === String(data.chatId) && window.ChatUI) {
          window.ChatUI.setTempStatus("typing...");
        }
      }
    };

    ws.onclose = () => {
      clearInterval(wsPingTimer);
      if (getToken()) {
        clearTimeout(wsReconnectTimer);
        wsReconnectTimer = setTimeout(connectWebSocket, 3000);
      }
    };
  }

  function disconnectWebSocket() {
    clearTimeout(wsReconnectTimer);
    clearInterval(wsPingTimer);
    if (ws) {
      ws.onclose = null;
      ws.close();
      ws = null;
    }
  }

  // ==================== 6. OVERRIDE STORE & BOT ENGINE FOR LIVE API ====================
  function patchStoreAndModules() {
    // Keep Store.save() for local visual settings only (not overwriting live server chats)
    const origGetChatById = Store.getChatById.bind(Store);
    Store.getChatById = function (chatId) {
      const resolved = resolveChatId(chatId);
      if (!resolved) return null;
      return origGetChatById(resolved);
    };

    // Disable local fake bot & fake human auto-replies
    if (window.BotEngine) {
      window.BotEngine.onUserMessage = function () {};
      window.BotEngine.onCallbackQuery = async function (chatId, msgId, callbackData) {
        if (callbackData && callbackData.startsWith("bf:open:")) {
          const targetId = callbackData.replace("bf:open:", "");
          await syncChats();
          if (window.App) window.App.openChat(String(targetId));
          return;
        }
        try {
          const res = await api(`/api/chats/${chatId}/messages/${msgId}/callback`, {
            method: "POST",
            body: { callbackData }
          });
          if (res.toast && window.App) window.App.showToast(res.toast);
        } catch (err) {
          if (window.App) window.App.showToast(err.message);
        }
      };
    }

    // Override addMessage -> Upload media (if data URL) + POST /api/chats/{id}/messages
   // Override addMessage -> Instant optimistic bubble + upload + POST /api/chats/{id}/messages
    Store.addMessage = function (chatId, msgData) {
      const cid = resolveChatId(chatId);
      if (!cid) return null;

      const rawAtt = msgData.attachment || null;
      const existingTempId = rawAtt && rawAtt._tempId ? rawAtt._tempId : null;
      let cleanAtt = rawAtt ? { ...rawAtt } : null;
      if (cleanAtt) {
        delete cleanAtt._tempId;
        delete cleanAtt._uploading;
      }

      const tempId = existingTempId
        ? existingTempId
        : window.TCOptimistic
        ? window.TCOptimistic.pushPending(cid, { ...msgData, attachment: cleanAtt })
        : null;
      const _cNow = Store.getChatById(cid);
      if (_cNow && Array.isArray(_cNow.messages)) _renderedMsgSig.set(cid, msgListSignature(_cNow.messages));

      if (!window._sendQueueByChat) window._sendQueueByChat = new Map();
      const prevInChat = window._sendQueueByChat.get(cid) || Promise.resolve();
      const nextInChat = prevInChat.catch(() => {}).then(async () => {
        try {
          let attachment = cleanAtt;
          if (attachment && attachment.src && attachment.src.startsWith("data:")) {
            const blob = await fetch(attachment.src).then((r) => r.blob());
            const fd = new FormData();
            fd.append("file", blob, attachment.name || "photo.png");
            const up = await api("/api/upload", { method: "POST", body: fd });
            attachment = up.attachment;
          }

          let outgoingText = msgData.text || "";
          if (
            outgoingText &&
            window.TCTranslator &&
            typeof window.TCTranslator.translateOutgoing === "function"
          ) {
            outgoingText = await window.TCTranslator.translateOutgoing(cid, outgoingText, tempId);
          }

          const res = await api(`/api/chats/${cid}/messages`, {
            method: "POST",
            body: {
              text: outgoingText,
              replyToId: msgData.replyTo?.id ? Number(msgData.replyTo.id) : null,
              attachment,
              poll: msgData.poll || null,
              silent: !!msgData.silent
            }
          });
          if (tempId && window.TCOptimistic) {
            window.TCOptimistic.markSent(
              cid,
              tempId,
              res && res.message ? normalizeMessage(res.message) : null
            );
          }
        } catch (err) {
          if (tempId && window.TCOptimistic) {
            window.TCOptimistic.markFailed(cid, tempId);
          }
          if (window.App) window.App.showToast(err.message);
        }
      });
      window._sendQueueByChat.set(cid, nextInChat);
      return null;
    };

    Store.editMessage = function (chatId, msgId, newText) {
      const cid = resolveChatId(chatId);
      api(`/api/chats/${cid}/messages/${msgId}`, {
        method: "PUT",
        body: { text: newText }
      }).catch((e) => window.App && window.App.showToast(e.message));
    };

    Store.deleteMessage = function (chatId, msgId) {
      const cid = resolveChatId(chatId);
      api(`/api/chats/${cid}/messages/${msgId}`, { method: "DELETE" }).catch(
        (e) => window.App && window.App.showToast(e.message)
      );
    };

    Store.toggleReaction = function (chatId, msgId, emoji) {
      const cid = resolveChatId(chatId);
      api(`/api/chats/${cid}/messages/${msgId}/react`, {
        method: "POST",
        body: { emoji }
      }).catch((e) => window.App && window.App.showToast(e.message));
    };

    Store.pinMessage = function (chatId, msgId) {
      const cid = resolveChatId(chatId);
      if (!msgId) return;
      api(`/api/chats/${cid}/messages/${msgId}/pin`, { method: "POST" }).catch(
        (e) => window.App && window.App.showToast(e.message)
      );
    };

    Store.togglePin = function (chatId) {
      const chat = Store.getChatById(chatId);
      if (!chat) return false;
      chat.pinned = !chat.pinned;
      api(`/api/chats/${chat.id}/state`, { method: "PUT", body: { pinned: chat.pinned } }).catch(() => {});
      return chat.pinned;
    };

    Store.toggleMute = function (chatId) {
      const chat = Store.getChatById(chatId);
      if (!chat) return false;
      chat.muted = !chat.muted;
      api(`/api/chats/${chat.id}/state`, { method: "PUT", body: { muted: chat.muted } }).catch(() => {});
      return chat.muted;
    };

    Store.toggleArchive = function (chatId) {
      const chat = Store.getChatById(chatId);
      if (!chat) return false;
      chat.archived = !chat.archived;
      api(`/api/chats/${chat.id}/state`, { method: "PUT", body: { archived: chat.archived } }).catch(() => {});
      return chat.archived;
    };

    Store.deleteChat = function (chatId) {
      const cid = resolveChatId(chatId);
      if (!cid) return;
      const state = Store.getState();
      state.chats = state.chats.filter((c) => c.id !== cid);
      if (state.activeChatId === cid) state.activeChatId = null;
      api(`/api/chats/${cid}`, { method: "DELETE" }).catch(() => {});
    };

    Store.createGroupChat = function ({ name, description, members }) {
      const memberIds = (members || []).map((m) => Number(m.id)).filter((n) => !isNaN(n));
      api("/api/chats/group", {
        method: "POST",
        body: { name, description, memberIds }
      })
        .then(async (res) => {
          if (res.chat) ensureChatInStore(res.chat);
          await syncChats(true).catch(() => null);
          if (res.chat) ensureChatInStore(res.chat);
          if (res.chat && window.App) window.App.openChat(String(res.chat.id));
        })
        .catch((e) => window.App && window.App.showToast(e.message));
      return { id: null, name };
    };

    Store.createChannelChat = function ({ name, username, description }) {
      api("/api/chats/channel", {
        method: "POST",
        body: { name, username, description }
      })
        .then(async (res) => {
          if (res.chat) ensureChatInStore(res.chat);
          await syncChats(true).catch(() => null);
          if (res.chat) ensureChatInStore(res.chat);
          if (res.chat && window.App) window.App.openChat(String(res.chat.id));
        })
        .catch((e) => window.App && window.App.showToast(e.message));
      return { id: null, name };
    };

    Store.addMemberToGroup = function (chatId, member) {
      const cid = resolveChatId(chatId);
      api(`/api/chats/${cid}/members`, {
        method: "POST",
        body: { username: member.username }
      })
        .then(() => syncChats())
        .catch((e) => window.App && window.App.showToast(e.message));
      return true;
    };

    Store.updateActiveProfile = function ({ name, username, bio }) {
      api("/api/auth/profile", {
        method: "PUT",
        body: { name, username, bio }
      })
        .then((res) => {
          if (res && res.user) applyLoggedInUser(res.user);
        })
        .catch((e) => window.App && window.App.showToast(e.message));
      return Store.getActiveAccount();
    };

    // Hook into chat open to load real message history from DB
    const prevOpen = window.App.openChat;
    // Fix: Sidebar se chat click karte hi DB se messages load hon
    const prevOnChatOpened = window.onChatOpened;
    window.onChatOpened = function (chatId) {
      const resolved = resolveChatId(chatId);
      if (typeof prevOnChatOpened === "function") prevOnChatOpened(resolved || chatId);
      if (resolved) loadChatMessages(resolved);
    };
    window.App.openChat = function (chatId) {
      const resolved = resolveChatId(chatId);
      if (!resolved) return;
      prevOpen(resolved);
      const opened = Store.getChatById(resolved);
      if (opened && Array.isArray(opened.messages) && opened.messages.length) {
        _renderedMsgSig.set(resolved, msgListSignature(opened.messages));
      } else {
        _renderedMsgSig.delete(resolved);
      }
      bindOlderHistoryScroll();
      loadChatMessages(resolved);
    };

    // Emit typing over WS
    const msgInput = $("msg-input");
    if (msgInput) {
      msgInput.addEventListener("input", () => {
        const cid = Store.getState().activeChatId;
        const now = Date.now();
        if (cid && ws && ws.readyState === WebSocket.OPEN && now - lastTypingSent > 2000) {
          lastTypingSent = now;
          ws.send(JSON.stringify({ type: "typing", chatId: Number(cid) }));
        }
      });
    }
  }

  // ==================== 7. GLOBAL DIRECTORY SEARCH (FIND REAL USERS, BOTS & CHANNELS) ====================
  function setupGlobalDirectorySearch() {
    const searchInput = $("global-search");
    const chatList = $("chat-list");
    if (!searchInput || !chatList) return;

    searchInput.addEventListener("input", () => {
      clearTimeout(searchDebounce);
      const q = searchInput.value.trim();
      if (q.length < 2) return;

      searchDebounce = setTimeout(async () => {
        try {
          const res = await api(`/api/search?q=${encodeURIComponent(q)}`);
          if (searchInput.value.trim() !== q) return;

          const users = res.users || [];
          const chats = res.chats || [];
          if (users.length === 0 && chats.length === 0) return;

          // Purana global block hatayein
          const old = $("global-directory-block");
          if (old) old.remove();

          const wrap = document.createElement("div");
          wrap.id = "global-directory-block";
          wrap.innerHTML = `
            <div class="global-search-header">Global Search (Users, Bots & Channels)</div>
            ${users
              .map(
                (u) => `
              <div class="global-result-item" data-start-dm="${u.id}">
                <div class="avatar avatar-md" style="background:${u.avatarColor}">${App.escapeHtml(u.initials)}</div>
                <div class="chat-content">
                  <div class="chat-name-wrap">
                    <span class="chat-name">${App.escapeHtml(u.name)}</span>
                    ${u.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                    ${u.verified ? '<span class="verified-badge">✔</span>' : ""}
                  </div>
                  <div class="chat-last-msg">${App.escapeHtml(u.username)} • Tap to message</div>
                </div>
              </div>
            `
              )
              .join("")}
            ${chats
              .map(
                (c) => `
              <div class="global-result-item" data-join-chat="${c.id}">
                <div class="avatar avatar-md" style="background:${c.avatarColor}">${App.escapeHtml(c.initials)}</div>
                <div class="chat-content">
                  <div class="chat-name">${App.escapeHtml(c.name)}</div>
                  <div class="chat-last-msg">${App.escapeHtml(c.username || c.type)} • Tap to join</div>
                </div>
              </div>
            `
              )
              .join("")}
          `;
          chatList.appendChild(wrap);
        } catch (err) {
          console.warn("Global search error:", err);
        }
      }, 280);
    });

    chatList.addEventListener("click", async (e) => {
      const dmItem = e.target.closest("[data-start-dm]");
      if (dmItem) {
        try {
          const res = await api("/api/chats/direct", {
            method: "POST",
            body: { targetUserId: Number(dmItem.dataset.startDm) }
          });
          $("search-clear-btn")?.click();
          if (res.chat) ensureChatInStore(res.chat);
          await syncChats(true).catch(() => null);
          if (res.chat) ensureChatInStore(res.chat);
          if (res.chat && window.App) window.App.openChat(String(res.chat.id));
        } catch (err) {
          if (window.App) window.App.showToast(err.message);
        }
        return;
      }

      const joinItem = e.target.closest("[data-join-chat]");
      if (joinItem) {
        try {
          const res = await api(`/api/chats/${joinItem.dataset.joinChat}/join`, { method: "POST" });
          $("search-clear-btn")?.click();
          if (res.chat) ensureChatInStore(res.chat);
          await syncChats(true).catch(() => null);
          if (res.chat) ensureChatInStore(res.chat);
          if (res.chat && window.App) window.App.openChat(String(res.chat.id));
        } catch (err) {
          if (window.App) window.App.showToast(err.message);
        }
      }
    });
  }

  // ==================== 8. AUTH SCREEN & SESSION BOOT ====================
  function applyLoggedInUser(user) {
    currentUser = user;
    const state = Store.getState();
    const acc = {
      id: String(user.id),
      name: user.name,
      username: user.username,
      phone: user.phone,
      initials: user.initials,
      color: user.avatarColor,
      avatarUrl: user.avatarUrl || "",
      bio: user.bio || ""
    };
    state.accounts = [acc];
    state.activeAccountId = acc.id;
    state.stories = [
      { id: "st_1", name: "My Story", initials: acc.initials, color: "#54a9eb", isMine: true, seen: false }
    ];
    scheduleRenderAll();
  }

  function showAuthScreen(errorMsg = "") {
    disconnectWebSocket();
    clearFakeDummyData();
    authEls.error.textContent = errorMsg;
    authEls.stepPhone.classList.remove("hidden");
    authEls.stepOtp.classList.add("hidden");
    authEls.screen.classList.remove("hidden");
  }

  function injectLogoutButton() {
    const menu = document.querySelector(".drawer-menu");
    if (!menu || $("live-logout-btn")) return;
    const btn = document.createElement("button");
    btn.id = "live-logout-btn";
    btn.className = "drawer-item";
    btn.style.color = "var(--danger-color)";
    btn.innerHTML = `<span class="drawer-icon">🚪</span><span>Log Out</span>`;
    btn.addEventListener("click", () => {
      if (!confirm("Log out of TeleClone?")) return;
      setToken("");
      showAuthScreen();
      if (window.App) window.App.showToast("Logged out");
    });
    menu.appendChild(btn);
  }

  async function bootLiveSession() {
    if (!getToken()) {
      showAuthScreen();
      return;
    }
    authEls.screen.classList.add("hidden");
    try {
      const [me] = await Promise.all([
        api("/api/auth/me"),
        syncChats().catch(() => null)
      ]);
      applyLoggedInUser(me.user);
      authEls.screen.classList.add("hidden");
      connectWebSocket();
      if (!Store.getState().chats.length) {
        await syncChats().catch(() => null);
      }
      loadLiveStories().catch(() => null);
    } catch (err) {
      const msg = String((err && err.message) || "").toLowerCase();
      const isAuthError =
        (err && (err.status === 401 || err.status === 403)) ||
        /401|unauthorized|invalid token|expired|not authenticated|user not found/.test(msg);
      if (isAuthError) {
        showAuthScreen();
      } else {
        // Temporary network/cold-start glitch: keep cached chats visible & silently retry
        setTimeout(() => {
          if (getToken()) bootLiveSession();
        }, 3000);
      }
    }
  }

  function bindAuthEvents() {
    authEls.sendOtpBtn.addEventListener("click", async () => {
      const phone = authEls.phoneInput.value.trim();
      authEls.error.textContent = "";
      if (!phone) return (authEls.error.textContent = "Please enter your phone number.");

      authEls.sendOtpBtn.disabled = true;
      try {
        const res = await api("/api/auth/request-otp", {
          method: "POST",
          body: { phone }
        });
        pendingPhone = res.phone;
        isNewUserFlow = !!res.isNewUser;

        authEls.stepPhone.classList.add("hidden");
        authEls.stepOtp.classList.remove("hidden");
        authEls.regFields.classList.toggle("hidden", !isNewUserFlow);
        authEls.heading.textContent = isNewUserFlow ? "Create Account" : "Enter Login Code";
        authEls.sub.textContent = `Code sent for ${pendingPhone}`;

        if (res.demoOtp) {
          authEls.demoOtpBox.innerHTML = `Your Login OTP Code: <strong style="font-size:16px;letter-spacing:2px;">${res.demoOtp}</strong>`;
          authEls.demoOtpBox.classList.remove("hidden");
          authEls.otpInput.value = res.demoOtp;
        } else {
          authEls.demoOtpBox.classList.add("hidden");
        }
        authEls.otpInput.focus();
      } catch (err) {
        authEls.error.textContent = err.message;
      } finally {
        authEls.sendOtpBtn.disabled = false;
      }
    });

    authEls.verifyBtn.addEventListener("click", async () => {
      const code = authEls.otpInput.value.trim();
      const name = authEls.nameInput.value.trim();
      const username = authEls.userInput.value.trim();
      authEls.error.textContent = "";

      if (!code) return (authEls.error.textContent = "Please enter the 5-digit code.");
      if (isNewUserFlow && !name) return (authEls.error.textContent = "Please enter your name.");

      authEls.verifyBtn.disabled = true;
      try {
        const res = await api("/api/auth/verify-otp", {
          method: "POST",
          body: { phone: pendingPhone, code, name: name || null, username: username || null }
        });

        if (res.needsRegistration) {
          isNewUserFlow = true;
          authEls.regFields.classList.remove("hidden");
          authEls.error.textContent = "Please enter your name to finish creating your account.";
          return;
        }

        setToken(res.token);
        applyLoggedInUser(res.user);
        authEls.screen.classList.add("hidden");
        await syncChats();
        await loadLiveStories();
        connectWebSocket();
        if (window.App) window.App.showToast(`Welcome, ${res.user.name}!`);
      } catch (err) {
        authEls.error.textContent = err.message;
      } finally {
        authEls.verifyBtn.disabled = false;
      }
    });

    authEls.backBtn.addEventListener("click", () => {
      authEls.stepOtp.classList.add("hidden");
      authEls.stepPhone.classList.remove("hidden");
      authEls.heading.textContent = "Sign in to TeleClone";
      authEls.sub.textContent = "Enter your phone number to receive a login code.";
      authEls.error.textContent = "";
    });
  }
// ==================== 9. FIX: DIRECT PIC/FILE UPLOAD & LIVE STORIES ====================
  const LIVE_STORY_BGS = [
    "linear-gradient(155deg, #667eea, #764ba2)",
    "linear-gradient(155deg, #11998e, #38ef7d)",
    "linear-gradient(155deg, #fc466b, #3f5efb)",
    "linear-gradient(155deg, #f7971e, #ffd200)",
    "linear-gradient(155deg, #0f2027, #203a43, #2c5364)"
  ];
  let liveStoryTimer = null;

  async function loadLiveStories() {
    if (!currentUser) return;
    try {
      const res = await api("/api/stories");
      const serverStories = res.stories || [];
      const myLive = serverStories.find((s) => s.isMine);
      const others = serverStories.filter((s) => !s.isMine);

      const mySlot = myLive || {
        id: "st_mine",
        name: "My Story",
        initials: currentUser.initials,
        color: currentUser.avatarColor || "#54a9eb",
        isMine: true,
        hasLiveStory: false,
        seen: false
      };

      Store.getState().stories = [mySlot, ...others];
      scheduleRenderAll();
    } catch (err) {
      console.warn("Stories load error:", err);
    }
  }

  function closeLiveStoryViewer() {
    clearInterval(liveStoryTimer);
    liveStoryTimer = null;
    $("story-viewer")?.classList.add("hidden");
    if ($("story-reply-input")) $("story-reply-input").value = "";
  }

  function openLiveStoryViewer(story) {
    const viewer = $("story-viewer");
    const canvas = $("story-viewer-canvas");
    const textEl = $("story-viewer-text");
    const avatarEl = $("story-viewer-avatar");
    const nameEl = $("story-viewer-name");
    const timeEl = $("story-viewer-time");
    const likeBtn = $("story-like-btn");
    const replyInput = $("story-reply-input");
    const sendBtn = $("story-send-reply-btn");
    const closeBtn = $("story-viewer-close");
    const fill = $("story-progress-fill");
    if (!viewer) return;

    avatarEl.textContent = story.initials;
    avatarEl.style.background = story.color;
    nameEl.textContent = story.name;
    timeEl.textContent = `${story.time || "Just now"} • 👁️ ${story.viewsCount || 0} • ❤️ ${story.likesCount || 0}`;
    canvas.style.background = story.bg || LIVE_STORY_BGS[0];

    if (story.mediaUrl) {
      textEl.innerHTML = `
        <img src="${story.mediaUrl}" alt="Story" style="max-width:100%;max-height:52vh;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,0.4);margin-bottom:12px;display:block;margin-left:auto;margin-right:auto;" />
        ${story.text ? `<div style="font-size:17px;font-weight:600;">${App.escapeHtml(story.text)}</div>` : ""}
      `;
    } else {
      textEl.textContent = story.text || "";
    }

    likeBtn.textContent = story.liked ? "❤️" : "🤍";
    fill.style.width = "0%";
    viewer.classList.remove("hidden");

    if (story.dbId && !story.isMine) {
      api(`/api/stories/${story.dbId}/view`, { method: "POST" })
        .then(() => loadLiveStories())
        .catch(() => {});
    }

    closeBtn.onclick = closeLiveStoryViewer;
    viewer.onclick = (e) => {
      if (e.target === viewer) closeLiveStoryViewer();
    };

    likeBtn.onclick = async () => {
      if (!story.dbId) return;
      try {
        const res = await api(`/api/stories/${story.dbId}/like`, { method: "POST" });
        story.liked = res.liked;
        story.likesCount = res.likesCount;
        likeBtn.textContent = res.liked ? "❤️" : "🤍";
        timeEl.textContent = `${story.time || "Just now"} • 👁️ ${story.viewsCount || 0} • ❤️ ${res.likesCount}`;
      } catch {}
    };

    const sendReply = async () => {
      const txt = (replyInput.value || "").trim();
      if (!txt) return;
      try {
        let targetChatId = resolveChatId("chat_saved");
        if (!story.isMine && story.userId) {
          const dm = await api("/api/chats/direct", {
            method: "POST",
            body: { targetUserId: Number(story.userId) }
          });
          if (dm.chat) targetChatId = String(dm.chat.id);
        }
        if (targetChatId) {
          await api(`/api/chats/${targetChatId}/messages`, {
            method: "POST",
            body: { text: `💬 Replied to ${story.name}'s story:\n${txt}` }
          });
          if (window.App) window.App.showToast("Story reply sent!");
        }
      } catch (err) {
        if (window.App) window.App.showToast(err.message);
      }
      closeLiveStoryViewer();
    };

    sendBtn.onclick = sendReply;
    replyInput.onkeydown = (e) => {
      if (e.key === "Enter") sendReply();
    };

    clearInterval(liveStoryTimer);
    let pct = 0;
    liveStoryTimer = setInterval(() => {
      if (document.activeElement === replyInput) return;
      pct += 1.4;
      fill.style.width = Math.min(pct, 100) + "%";
      if (pct >= 100) closeLiveStoryViewer();
    }, 100);
  }

  function openLiveStoryCreator() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    let selectedBg = LIVE_STORY_BGS[0];
    title.textContent = "Post a Story (Photo or Text)";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Photo (Optional)</label>
        <input id="live-story-file" class="form-input" type="file" accept="image/*" />
      </div>
      <div class="form-group">
        <label class="form-label">Caption / Text Status</label>
        <textarea id="live-story-text" class="form-textarea" rows="3" placeholder="Write something for your 24h story..."></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Background Color</label>
        <div id="live-story-bgs" style="display:flex;gap:10px;">
          ${LIVE_STORY_BGS.map(
            (g, i) => `<button type="button" data-bg="${i}" style="width:36px;height:36px;border-radius:50%;background:${g};border:${i === 0 ? "3px solid var(--accent-color)" : "2px solid transparent"};"></button>`
          ).join("")}
        </div>
      </div>
      <button id="live-story-publish" class="primary-btn">✨ Publish Story</button>
    `;
    modal.classList.remove("hidden");

    $("live-story-bgs").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-bg]");
      if (!b) return;
      selectedBg = LIVE_STORY_BGS[Number(b.dataset.bg)];
      $("live-story-bgs").querySelectorAll("button").forEach((x) => (x.style.border = "2px solid transparent"));
      b.style.border = "3px solid var(--accent-color)";
    });

    $("live-story-publish").addEventListener("click", async () => {
      const btn = $("live-story-publish");
      const text = ($("live-story-text").value || "").trim();
      const file = $("live-story-file").files?.[0] || null;
      if (!text && !file) return window.App && window.App.showToast("Please select a photo or enter some text");

      btn.disabled = true;
      btn.textContent = "Publishing...";
      try {
        let mediaUrl = "";
        if (file) {
          const fd = new FormData();
          fd.append("file", file, file.name);
          const up = await api("/api/upload", { method: "POST", body: fd });
          mediaUrl = up.attachment?.src || "";
        }
        await api("/api/stories", {
          method: "POST",
          body: { text, mediaUrl, bg: selectedBg }
        });
        modal.classList.add("hidden");
        await loadLiveStories();
        if (window.App) window.App.showToast("Story posted live! ✨");
        const mine = Store.getState().stories.find((s) => s.isMine && s.hasLiveStory);
        if (mine) openLiveStoryViewer(mine);
      } catch (err) {
        if (window.App) window.App.showToast("Story failed: " + err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = "✨ Publish Story";
      }
    });
  }

  function openLiveStoryChoiceModal(story) {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = "My Story";
    body.innerHTML = `
      <button id="st-choice-view" class="primary-btn">👁️ View My Story (${story.viewsCount || 0} views)</button>
      <button id="st-choice-new" class="secondary-btn">➕ Post New Story</button>
      <button id="st-choice-del" class="danger-btn">🗑️ Delete Current Story</button>
    `;
    modal.classList.remove("hidden");

    $("st-choice-view").onclick = () => {
      modal.classList.add("hidden");
      openLiveStoryViewer(story);
    };
    $("st-choice-new").onclick = () => openLiveStoryCreator();
    $("st-choice-del").onclick = async () => {
      try {
        await api(`/api/stories/${story.dbId}`, { method: "DELETE" });
        modal.classList.add("hidden");
        await loadLiveStories();
        if (window.App) window.App.showToast("Story deleted");
      } catch (err) {
        if (window.App) window.App.showToast(err.message);
      }
    };
  }

  function patchLiveUploadsAndStories() {
    // 1. Safe off-screen file input (kuch browsers display:none input block kar detay hain)
    const fileInput = $("chat-file-input");
    if (fileInput) {
      fileInput.classList.remove("hidden");
      fileInput.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;";

      fileInput.addEventListener(
        "change",
        async (e) => {
          e.stopImmediatePropagation();
          const file = e.target.files?.[0];
          const cid = resolveChatId(Store.getState().activeChatId);
          e.target.value = "";
          if (!file || !cid) return;

          const msgInput = $("msg-input");
          const caption = (msgInput?.value || "").trim();
          if (msgInput) {
            msgInput.value = "";
            msgInput.style.height = "auto";
          }

          const tempId = window.TCOptimistic
            ? window.TCOptimistic.pushPendingFile(cid, file, caption)
            : null;

          try {
            const fd = new FormData();
            fd.append("file", file, file.name);
            const up = await api("/api/upload", { method: "POST", body: fd });
            const res = await api(`/api/chats/${cid}/messages`, {
              method: "POST",
              body: { text: caption, attachment: up.attachment }
            });
            if (tempId && window.TCOptimistic) {
              window.TCOptimistic.markSent(
                cid,
                tempId,
                res && res.message ? normalizeMessage(res.message) : null
              );
            }
          } catch (err) {
            if (tempId && window.TCOptimistic) {
              window.TCOptimistic.markFailed(cid, tempId);
            }
            if (window.App) window.App.showToast("Upload failed: " + err.message);
          }
        },
        true
      );
        
      // 2. Direct 1-Tap 📷 Photo Button neeche composer mein add karein
      const attachBtn = $("attach-btn");
      if (attachBtn && !$("quick-photo-btn")) {
        const picBtn = document.createElement("button");
        picBtn.id = "quick-photo-btn";
        picBtn.type = "button";
        picBtn.className = "icon-btn";
        picBtn.title = "Send Photo";
        picBtn.textContent = "📷";
        picBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          fileInput.accept = "image/*";
          fileInput.click();
        });
        attachBtn.parentNode.insertBefore(picBtn, attachBtn);
      }
    }

    // 3. Stories Bar Click Override (Text + Photo Story, 100% Live DB)
    const storiesBar = $("stories-bar");
    if (storiesBar) {
      storiesBar.addEventListener(
        "click",
        (e) => {
          const item = e.target.closest(".story-item");
          if (!item) return;
          e.stopImmediatePropagation();
          const storyId = item.dataset.storyId;
          const story = Store.getState().stories.find((s) => String(s.id) === String(storyId));
          if (!story) return;

          if (story.isMine) {
            if (story.hasLiveStory) openLiveStoryChoiceModal(story);
            else openLiveStoryCreator();
          } else {
            openLiveStoryViewer(story);
          }
        },
        true
      );
    }
  }
  // ==================== 10. FIX: LIVE PEN BUTTON (NEW CHAT / GROUP / CHANNEL) ====================
  function openLiveNewChatModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = "New Message";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Search registered user or @bot</label>
        <input id="live-dm-search" class="form-input" type="text" placeholder="Type name or @username..." autocomplete="off" />
      </div>
      <div id="live-dm-results" style="max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
        <div style="font-size:13px;color:var(--text-secondary);text-align:center;padding:16px;">
          Type a user's name or @username to search.
        </div>
      </div>
    `;
    modal.classList.remove("hidden");

    const input = $("live-dm-search");
    const resultsBox = $("live-dm-results");
    input.focus();

    let timer = null;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      const q = input.value.trim();
      if (q.length < 1) {
        resultsBox.innerHTML = `<div style="font-size:13px;color:var(--text-secondary);text-align:center;padding:16px;">Type a user's name or @username to search.</div>`;
        return;
      }
      timer = setTimeout(async () => {
        try {
          const res = await api(`/api/search?q=${encodeURIComponent(q)}`);
          const users = res.users || [];
          if (users.length === 0) {
            resultsBox.innerHTML = `<div style="font-size:13px;color:var(--text-secondary);text-align:center;padding:16px;">No users found.</div>`;
            return;
          }
          resultsBox.innerHTML = users
            .map(
              (u) => `
            <div class="list-card-row" data-pick-uid="${u.id}">
              <div class="avatar avatar-sm" style="background:${u.avatarColor}">${App.escapeHtml(u.initials)}</div>
              <div style="flex:1;">
                <div style="font-weight:600;display:flex;align-items:center;gap:5px;">
                  <span>${App.escapeHtml(u.name)}</span>
                  ${u.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                </div>
                <div style="font-size:12px;color:var(--text-secondary);">${App.escapeHtml(u.username)}</div>
              </div>
              <span style="color:var(--accent-color);font-weight:600;font-size:13px;">Chat</span>
            </div>
          `
            )
            .join("");
        } catch (err) {
          resultsBox.innerHTML = `<div style="color:var(--danger-color);font-size:13px;padding:10px;">${App.escapeHtml(err.message)}</div>`;
        }
      }, 220);
    });

    resultsBox.addEventListener("click", async (e) => {
      const row = e.target.closest("[data-pick-uid]");
      if (!row) return;
      try {
        const res = await api("/api/chats/direct", {
          method: "POST",
          body: { targetUserId: Number(row.dataset.pickUid) }
        });
        modal.classList.add("hidden");
        if (res.chat) ensureChatInStore(res.chat);
        await syncChats(true).catch(() => null);
        if (res.chat) ensureChatInStore(res.chat);
        if (res.chat && window.App) window.App.openChat(String(res.chat.id));
      } catch (err) {
        if (window.App) window.App.showToast(err.message);
      }
    });
  }

  function openLiveNewGroupModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    const knownPeers = Store.getState()
      .chats.filter((c) => c.peerUserId && (c.username || "").toLowerCase() !== "@botfather")
      .map((c) => ({
        id: Number(c.peerUserId),
        name: c.name,
        username: c.username,
        initials: c.initials,
        color: c.avatarColor,
        isBot: c.isBot
      }));

    const selectedMap = new Map();
    title.textContent = "New Group";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Group Name</label>
        <input id="live-grp-name" class="form-input" type="text" placeholder="e.g. Friends Group" />
      </div>
      <div class="form-group">
        <label class="form-label">Description (Optional)</label>
        <input id="live-grp-desc" class="form-input" type="text" placeholder="About this group..." />
      </div>
      <div class="form-group">
        <label class="form-label">Add Members / Bots (Search @username)</label>
        <input id="live-grp-search" class="form-input" type="text" placeholder="Search users or @bots to add..." autocomplete="off" />
      </div>
      <div id="live-grp-selected" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
      <div id="live-grp-candidates" class="checklist-box"></div>
      <button id="live-grp-create" class="primary-btn">Create Group</button>
    `;
    modal.classList.remove("hidden");

    const candBox = $("live-grp-candidates");
    const selBox = $("live-grp-selected");
    const searchInput = $("live-grp-search");

    const renderSelected = () => {
      selBox.innerHTML = Array.from(selectedMap.values())
        .map(
          (u) => `<span class="role-pill" style="cursor:pointer;" data-rem-uid="${u.id}">${App.escapeHtml(u.name)} ✕</span>`
        )
        .join("");
    };

    const renderCandidates = (list) => {
      if (!list.length) {
        candBox.innerHTML = `<div style="font-size:12.5px;color:var(--text-secondary);padding:10px;text-align:center;">Search @username above to add members (optional).</div>`;
        return;
      }
      candBox.innerHTML = list
        .map(
          (u) => `
        <div class="list-card-row" data-add-uid="${u.id}">
          <div class="avatar avatar-sm" style="background:${u.color || u.avatarColor};width:32px;height:32px;font-size:12px;">${App.escapeHtml(u.initials)}</div>
          <div style="flex:1;">
            <div style="font-size:13.5px;font-weight:600;">${App.escapeHtml(u.name)} ${u.isBot ? '<span class="bot-badge">BOT</span>' : ""}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);">${App.escapeHtml(u.username)}</div>
          </div>
          <span style="color:var(--accent-color);font-weight:700;">${selectedMap.has(Number(u.id)) ? "✓" : "+ Add"}</span>
        </div>
      `
        )
        .join("");
    };

    let currentList = knownPeers;
    renderCandidates(currentList);

    let timer = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(timer);
      const q = searchInput.value.trim();
      if (!q) {
        currentList = knownPeers;
        renderCandidates(currentList);
        return;
      }
      timer = setTimeout(async () => {
        try {
          const res = await api(`/api/search?q=${encodeURIComponent(q)}`);
          currentList = (res.users || []).filter((u) => (u.username || "").toLowerCase() !== "@botfather");
          renderCandidates(currentList);
        } catch {}
      }, 220);
    });

    candBox.addEventListener("click", (e) => {
      const row = e.target.closest("[data-add-uid]");
      if (!row) return;
      const uid = Number(row.dataset.addUid);
      const userObj = currentList.find((u) => Number(u.id) === uid);
      if (!userObj) return;
      if (selectedMap.has(uid)) selectedMap.delete(uid);
      else selectedMap.set(uid, userObj);
      renderSelected();
      renderCandidates(currentList);
    });

    selBox.addEventListener("click", (e) => {
      const pill = e.target.closest("[data-rem-uid]");
      if (!pill) return;
      selectedMap.delete(Number(pill.dataset.remUid));
      renderSelected();
      renderCandidates(currentList);
    });

    $("live-grp-create").addEventListener("click", async () => {
      const name = $("live-grp-name").value.trim();
      if (!name) return window.App && window.App.showToast("Please enter a group name");
      try {
        const res = await api("/api/chats/group", {
          method: "POST",
          body: {
            name,
            description: $("live-grp-desc").value.trim(),
            memberIds: Array.from(selectedMap.keys())
          }
        });
        modal.classList.add("hidden");
        await syncChats();
        if (res.chat && window.App) {
          window.App.openChat(String(res.chat.id));
          window.App.showToast(`Group "${name}" created!`);
        }
      } catch (err) {
        if (window.App) window.App.showToast(err.message);
      }
    });
  }

  function openLiveNewChannelModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = "New Channel";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Channel Name</label>
        <input id="live-ch-name" class="form-input" type="text" placeholder="e.g. Tech Updates" />
      </div>
      <div class="form-group">
        <label class="form-label">Public @username</label>
        <input id="live-ch-user" class="form-input" type="text" placeholder="@tech_updates" />
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea id="live-ch-desc" class="form-textarea" rows="2" placeholder="Channel description..."></textarea>
      </div>
      <button id="live-ch-create" class="primary-btn">Create Channel</button>
    `;
    modal.classList.remove("hidden");

    $("live-ch-create").addEventListener("click", async () => {
      const name = $("live-ch-name").value.trim();
      if (!name) return window.App && window.App.showToast("Please enter a channel name");
      try {
        const res = await api("/api/chats/channel", {
          method: "POST",
          body: {
            name,
            username: $("live-ch-user").value.trim(),
            description: $("live-ch-desc").value.trim()
          }
        });
        modal.classList.add("hidden");
        await syncChats();
        if (res.chat && window.App) {
          window.App.openChat(String(res.chat.id));
          window.App.showToast(`Channel "${name}" created!`);
        }
      } catch (err) {
        if (window.App) window.App.showToast(err.message);
      }
    });
  }

  function patchLiveFabPen() {
    const fabBtn = $("fab-btn") || document.querySelector(".fab-btn");
    let fabMenu = $("fab-menu") || document.querySelector(".fab-menu");
    if (!fabBtn) return;

    if (!fabMenu) {
      fabMenu = document.createElement("div");
      fabMenu.id = "fab-menu";
      fabMenu.className = "fab-menu hidden";
      fabBtn.parentNode.appendChild(fabMenu);
    }

    fabMenu.style.zIndex = "95";
    fabMenu.innerHTML = `
      <button type="button" class="fab-menu-item" data-live-fab="new-chat">💬 New Message</button>
      <button type="button" class="fab-menu-item" data-live-fab="new-group">👥 New Group</button>
      <button type="button" class="fab-menu-item" data-live-fab="new-channel">📢 New Channel</button>
      <button type="button" class="fab-menu-item" data-live-fab="new-bot">🤖 Create Bot (@BotFather)</button>
    `;

    fabBtn.addEventListener(
      "click",
      (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        fabMenu.classList.toggle("hidden");
      },
      true
    );

    fabMenu.addEventListener(
      "click",
      (e) => {
        const btn = e.target.closest("[data-live-fab]");
        if (!btn) return;
        e.stopImmediatePropagation();
        e.stopPropagation();
        fabMenu.classList.add("hidden");

        const act = btn.dataset.liveFab;
        if (act === "new-chat") openLiveNewChatModal();
        else if (act === "new-group") openLiveNewGroupModal();
        else if (act === "new-channel") openLiveNewChannelModal();
        else if (act === "new-bot") {
          const bfId = resolveChatId("chat_botfather");
          if (bfId && window.App) window.App.openChat(bfId);
        }
      },
      true
    );

    document.addEventListener("click", (e) => {
      if (!fabMenu.classList.contains("hidden") && !e.target.closest("#fab-menu") && !e.target.closest("#fab-btn")) {
        fabMenu.classList.add("hidden");
      }
    });
  }
  // ==================== INIT ====================
  clearFakeDummyData();
  patchStoreAndModules();
  setupGlobalDirectorySearch();
  injectLogoutButton();
  bindAuthEvents();
  bootLiveSession();
  patchLiveUploadsAndStories();
  patchLiveFabPen();

  /* === TC_HOT_ACCOUNT_SWITCH === */
  window.LiveBridgeHotSwitch = async function (newToken) {
    if (!newToken) return false;
    try {
      disconnectWebSocket();

      // Clear stale cached snapshots from previous account
      try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && /(chats?_?snapshot|tc_snap|teleclone_snapshot)/i.test(k)) {
            localStorage.removeItem(k);
          }
        }
      } catch (_) {}

      setToken(newToken);
      clearFakeDummyData();

      // Close active mobile chat view & overlays cleanly
      document.body.classList.remove("chat-open");
      document
        .querySelectorAll(".app-container.chat-open, .app-shell.chat-open, #app.chat-open")
        .forEach((el) => el.classList.remove("chat-open"));
      const oldSetOv = document.getElementById("settings-overlay");
      if (oldSetOv) oldSetOv.classList.add("hidden");

      const meRes = await api("/api/auth/me");
      const userObj = meRes && meRes.user ? meRes.user : meRes;
      if (!userObj || !userObj.id) {
        throw new Error("Invalid session response");
      }

      applyLoggedInUser(userObj);
      await syncChats(true);
      try {
        loadLiveStories();
      } catch (_) {}
      connectWebSocket();

      scheduleRenderAll();
      window.dispatchEvent(
        new CustomEvent("tc-account-switched", { detail: { user: userObj, token: newToken } })
      );
      return true;
    } catch (err) {
      console.warn("[LiveBridgeHotSwitch] Fallback to reload:", err);
      return false;
    }
  };
})();

;
/* === js/bottomNav.js === */
/* =========================================================
   TELEGRAM-STYLE 4-TAB BOTTOM NAVIGATION (LIVE BACKEND)
   Contacts • Profile • Chats (Red Unread Badge) • Settings
   ========================================================= */

(function () {
  const JWT_KEY = "teleclone_live_jwt";
  const $ = (id) => document.getElementById(id);

  const POST_BGS = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #fc466b, #3f5efb)",
    "linear-gradient(135deg, #f7971e, #ffd200)",
    "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
  ];

  let activeTab = "chats";
  let profileSubTab = "posts"; // 'posts' | 'archived'
  let cachedContacts = [];
  let cachedProfile = null;
  let cachedPosts = [];

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  async function api(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }

    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: isFormData ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

  function getPhotoPicker() {
    let input = $("profile-photo-file-input");
    if (!input) {
      input = document.createElement("input");
      input.id = "profile-photo-file-input";
      input.type = "file";
      input.accept = "image/*";
      input.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;";
      document.body.appendChild(input);
    }
    return input;
  }

  // ==================== 1. BUILD BOTTOM BAR (CONTACTS | PROFILE | CHATS | SETTINGS) ====================
  function mountBottomNav() {
    const sidebar = $("sidebar") || document.querySelector(".sidebar");
    if (!sidebar || $("bottom-nav")) return;

    const panel = document.createElement("div");
    panel.id = "sidebar-tab-panel";
    panel.className = "sidebar-tab-panel hidden";
    sidebar.appendChild(panel);

    const nav = document.createElement("nav");
    nav.id = "bottom-nav";
    nav.className = "bottom-nav";
    nav.innerHTML = `
      <button type="button" class="bottom-nav-item active" data-btab="chats">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4a2 2 0 0 0-2 2v17.2a.8.8 0 0 0 1.3.62L6.6 19H20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>
          </svg>
          <span id="bottom-chats-badge" class="bottom-nav-badge hidden">0</span>
        </span>
        <span>Chats</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="contacts">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9.2"/>
            <circle cx="12" cy="9.2" r="3"/>
            <path d="M6.8 18.2a6.4 6.4 0 0 1 10.4 0"/>
          </svg>
        </span>
        <span>Contacts</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="settings">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </span>
        <span>Settings</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="profile">
        <span class="bottom-nav-icon-wrap">
          <span id="bottom-profile-av" class="bottom-nav-profile-av">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.5a3.2 3.2 0 1 1-3.2 3.2A3.2 3.2 0 0 1 12 5.5zm0 14a7.3 7.3 0 0 1-5.6-2.6c.05-1.85 3.74-2.85 5.6-2.85s5.55 1 5.6 2.85A7.3 7.3 0 0 1 12 19.5z"/>
            </svg>
          </span>
        </span>
        <span>Profile</span>
      </button>
    `;
    sidebar.appendChild(nav);

    function syncBottomProfileAv() {
      const avEl = $("bottom-profile-av");
      if (!avEl) return;
      let u = cachedProfile;
      if (!u && window.Store && typeof window.Store.getState === "function") {
        const st = window.Store.getState();
        u = (st.accounts || []).find((a) => a.id === st.activeAccountId) || null;
      }
      if (!u) return;
      const url = u.avatarUrl || "";
      const init = u.initials || (u.name ? u.name.trim()[0].toUpperCase() : "U");
      const col = u.avatarColor || u.color || "var(--accent-color)";
      if (url) {
        if (avEl.dataset.avUrl !== url) {
          avEl.dataset.avUrl = url;
          avEl.style.background = "transparent";
          avEl.innerHTML = `<img src="${esc(url)}" alt="Me" />`;
        }
      } else {
        avEl.dataset.avUrl = "";
        avEl.style.background = col;
        avEl.textContent = init;
      }
    }
    window.__tcSyncBottomProfileAv = syncBottomProfileAv;
    syncBottomProfileAv();
    setTimeout(syncBottomProfileAv, 800);
    setTimeout(syncBottomProfileAv, 2400);

    nav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-btab]");
      if (!btn) return;
      switchTab(btn.dataset.btab);
    });
  }

  // ==================== 2. LIVE RED UNREAD BADGE ====================
  function updateUnreadBadge() {
    const badge = $("bottom-chats-badge");
    if (!badge || !window.Store) return;
    const chats = Store.getState().chats || [];
    const total = chats.reduce((sum, c) => sum + (c.archived ? 0 : Number(c.unreadCount || 0)), 0);
    if (total > 0) {
      badge.textContent = total > 99 ? "99+" : String(total);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  // ==================== 3. TAB SWITCHER ====================
  function switchTab(tab) {
    activeTab = tab;
    const nav = $("bottom-nav");
    const panel = $("sidebar-tab-panel");
    const storiesBar = $("stories-bar");
    const folderTabs = $("folder-tabs");
    const chatList = $("chat-list");
    const fabBtn = $("fab-btn") || document.querySelector(".fab-btn");
    const fabMenu = $("fab-menu") || document.querySelector(".fab-menu");

    if (nav) {
      nav.querySelectorAll(".bottom-nav-item").forEach((b) => {
        b.classList.toggle("active", b.dataset.btab === tab);
      });
    }

    const isChats = tab === "chats";
    if (storiesBar) storiesBar.classList.toggle("hidden", !isChats);
    if (folderTabs) folderTabs.classList.toggle("hidden", !isChats);
    if (chatList) chatList.classList.toggle("hidden", !isChats);
    if (fabBtn) fabBtn.classList.toggle("hidden", !isChats);
    if (fabMenu) fabMenu.classList.add("hidden");
    if (panel) panel.classList.toggle("hidden", isChats);

    if (tab === "contacts") loadAndRenderContacts();
    else if (tab === "profile") loadAndRenderProfile();
    else if (tab === "settings") renderInlineSettings();
  }

  // ==================== 4. PROFILE TAB (SET PHOTO, EDIT INFO, SETTINGS, POSTS & ARCHIVED POSTS) ====================
  async function loadAndRenderProfile() {
    const panel = $("sidebar-tab-panel");
    if (!panel) return;
    panel.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-secondary);">Loading profile...</div>`;

    try {
      const [meRes, postsRes] = await Promise.all([api("/api/auth/me"), api("/api/profile/posts")]);
      cachedProfile = meRes.user;
      cachedPosts = postsRes.posts || [];
      syncAccountInStore(cachedProfile);
    } catch {
      const acc = Store.getActiveAccount();
      cachedProfile = {
        name: acc.name,
        username: acc.username,
        phone: acc.phone,
        bio: acc.bio || "",
        initials: acc.initials,
        avatarColor: acc.color,
        avatarUrl: acc.avatarUrl || ""
      };
      cachedPosts = [];
    }
    renderProfileView();
  }

  function syncAccountInStore(user) {
    if (!user || !window.Store) return;
    const acc = Store.getActiveAccount();
    if (!acc) return;
    acc.name = user.name;
    acc.username = user.username;
    acc.phone = user.phone;
    acc.bio = user.bio || "";
    acc.initials = user.initials;
    acc.color = user.avatarColor || acc.color;
    acc.avatarUrl = user.avatarUrl || "";
    if (typeof window.__tcSyncBottomProfileAv === "function") window.__tcSyncBottomProfileAv();
    if (window.App) window.App.renderAll();
  }

  function renderProfileView() {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "profile" || !cachedProfile) return;

    const u = cachedProfile;
    const activePosts = cachedPosts.filter((p) => !p.archived);
    const archivedPosts = cachedPosts.filter((p) => p.archived);
    const visiblePosts = profileSubTab === "posts" ? activePosts : archivedPosts;

    panel.innerHTML = `
      <div class="profile-hero-box">
        <div id="prof-avatar-trigger" class="profile-avatar-xl" style="background:${u.avatarColor || "var(--accent-color)"}" title="Click to change photo">
          ${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="Profile Photo" />` : esc(u.initials || "U")}
        </div>
        <div class="profile-hero-name">${esc(u.name)}</div>
        <div class="profile-hero-status">online</div>
      </div>

      <div class="profile-actions-row">
        <button type="button" id="prof-set-photo-btn" class="profile-action-card">
          <span>📷</span>
          <span>Set Photo</span>
        </button>
        <button type="button" id="prof-edit-info-btn" class="profile-action-card">
          <span>✏️</span>
          <span>Edit Info</span>
        </button>
        <button type="button" id="prof-settings-btn" class="profile-action-card">
          <span>⚙️</span>
          <span>Settings</span>
        </button>
      </div>

      <div class="profile-info-card">
        <div class="profile-info-row">
          <div class="profile-info-val">${esc(u.phone || "Not set")}</div>
          <div class="profile-info-lbl">Phone Number</div>
        </div>
        <div class="profile-info-row">
          <div class="profile-info-val" style="color:var(--accent-color);">${esc(u.username || "@user")}</div>
          <div class="profile-info-lbl">Username</div>
        </div>
        <div class="profile-info-row">
          <div class="profile-info-val">${esc(u.bio || "Add a few words about yourself")}</div>
          <div class="profile-info-lbl">Bio</div>
        </div>
      </div>

      <div class="profile-posts-header">
        <div class="profile-posts-tabs">
          <button type="button" class="profile-post-tab ${profileSubTab === "posts" ? "active" : ""}" data-ptab="posts">
            Posts (${activePosts.length})
          </button>
          <button type="button" class="profile-post-tab ${profileSubTab === "archived" ? "active" : ""}" data-ptab="archived">
            Archived (${archivedPosts.length})
          </button>
        </div>
        <button type="button" id="prof-add-post-btn" class="profile-add-post-btn">➕ Add Post</button>
      </div>

      ${
        visiblePosts.length === 0
          ? `<div class="profile-post-empty">
               <div>${profileSubTab === "posts" ? "No posts yet." : "No archived posts yet."}</div>
               ${
                 profileSubTab === "posts"
                   ? `<button type="button" id="prof-empty-add-post" class="primary-btn" style="width:auto;padding:8px 18px;">➕ Add First Post</button>`
                   : ""
               }
             </div>`
          : `<div id="prof-posts-grid" class="profile-posts-grid">
               ${visiblePosts
                 .map(
                   (p) => `
                 <div class="profile-post-tile" data-open-post="${p.id}" style="background:${p.bg}">
                   ${
                     p.mediaUrl
                       ? `<img src="${esc(p.mediaUrl)}" alt="Post" />`
                       : `<span>${esc(p.caption.slice(0, 48))}</span>`
                   }
                 </div>
               `
                 )
                 .join("")}
             </div>`
      }
    `;

    // Set Photo button & Avatar click
    const triggerPhotoUpload = () => {
      const picker = getPhotoPicker();
      picker.onchange = async (e) => {
        const file = e.target.files?.[0];
        picker.value = "";
        if (!file) return;
        toast("Uploading profile photo...");
        try {
          const fd = new FormData();
          fd.append("file", file, file.name);
          const up = await api("/api/upload", { method: "POST", body: fd });
          const res = await api("/api/profile/photo", {
            method: "PUT",
            body: { avatarUrl: up.attachment?.src || "" }
          });
          if (res && res.user) {
            cachedProfile = res.user;
            syncAccountInStore(res.user);
            renderProfileView();
            toast("Profile photo updated! 📷");
          }
        } catch (err) {
          toast("Upload failed: " + err.message);
        }
      };
      picker.click();
    };

    $("prof-set-photo-btn").onclick = triggerPhotoUpload;
    $("prof-avatar-trigger").onclick = triggerPhotoUpload;

    // Edit Info button
    $("prof-edit-info-btn").onclick = openEditInfoModal;

    // Settings button
    $("prof-settings-btn").onclick = () => {
      if (window.SettingsUI) window.SettingsUI.openSettings("home");
      else switchTab("settings");
    };

    // Add Post button
    $("prof-add-post-btn").onclick = openAddPostModal;
    const emptyAdd = $("prof-empty-add-post");
    if (emptyAdd) emptyAdd.onclick = openAddPostModal;

    // Posts / Archived Posts sub-tabs
    panel.querySelectorAll("[data-ptab]").forEach((btn) => {
      btn.onclick = () => {
        profileSubTab = btn.dataset.ptab;
        renderProfileView();
      };
    });

    // Click any post tile -> View / Archive / Delete
    const grid = $("prof-posts-grid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const tile = e.target.closest("[data-open-post]");
        if (!tile) return;
        const post = cachedPosts.find((x) => Number(x.id) === Number(tile.dataset.openPost));
        if (post) openPostViewerModal(post);
      });
    }
  }

  function openEditInfoModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body || !cachedProfile) return;

    title.textContent = "Edit Profile Info";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input id="edit-info-name" class="form-input" type="text" value="${esc(cachedProfile.name)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Username</label>
        <input id="edit-info-user" class="form-input" type="text" value="${esc(cachedProfile.username)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Bio</label>
        <textarea id="edit-info-bio" class="form-textarea" rows="3" placeholder="Write something about yourself...">${esc(cachedProfile.bio || "")}</textarea>
      </div>
      <button id="edit-info-save" class="primary-btn">Save Changes</button>
    `;
    modal.classList.remove("hidden");

    $("edit-info-save").onclick = async () => {
      const btn = $("edit-info-save");
      btn.disabled = true;
      try {
        const res = await api("/api/auth/profile", {
          method: "PUT",
          body: {
            name: $("edit-info-name").value.trim(),
            username: $("edit-info-user").value.trim(),
            bio: $("edit-info-bio").value.trim()
          }
        });
        if (res && res.user) {
          cachedProfile = res.user;
          syncAccountInStore(res.user);
        }
        modal.classList.add("hidden");
        renderProfileView();
        toast("Profile info updated! ✓");
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    };
  }

  function openAddPostModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    let selectedBg = POST_BGS[0];
    title.textContent = "Add Profile Post";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Select Photo (Optional)</label>
        <input id="new-post-file" class="form-input" type="file" accept="image/*" />
      </div>
      <div class="form-group">
        <label class="form-label">Caption / Text</label>
        <textarea id="new-post-caption" class="form-textarea" rows="3" placeholder="Write a caption for your post..."></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Card Background (for text posts)</label>
        <div id="new-post-bgs" style="display:flex;gap:10px;">
          ${POST_BGS.map(
            (g, i) => `<button type="button" data-pbg="${i}" style="width:34px;height:34px;border-radius:50%;background:${g};border:${i === 0 ? "3px solid var(--accent-color)" : "2px solid transparent"};"></button>`
          ).join("")}
        </div>
      </div>
      <button id="new-post-submit" class="primary-btn">Publish Post</button>
    `;
    modal.classList.remove("hidden");

    $("new-post-bgs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-pbg]");
      if (!b) return;
      selectedBg = POST_BGS[Number(b.dataset.pbg)];
      $("new-post-bgs").querySelectorAll("button").forEach((x) => (x.style.border = "2px solid transparent"));
      b.style.border = "3px solid var(--accent-color)";
    });

    $("new-post-submit").onclick = async () => {
      const btn = $("new-post-submit");
      const caption = ($("new-post-caption").value || "").trim();
      const file = $("new-post-file").files?.[0] || null;
      if (!caption && !file) return toast("Please select a photo or enter some text");

      btn.disabled = true;
      btn.textContent = "Publishing...";
      try {
        let mediaUrl = "";
        if (file) {
          const fd = new FormData();
          fd.append("file", file, file.name);
          const up = await api("/api/upload", { method: "POST", body: fd });
          mediaUrl = up.attachment?.src || "";
        }
        await api("/api/profile/posts", {
          method: "POST",
          body: { caption, mediaUrl, bg: selectedBg }
        });
        modal.classList.add("hidden");
        profileSubTab = "posts";
        await loadAndRenderProfile();
        toast("Post published! ✓");
      } catch (err) {
        toast("Failed: " + err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = "Publish Post";
      }
    };
  }

  function openPostViewerModal(post) {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = post.archived ? "Archived Post" : "Profile Post";
    body.innerHTML = `
      ${
        post.mediaUrl
          ? `<img src="${esc(post.mediaUrl)}" alt="Post" style="width:100%;max-height:320px;object-fit:contain;border-radius:12px;background:#000;" />`
          : `<div style="padding:32px 18px;border-radius:14px;background:${post.bg};color:#fff;font-size:18px;font-weight:700;text-align:center;">${esc(post.caption)}</div>`
      }
      ${post.mediaUrl && post.caption ? `<div style="font-size:14px;color:var(--text-primary);">${esc(post.caption)}</div>` : ""}
      <div style="font-size:12px;color:var(--text-secondary);">Posted: ${esc(post.time)}</div>
      <div style="display:flex;gap:8px;">
        <button id="post-toggle-arch" class="secondary-btn">${post.archived ? "📤 Unarchive Post" : "📦 Archive Post"}</button>
        <button id="post-delete-btn" class="danger-btn">🗑️ Delete</button>
      </div>
    `;
    modal.classList.remove("hidden");

    $("post-toggle-arch").onclick = async () => {
      try {
        await api(`/api/profile/posts/${post.id}/archive`, {
          method: "PUT",
          body: { archived: !post.archived }
        });
        modal.classList.add("hidden");
        await loadAndRenderProfile();
        toast(post.archived ? "Post restored to Posts" : "Post moved to Archived Posts 📦");
      } catch (err) {
        toast(err.message);
      }
    };

    $("post-delete-btn").onclick = async () => {
      if (!confirm("Delete this post permanently?")) return;
      try {
        await api(`/api/profile/posts/${post.id}`, { method: "DELETE" });
        modal.classList.add("hidden");
        await loadAndRenderProfile();
        toast("Post deleted");
      } catch (err) {
        toast(err.message);
      }
    };
  }

  // ==================== 5. CONTACTS TAB (LIVE DB) ====================
  async function loadAndRenderContacts() {
    const panel = $("sidebar-tab-panel");
    if (!panel) return;
    panel.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-secondary);">Loading contacts...</div>`;
    try {
      const res = await api("/api/contacts");
      cachedContacts = res.contacts || [];
    } catch {
      cachedContacts = [];
    }
    renderContactsView("");
  }

  function renderContactsView(filterText) {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "contacts") return;
    const q = (filterText || "").toLowerCase();
    const list = cachedContacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.username.toLowerCase().includes(q) ||
        (c.phone || "").includes(q)
    );

    panel.innerHTML = `
      <div class="tab-panel-top">
        <span class="tab-panel-title">Contacts</span>
        <button id="btab-add-contact-btn" class="tab-pill-btn">➕ Add Contact</button>
      </div>
      <input id="btab-contact-filter" class="form-input" type="text" placeholder="Filter contacts..." value="${esc(filterText)}" />
      <div id="btab-contacts-list" style="display:flex;flex-direction:column;gap:2px;">
        ${
          list.length === 0
            ? `<div style="text-align:center;color:var(--text-secondary);padding:28px 12px;font-size:13.5px;">
                 No contacts found.<br/>Tap <b>➕ Add Contact</b> above to add a user by <b>@username</b> or phone number.
               </div>`
            : list
                .map(
                  (c) => `
              <div class="tab-row-item" data-open-dm="${c.id}">
               <div class="avatar avatar-md" style="background:${c.color};overflow:hidden;">
                  ${c.avatarUrl ? `<img src="${esc(c.avatarUrl)}" style="width:100%;height:100%;object-fit:cover;" />` : esc(c.initials)}
                </div>
                <div class="tab-row-meta">
                  <div class="tab-row-name">${esc(c.name)}</div>
                  <div class="tab-row-sub ${c.online ? "online" : ""}">${esc(c.statusText)} • ${esc(c.username)}</div>
                </div>
                <span style="color:var(--accent-color);font-size:13px;font-weight:600;">Chat</span>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;

    $("btab-add-contact-btn").onclick = openAddContactModal;
    $("btab-contact-filter").addEventListener("input", (e) => renderContactsView(e.target.value));
    $("btab-contacts-list").addEventListener("click", async (e) => {
      const row = e.target.closest("[data-open-dm]");
      if (!row) return;
      await openDirectChatByUserId(Number(row.dataset.openDm));
    });
  }

  function openAddContactModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = "Add New Contact";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">User's @username or Phone Number</label>
        <input id="add-ct-query" class="form-input" type="text" placeholder="e.g. @ali_raza or +923001234567" />
      </div>
      <div class="form-group">
        <label class="form-label">Display Name (Optional)</label>
        <input id="add-ct-custom" class="form-input" type="text" placeholder="e.g. Ali Friend" />
      </div>
      <button id="add-ct-submit" class="primary-btn">Save Contact</button>
    `;
    modal.classList.remove("hidden");
    $("add-ct-query").focus();

    $("add-ct-submit").onclick = async () => {
      const query = $("add-ct-query").value.trim();
      const customName = $("add-ct-custom").value.trim();
      if (!query) return toast("Enter a @username or phone number");
      try {
        await api("/api/contacts", { method: "POST", body: { query, customName } });
        modal.classList.add("hidden");
        toast("Contact saved! ✓");
        loadAndRenderContacts();
      } catch (err) {
        toast(err.message);
      }
    };
  }

  async function openDirectChatByUserId(userId) {
    try {
      const res = await api("/api/chats/direct", {
        method: "POST",
        body: { targetUserId: userId }
      });
      if (res.chat) {
        const state = Store.getState();
        const cid = String(res.chat.id);
        if (!state.chats.some((c) => String(c.id) === cid)) {
          state.chats.unshift({
            ...res.chat,
            id: cid,
            peerUserId: res.chat.peerUserId ? String(res.chat.peerUserId) : null,
            messages: []
          });
        }
        switchTab("chats");
        if (window.App) {
          window.App.renderAll();
          window.App.openChat(cid);
        }
      }
    } catch (err) {
      toast(err.message);
    }
  }

  // ==================== 6. SETTINGS TAB ====================
  function renderInlineSettings() {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "settings") return;

    const acc = Store.getActiveAccount();
    const isDark = (document.documentElement.getAttribute("data-theme") || Store.getState().theme) === "dark";

    panel.innerHTML = `
      <div class="tab-panel-top">
        <span class="tab-panel-title">Settings</span>
      </div>

      <div class="settings-profile-card" data-go-profile="1">
        <div class="avatar avatar-lg" style="background:${acc.color};overflow:hidden;">
          ${acc.avatarUrl ? `<img src="${esc(acc.avatarUrl)}" style="width:100%;height:100%;object-fit:cover;" />` : esc(acc.initials)}
        </div>
        <div class="settings-profile-meta">
          <div class="settings-profile-name">${esc(acc.name)}</div>
          <div class="settings-profile-sub">${esc(acc.phone || "")} • ${esc(acc.username || "")}</div>
        </div>
        <span class="settings-row-arrow">›</span>
      </div>

      <div class="settings-group">
        <button class="settings-row" data-open-set="appearance">
          <div class="settings-row-icon">🎨</div>
          <div class="settings-row-body"><div class="settings-row-title">Chat Settings</div><div class="settings-row-sub">Themes, Wallpapers, Font Size</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="privacy">
          <div class="settings-row-icon">🔒</div>
          <div class="settings-row-body"><div class="settings-row-title">Privacy and Security</div><div class="settings-row-sub">Passcode Lock, 2FA, Last Seen</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="notifications">
          <div class="settings-row-icon">🔔</div>
          <div class="settings-row-body"><div class="settings-row-title">Notifications and Sounds</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="storage">
          <div class="settings-row-icon">💾</div>
          <div class="settings-row-body"><div class="settings-row-title">Data and Storage</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="folders">
          <div class="settings-row-icon">📁</div>
          <div class="settings-row-body"><div class="settings-row-title">Chat Folders</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="devices">
          <div class="settings-row-icon">💻</div>
          <div class="settings-row-body"><div class="settings-row-title">Devices</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="wallet">
          <div class="settings-row-icon">💎</div>
          <div class="settings-row-body"><div class="settings-row-title">TON Wallet & Stars</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <div class="settings-row">
          <div class="settings-row-icon">🌙</div>
          <div class="settings-row-body"><div class="settings-row-title">Night Mode</div></div>
          <label class="switch">
            <input type="checkbox" id="btab-dark-toggle" ${isDark ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <button id="btab-logout-btn" class="danger-btn">🚪 Log Out</button>
    `;

    panel.querySelector("[data-go-profile]")?.addEventListener("click", () => switchTab("profile"));
    panel.querySelectorAll("[data-open-set]").forEach((el) => {
      el.onclick = () => {
        if (window.SettingsUI) window.SettingsUI.openSettings(el.dataset.openSet);
      };
    });

    $("btab-logout-btn").onclick = () => {
      if (!confirm("Log out of TeleClone?")) return;
      localStorage.removeItem(JWT_KEY);
      window.location.reload();
    };
  }

  // ==================== 7. HOOK UNREAD BADGE ====================
  function patchHooks() {
    if (window.App && typeof window.App.renderAll === "function") {
      const origRenderAll = window.App.renderAll;
      window.App.renderAll = function () {
        origRenderAll.apply(this, arguments);
        updateUnreadBadge();
      };
    }
  }

  mountBottomNav();
  patchHooks();
  updateUnreadBadge();
})();
;
/* === js/peerProfile.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const BLOCKED_KEY = "tc_blocked_users_v1";

  const ICONS = {
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>`,
    message: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3v4l4.8-4H20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2.2 2.2 0 0 0 2.2-2.2h-4.4A2.2 2.2 0 0 0 12 22zm6.5-6v-5.2c0-3.3-1.8-6-4.9-6.7V3.3a1.6 1.6 0 1 0-3.2 0v.8C7.3 4.8 5.5 7.5 5.5 10.8V16L3.7 17.8a.6.6 0 0 0 .4 1h15.8a.6.6 0 0 0 .4-1L18.5 16z"/></svg>`,
    bellOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    call: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    video: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 10.5V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3.5l5 4v-11l-5 4z"/></svg>`,
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`
  };

  let activeProfileState = null;

  // ===== Helpers =====
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function detectJwtKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k;
      }
    }
    return localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt";
  }

  function getActiveToken() {
    return localStorage.getItem(detectJwtKey()) || "";
  }

  async function apiReq(url, opts = {}) {
    const token = getActiveToken();
    const headers = { ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    if (opts.body && typeof opts.body === "object" && !(opts.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body && typeof opts.body === "object" && !(opts.body instanceof FormData)
        ? JSON.stringify(opts.body)
        : opts.body
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Error ${res.status}`);
    return data;
  }

  function isVideoUrl(url) {
    return /\.(mp4|mov|m4v|mkv|3gp|avi|webm)(\?.*)?$/i.test(String(url || ""));
  }

  function getBlockedSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(BLOCKED_KEY) || "[]");
      return new Set(Array.isArray(arr) ? arr.map(String) : []);
    } catch (_) {
      return new Set();
    }
  }

  function toggleBlockedUser(key) {
    if (!key) return false;
    const set = getBlockedSet();
    const k = String(key);
    let nowBlocked = false;
    if (set.has(k)) set.delete(k);
    else {
      set.add(k);
      nowBlocked = true;
    }
    localStorage.setItem(BLOCKED_KEY, JSON.stringify(Array.from(set)));
    return nowBlocked;
  }

  // ===== Content Extractors (Links, Media, Files from Chat Messages) =====
  function stripForwardHeader(rawText) {
    if (!rawText) return "";
    if (window.TCChatEnhancements && typeof window.TCChatEnhancements.parseForwarded === "function") {
      const parsed = window.TCChatEnhancements.parseForwarded(rawText);
      if (parsed) return parsed.body || "";
    }
    return String(rawText);
  }

  function extractLinks(messages) {
    const out = [];
    const seen = new Set();
    const urlRe = /(https?:\/\/[^\s<>"']+|(?:www\.|t\.me\/)[^\s<>"']+)/gi;

    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      const text = stripForwardHeader(m.text || "");
      if (!text) continue;
      const matches = text.match(urlRe);
      if (!matches) continue;

      for (const rawUrl of matches) {
        const cleanUrl = rawUrl.replace(/[),.!?;:]+$/, "");
        const href = /^https?:\/\//i.test(cleanUrl) ? cleanUrl : `https://${cleanUrl}`;
        if (seen.has(href)) continue;
        seen.add(href);

        // Title & description lines (bilkul screenshot jaisa card)
        const lines = text
          .split(/\r?\n/)
          .map((l) => l.replace(rawUrl, "").trim())
          .filter(Boolean);

        let hostTitle = "";
        try {
          const uObj = new URL(href);
          hostTitle = uObj.hostname.replace(/^www\./, "");
          const slug = uObj.pathname.replace(/^\/+/, "").split("/")[0];
          if (hostTitle === "t.me" && slug && !slug.startsWith("+")) {
            hostTitle = slug;
          }
        } catch (_) {
          hostTitle = cleanUrl.slice(0, 24);
        }

        const title = lines[0] && lines[0].length <= 42 ? lines[0] : (hostTitle || "Link");
        const desc = lines.length > 1
          ? lines.slice(1).join(" ").slice(0, 120)
          : (lines[0] && lines[0] !== title ? lines[0].slice(0, 120) : "");
        const thumb = m.attachment && m.attachment.type === "photo" && m.attachment.src ? m.attachment.src : "";
        const initial = (title.replace(/[^a-zA-Z0-9]/g, "")[0] || hostTitle[0] || "L").toUpperCase();

        out.push({ title, desc, url: cleanUrl, href, thumb, initial });
      }
    }
    return out;
  }

  function extractMedia(messages) {
    const list = [];
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].ttlSeconds || messages[i].expiresAt) continue;
      const att = messages[i].attachment;
      if (!att || !att.src) continue;
      const isVid = att.type === "video" || isVideoUrl(att.src) || isVideoUrl(att.name);
      if (att.type === "photo" || isVid) {
        list.push({
          type: isVid ? "video" : "photo",
          src: att.src,
          name: att.name || (isVid ? "Video" : "Photo")
        });
      }
    }
    return list;
  }

  function extractFiles(messages) {
    const list = [];
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].ttlSeconds || messages[i].expiresAt) continue;
      const att = messages[i].attachment;
      if (!att || !att.src) continue;
      const isVid = att.type === "video" || isVideoUrl(att.src) || isVideoUrl(att.name);
      if (att.type !== "photo" && !isVid && att.type !== "location") {
        list.push({
          name: att.name || (att.type === "voice" ? "Voice message" : "File"),
          size: att.size || att.duration || "",
          src: att.src,
          type: att.type || "file"
        });
      }
    }
    return list;
  }

  // ===== QR Modal for Other User =====
  function openUserQrModal(profile) {
    const old = document.getElementById("tcPeerQrBackdrop");
    if (old) old.remove();

    const handle = profile.username ? `@${profile.username}` : profile.phone || profile.name;
    let seed = 17;
    for (let i = 0; i < handle.length; i++) seed = (seed * 31 + handle.charCodeAt(i)) % 9973;

    const cells = [];
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 11; c++) {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const on = corner || ((seed + r * 17 + c * 29 + r * c * 7) % 3 !== 0);
        if (on) cells.push(`<rect x="${c * 14 + 12}" y="${r * 14 + 12}" width="11" height="11" rx="2.5" fill="#7bc65b"/>`);
      }
    }

    const backdrop = document.createElement("div");
    backdrop.id = "tcPeerQrBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card" style="text-align:center;">
        <div class="tc-st-modal-head">
          <h3>${esc(profile.name)}</h3>
          <button type="button" class="tc-st-circle-btn" id="tcPeerQrClose">${ICONS.close}</button>
        </div>
        <div class="tc-qr-frame">
          <svg viewBox="0 0 178 178" width="178" height="178">${cells.join("")}</svg>
        </div>
        <div style="font-size:15px;color:#7bc65b;font-weight:600;margin:10px 0 14px;">${esc(handle)}</div>
        <button type="button" class="tc-st-primary-btn" id="tcPeerQrCopy">Copy Username</button>
      </div>
    `;
    backdrop.querySelector("#tcPeerQrClose").onclick = () => backdrop.remove();
    backdrop.querySelector("#tcPeerQrCopy").onclick = () => {
      navigator.clipboard?.writeText(handle).catch(() => {});
      toast("Username copied");
    };
    document.body.appendChild(backdrop);
  }

  // ===== Actions: Message / Mute / Call / Video / Add Contact =====
  async function handleOpenMessage(state) {
    const st = getStoreObj();
    if (state.chatId && window.App && typeof window.App.openChat === "function") {
      closePeerProfile();
      window.App.openChat(String(state.chatId));
      return;
    }
    if (!state.userId) {
      closePeerProfile();
      return;
    }
    try {
      const res = await apiReq("/api/chats/direct", {
        method: "POST",
        body: { targetUserId: Number(state.userId) }
      });
      const newChat = res.chat || res;
      const cid = newChat && newChat.id ? String(newChat.id) : null;
      if (cid && st && typeof st.getState === "function") {
        const list = st.getState().chats || [];
        if (!list.some((c) => String(c.id) === cid)) {
          list.unshift({
            ...newChat,
            id: cid,
            name: newChat.name || state.name,
            username: newChat.username || state.username,
            avatarUrl: newChat.avatarUrl || state.avatarUrl,
            type: newChat.type || "personal",
            messages: newChat.messages || []
          });
        }
      }
      closePeerProfile();
      if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      if (cid && window.App && typeof window.App.openChat === "function") {
        window.App.openChat(cid);
      }
    } catch (err) {
      toast(err.message || "Could not open chat");
    }
  }

  async function handleToggleMute(state) {
    const st = getStoreObj();
    state.muted = !state.muted;

    if (state.chatId) {
      if (st && typeof st.toggleMute === "function") {
        try {
          st.toggleMute(state.chatId);
        } catch (_) {}
      } else {
        apiReq(`/api/chats/${state.chatId}/state`, {
          method: "PUT",
          body: { muted: state.muted }
        }).catch(() => {});
      }
    }
    toast(state.muted ? "Notifications muted" : "Notifications unmuted");
    renderPeerProfile();
  }

  async function handleStartCall(state, callType) {
    if ((callType === "voice" || callType === "video") && window.TCVoiceCall) {
      if (state.isGroupOrChannel) {
        toast("Calls are only available in 1-on-1 personal chats");
        return;
      }
      closePeerProfile();
      window.TCVoiceCall.startCall({
        targetUserId: state.userId,
        chatId: state.chatId,
        name: state.name,
        avatarUrl: state.avatarUrl,
        color: state.color,
        callType: callType
      });
      return;
    }
    // Log call in backend calls history
    apiReq("/api/calls/log", {
      method: "POST",
      body: {
        targetUserId: state.userId ? Number(state.userId) : null,
        chatId: state.chatId ? Number(state.chatId) : null,
        callType: callType,
        status: "outgoing",
        duration: "0:00"
      }
    }).catch(() => {});

    // Agar app mein existing call button maujood ho to trigger karein
    const existingBtn =
      callType === "video"
        ? document.querySelector("#video-call-btn, [data-action='video-call']")
        : document.querySelector("#voice-call-btn, #call-btn, [data-action='voice-call']");

    if (existingBtn) {
      closePeerProfile();
      existingBtn.click();
      return;
    }

    toast(`${callType === "video" ? "Video" : "Voice"} calling ${state.name}...`);
  }

  async function handleAddContact(state) {
    const query = state.username ? `@${state.username}` : state.phone;
    if (!query) {
      toast("A username or phone number is required to add a contact");
      return;
    }
    try {
      await apiReq("/api/contacts", {
        method: "POST",
        body: { query, customName: state.name }
      });
      toast(`${state.name} added to Contacts`);
    } catch (err) {
      toast(err.message || "Could not add contact");
    }
  }

  // ===== Render Fullscreen OLED Other-User Profile =====
  function closePeerProfile() {
    const el = document.getElementById("tcPeerProfileOverlay");
    if (el) el.remove();
    activeProfileState = null;
  }

  function renderPeerProfile() {
    const state = activeProfileState;
    if (!state) return;

    let overlay = document.getElementById("tcPeerProfileOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "tcPeerProfileOverlay";
      overlay.className = "tc-up-overlay";
      document.body.appendChild(overlay);
    }

    // Remove any legacy duplicate sheet if it tried to open
    document.querySelectorAll("#tcFwdProfileBackdrop, #tcProfileBackdrop, #user-profile-sheet").forEach((n) => n.remove());

    const avatarInner = state.avatarUrl
      ? `<img src="${esc(state.avatarUrl)}" alt="${esc(state.name)}" class="tc-up-av-img" />`
      : `<div class="tc-up-av-fb" style="background:${esc(state.color)}">${esc((state.name || "U").trim()[0].toUpperCase())}</div>`;

    const statusText = state.isGroupOrChannel
      ? (state.membersText || (state.chatType === "channel" ? "channel" : "group"))
      : (state.online ? "online" : (state.lastSeen || "last seen recently"));

    const blockKey = state.userId || state.username || state.chatId;
    const _liveC = window.Store && state.chatId ? window.Store.getChatById(String(state.chatId)) : null;
    const isBlocked = _liveC && typeof _liveC.blockedByMe === "boolean" ? _liveC.blockedByMe : getBlockedSet().has(String(blockKey));

    // Available tabs
    const tabs = [];
    tabs.push({ id: "links", label: "Links", count: state.links.length });
    if (state.media.length > 0 || state.activeTab === "media") {
      tabs.push({ id: "media", label: "Media", count: state.media.length });
    }
    if (!state.isGroupOrChannel && (state.posts.length > 0 || state.activeTab === "posts")) {
      tabs.push({ id: "posts", label: "Posts", count: state.posts.length });
    }
    if (state.files.length > 0 || state.activeTab === "files") {
      tabs.push({ id: "files", label: "Files", count: state.files.length });
    }
    if (state.isGroupOrChannel && state.members.length > 0) {
      tabs.unshift({ id: "members", label: "Members", count: state.members.length });
    }

    // Ensure activeTab exists in tabs
    if (!tabs.some((t) => t.id === state.activeTab)) {
      state.activeTab = tabs[0].id;
    }

    let tabBodyHtml = "";
    if (state.activeTab === "links") {
      if (!state.links.length) {
        tabBodyHtml = `<div class="tc-up-empty">No shared links yet</div>`;
      } else {
        tabBodyHtml = `
          <div class="tc-up-list-card">
            ${state.links
              .map(
                (lk) => `
                <a class="tc-up-link-row" href="${esc(lk.href)}" target="_blank" rel="noopener noreferrer">
                  <div class="tc-up-link-thumb">
                    ${lk.thumb ? `<img src="${esc(lk.thumb)}" alt="" />` : `<span>${esc(lk.initial)}</span>`}
                  </div>
                  <div class="tc-up-link-body">
                    <div class="tc-up-link-title">${esc(lk.title)}</div>
                    ${lk.desc ? `<div class="tc-up-link-desc">${esc(lk.desc)}</div>` : ""}
                    <div class="tc-up-link-url">${esc(lk.url)}</div>
                  </div>
                </a>
              `
              )
              .join("")}
          </div>
        `;
      }
    } else if (state.activeTab === "media") {
      if (!state.media.length) {
        tabBodyHtml = `<div class="tc-up-empty">No shared media yet</div>`;
      } else {
        tabBodyHtml = `
          <div class="tc-pf-grid">
            ${state.media
              .map(
                (m, idx) => `
                <button type="button" class="tc-pf-tile" data-up-media-idx="${idx}">
                  ${
                    m.type === "video"
                      ? `<video src="${esc(m.src)}#t=0.1" preload="none" data-tc-lazy-vid="1" muted playsinline></video><span class="tc-pf-vid-badge">${ICONS.play}</span>`
                      : `<img src="${esc(m.src)}" alt="" loading="lazy" decoding="async" />`
                  }
                </button>
              `
              )
              .join("")}
          </div>
        `;
      }
    } else if (state.activeTab === "posts") {
      if (!state.posts.length) {
        tabBodyHtml = `<div class="tc-up-empty">No posts yet</div>`;
      } else {
        tabBodyHtml = `
          <div class="tc-pf-grid">
            ${state.posts
              .map((p, idx) => {
                if (p.mediaUrl) {
                  return isVideoUrl(p.mediaUrl)
                    ? `<button type="button" class="tc-pf-tile" data-up-post-idx="${idx}"><video src="${esc(p.mediaUrl)}#t=0.1" preload="none" data-tc-lazy-vid="1" muted playsinline></video><span class="tc-pf-vid-badge">${ICONS.play}</span></button>`
                    : `<button type="button" class="tc-pf-tile" data-up-post-idx="${idx}"><img src="${esc(p.mediaUrl)}" alt="" loading="lazy" decoding="async" /></button>`;
                }
                return `<button type="button" class="tc-pf-tile tc-pf-tile-txt" data-up-post-idx="${idx}" style="background:${esc(p.bg)};"><span>${esc((p.caption || "").slice(0, 60))}</span></button>`;
              })
              .join("")}
          </div>
        `;
      }
    } else if (state.activeTab === "files") {
      if (!state.files.length) {
        tabBodyHtml = `<div class="tc-up-empty">No shared files yet</div>`;
      } else {
        tabBodyHtml = `
          <div class="tc-up-list-card">
            ${state.files
              .map(
                (f, idx) => `
                <div class="tc-up-file-row" data-up-file-idx="${idx}">
                  <div class="tc-up-link-thumb">${ICONS.file}</div>
                  <div class="tc-up-link-body">
                    <div class="tc-up-link-title">${esc(f.name)}</div>
                    <div class="tc-up-link-url">${esc(f.size || "Tap to download")}</div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        `;
      }
    } else if (state.activeTab === "members") {
      tabBodyHtml = `
        <div class="tc-up-list-card">
          ${state.members
            .map((m) => {
              const av = m.avatarUrl
                ? `<img src="${esc(m.avatarUrl)}" alt="" />`
                : `<span>${esc((m.name || "U")[0].toUpperCase())}</span>`;
              return `
                <div class="tc-up-member-row" data-member-uid="${esc(m.id || "")}" data-member-name="${esc(m.name || "")}" data-member-user="${esc(m.username || "")}">
                  <div class="tc-up-member-av">${av}</div>
                  <div class="tc-up-link-body">
                    <div class="tc-up-link-title">${esc(m.name || "Member")}</div>
                    <div class="tc-up-link-desc">${esc(m.username ? `@${String(m.username).replace(/^@/, "")}` : (m.role || ""))}</div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    const hasInfoRows = Boolean(state.phone || state.username || state.bio);

    overlay.innerHTML = `
      <div class="tc-up-container">
        <div class="tc-up-topbar">
          <button type="button" class="tc-st-float-btn" id="tcUpBackBtn" title="Back">${ICONS.back}</button>
          <button type="button" class="tc-st-float-btn" id="tcUpMoreBtn" title="More">${ICONS.dots}</button>
          <div class="tc-st-more-menu hidden" id="tcUpMoreMenu">
            ${!state.isGroupOrChannel ? `<button type="button" data-up-more="contact">➕ Add to Contacts</button>` : ""}
            ${state.username ? `<button type="button" data-up-more="copyuser">📋 Copy @${esc(state.username)}</button>` : ""}
            <button type="button" data-up-more="mute">${state.muted ? "🔔 Unmute Notifications" : "🔕 Mute Notifications"}</button>
            ${(_liveC && _liveC.type === "channel" && (_liveC.myRole === "owner" || _liveC.myRole === "admin")) ? `<button type="button" data-up-more="manage-channel">&#9881;&#65039; Manage Channel</button>` : ""}
            <button type="button" class="danger" data-up-more="clear">&#129529; Clear History</button>
            ${!state.isGroupOrChannel ? `<button type="button" class="danger" data-up-more="block">${isBlocked ? "✅ Unblock User" : "🚫 Block User"}</button>` : ""}
            <button type="button" class="danger" data-up-more="delete">&#128465;&#65039; Delete Chat</button>
          </div>
        </div>

        <div class="tc-up-hero">
          <div class="tc-up-avatar" id="tcUpAvatarBtn">${avatarInner}</div>
          <div class="tc-up-name">${esc(state.name)}</div>
          <div class="tc-up-status ${state.online ? "online" : ""}">${esc(statusText)}</div>
        </div>

        <div class="tc-up-actions">
          <button type="button" class="tc-up-act-card" id="tcUpActMsg">
            <span class="tc-up-act-ico">${ICONS.message}</span>
            <span>Message</span>
          </button>
          <button type="button" class="tc-up-act-card" id="tcUpActMute">
            <span class="tc-up-act-ico">${state.muted ? ICONS.bellOff : ICONS.bell}</span>
            <span>${state.muted ? "Unmute" : "Mute"}</span>
          </button>
          <button type="button" class="tc-up-act-card" id="tcUpActCall">
            <span class="tc-up-act-ico">${ICONS.call}</span>
            <span>Call</span>
          </button>
          <button type="button" class="tc-up-act-card" id="tcUpActVideo">
            <span class="tc-up-act-ico">${ICONS.video}</span>
            <span>Video</span>
          </button>
        </div>

        ${
          hasInfoRows
            ? `
              <div class="tc-up-info-card">
                ${
                  state.phone
                    ? `
                      <div class="tc-up-info-row" data-up-copy="${esc(state.phone)}" data-up-lbl="Mobile number">
                        <div class="tc-up-info-left">
                          <div class="tc-up-info-val">${esc(state.phone)}</div>
                          <div class="tc-up-info-lbl">Mobile</div>
                        </div>
                      </div>
                    `
                    : ""
                }
                ${
                  state.username
                    ? `
                      <div class="tc-up-info-row tc-up-info-row-flex">
                        <div class="tc-up-info-left" data-up-copy="@${esc(state.username)}" data-up-lbl="Username">
                          <div class="tc-up-info-val">@${esc(state.username)}</div>
                          <div class="tc-up-info-lbl">Username</div>
                        </div>
                        <button type="button" class="tc-up-qr-btn" id="tcUpQrInline" title="Show QR Code">${ICONS.qr}</button>
                      </div>
                    `
                    : ""
                }
                ${
                  state.bio
                    ? `
                      <div class="tc-up-info-row" data-up-copy="${esc(state.bio)}" data-up-lbl="Bio">
                        <div class="tc-up-info-left">
                          <div class="tc-up-info-val tc-up-bio-val">${esc(state.bio)}</div>
                          <div class="tc-up-info-lbl">${state.isGroupOrChannel ? "Description" : "Bio"}</div>
                        </div>
                      </div>
                    `
                    : ""
                }
              </div>
            `
            : ""
        }

        <div class="tc-up-tabs-wrap">
          <div class="tc-up-tabs">
            ${tabs
              .map(
                (t) => `
                <button type="button" class="tc-up-tab ${state.activeTab === t.id ? "active" : ""}" data-up-tab="${t.id}">
                  ${esc(t.label)}
                </button>
              `
              )
              .join("")}
          </div>
        </div>

        <div class="tc-up-tab-body">
          ${tabBodyHtml}
        </div>
      </div>
    `;

    // Bindings
    overlay.querySelector("#tcUpBackBtn").onclick = closePeerProfile;

    const moreMenu = overlay.querySelector("#tcUpMoreMenu");
    overlay.querySelector("#tcUpMoreBtn").onclick = (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle("hidden");
    };
    moreMenu.onclick = (e) => {
      const b = e.target.closest("[data-up-more]");
      if (!b) return;
      moreMenu.classList.add("hidden");
      const act = b.dataset.upMore;
      if (act === "contact") handleAddContact(state);
      else if (act === "copyuser") {
        navigator.clipboard?.writeText(`@${state.username}`).catch(() => {});
        toast(`@${state.username} copied`);
      } else if (act === "mute") handleToggleMute(state);
      else if (act === "manage-channel" && window.TCChannelPro && state.chatId) {
        const bk = document.getElementById("tcUpBackBtn"); if (bk) bk.click();
        window.TCChannelPro.openManageModal(state.chatId);
      } else if (act === "clear" && window.TCChatActions && state.chatId) {
        const bk = document.getElementById("tcUpBackBtn"); if (bk) bk.click();
        window.TCChatActions.clearChat(state.chatId);
      } else if (act === "delete" && window.TCChatActions && state.chatId) {
        const bk = document.getElementById("tcUpBackBtn"); if (bk) bk.click();
        window.TCChatActions.deleteChat(state.chatId);
      } else if (act === "block") {
        if (window.TCChatActions && state.chatId) {
          window.TCChatActions.toggleBlock(state.chatId).then(() => renderPeerProfile());
        } else {
          const blockedNow = toggleBlockedUser(blockKey);
          toast(blockedNow ? `${state.name} blocked` : `${state.name} unblocked`);
          renderPeerProfile();
        }
      }
    };
    overlay.onclick = () => moreMenu.classList.add("hidden");

    overlay.querySelector("#tcUpAvatarBtn").onclick = () => {
      if (state.avatarUrl && window.TCChatEnhancements) {
        window.TCChatEnhancements.openMediaViewer("photo", state.avatarUrl, state.name);
      }
    };

    overlay.querySelector("#tcUpActMsg").onclick = () => handleOpenMessage(state);
    overlay.querySelector("#tcUpActMute").onclick = () => handleToggleMute(state);
    overlay.querySelector("#tcUpActCall").onclick = () => handleStartCall(state, "voice");
    overlay.querySelector("#tcUpActVideo").onclick = () => handleStartCall(state, "video");

    const qrBtn = overlay.querySelector("#tcUpQrInline");
    if (qrBtn) {
      qrBtn.onclick = (e) => {
        e.stopPropagation();
        openUserQrModal(state);
      };
    }

    overlay.querySelectorAll("[data-up-copy]").forEach((el) => {
      el.onclick = () => {
        navigator.clipboard?.writeText(el.dataset.upCopy).catch(() => {});
        toast(`${el.dataset.upLbl} copied`);
      };
    });

    overlay.querySelectorAll("[data-up-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.activeTab = btn.dataset.upTab;
        renderPeerProfile();
      };
    });

    overlay.querySelectorAll("[data-up-media-idx]").forEach((tile) => {
      tile.onclick = () => {
        const m = state.media[Number(tile.dataset.upMediaIdx)];
        if (m && window.TCChatEnhancements) {
          window.TCChatEnhancements.openMediaViewer(m.type, m.src, m.name);
        }
      };
    });

    overlay.querySelectorAll("[data-up-post-idx]").forEach((tile) => {
      tile.onclick = () => {
        const p = state.posts[Number(tile.dataset.upPostIdx)];
        if (!p) return;
        if (p.mediaUrl && window.TCChatEnhancements) {
          window.TCChatEnhancements.openMediaViewer(
            isVideoUrl(p.mediaUrl) ? "video" : "photo",
            p.mediaUrl,
            p.caption || state.name
          );
        } else {
          toast(p.caption || "Post");
        }
      };
    });

    overlay.querySelectorAll("[data-up-file-idx]").forEach((row) => {
      row.onclick = () => {
        const f = state.files[Number(row.dataset.upFileIdx)];
        if (f && window.TCChatEnhancements) {
          window.TCChatEnhancements.downloadMediaFile(f.src, f.name);
        }
      };
    });

    overlay.querySelectorAll("[data-member-uid]").forEach((row) => {
      row.onclick = () => {
        openPeerProfileByMeta({
          userId: row.dataset.memberUid,
          name: row.dataset.memberName,
          username: row.dataset.memberUser
        });
      };
    });
  }

  // ===== Data Loaders =====
  async function enrichProfileFromServer(state) {
    // 1. /api/chats/{chatId}/info
    if (state.chatId) {
      try {
        const info = await apiReq(`/api/chats/${state.chatId}/info`);
        const u = info.user || info.peer || info.chat || info;
        if (u.name) state.name = u.name;
        if (u.username !== undefined) state.username = String(u.username || "").replace(/^@/, "");
        if (u.phone !== undefined) state.phone = u.phone || "";
        if (u.bio !== undefined || u.about !== undefined || u.description !== undefined) {
          state.bio = u.bio || u.about || u.description || "";
        }
        if (u.avatarUrl || u.avatar_url || u.avatar) {
          state.avatarUrl = u.avatarUrl || u.avatar_url || u.avatar;
        }
        if (u.online !== undefined) state.online = Boolean(u.online);
        if (u.lastSeen || u.statusText || u.status) {
          state.lastSeen = u.lastSeen || u.statusText || u.status;
        }
        if (!state.userId) {
          state.userId = u.userId || u.user_id || u.peerUserId || u.otherUserId || null;
        }
        if (Array.isArray(info.members)) {
          state.members = info.members;
          state.membersText = `${info.members.length} members`;
        }
        renderPeerProfile();
      } catch (_) {}

      // 2. Agar chat messages kam hon to server se recent messages fetch kar ke links/media nikal lein
      try {
        const mRes = await apiReq(`/api/chats/${state.chatId}/messages?limit=120`);
        if (mRes && Array.isArray(mRes.messages) && mRes.messages.length >= state.messages.length) {
          state.messages = mRes.messages;
          state.links = extractLinks(state.messages);
          state.media = extractMedia(state.messages);
          state.files = extractFiles(state.messages);
          renderPeerProfile();
        }
      } catch (_) {}
    }

    // 3. Global search se missing userId/avatar/bio/phone resolve karein (respects phonePrivacy!)
    if (!state.isGroupOrChannel && (!state.userId || !state.avatarUrl)) {
      const q = state.username || state.name;
      if (q) {
        try {
          const data = await apiReq(`/api/search?q=${encodeURIComponent(q)}`);
          const list = [
            ...(Array.isArray(data.users) ? data.users : []),
            ...(Array.isArray(data.results) ? data.results : []),
            ...(Array.isArray(data) ? data : [])
          ];
          const hit =
            list.find((x) => state.userId && String(x.id || x.userId) === String(state.userId)) ||
            list.find((x) => state.username && String(x.username || "").replace(/^@/, "").toLowerCase() === state.username.toLowerCase()) ||
            list.find((x) => String(x.name || "").trim().toLowerCase() === state.name.trim().toLowerCase()) ||
            list[0];
          if (hit) {
            state.userId = state.userId || hit.id || hit.userId || hit.user_id || null;
            if (!state.name && hit.name) state.name = hit.name;
            if (!state.username && hit.username) state.username = String(hit.username).replace(/^@/, "");
            if (state.phone === "" && hit.phone) state.phone = hit.phone;
            if (!state.bio && (hit.bio || hit.about)) state.bio = hit.bio || hit.about;
            if (!state.avatarUrl && (hit.avatarUrl || hit.avatar_url)) {
              state.avatarUrl = hit.avatarUrl || hit.avatar_url;
            }
            if (hit.online !== undefined) state.online = Boolean(hit.online);
            renderPeerProfile();
          }
        } catch (_) {}
      }
    }

    // 4. Other user's public profile posts load karein
    if (!state.isGroupOrChannel && state.userId) {
      try {
        const pRes = await apiReq(`/api/users/${state.userId}/posts`);
        if (pRes && Array.isArray(pRes.posts)) {
          state.posts = pRes.posts;
          renderPeerProfile();
        }
      } catch (_) {}
    }
  }

  function openPeerProfileFromChat(chat) {
    if (!chat) return;
    if (chat.type === "saved") {
      // Saved Messages par click -> apna Profile tab open karein
      const profTab = document.querySelector('.bottom-nav-item[data-btab="profile"]');
      if (profTab) profTab.click();
      return;
    }

    const msgs = Array.isArray(chat.messages) ? chat.messages : [];
    const links = extractLinks(msgs);
    const media = extractMedia(msgs);
    const files = extractFiles(msgs);
    const isGroup = chat.type === "group" || chat.type === "channel";

    activeProfileState = {
      chatId: String(chat.id),
      chatType: chat.type || "personal",
      isGroupOrChannel: isGroup,
      userId: chat.peerUserId || chat.otherUserId || chat.targetUserId || null,
      name: chat.name || "User",
      username: String(chat.username || "").replace(/^@/, ""),
      phone: chat.phone || "",
      bio: chat.bio || chat.description || "",
      avatarUrl: chat.avatarUrl || "",
      color: chat.color || "linear-gradient(135deg,#334155,#1e293b)",
      online: Boolean(chat.online),
      lastSeen: chat.statusText || chat.lastSeen || "last seen recently",
      muted: Boolean(chat.muted),
      messages: msgs,
      links,
      media,
      files,
      posts: [],
      members: Array.isArray(chat.members) ? chat.members : [],
      membersText: chat.membersCount ? `${chat.membersCount} members` : "",
      activeTab: isGroup ? "members" : "links"
    };

    renderPeerProfile();
    enrichProfileFromServer(activeProfileState);
  }

  function openPeerProfileByMeta({ name, username, userId }) {
    const cleanUname = String(username || "").replace(/^@/, "").trim();
    const cleanName = String(name || "").trim();
    const st = getStoreObj();
    const chats = (st && typeof st.getState === "function" && st.getState().chats) || [];

    const existing = chats.find((c) => {
      if (c.type !== "personal") return false;
      if (userId && String(c.peerUserId || c.otherUserId || "") === String(userId)) return true;
      if (cleanUname && c.username && String(c.username).replace(/^@/, "").toLowerCase() === cleanUname.toLowerCase()) return true;
      if (cleanName && c.name && c.name.trim().toLowerCase() === cleanName.toLowerCase()) return true;
      return false;
    });

    if (existing) {
      openPeerProfileFromChat(existing);
      return;
    }

    activeProfileState = {
      chatId: null,
      chatType: "personal",
      isGroupOrChannel: false,
      userId: userId || null,
      name: cleanName || cleanUname || "User",
      username: cleanUname,
      phone: "",
      bio: "",
      avatarUrl: "",
      color: "linear-gradient(135deg,#334155,#1e293b)",
      online: false,
      lastSeen: "last seen recently",
      muted: false,
      messages: [],
      links: [],
      media: [],
      files: [],
      posts: [],
      members: [],
      activeTab: "links"
    };

    renderPeerProfile();
    enrichProfileFromServer(activeProfileState);
  }

  // ===== Capture-Phase Triggers (Chat Header + Forwarded Sender Name) =====
  document.addEventListener(
    "click",
    (e) => {
      // 1. Forwarded from Name click -> Fullscreen OLED Peer Profile
      const fwd = e.target.closest(".msg-forward-header");
      if (fwd && !document.body.classList.contains("tc-select-mode")) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openPeerProfileByMeta({
          name: fwd.getAttribute("data-fwd-name") || "",
          username: fwd.getAttribute("data-fwd-username") || "",
          userId: fwd.getAttribute("data-fwd-uid") || ""
        });
        return;
      }

      // 2. Active Chat Header click (avatar, name, status) -> Fullscreen OLED Peer Profile
      const header = e.target.closest("#chat-header, .chat-header");
      if (header) {
        if (
          e.target.closest(
            "button, a, input, .chat-header-actions, .icon-btn, #back-to-chats-btn, #mobile-back-btn, .back-btn"
          )
        ) {
          return;
        }
        const st = getStoreObj();
        const chat =
          st && typeof st.getActiveChat === "function"
            ? st.getActiveChat()
            : st && typeof st.getState === "function"
            ? (st.getState().chats || []).find((c) => String(c.id) === String(st.getState().activeChatId))
            : null;

        if (chat) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          openPeerProfileFromChat(chat);
        }
      }
    },
    true
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeProfileState) {
      closePeerProfile();
    }
  });

  window.TCPeerProfile = {
    openFromChat: openPeerProfileFromChat,
    openByMeta: openPeerProfileByMeta,
    close: closePeerProfile
  };
})();
;
/* === js/downloadManager.js === */
/* TeleClone Telegram-Style Video Download Manager (v93) */
(function () {
  if (window.TCDownloadManager) return;

  const tasks = new Map(); // key = src
  let sheetOpen = false;
  let uiTick = 0;

  function fmtBytes(bytes) {
    const b = Number(bytes || 0);
    if (!Number.isFinite(b) || b <= 0) return "";
    if (b >= 1024 * 1024 * 1024) return (b / (1024 * 1024 * 1024)).toFixed(2) + " GB";
    if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + " MB";
    if (b >= 1024) return Math.round(b / 1024) + " KB";
    return b + " B";
  }

  function fmtDur(sec) {
    const s = Math.floor(Number(sec || 0));
    if (!Number.isFinite(s) || s <= 0) return "";
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return h + ":" + String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    return m + ":" + String(r).padStart(2, "0");
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getActiveChatTitle() {
    const el = document.getElementById("chat-title");
    return (el && el.textContent ? el.textContent.trim() : "") || "Chat Media";
  }

  function parseSizeLabelToBytes(label) {
    const m = String(label || "").trim().match(/([\d.]+)\s*(GB|MB|KB|B)/i);
    if (!m) return 0;
    const n = parseFloat(m[1]);
    const u = m[2].toUpperCase();
    if (u === "GB") return Math.round(n * 1024 * 1024 * 1024);
    if (u === "MB") return Math.round(n * 1024 * 1024);
    if (u === "KB") return Math.round(n * 1024);
    return Math.round(n);
  }

  function triggerBlobSave(blobUrl, filename) {
    try {
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename || "video.mp4";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 250);
    } catch (_) {}
  }

  function scheduleUI() {
    if (uiTick) return;
    uiTick = requestAnimationFrame(() => {
      uiTick = 0;
      syncHeaderIndicator();
      syncAllVideoCards();
      if (sheetOpen) renderSheetList();
    });
  }

  function getStats() {
    let downloading = 0;
    let paused = 0;
    let done = 0;
    let totalPctSum = 0;
    let activeCount = 0;
    tasks.forEach((t) => {
      if (t.status === "downloading") {
        downloading++;
        activeCount++;
        totalPctSum += t.totalBytes > 0 ? Math.min(1, t.loadedBytes / t.totalBytes) : 0.15;
      } else if (t.status === "paused") {
        paused++;
        activeCount++;
        totalPctSum += t.totalBytes > 0 ? Math.min(1, t.loadedBytes / t.totalBytes) : 0.15;
      } else if (t.status === "done") {
        done++;
      }
    });
    return {
      downloading,
      paused,
      done,
      total: tasks.size,
      avgPct: activeCount > 0 ? Math.round((totalPctSum / activeCount) * 100) : 0
    };
  }

  function syncHeaderIndicator() {
    const btn = document.getElementById("tc-header-dl-btn");
    if (!btn) return;
    const st = getStats();
    const visible = st.total > 0;
    btn.classList.toggle("hidden", !visible);
    btn.classList.toggle("is-downloading", st.downloading > 0);
    btn.classList.toggle("is-paused", st.downloading === 0 && st.paused > 0);
    btn.classList.toggle("is-done", st.downloading === 0 && st.paused === 0 && st.done > 0);

    const badge = btn.querySelector(".tc-hdr-dl-count");
    if (badge) {
      const n = st.downloading + st.paused;
      badge.textContent = n > 0 ? String(n) : "";
      badge.classList.toggle("hidden", n <= 0);
    }
  }

  function ringOffset(pct, circumference) {
    const clamped = Math.max(0.06, Math.min(1, pct));
    return (circumference * (1 - clamped)).toFixed(2);
  }

  function syncSingleCardEl(btn) {
    const src = btn.getAttribute("data-dl-src") || "";
    const task = tasks.get(src);
    const isAlbum = btn.classList.contains("tc-album-dl");
    const origSize = btn.getAttribute("data-dl-size") || "";
    const origDur = btn.getAttribute("data-dl-dur") || "";

    btn.classList.remove("is-downloading", "is-paused", "is-done", "is-error");

    const pct =
      task && task.totalBytes > 0
        ? Math.min(1, task.loadedBytes / task.totalBytes)
        : task && task.status === "done"
        ? 1
        : 0.12;

    if (isAlbum) {
      const circ = 56.55; // r=9
      if (!task) {
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>';
      } else if (task.status === "downloading") {
        btn.classList.add("is-downloading");
        btn.innerHTML =
          '<svg class="tc-dl-ring" viewBox="0 0 24 24"><circle class="tc-dl-ring-bg" cx="12" cy="12" r="9"/><circle class="tc-dl-ring-fg" cx="12" cy="12" r="9" stroke-dasharray="' +
          circ +
          '" stroke-dashoffset="' +
          ringOffset(pct, circ) +
          '"/></svg>' +
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      } else if (task.status === "paused") {
        btn.classList.add("is-paused");
        btn.innerHTML =
          '<svg class="tc-dl-ring" viewBox="0 0 24 24"><circle class="tc-dl-ring-bg" cx="12" cy="12" r="9"/><circle class="tc-dl-ring-fg" cx="12" cy="12" r="9" stroke-dasharray="' +
          circ +
          '" stroke-dashoffset="' +
          ringOffset(pct, circ) +
          '"/></svg>' +
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v12"/><polyline points="8 13 12 17 16 13"/></svg>';
      } else if (task.status === "done") {
        btn.classList.add("is-done");
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 13 10 17 19 7"/></svg>';
      } else {
        btn.classList.add("is-error");
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>';
      }
      return;
    }

    // Single video top-left pill (Telegram style: ? + duration / size)
    const circ = 69.12; // r=11
    const iconSlot = btn.querySelector(".tc-vid-dl-icon");
    const durSlot = btn.querySelector(".tc-vid-dl-dur");
    const sizeSlot = btn.querySelector(".tc-vid-dl-size");
    if (!iconSlot || !durSlot || !sizeSlot) return;

    if (!task) {
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = origDur || "Video";
      sizeSlot.textContent = origSize || "Download";
    } else if (task.status === "downloading") {
      btn.classList.add("is-downloading");
      iconSlot.innerHTML =
        '<svg class="tc-dl-ring" viewBox="0 0 26 26"><circle class="tc-dl-ring-bg" cx="13" cy="13" r="11"/><circle class="tc-dl-ring-fg" cx="13" cy="13" r="11" stroke-dasharray="' +
        circ +
        '" stroke-dashoffset="' +
        ringOffset(pct, circ) +
        '"/></svg>' +
        '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      durSlot.textContent = origDur ? origDur + " ? " + Math.round(pct * 100) + "%" : Math.round(pct * 100) + "%";
      sizeSlot.textContent =
        task.totalBytes > 0
          ? fmtBytes(task.loadedBytes) + " / " + fmtBytes(task.totalBytes)
          : fmtBytes(task.loadedBytes) || "Downloading...";
    } else if (task.status === "paused") {
      btn.classList.add("is-paused");
      iconSlot.innerHTML =
        '<svg class="tc-dl-ring" viewBox="0 0 26 26"><circle class="tc-dl-ring-bg" cx="13" cy="13" r="11"/><circle class="tc-dl-ring-fg" cx="13" cy="13" r="11" stroke-dasharray="' +
        circ +
        '" stroke-dashoffset="' +
        ringOffset(pct, circ) +
        '"/></svg>' +
        '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v13"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = "Paused ? " + Math.round(pct * 100) + "%";
      sizeSlot.textContent =
        task.totalBytes > 0
          ? fmtBytes(task.loadedBytes) + " / " + fmtBytes(task.totalBytes)
          : fmtBytes(task.loadedBytes) || origSize || "Tap to resume";
    } else if (task.status === "done") {
      btn.classList.add("is-done");
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 13 10 17 19 7"/></svg>';
      durSlot.textContent = origDur || "Saved";
      sizeSlot.textContent = fmtBytes(task.totalBytes || task.loadedBytes) || origSize || "Done";
    } else {
      btn.classList.add("is-error");
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = "Retry";
      sizeSlot.textContent = origSize || "Tap again";
    }
  }

  function syncAllVideoCards() {
    document.querySelectorAll(".tc-vid-dl-btn[data-dl-src]").forEach(syncSingleCardEl);
  }

  async function runDownload(task) {
    if (!task || !task.src) return;
    task.status = "downloading";
    task.error = "";
    const controller = new AbortController();
    task.controller = controller;
    task.lastSampleAt = Date.now();
    task.lastSampleBytes = task.loadedBytes;
    scheduleUI();

    try {
      const headers = {};
      if (task.loadedBytes > 0) {
        headers["Range"] = "bytes=" + task.loadedBytes + "-";
      }

      const res = await fetch(task.src, {
        headers,
        signal: controller.signal,
        credentials: "same-origin"
      });

      if (!res.ok && res.status !== 206) {
        throw new Error("HTTP " + res.status);
      }

      const contentType = res.headers.get("content-type") || "video/mp4";
      const contentRange = res.headers.get("content-range") || "";
      const contentLen = parseInt(res.headers.get("content-length") || "0", 10) || 0;

      if (task.loadedBytes > 0 && res.status === 200) {
        // Server ignored Range header; restart cleanly from 0
        task.chunks = [];
        task.loadedBytes = 0;
      }

      if (contentRange) {
        const m = contentRange.match(/\/(\d+)/);
        if (m) task.totalBytes = parseInt(m[1], 10);
      } else if (contentLen > 0) {
        task.totalBytes = res.status === 206 ? task.loadedBytes + contentLen : contentLen;
      }

      if (res.body && typeof res.body.getReader === "function") {
        const reader = res.body.getReader();
        while (true) {
          const step = await reader.read();
          if (step.done) break;
          const chunk = step.value;
          if (chunk && chunk.byteLength) {
            task.chunks.push(chunk);
            task.loadedBytes += chunk.byteLength;
            const now = Date.now();
            const dt = (now - task.lastSampleAt) / 1000;
            if (dt >= 0.45) {
              task.speedBps = Math.max(0, (task.loadedBytes - task.lastSampleBytes) / dt);
              task.lastSampleAt = now;
              task.lastSampleBytes = task.loadedBytes;
            }
            scheduleUI();
          }
        }
      } else {
        const buf = await res.arrayBuffer();
        const u8 = new Uint8Array(buf);
        task.chunks = [u8];
        task.loadedBytes = u8.byteLength;
        if (!task.totalBytes) task.totalBytes = u8.byteLength;
      }

      if (task.status !== "downloading") return;

      const blob = new Blob(task.chunks, { type: contentType });
      task.totalBytes = Math.max(task.totalBytes, blob.size);
      task.loadedBytes = blob.size;
      task.speedBps = 0;
      if (task.blobUrl) {
        try { URL.revokeObjectURL(task.blobUrl); } catch (_) {}
      }
      task.blobUrl = URL.createObjectURL(blob);
      task.chunks = []; // free chunk array once blob is built
      task.status = "done";
      task.completedAt = Date.now();
      scheduleUI();
      triggerBlobSave(task.blobUrl, task.name);
    } catch (err) {
      if (task.status === "paused" || task.status === "cancelled") {
        task.speedBps = 0;
        scheduleUI();
        return;
      }
      if (err && err.name === "AbortError") {
        task.speedBps = 0;
        scheduleUI();
        return;
      }
      task.status = "error";
      task.speedBps = 0;
      task.error = (err && err.message) || "Download failed";
      scheduleUI();
    }
  }

  function startOrToggle(src, name, meta) {
    if (!src) return;
    const existing = tasks.get(src);
    if (existing) {
      if (existing.status === "downloading") {
        pause(src);
      } else if (existing.status === "paused" || existing.status === "error") {
        resume(src);
      } else if (existing.status === "done") {
        if (existing.blobUrl) triggerBlobSave(existing.blobUrl, existing.name);
        else openSheet();
      }
      return;
    }

    const task = {
      src,
      name: name || "video.mp4",
      chatName: (meta && meta.chatName) || getActiveChatTitle(),
      duration: (meta && meta.duration) || "",
      totalBytes: parseSizeLabelToBytes(meta && meta.sizeLabel),
      loadedBytes: 0,
      chunks: [],
      status: "downloading",
      speedBps: 0,
      controller: null,
      blobUrl: null,
      createdAt: Date.now()
    };
    tasks.set(src, task);
    runDownload(task);
  }

  function pause(src) {
    const task = tasks.get(src);
    if (!task || task.status !== "downloading") return;
    task.status = "paused";
    task.speedBps = 0;
    try {
      if (task.controller) task.controller.abort();
    } catch (_) {}
    scheduleUI();
  }

  function resume(src) {
    const task = tasks.get(src);
    if (!task) return;
    if (task.status === "downloading") return;
    if (task.status === "done") {
      if (task.blobUrl) triggerBlobSave(task.blobUrl, task.name);
      return;
    }
    if (task.status === "error") {
      task.chunks = [];
      task.loadedBytes = 0;
    }
    runDownload(task);
  }

  function cancel(src) {
    const task = tasks.get(src);
    if (!task) return;
    task.status = "cancelled";
    try {
      if (task.controller) task.controller.abort();
    } catch (_) {}
    if (task.blobUrl) {
      try { URL.revokeObjectURL(task.blobUrl); } catch (_) {}
    }
    task.chunks = [];
    tasks.delete(src);
    scheduleUI();
  }

  function clearCompleted() {
    Array.from(tasks.values()).forEach((t) => {
      if (t.status === "done" || t.status === "error") {
        if (t.blobUrl) {
          try { URL.revokeObjectURL(t.blobUrl); } catch (_) {}
        }
        tasks.delete(t.src);
      }
    });
    scheduleUI();
  }

  function ensureSheet() {
    let bd = document.getElementById("tc-dl-sheet-backdrop");
    if (bd) return bd;

    bd = document.createElement("div");
    bd.id = "tc-dl-sheet-backdrop";
    bd.className = "tc-dl-sheet-backdrop hidden";
    bd.innerHTML = `
      <div class="tc-dl-sheet" role="dialog" aria-label="Downloads">
        <div class="tc-dl-sheet-handle"></div>
        <div class="tc-dl-sheet-head">
          <div class="tc-dl-sheet-title-wrap">
            <h3>Downloads</h3>
            <span id="tc-dl-sheet-sub" class="tc-dl-sheet-sub">0 files</span>
          </div>
          <div class="tc-dl-sheet-head-actions">
            <button type="button" id="tc-dl-clear-done" class="tc-dl-clear-btn">Clear Done</button>
            <button type="button" id="tc-dl-close-btn" class="tc-dl-close-btn" aria-label="Close">&times;</button>
          </div>
        </div>
        <div id="tc-dl-sheet-list" class="tc-dl-sheet-list"></div>
      </div>
    `;
    document.body.appendChild(bd);

    bd.addEventListener("click", (e) => {
      if (e.target === bd) closeSheet();
    });
    bd.querySelector("#tc-dl-close-btn").addEventListener("click", closeSheet);
    bd.querySelector("#tc-dl-clear-done").addEventListener("click", clearCompleted);
    bd.querySelector("#tc-dl-sheet-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dl-act]");
      if (!btn) return;
      const act = btn.getAttribute("data-dl-act");
      const src = btn.getAttribute("data-src");
      if (!src) return;
      if (act === "pause") pause(src);
      else if (act === "resume") resume(src);
      else if (act === "cancel") cancel(src);
      else if (act === "save") {
        const t = tasks.get(src);
        if (t && t.blobUrl) triggerBlobSave(t.blobUrl, t.name);
      } else if (act === "play") {
        const t = tasks.get(src);
        const playSrc = (t && t.blobUrl) || src;
        closeSheet();
        const match = Array.from(document.querySelectorAll('.msg-media-wrap[data-media-src]')).find(
          (el) => el.getAttribute("data-media-src") === src
        );
        if (match) {
          match.click();
        } else {
          window.open(playSrc, "_blank");
        }
      }
    });
    return bd;
  }

  function renderSheetList() {
    const bd = ensureSheet();
    const listEl = bd.querySelector("#tc-dl-sheet-list");
    const subEl = bd.querySelector("#tc-dl-sheet-sub");
    const clearBtn = bd.querySelector("#tc-dl-clear-done");
    const items = Array.from(tasks.values()).sort((a, b) => {
      const rank = { downloading: 0, paused: 1, error: 2, done: 3 };
      return (rank[a.status] - rank[b.status]) || (b.createdAt - a.createdAt);
    });

    const st = getStats();
    subEl.textContent =
      st.downloading > 0
        ? st.downloading + " downloading" + (st.paused ? " ? " + st.paused + " paused" : "")
        : st.paused > 0
        ? st.paused + " paused"
        : st.done > 0
        ? st.done + " downloaded"
        : "No active downloads";

    clearBtn.classList.toggle("hidden", st.done === 0 && items.every((i) => i.status !== "error"));

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="tc-dl-empty">No downloads right now.<br/>Tap the download arrow on any video to start.</div>';
      return;
    }

    listEl.innerHTML = items
      .map((t) => {
        const pct =
          t.status === "done"
            ? 100
            : t.totalBytes > 0
            ? Math.min(99, Math.round((t.loadedBytes / t.totalBytes) * 100))
            : 12;
        const sizeInfo =
          t.totalBytes > 0
            ? fmtBytes(t.loadedBytes) + " / " + fmtBytes(t.totalBytes)
            : fmtBytes(t.loadedBytes) || "Starting...";
        const speedInfo =
          t.status === "downloading" && t.speedBps > 0 ? " ? " + fmtBytes(t.speedBps) + "/s" : "";
        const statusText =
          t.status === "downloading"
            ? sizeInfo + " ? " + pct + "%" + speedInfo
            : t.status === "paused"
            ? "Paused ? " + sizeInfo + " (" + pct + "%)"
            : t.status === "done"
            ? "Completed ? " + (fmtBytes(t.totalBytes || t.loadedBytes) || "Saved")
            : "Failed ? " + (t.error || "Tap Resume to retry");

        const primaryAct =
          t.status === "downloading"
            ? { act: "pause", label: "Pause", cls: "tc-dl-btn-pause" }
            : t.status === "done"
            ? { act: "save", label: "Save", cls: "tc-dl-btn-resume" }
            : { act: "resume", label: "Resume", cls: "tc-dl-btn-resume" };

        const ringCirc = 100.53; // r=16
        const ringOff = ringOffset(pct / 100, ringCirc);

        const iconInner =
          t.status === "downloading"
            ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>'
            : t.status === "done"
            ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>'
            : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';

        const thumbAct = t.status === "done" ? "play" : primaryAct.act;

        return `
          <div class="tc-dl-item is-${t.status}">
            <button type="button" class="tc-dl-thumb-btn" data-dl-act="${thumbAct}" data-src="${esc(t.src)}" title="${primaryAct.label}">
              <svg class="tc-dl-item-ring" viewBox="0 0 38 38">
                <circle class="tc-dl-ring-bg" cx="19" cy="19" r="16"/>
                <circle class="tc-dl-ring-fg" cx="19" cy="19" r="16" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOff}"/>
              </svg>
              <span class="tc-dl-thumb-ico">${iconInner}</span>
            </button>
            <div class="tc-dl-item-body">
              <div class="tc-dl-item-name">${esc(t.name)}</div>
              <div class="tc-dl-item-chat">${esc(t.chatName)}${t.duration ? " ? " + esc(t.duration) : ""}</div>
              <div class="tc-dl-bar-track"><div class="tc-dl-bar-fill" style="width:${pct}%"></div></div>
              <div class="tc-dl-item-meta">${esc(statusText)}</div>
            </div>
            <div class="tc-dl-item-actions">
              <button type="button" class="tc-dl-pill-btn ${primaryAct.cls}" data-dl-act="${primaryAct.act}" data-src="${esc(t.src)}">${primaryAct.label}</button>
              <button type="button" class="tc-dl-cancel-btn" data-dl-act="cancel" data-src="${esc(t.src)}" title="Remove" aria-label="Remove">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openSheet() {
    const bd = ensureSheet();
    sheetOpen = true;
    renderSheetList();
    bd.classList.remove("hidden");
  }

  function closeSheet() {
    sheetOpen = false;
    const bd = document.getElementById("tc-dl-sheet-backdrop");
    if (bd) bd.classList.add("hidden");
  }

  // Capture-phase click handler so download pills/badges & header icon always work cleanly without opening lightbox
  window.addEventListener(
    "click",
    (e) => {
      const hdrBtn = e.target.closest("#tc-header-dl-btn");
      if (hdrBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openSheet();
        return;
      }

      const dlBtn = e.target.closest(".tc-vid-dl-btn");
      if (dlBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const wrap = dlBtn.closest(".msg-media-wrap");
        const vid = wrap ? wrap.querySelector("video") : null;
        const rawVidSrc = vid ? (vid.getAttribute("src") || "").split("#")[0] : "";
        const src =
          dlBtn.getAttribute("data-dl-src") ||
          (wrap ? wrap.getAttribute("data-media-src") : "") ||
          rawVidSrc;
        const name =
          dlBtn.getAttribute("data-dl-name") ||
          (wrap ? wrap.getAttribute("data-media-name") : "") ||
          "video.mp4";
        const sizeLabel = dlBtn.getAttribute("data-dl-size") || "";
        const duration = dlBtn.getAttribute("data-dl-dur") || "";
        if (src) {
          dlBtn.setAttribute("data-dl-src", src);
          startOrToggle(src, name, { sizeLabel, duration });
        }
        return;
      }

      const moreBtn = e.target.closest(".tc-vid-more-btn[data-dl-src], .tc-album-more-btn[data-dl-src]");
      if (moreBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const src = moreBtn.getAttribute("data-dl-src") || "";
        const name = moreBtn.getAttribute("data-dl-name") || "video.mp4";
        const sizeLabel = moreBtn.getAttribute("data-dl-size") || "";
        if (!tasks.has(src)) {
          startOrToggle(src, name, { sizeLabel });
        }
        openSheet();
      }
    },
    true
  );

  // Auto-populate real video duration (e.g. 2:12) on single video pill once metadata loads
  document.addEventListener(
    "loadedmetadata",
    (e) => {
      const vid = e.target;
      if (!vid || vid.tagName !== "VIDEO") return;
      const wrap = vid.closest(".msg-video-wrap");
      if (!wrap) return;
      const d = fmtDur(vid.duration);
      if (!d) return;
      const btn = wrap.querySelector(".tc-vid-dl-btn");
      if (btn) {
        btn.setAttribute("data-dl-dur", d);
        syncSingleCardEl(btn);
      }
    },
    true
  );

  // Keep newly rendered video bubbles synced with active/paused/completed download states
  const obs = new MutationObserver(() => {
    if (tasks.size > 0) scheduleUI();
  });
  const startObs = () => {
    const mc = document.getElementById("messages-container");
    if (mc) obs.observe(mc, { childList: true, subtree: true });
    syncHeaderIndicator();
  };
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", startObs);
  } else {
    startObs();
  }

  // v94: stop touch/pointer bubble on dl buttons without preventing synthetic click
  ["pointerdown", "pointerup", "touchstart", "touchend"].forEach((evName) => {
    window.addEventListener(
      evName,
      (e) => {
        if (e.target && e.target.closest && e.target.closest(".tc-vid-dl-btn, .tc-vid-more-btn, .tc-album-more-btn, #tc-header-dl-btn")) {
          e.stopPropagation();
        }
      },
      true
    );
  });

  window.TCDownloadManager = {
    startOrToggle,
    pause,
    resume,
    cancel,
    openSheet,
    closeSheet,
    getBlobUrl: (src) => {
      const t = tasks.get(src);
      return t && t.blobUrl ? t.blobUrl : null;
    }
  };
})();

;
/* === js/uiFixes.js === */
/* =========================================================
   TELECLONE FIXES: LIGHT/DARK THEME + PIN / UNPIN / ARCHIVE
   ========================================================= */

(function () {
  const JWT_KEY = "teleclone_live_jwt";
  const THEME_KEY = "teleclone_theme";
  const $ = (id) => document.getElementById(id);

  let viewingArchived = false;
  let longPressTimer = null;

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  async function apiState(chatId, payload) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const res = await fetch(`/api/chats/${chatId}/state`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "State update failed");
    }
  }

  async function apiDeleteChat(chatId) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const res = await fetch(`/api/chats/${chatId}`, {
      method: "DELETE",
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    if (!res.ok) throw new Error("Delete failed");
  }

  // ==================== 1. LIGHT / DARK MODE ENGINE ====================
  function syncThemeToggles(mode) {
    const isDark = mode === "dark";
    [
      "settings-dark-toggle",
      "btab-dark-toggle",
      "night-mode-toggle",
      "theme-toggle",
      "drawer-night-toggle"
    ].forEach((id) => {
      const el = $(id);
      if (el && el.type === "checkbox") el.checked = isDark;
    });

    // Drawer ya kahin aur maujood checkbox jinka text "Night Mode" ho
    document.querySelectorAll(".drawer-item input[type='checkbox']").forEach((chk) => {
      const parentText = (chk.closest(".drawer-item")?.textContent || "").toLowerCase();
      if (parentText.includes("night") || parentText.includes("dark")) {
        chk.checked = isDark;
      }
    });
  }

  function applyRealTheme(theme) {
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    document.body.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("light-theme", mode === "light");
    document.documentElement.classList.toggle("dark-theme", mode === "dark");
    localStorage.setItem(THEME_KEY, mode);

    if (window.Store) {
      Store.getState().theme = mode;
    }
    syncThemeToggles(mode);
  }

  function patchThemeSystem() {
    if (window.Store) {
      Store.setTheme = function (theme) {
        applyRealTheme(theme);
      };
    }
    if (window.App) {
      window.App.applyTheme = function (theme) {
        applyRealTheme(theme);
      };
    }

    // Drawer mein "Night Mode" row ya toggle click pakrein
    document.addEventListener(
      "click",
      (e) => {
        const drawerItem = e.target.closest(".drawer-item, [data-action='toggle-theme'], [data-action='night-mode']");
        if (!drawerItem) return;
        const txt = (drawerItem.textContent || "").toLowerCase();
        const act = drawerItem.dataset?.action || "";
        if (act === "toggle-theme" || act === "night-mode" || txt.includes("night mode") || txt.includes("dark mode")) {
          if (e.target.tagName === "INPUT") return; // change event handle karega
          e.stopImmediatePropagation();
          e.preventDefault();
          const cur = document.documentElement.getAttribute("data-theme") || "dark";
          const next = cur === "dark" ? "light" : "dark";
          applyRealTheme(next);
          toast(next === "dark" ? "Night Mode On 🌙" : "Light Mode On ☀️");
        }
      },
      true
    );

    // Kisi bhi Night Mode checkbox ke change par live apply karein
    document.addEventListener("change", (e) => {
      const target = e.target;
      if (!target || target.type !== "checkbox") return;
      const id = target.id || "";
      const txt = (target.closest(".drawer-item, .settings-row")?.textContent || "").toLowerCase();
      if (
        id.includes("dark") ||
        id.includes("night") ||
        id.includes("theme") ||
        txt.includes("night mode")
      ) {
        const next = target.checked ? "dark" : "light";
        applyRealTheme(next);
        toast(next === "dark" ? "Night Mode On 🌙" : "Light Mode On ☀️");
      }
    });

    // Saved theme load karein
    const saved = localStorage.getItem(THEME_KEY) || Store?.getState()?.theme || "dark";
    applyRealTheme(saved);
  }

  // ==================== 2. PIN / UNPIN & ARCHIVE / UNARCHIVE ====================
  function sortChatsList() {
    const state = Store.getState();
    if (!Array.isArray(state.chats)) return;
    state.chats.sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;
      return (b.lastTimestamp || 0) - (a.lastTimestamp || 0);
    });
  }

  async function togglePinLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextPinned = !chat.pinned;
    chat.pinned = nextPinned;
    sortChatsList();
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { pinned: nextPinned });
      toast(nextPinned ? "Chat pinned 📌" : "Chat unpinned");
    } catch (err) {
      chat.pinned = !nextPinned;
      sortChatsList();
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.pinned;
  }

  async function toggleMuteLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextMuted = !chat.muted;
    chat.muted = nextMuted;
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { muted: nextMuted });
      toast(nextMuted ? "Notifications muted 🔇" : "Notifications unmuted 🔔");
    } catch (err) {
      chat.muted = !nextMuted;
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.muted;
  }

  async function toggleArchiveLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return false;
    const nextArchived = !chat.archived;
    chat.archived = nextArchived;

    if (nextArchived && Store.getState().activeChatId === chat.id) {
      Store.getState().activeChatId = null;
    }

    // Agar aakhri archived chat bhi unarchive ho jaye to normal list par wapas aayein
    const remainingArchived = Store.getState().chats.filter((c) => c.archived).length;
    if (viewingArchived && remainingArchived === 0) {
      viewingArchived = false;
    }

    sortChatsList();
    if (window.App) window.App.renderAll();

    try {
      await apiState(chat.id, { archived: nextArchived });
      toast(nextArchived ? "Chat archived 📦" : "Chat unarchived 📤");
    } catch (err) {
      chat.archived = !nextArchived;
      if (window.App) window.App.renderAll();
      toast(err.message);
    }
    return chat.archived;
  }

  async function deleteChatLive(chatId) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;
    if (!confirm(`Delete "${chat.name}" from your chats?`)) return;

    try {
      await apiDeleteChat(chat.id);
      const state = Store.getState();
      state.chats = state.chats.filter((c) => String(c.id) !== String(chat.id));
      if (state.activeChatId === chat.id) state.activeChatId = null;
      if (window.App) window.App.renderAll();
      toast("Chat deleted");
    } catch (err) {
      toast(err.message);
    }
  }

  // ==================== 3. FLOATING ACTION MENU (RIGHT-CLICK, LONG-PRESS & ⋮ HEADER) ====================
  function getCtxMenu() {
    let menu = $("live-chat-ctx-menu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "live-chat-ctx-menu";
      menu.className = "live-chat-ctx-menu hidden";
      document.body.appendChild(menu);
    }
    return menu;
  }

  function closeCtxMenu() {
    const menu = $("live-chat-ctx-menu");
    if (menu) menu.classList.add("hidden");
  }

  function openChatActionMenu(chatId, x, y) {
    const chat = Store.getChatById(chatId);
    if (!chat) return;

    // Purane duplicate context menus chhupa dein
    document.querySelectorAll(".context-menu, #chat-context-menu").forEach((el) => el.classList.add("hidden"));

    const menu = getCtxMenu();
    menu.innerHTML = `
      <button type="button" class="live-ctx-item" data-lctx="pin">
        <span>📌</span><span>${chat.pinned ? "Unpin Chat" : "Pin Chat"}</span>
      </button>
      <button type="button" class="live-ctx-item" data-lctx="mute">
        <span>${chat.muted ? "🔔" : "🔇"}</span><span>${chat.muted ? "Unmute" : "Mute"}</span>
      </button>
      <button type="button" class="live-ctx-item" data-lctx="archive">
        <span>${chat.archived ? "📤" : "📦"}</span><span>${chat.archived ? "Unarchive Chat" : "Archive Chat"}</span>
      </button>
      ${
        chat.type === "channel" && (chat.myRole === "owner" || chat.myRole === "admin")
          ? `<button type="button" class="live-ctx-item" data-lctx="manage-channel">
               <span>&#9881;&#65039;</span><span>Manage Channel</span>
             </button>`
          : ""
      }
      <button type="button" class="live-ctx-item danger" data-lctx="clear">
        <span>&#129529;</span><span>Clear History</span>
      </button>
      ${
        (chat.type === "personal" || chat.type === "secret") && !chat.isBot && chat.peerUserId
          ? `<button type="button" class="live-ctx-item danger" data-lctx="block">
               <span>${chat.blockedByMe ? "&#9989;" : "&#128683;"}</span><span>${chat.blockedByMe ? "Unblock User" : "Block User"}</span>
             </button>`
          : ""
      }
      ${
        chat.type !== "saved"
          ? `<button type="button" class="live-ctx-item danger" data-lctx="delete">
               <span>🗑️</span><span>Delete Chat</span>
             </button>`
          : ""
      }
    `;

    const left = Math.max(8, Math.min(x, window.innerWidth - 210));
    const top = Math.max(8, Math.min(y, window.innerHeight - 315));
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.classList.remove("hidden");

    menu.onclick = (e) => {
      const btn = e.target.closest("[data-lctx]");
      if (!btn) return;
      e.stopPropagation();
      closeCtxMenu();
      const act = btn.dataset.lctx;
      if (act === "pin") togglePinLive(chat.id);
      else if (act === "mute") toggleMuteLive(chat.id);
      else if (act === "archive") toggleArchiveLive(chat.id);
      else if (act === "manage-channel" && window.TCChannelPro) window.TCChannelPro.openManageModal(chat.id);
      else if (act === "clear" && window.TCChatActions) window.TCChatActions.clearChat(chat.id);
      else if (act === "block" && window.TCChatActions) window.TCChatActions.toggleBlock(chat.id);
      else if (act === "delete") { if (window.TCChatActions) window.TCChatActions.deleteChat(chat.id); else deleteChatLive(chat.id); }
    };
  }

  // ==================== 4. ARCHIVED CHATS BANNER & VIEW INSIDE #chat-list ====================
  function decorateChatList() {
    const chatList = $("chat-list");
    if (!chatList || !window.Store) return;

    const allChats = Store.getState().chats || [];
    const archivedChats = allChats.filter((c) => c.archived);

    if (viewingArchived) {
      chatList.innerHTML = `
        <div class="archived-view-header">
          <button type="button" id="archived-back-btn" class="icon-btn tc-arch-back-btn" title="Back" aria-label="Back"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg></button>
          <span>Archived Chats (${archivedChats.length})</span>
        </div>
        ${
          archivedChats.length === 0
            ? `<div style="text-align:center;color:var(--text-secondary);padding:24px;font-size:13.5px;">No archived chats.</div>`
            : archivedChats
                .map(
                  (c) => `
              <div class="chat-item ${Store.getState().activeChatId === c.id ? "active" : ""}" data-chat-id="${esc(c.id)}">
                <div class="avatar avatar-md" style="background:${c.avatarColor}">${esc(c.initials)}</div>
                <div class="chat-content">
                  <div class="chat-top-row">
                    <div class="chat-name-wrap">
                      <span class="chat-name">${esc(c.name)}</span>
                      ${c.isBot ? '<span class="bot-badge">BOT</span>' : ""}
                    </div>
                    <span class="chat-time">${esc(c.lastTime || "")}</span>
                  </div>
                  <div class="chat-bottom-row">
                    <span class="chat-last-msg">${esc(c.lastMessage || "")}</span>
                    <button type="button" class="unarchive-inline-btn" data-quick-unarchive="${esc(c.id)}">Unarchive</button>
                  </div>
                </div>
              </div>
            `
                )
                .join("")
        }
      `;

      const backBtn = $("archived-back-btn");
      if (backBtn) {
        backBtn.onclick = () => {
          viewingArchived = false;
          if (window.App) window.App.renderAll();
        };
      }
      return;
    }

    // Normal mode: ensure archived chats stay hidden from main list
    chatList.querySelectorAll(".chat-item[data-chat-id]").forEach((row) => {
      const chat = Store.getChatById(row.dataset.chatId);
      if (chat && chat.archived) row.remove();
    });

    // Agar koi archived chat maujood hai to upar "Archived Chats" bar dikhayein
    const existingBanner = $("archived-banner-row");
    if (existingBanner) existingBanner.remove();

    if (archivedChats.length > 0) {
      const banner = document.createElement("div");
      banner.id = "archived-banner-row";
      banner.className = "archived-banner-row";
      banner.innerHTML = `
        <div class="archived-banner-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="4" rx="1.6" fill="#ffffff"/><path d="M4.5 9.2H19.5V17.4C19.5 18.84 18.34 20 16.9 20H7.1C5.66 20 4.5 18.84 4.5 17.4V9.2Z" fill="#ffffff"/><path d="M12 11.4V16.6M12 16.6L9.6 14.2M12 16.6L14.4 14.2" stroke="#74b451" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <div class="archived-banner-meta">
          <div class="archived-banner-title">Archived Chats</div>
          <div class="archived-banner-sub">${esc(archivedChats.map((c) => c.name).join(", "))}</div>
        </div>
        <span class="archived-count-pill">${archivedChats.length}</span>
      `;
      banner.onclick = () => {
        document.body.classList.remove("tc-archive-revealed", "tc-stories-open");
        viewingArchived = true;
        if (window.App) window.App.renderAll();
      };
      chatList.prepend(banner);
    }
  }

  // ==================== 5. HOOKS & EVENT LISTENERS ====================
  function bindChatControls() {
    // Store methods ko override karein taake kisi bhi jagah se call hone par live DB sync ho
    if (window.Store) {
      Store.togglePin = (id) => togglePinLive(id);
      Store.toggleMute = (id) => toggleMuteLive(id);
      Store.toggleArchive = (id) => toggleArchiveLive(id);
      Store.deleteChat = (id) => deleteChatLive(id);
    }

    // RenderAll ke foran baad pinned sort + archived view apply karein
    if (window.App && typeof window.App.renderAll === "function") {
      const origRenderAll = window.App.renderAll;
      window.App.renderAll = function () {
        sortChatsList();
        origRenderAll.apply(this, arguments);
        decorateChatList();
      };
    }

    const chatList = $("chat-list");
    if (chatList) {
      // Desktop Right-Click on any chat item
      chatList.addEventListener(
        "contextmenu",
        (e) => {
          const item = e.target.closest(".chat-item[data-chat-id]");
          if (!item) return;
          e.preventDefault();
          e.stopImmediatePropagation();
          openChatActionMenu(item.dataset.chatId, e.clientX, e.clientY);
        },
        true
      );

      // Mobile / APK Long-Press (550ms) on any chat item
      chatList.addEventListener("touchstart", (e) => {
        const item = e.target.closest(".chat-item[data-chat-id]");
        if (!item) return;
        const touch = e.touches[0];
        longPressTimer = setTimeout(() => {
          openChatActionMenu(item.dataset.chatId, touch.clientX, touch.clientY);
        }, 550);
      });
      chatList.addEventListener("touchend", () => clearTimeout(longPressTimer));
      chatList.addEventListener("touchmove", () => clearTimeout(longPressTimer));

      // Quick Unarchive button inside Archived Chats view
      chatList.addEventListener(
        "click",
        (e) => {
          const unBtn = e.target.closest("[data-quick-unarchive]");
          if (!unBtn) return;
          e.stopImmediatePropagation();
          e.stopPropagation();
          toggleArchiveLive(unBtn.dataset.quickUnarchive);
        },
        true
      );
    }

    // Chat Header 3-Dots (⋮) Button -> Pin / Mute / Archive / Delete menu
    const headerActions = document.querySelector(".chat-header-actions");
    if (headerActions) {
      headerActions.addEventListener(
        "click",
        (e) => {
          const moreBtn = e.target.closest("#chat-more-btn, [aria-label*='More'], button:last-child");
          if (!moreBtn) return;
          // Search ya Call buttons ko ignore karein
          if (moreBtn.id === "chat-search-btn" || moreBtn.id === "chat-call-btn") return;
          const activeId = Store.getState().activeChatId;
          if (!activeId) return;

          e.stopImmediatePropagation();
          e.stopPropagation();
          const rect = moreBtn.getBoundingClientRect();
          openChatActionMenu(activeId, rect.right - 195, rect.bottom + 6);
        },
        true
      );
    }

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#live-chat-ctx-menu")) closeCtxMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCtxMenu();
    });
  }
  // ==================== 6. SHOW PROFILE PICS EVERYWHERE (BULLETPROOF) ====================
  let avatarMap = { byId: {}, byUsername: {} };
  let isHydratingAvatars = false;
  let avatarRafId = null;

  async function refreshAvatarMap() {
    const token = localStorage.getItem(JWT_KEY) || "";
    if (!token) return;
    try {
      const res = await fetch("/api/users/avatars", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok) {
        avatarMap = {
          byId: data.byId || {},
          byUsername: data.byUsername || {}
        };
        hydrateAllAvatars();
      }
    } catch {}
  }

  function lookupAvatar(obj) {
    if (!obj || obj.type === "saved") return "";
    if (obj.avatarUrl) return obj.avatarUrl;
    const uid = obj.peerUserId || obj.userId || obj.id;
    if (uid !== undefined && uid !== null && avatarMap.byId[String(uid)]) {
      return avatarMap.byId[String(uid)];
    }
    const uname = String(obj.username || "").trim().toLowerCase();
    if (uname && avatarMap.byUsername[uname]) {
      return avatarMap.byUsername[uname];
    }
    return "";
  }

  function applyAvatarImg(el, url) {
    if (!el) return;
    let img = el.querySelector(":scope > img.avatar-img-fill");
    if (url) {
      if (!img) {
        img = document.createElement("img");
        img.className = "avatar-img-fill";
        img.alt = "";
        img.style.cssText =
          "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;z-index:2;pointer-events:none;display:block;";
        el.prepend(img);
      }
      if (img.getAttribute("src") !== url) img.setAttribute("src", url);
      el.style.position = "relative";
      el.style.overflow = "hidden";
      el.classList.add("has-avatar-img");
    } else if (img) {
      img.remove();
      el.classList.remove("has-avatar-img");
    }
  }

  function hydrateAllAvatars() {
    if (isHydratingAvatars || !window.Store) return;
    isHydratingAvatars = true;
    try {
      const state = Store.getState();
      const me = Store.getActiveAccount();
      const myUrl = lookupAvatar(me);

      // 1. Apni DP (Drawer & Settings Card)
      document.querySelectorAll(".drawer-header .avatar, #drawer-avatar, .settings-profile-card .avatar").forEach((av) => {
        if (me) applyAvatarImg(av, myUrl);
      });

      // 2. Chat List (gta, Abut, sab users ki DPs)
      document.querySelectorAll("#chat-list .chat-item[data-chat-id]").forEach((row) => {
        const chat = Store.getChatById(row.dataset.chatId);
        const av = row.querySelector(".avatar");
        if (av && chat) applyAvatarImg(av, lookupAvatar(chat));
      });

      // 3. Stories Bar
      document.querySelectorAll("#stories-bar .story-item[data-story-id]").forEach((item) => {
        const st = (state.stories || []).find((s) => String(s.id) === String(item.dataset.storyId));
        const av = item.querySelector(".avatar");
        if (av && st) {
          applyAvatarImg(av, st.isMine ? (myUrl || lookupAvatar(st)) : lookupAvatar(st));
        }
      });

      // 4. Active Chat Header (#preview-chat-avatar)
      const activeChat = state.activeChatId ? Store.getChatById(state.activeChatId) : null;
      const headerAv = $("preview-chat-avatar") || document.querySelector(".chat-header .avatar");
      if (headerAv) applyAvatarImg(headerAv, lookupAvatar(activeChat));

      // 5. Right Info Panel (User Profile & Group Members)
      const infoPanel = $("info-panel");
      if (infoPanel && !infoPanel.classList.contains("hidden") && activeChat) {
        applyAvatarImg(infoPanel.querySelector(".info-hero-avatar"), lookupAvatar(activeChat));
        const memberRows = infoPanel.querySelectorAll(".member-row");
        (activeChat.members || []).forEach((m, idx) => {
          if (memberRows[idx]) {
            applyAvatarImg(memberRows[idx].querySelector(".avatar"), lookupAvatar(m));
          }
        });
      }

      // 6. Contacts Tab & Global Search
      document.querySelectorAll("#btab-contacts-list [data-open-dm], #global-directory-block [data-start-dm]").forEach((row) => {
        const uid = row.dataset.openDm || row.dataset.startDm;
        const av = row.querySelector(".avatar");
        if (av && uid && avatarMap.byId[String(uid)]) {
          applyAvatarImg(av, avatarMap.byId[String(uid)]);
        }
      });
    } finally {
      isHydratingAvatars = false;
    }
  }

  function scheduleHydrate() {
    if (avatarRafId) return;
    avatarRafId = requestAnimationFrame(() => {
      avatarRafId = null;
      hydrateAllAvatars();
    });
  }

  function bindAvatarHooks() {
    if (window.App && typeof window.App.renderAll === "function") {
      const prev = window.App.renderAll;
      window.App.renderAll = function () {
        prev.apply(this, arguments);
        scheduleHydrate();
      };
    }

    let _avObsTimer = 0;
    const triggerAvatarHydrate = () => {
      if (isHydratingAvatars || _avObsTimer) return;
      _avObsTimer = setTimeout(() => {
        _avObsTimer = 0;
        if (window._tcIsScrolling) {
          triggerAvatarHydrate();
          return;
        }
        if (!isHydratingAvatars) scheduleHydrate();
      }, 160);
    };
    const observer = new MutationObserver(triggerAvatarHydrate);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("focus", refreshAvatarMap);
    refreshAvatarMap();
    // Har 5 second par fresh avatars sync kar lein (agar koi aur user DP badle)
    setInterval(refreshAvatarMap, 5000);
  }
  // ==================== 8. FULL-SIZE PROFILE PHOTO VIEWER + DOWNLOAD ====================
  async function downloadProfileImage(url, label) {
    const safeName = (label || "profile_photo").replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
    const extMatch = url.split("?")[0].match(/\.(png|jpe?g|webp|gif)$/i);
    const ext = extMatch ? extMatch[0] : ".jpg";
    const filename = `${safeName}${ext}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      toast("Photo downloaded! ⬇️");
    } catch {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.target = "_blank";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  function openAvatarLightbox(url, label) {
    if (!url) return;
    let overlay = $("avatar-lightbox");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "avatar-lightbox";
      overlay.className = "avatar-lightbox hidden";
      overlay.innerHTML = `
        <div class="avatar-lightbox-topbar">
          <div id="avatar-lb-title" class="avatar-lightbox-title"></div>
          <div class="avatar-lightbox-actions">
            <button type="button" id="avatar-lb-download" class="avatar-lb-btn">⬇️ Download</button>
            <button type="button" id="avatar-lb-close" class="avatar-lb-btn avatar-lb-close" title="Close">✕</button>
          </div>
        </div>
        <img id="avatar-lb-img" class="avatar-lightbox-img" src="" alt="Profile Photo" />
      `;
      document.body.appendChild(overlay);

      const closeLb = () => {
        overlay.classList.add("hidden");
        $("avatar-lb-img")?.classList.remove("zoomed");
      };

      $("avatar-lb-close").onclick = closeLb;
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeLb();
      });
      $("avatar-lb-img").addEventListener("click", (e) => {
        e.stopPropagation();
        e.currentTarget.classList.toggle("zoomed");
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !overlay.classList.contains("hidden")) closeLb();
      });
    }

    const imgEl = $("avatar-lb-img");
    const titleEl = $("avatar-lb-title");
    const dlBtn = $("avatar-lb-download");

    imgEl.src = url;
    imgEl.classList.remove("zoomed");
    titleEl.textContent = label || "Profile Photo";
    dlBtn.onclick = (e) => {
      e.stopPropagation();
      downloadProfileImage(url, label);
    };

    overlay.classList.remove("hidden");
  }

  function resolveAvatarLabel(av) {
    const chatItem = av.closest(".chat-item[data-chat-id]");
    if (chatItem && window.Store) {
      const chat = Store.getChatById(chatItem.dataset.chatId);
      if (chat?.name) return chat.name;
    }

    if (av.closest(".chat-header") || av.closest("#info-panel")) {
      const activeId = window.Store?.getState()?.activeChatId;
      const memberRow = av.closest(".member-row");
      if (memberRow) {
        const mName = memberRow.querySelector(".member-name, .tab-row-name, strong")?.textContent?.trim();
        if (mName) return mName;
      }
      if (activeId) {
        const chat = Store.getChatById(activeId);
        if (chat?.name) return chat.name;
      }
    }

    const row = av.closest(".tab-row-item, .global-result-item, .settings-profile-card");
    if (row) {
      const rName = row.querySelector(".tab-row-name, .chat-name, .settings-profile-name")?.textContent?.trim();
      if (rName) return rName;
    }

    return "Profile Photo";
  }

  function setupAvatarLightbox() {
    document.addEventListener(
      "click",
      (e) => {
        const av = e.target.closest(".avatar.has-avatar-img");
        if (!av) return;
        // Stories bar par click karne se story hi khulegi
        if (av.closest("#stories-bar")) return;

        const img = av.querySelector(":scope > img.avatar-img-fill");
        const url = img?.getAttribute("src");
        if (!url) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        openAvatarLightbox(url, resolveAvatarLabel(av));
      },
      true
    );
  }
  // ==================== 9. WORKING '+' FILE UPLOAD + SELF-DESTRUCT TIMER ====================
  const TIMER_OPTIONS = [
    { sec: 0, label: "Off (Never)", short: "Off" },
    { sec: 5, label: "5 seconds", short: "5s" },
    { sec: 10, label: "10 seconds", short: "10s" },
    { sec: 30, label: "30 seconds", short: "30s" },
    { sec: 60, label: "1 minute", short: "1m" },
    { sec: 300, label: "5 minutes", short: "5m" },
    { sec: 3600, label: "1 hour", short: "1h" },
    { sec: 86400, label: "24 hours", short: "24h" }
  ];

  let stagedFile = null;
  let stagedFileBytesPromise = null;
  let stagedFileMemUrl = null;
  let stagedPreviewUrl = "";
        $("staged-file-crop")?.classList.add("hidden");
  let selectedTtlSec = 0;
  let isSendingStagedFile = false;
  let plusHooksBound = false;

  window.__tcGetTimerOptions = function () {
    return TIMER_OPTIONS.slice();
  };

  window.__tcSetStagedTtl = function (sec) {
    selectedTtlSec = Number(sec) || 0;
    updateTimerButtonUI();
  };

  window.__tcHandleEditedVideo = function (file, caption, sendNow, ttlSec) {
    const msgInp = $("msg-input");
    if (msgInp && typeof caption === "string") msgInp.value = caption;
    stageSelectedFile(file, Boolean(sendNow));
    if (typeof ttlSec === "number" && ttlSec >= 0) {
      selectedTtlSec = ttlSec;
      updateTimerButtonUI();
    }
    if (sendNow) {
      $("staged-file-bar")?.classList.add("hidden");
      $("file-timer-wrap")?.classList.add("hidden");
      $("file-timer-menu")?.classList.add("hidden");
      sendStagedFileNow();
    }
  };

  let stagedAlbumFiles = [];

  function isMediaForAlbum(file) {
    if (!file) return false;
    const t = String(file.type || "").toLowerCase();
    const n = String(file.name || "").toLowerCase();
    return t.startsWith("image/") || t.startsWith("video/") || /\.(jpg|jpeg|png|webp|gif|mp4|mov|m4v|webm|mkv|3gp)$/i.test(n);
  }

  function stageSelectedAlbum(files) {
    if (stagedPreviewUrl) {
      try { URL.revokeObjectURL(stagedPreviewUrl); } catch (_) {}
      stagedPreviewUrl = "";
    }
    stagedAlbumFiles = Array.from(files).slice(0, 10);
    stagedFile = stagedAlbumFiles[0] || null;
    stagedFileBytesPromise = null;
    selectedTtlSec = 0;

    const bar = ensureStagedPreviewBar();
    const thumb = $("staged-file-thumb");
    const nameEl = $("staged-file-name");
    const cropBtnEl = $("staged-file-crop");
    if (bar && thumb && nameEl) {
      const vids = stagedAlbumFiles.filter((f) => (f.type || "").startsWith("video/")).length;
      const imgs = stagedAlbumFiles.length - vids;
      const parts = [];
      if (vids) parts.push(vids + " video" + (vids > 1 ? "s" : ""));
      if (imgs) parts.push(imgs + " photo" + (imgs > 1 ? "s" : ""));
      nameEl.textContent = "Album: " + (parts.join(", ") || stagedAlbumFiles.length + " files");
      const first = stagedAlbumFiles[0];
      if (first && (first.type || "").startsWith("image/")) {
        stagedPreviewUrl = URL.createObjectURL(first);
        thumb.innerHTML = `<img src="${stagedPreviewUrl}" alt="Album" />`;
      } else if (first && (first.type || "").startsWith("video/")) {
        stagedPreviewUrl = URL.createObjectURL(first);
        thumb.innerHTML = `<video src="${stagedPreviewUrl}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;border-radius:6px;"></video>`;
      } else {
        thumb.textContent = "\u{1F4DA}";
      }
      if (cropBtnEl) cropBtnEl.classList.add("hidden");
      bar.classList.remove("hidden");
    }

    ensureTimerControl();
    $("file-timer-wrap")?.classList.remove("hidden");
    const metaEl = $("staged-file-meta");
    if (metaEl) {
      const totalBytes = stagedAlbumFiles.reduce((s, f) => s + (f.size || 0), 0);
      const mb = totalBytes >= 1024 * 1024 ? (totalBytes / (1024 * 1024)).toFixed(1) + " MB" : Math.max(1, Math.round(totalBytes / 1024)) + " KB";
      metaEl.textContent = `${stagedAlbumFiles.length} items \u2022 ${mb} \u2022 Grouped grid`;
    }
    $("msg-input")?.focus();
  }

  function getDedicatedFileInput() {
    let inp = $("plus-dedicated-file-input");
    if (!inp) {
      inp = document.createElement("input");
      inp.id = "plus-dedicated-file-input";
      inp.type = "file";
      inp.multiple = true;
      inp.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;";
      document.body.appendChild(inp);

      inp.addEventListener("change", async (e) => {
        const pickedList = Array.from(e.target.files || []);
        inp.value = "";
        if (!pickedList.length) return;
        if (pickedList.length > 1) {
          const mediaOnly = pickedList.filter(isMediaForAlbum).slice(0, 10);
          if (mediaOnly.length > 1) {
            stageSelectedAlbum(mediaOnly);
            return;
          }
        }
        const file = pickedList[0];
        if (window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(file)) {
          const msgInp = $("msg-input");
          const res = await window.TCPhotoCropper.open(file, {
            allowStage: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file, Boolean(res.sendNow));
          if (res.ttlSec && typeof window.__tcSetStagedTtl === "function") {
            window.__tcSetStagedTtl(res.ttlSec);
          }
          if (res.sendNow) {
            $("staged-file-bar")?.classList.add("hidden");
            $("file-timer-wrap")?.classList.add("hidden");
            $("file-timer-menu")?.classList.add("hidden");
            sendStagedFileNow();
          }
          return;
        }
        if (window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(file)) {
          const msgInp = $("msg-input");
          const res = await window.TCVideoEditor.open(file, {
            allowStage: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file, Boolean(res.sendNow));
          if (res.ttlSec && typeof window.__tcSetStagedTtl === "function") {
            window.__tcSetStagedTtl(res.ttlSec);
          }
          if (res.sendNow) {
            $("staged-file-bar")?.classList.add("hidden");
            $("file-timer-wrap")?.classList.add("hidden");
            $("file-timer-menu")?.classList.add("hidden");
            sendStagedFileNow();
          }
          return;
        }
        stageSelectedFile(file);
      });
    }
    return inp;
  }

  function findSendButton() {
    return (
      $("send-btn") ||
      $("voice-btn") ||
      $("send-message-btn") ||
      document.querySelector(".composer-bar .send-btn, .chat-composer .send-btn, .composer .send-btn, #chat-composer button:last-of-type")
    );
  }

  function clearStagedFile() {
    stagedFile = null; stagedAlbumFiles = []; stagedFileBytesPromise = null;
    selectedTtlSec = 0;
    if (stagedPreviewUrl) {
      URL.revokeObjectURL(stagedPreviewUrl);
      stagedPreviewUrl = "";
    }
    $("staged-file-bar")?.classList.add("hidden");
    $("file-timer-wrap")?.classList.add("hidden");
    $("file-timer-menu")?.classList.add("hidden");
    updateTimerButtonUI();
  }

  function updateTimerButtonUI() {
    const btn = $("file-timer-btn");
    const menu = $("file-timer-menu");
    const opt = TIMER_OPTIONS.find((o) => o.sec === selectedTtlSec) || TIMER_OPTIONS[0];
    if (btn) {
      btn.textContent = selectedTtlSec > 0 ? `⏱️ ${opt.short}` : "⏱️ Timer";
      btn.classList.toggle("active", selectedTtlSec > 0);
    }
    if (menu) {
      menu.querySelectorAll("[data-ttl-sec]").forEach((el) => {
        el.classList.toggle("selected", Number(el.dataset.ttlSec) === selectedTtlSec);
      });
    }
    const metaEl = $("staged-file-meta");
    if (metaEl && stagedFile) {
      const sizeStr =
        stagedFile.size >= 1024 * 1024
          ? `${(stagedFile.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(stagedFile.size / 1024))} KB`;
      const ve = stagedFile._tcVideoEdit;
      const tags = [];
      if (ve) {
        if (ve.mute) tags.push("Muted");
        if (ve.crop) tags.push("Cropped");
        if (ve.trim) tags.push("Trimmed");
        if (ve.rotate) tags.push(ve.rotate + "\u00B0");
      }
      const tagStr = tags.length ? " \u2022 " + tags.join(", ") : "";
      metaEl.textContent =
        selectedTtlSec > 0
          ? `${sizeStr}${tagStr} \u2022 Auto-delete in ${opt.label}`
          : `${sizeStr}${tagStr} \u2022 Permanent (No timer)`;
    }
  }

  function stageSelectedFile(file, silent) {
    _stageSelectedFileCore(file);
    if (silent) {
      $("staged-file-bar")?.classList.add("hidden");
      $("file-timer-wrap")?.classList.add("hidden");
      $("file-timer-menu")?.classList.add("hidden");
    }
  }

  function _stageSelectedFileCore(file) {
    if (stagedPreviewUrl) URL.revokeObjectURL(stagedPreviewUrl);
    stagedAlbumFiles = [];
    stagedFile = file;
    stagedFileBytesPromise = file.arrayBuffer().then((buf) => {
      try {
        const memBlob = new Blob([buf], { type: file.type || "application/octet-stream" });
        if (stagedFileMemUrl) { try { URL.revokeObjectURL(stagedFileMemUrl); } catch (_) {} }
        stagedFileMemUrl = URL.createObjectURL(memBlob);
        const prevImg = document.querySelector("#staged-file-bar img");
        if (prevImg && file.type && file.type.startsWith("image/")) {
          prevImg.src = stagedFileMemUrl;
        }
      } catch (_) {}
      return buf;
    }).catch(() => null);
    selectedTtlSec = 0;

    const bar = ensureStagedPreviewBar();
    const thumb = $("staged-file-thumb");
    const nameEl = $("staged-file-name");
    if (bar && thumb && nameEl) {
      nameEl.textContent = file.name;
      const cropBtnEl = $("staged-file-crop");
      const isImg = (file.type || "").startsWith("image/");
      const isVid = window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(file);
      if (isImg) {
        stagedPreviewUrl = URL.createObjectURL(file);
        thumb.innerHTML = `<img src="${stagedPreviewUrl}" alt="Preview" />`;
        if (cropBtnEl) {
          cropBtnEl.textContent = "\u2702\uFE0F Crop";
          cropBtnEl.title = "Crop photo";
          cropBtnEl.classList.toggle("hidden", !(window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(file)));
        }
      } else if (isVid) {
        stagedPreviewUrl = URL.createObjectURL(file);
        thumb.innerHTML = `<video src="${stagedPreviewUrl}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;border-radius:6px;"></video>`;
        if (cropBtnEl) {
          cropBtnEl.textContent = "\u2702\uFE0F Edit";
          cropBtnEl.title = "Crop / Mute / Trim video";
          cropBtnEl.classList.remove("hidden");
        }
      } else {
        stagedPreviewUrl = "";
        thumb.textContent = "\u{1F4C4}";
        if (cropBtnEl) cropBtnEl.classList.add("hidden");
      }
      bar.classList.remove("hidden");
    }

    ensureTimerControl();
    $("file-timer-wrap")?.classList.remove("hidden");
    updateTimerButtonUI();
    $("msg-input")?.focus();
  }

  function ensureStagedPreviewBar() {
    let bar = $("staged-file-bar");
    if (bar) return bar;
    const msgInput = $("msg-input");
    const composer =
      msgInput?.closest(".composer-bar, .chat-composer, .composer, footer") || msgInput?.parentElement;
    if (!composer || !composer.parentNode) return null;

    bar = document.createElement("div");
    bar.id = "staged-file-bar";
    bar.className = "staged-file-bar hidden";
    bar.innerHTML = `
      <div id="staged-file-thumb" class="staged-file-thumb">📄</div>
      <div class="staged-file-info">
        <div id="staged-file-name" class="staged-file-name"></div>
        <div id="staged-file-meta" class="staged-file-meta"></div>
      </div>
      <button type="button" id="staged-file-crop" class="staged-file-crop hidden" title="Crop photo">Crop</button>
      <button type="button" id="staged-file-send-now" class="tab-pill-btn">Send ➤</button>
      <button type="button" id="staged-file-cancel" class="staged-file-cancel" title="Remove file">✕</button>
    `;
    composer.parentNode.insertBefore(bar, composer);

    $("staged-file-cancel").onclick = clearStagedFile;
    const cropBtn = $("staged-file-crop");
    if (cropBtn) {
      cropBtn.onclick = async () => {
        if (!stagedFile) return;
        const keepTtl = selectedTtlSec;
        const msgInp = $("msg-input");
        if (window.TCPhotoCropper && window.TCPhotoCropper.isCroppableImage(stagedFile)) {
          const res = await window.TCPhotoCropper.open(stagedFile, {
            onlyApply: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file);
          selectedTtlSec = keepTtl;
          updateTimerButtonUI();
        } else if (window.TCVideoEditor && window.TCVideoEditor.isEditableVideo(stagedFile)) {
          const res = await window.TCVideoEditor.open(stagedFile, {
            onlyApply: true,
            initialCaption: msgInp ? msgInp.value : ""
          });
          if (!res || !res.file) return;
          if (msgInp && typeof res.caption === "string") msgInp.value = res.caption;
          stageSelectedFile(res.file);
          selectedTtlSec = keepTtl;
          updateTimerButtonUI();
        }
      };
    }
    $("staged-file-send-now").onclick = () => sendStagedFileNow();
    return bar;
  }

  function ensureTimerControl() {
    if ($("file-timer-wrap")) return;
    const sendBtn = findSendButton();
    if (!sendBtn || !sendBtn.parentNode) return;

    const wrap = document.createElement("div");
    wrap.id = "file-timer-wrap";
    wrap.className = "file-timer-wrap hidden";
    wrap.innerHTML = `
      <div id="file-timer-menu" class="file-timer-menu hidden">
        ${TIMER_OPTIONS.map(
          (o) =>
            `<button type="button" class="file-timer-opt ${o.sec === 0 ? "selected" : ""}" data-ttl-sec="${o.sec}">
               <span>${o.label}</span>
               <span>${o.sec === 0 ? "∞" : "⏱️"}</span>
             </button>`
        ).join("")}
      </div>
      <button type="button" id="file-timer-btn" class="file-timer-btn" title="Auto-delete timer">⏱️ Timer</button>
    `;

    sendBtn.parentNode.insertBefore(wrap, sendBtn);

    $("file-timer-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      $("file-timer-menu")?.classList.toggle("hidden");
    });

    $("file-timer-menu").addEventListener("click", (e) => {
      const optBtn = e.target.closest("[data-ttl-sec]");
      if (!optBtn) return;
      e.stopPropagation();
      selectedTtlSec = Number(optBtn.dataset.ttlSec) || 0;
      $("file-timer-menu").classList.add("hidden");
      updateTimerButtonUI();
    });
  }

 // ✅ YAHAN NAYA sendStagedFileNow() PASTE HOGA
  async function sendStagedFileNow() {
    if ((!stagedFile && !stagedAlbumFiles.length) || isSendingStagedFile) return;
    const activeChatId = window.Store?.getState()?.activeChatId;
    if (!activeChatId) return toast("Please open a chat first");
    $("staged-file-bar")?.classList.add("hidden");
    $("file-timer-wrap")?.classList.add("hidden");
    $("file-timer-menu")?.classList.add("hidden");
    try {
      return await _sendStagedFileNowCore();
    } finally {
      clearStagedFile();
      isSendingStagedFile = false;
    }
  }

  async function _sendStagedFileNowCore() {
    if ((!stagedFile && !stagedAlbumFiles.length) || isSendingStagedFile) return;
    const activeChatId = window.Store?.getState()?.activeChatId;
    if (!activeChatId) return toast("Please open a chat first");

    // Multi-file Telegram Album Upload (2 to 10 photos/videos in one grouped bubble)
    if (stagedAlbumFiles.length > 1) {
      const token = localStorage.getItem(JWT_KEY) || "";
      const filesToSend = stagedAlbumFiles.slice(0, 10);
      const ttl = selectedTtlSec > 0 ? selectedTtlSec : null;
      const msgInput = $("msg-input");
      const caption = (msgInput?.value || "").trim();

      isSendingStagedFile = true;
      toast(`Uploading album (${filesToSend.length} items)...`);
      try {
        const uploadedItems = [];
        for (let i = 0; i < filesToSend.length; i++) {
          const f = filesToSend[i];
          const bytes = await f.arrayBuffer();
          const upRes = await fetch("/api/upload", {
            method: "POST",
            headers: {
              "Content-Type": "application/octet-stream",
              "X-Filename": encodeURIComponent(f.name || ("media_" + i + ".bin")),
              "X-File-Type": f.type || "application/octet-stream",
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            },
            body: bytes
          });
          const upData = await upRes.json().catch(() => ({}));
          if (!upRes.ok || !upData.attachment) throw new Error(upData.detail || "Album upload failed");
          uploadedItems.push(upData.attachment);
        }

        const vidCount = uploadedItems.filter((a) => a.type === "video").length;
        const label = vidCount === uploadedItems.length
          ? `${uploadedItems.length} videos`
          : vidCount === 0
          ? `${uploadedItems.length} photos`
          : `${uploadedItems.length} media`;

        const msgRes = await fetch(`/api/chats/${activeChatId}/messages`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          },
          body: JSON.stringify({
            text: caption,
            attachment: {
              type: "album",
              label,
              name: label,
              items: uploadedItems
            },
            ttlSeconds: ttl
          })
        });
        const msgData = await msgRes.json().catch(() => ({}));
        if (!msgRes.ok) throw new Error(msgData.detail || "Album send failed");

        if (msgInput) msgInput.value = "";
        clearStagedFile();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
        toast("Album sent!");
      } catch (err) {
        toast(err.message || "Album upload failed");
      } finally {
        isSendingStagedFile = false;
      }
      return;
    }

    const token = localStorage.getItem(JWT_KEY) || "";
    const fileToUpload = stagedFile;
    const ttl = selectedTtlSec > 0 ? selectedTtlSec : null;
    const msgInput = $("msg-input");
    const caption = (msgInput?.value || "").trim();

    const videoEdit = fileToUpload._tcVideoEdit || null;
    const hasVe = Boolean(videoEdit && window.TCVideoEditor && window.TCVideoEditor.hasActiveEdit(videoEdit));
    isSendingStagedFile = true;
    toast(hasVe ? `Processing & uploading ${fileToUpload.name}...` : `Uploading ${fileToUpload.name}...`);
    try {
      const fileBytes = (stagedFileBytesPromise ? await stagedFileBytesPromise : null) || (await fileToUpload.arrayBuffer());

      const upRes = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "X-Filename": encodeURIComponent(fileToUpload.name || "upload.bin"),
          "X-File-Type": fileToUpload.type || "application/octet-stream",
          ...(hasVe ? { "X-Video-Edit": JSON.stringify(videoEdit) } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: fileBytes
      });
      const upData = await upRes.json().catch(() => ({}));
      if (!upRes.ok) throw new Error(upData.detail || "Upload failed");

      const msgRes = await fetch(`/api/chats/${activeChatId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          text: caption,
          attachment: upData.attachment,
          ttlSeconds: ttl
        })
      });
      const msgData = await msgRes.json().catch(() => ({}));
      if (!msgRes.ok) throw new Error(msgData.detail || "Send failed");

      if (msgInput) {
        msgInput.value = "";
        msgInput.style.height = "auto";
      }
      clearStagedFile();
      toast(
        ttl
          ? `Sent! Disappears in ${TIMER_OPTIONS.find((o) => o.sec === ttl)?.short || ttl + "s"} ⏱️`
          : "File sent! ✓"
      );
    } catch (err) {
      toast("Upload error: " + err.message);
    } finally {
      isSendingStagedFile = false;
    }
  }


  function formatCountdown(msLeft) {
    const sec = Math.max(0, Math.ceil(msLeft / 1000));
    if (sec < 60) return `${sec}s`;
    if (sec < 3600) return `${Math.floor(sec / 60)}m ${sec % 60}s`;
    return `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
  }

  function updateMessageCountdowns() {
    if (!window.Store) return;
    const activeId = Store.getState().activeChatId;
    if (!activeId) return;
    const chat = Store.getChatById(activeId);
    if (!chat || !Array.isArray(chat.messages)) return;

    const now = Date.now();
    chat.messages.forEach((m) => {
      const hasExp = Boolean(m.expiresAt);
      const hasTtl = Boolean(m.ttlSeconds && Number(m.ttlSeconds) > 0);
      if (!hasExp && !hasTtl) return;

      const el = document.querySelector(`[data-msg-id="${m.id}"]`);
      if (!el) return;
      const meta = el.querySelector(".msg-meta, .message-meta, .msg-footer") || el;
      let badge = meta.querySelector(".msg-ttl-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "msg-ttl-badge";
        meta.appendChild(badge);
      }

      const blurSub = el.querySelector(".tc-blur-sub");
      const blurOrb = el.querySelector(".tc-blur-orb");
      const blurRing = el.querySelector(".tc-blur-ring-fg");
      if (hasExp) {
        const left = m.expiresAt - now;
        const txt = left > 0 ? `⏱️ ${formatCountdown(left)}` : "⏱️ 0s";
        badge.textContent = txt;
        if (blurSub) blurSub.textContent = left > 0 ? `${formatCountdown(left)} left` : "Expired";
        if (blurOrb) blurOrb.classList.add("is-counting");
        if (blurRing && hasTtl) {
          const total = Math.max(1000, Number(m.ttlSeconds) * 1000);
          const ratio = Math.max(0, Math.min(1, left / total));
          blurRing.style.strokeDashoffset = (169.65 * (1 - ratio)).toFixed(2);
        }
        if (left <= 0 && !el.classList.contains("tc-msg-vanishing")) {
          el.classList.add("tc-msg-vanishing");
        }
      } else {
        const txt = `⏱️ ${formatCountdown(Number(m.ttlSeconds) * 1000)}`;
        badge.textContent = txt;
        if (blurSub) blurSub.textContent = formatCountdown(Number(m.ttlSeconds) * 1000);
        if (blurOrb) blurOrb.classList.remove("is-counting");
        if (blurRing) blurRing.style.strokeDashoffset = "0";
      }
    });
  }

  function ensurePlusUploadButton() {
    ensureTimerControl();

    if (!plusHooksBound) {
      plusHooksBound = true;

      // Send button par click ya Enter dabane par staged file bhej dein
      document.addEventListener(
        "click",
        (e) => {
          if (!e.target.closest(".plus-attach-wrap")) {
            $("plus-attach-menu")?.classList.add("hidden");
            $("plus-attach-btn")?.classList.remove("open");
          }
          if (!e.target.closest(".file-timer-wrap")) {
            $("file-timer-menu")?.classList.add("hidden");
          }

          if (!stagedFile) return;
          const sendBtn = findSendButton();
          if (sendBtn && (e.target === sendBtn || sendBtn.contains(e.target))) {
            e.preventDefault();
            e.stopImmediatePropagation();
            e.stopPropagation();
            sendStagedFileNow();
          }
        },
        true
      );

      document.addEventListener(
        "keydown",
        (e) => {
          if (!stagedFile) return;
          if (e.target?.id === "msg-input" && e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            e.stopImmediatePropagation();
            sendStagedFileNow();
          }
        },
        true
      );

      setInterval(updateMessageCountdowns, 1000);
    }

    if ($("plus-attach-btn")) return;
    const attachBtn = $("attach-btn");
    const msgInput = $("msg-input");
    const anchor = attachBtn || msgInput;
    if (!anchor || !anchor.parentNode) return;

    const wrap = document.createElement("div");
    wrap.className = "plus-attach-wrap";
    wrap.innerHTML = `
      <div id="plus-attach-menu" class="plus-attach-menu hidden">
        <button type="button" class="plus-menu-item" data-plus-pick="photo">
          <span>🖼️</span><span>Photo / Video</span>
        </button>
        <button type="button" class="plus-menu-item" data-plus-pick="file">
          <span>📄</span><span>File / Document</span>
        </button>
      </div>
      <button type="button" id="plus-attach-btn" class="plus-attach-btn" title="Attach">+</button>
    `;

    if (attachBtn) attachBtn.parentNode.insertBefore(wrap, attachBtn);
    else msgInput.parentNode.insertBefore(wrap, msgInput.nextSibling);

    const plusBtn = $("plus-attach-btn");
    const plusMenu = $("plus-attach-menu");

    plusBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = plusMenu.classList.contains("hidden");
      plusMenu.classList.toggle("hidden", !willOpen);
      plusBtn.classList.toggle("open", willOpen);
    });

    plusMenu.addEventListener("click", (e) => {
      const item = e.target.closest("[data-plus-pick]");
      if (!item) return;
      e.stopPropagation();
      const mode = item.dataset.plusPick;
      plusMenu.classList.add("hidden");
      plusBtn.classList.remove("open");

      const picker = getDedicatedFileInput();
      picker.accept = mode === "photo" ? "image/*,video/*" : "*/*";
      picker.click();
    });
  }

  async function copyUsernameText(username) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(username);
      } else {
        throw new Error("Fallback copy");
      }
    } catch {
      const ta = document.createElement("textarea");
      ta.value = username;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(`Copied ${username} 📋`);
  }

  function markCopyableUsernames() {
    const containers = document.querySelectorAll("#info-panel, .profile-info-card");
    containers.forEach((box) => {
      box.querySelectorAll("div, span, p, a").forEach((el) => {
        if (el.children.length > 0) return;
        const txt = (el.textContent || "").trim();
        if (/^@[a-zA-Z0-9_]{2,32}$/.test(txt)) {
          el.classList.add("copyable-username");
          el.dataset.copyUsername = txt;
          el.title = "Click to copy username";
        }
      });
    });
  }

  function setupUsernameClickToCopy() {
    document.addEventListener(
      "click",
      (e) => {
        const direct = e.target.closest("[data-copy-username]");
        if (direct) {
          e.preventDefault();
          e.stopPropagation();
          copyUsernameText(direct.dataset.copyUsername);
          return;
        }

        // Agar user poore username row par click kare (info panel ya profile card mein)
        const row = e.target.closest("#info-panel .info-row, #info-panel .profile-info-row, .profile-info-card .profile-info-row");
        if (row) {
          const match = (row.textContent || "").match(/@[a-zA-Z0-9_]{2,32}/);
          if (match) {
            e.preventDefault();
            e.stopPropagation();
            copyUsernameText(match[0]);
          }
        }
      },
      true
    );

    let _uiBtnTimer = 0;
    const obs = new MutationObserver((muts) => {
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      if (_uiBtnTimer) return;
      _uiBtnTimer = setTimeout(() => {
        _uiBtnTimer = 0;
        ensurePlusUploadButton();
        markCopyableUsernames();
      }, 120);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    ensurePlusUploadButton();
    markCopyableUsernames();
  }
;(() => {
  "use strict";

  function tagStoriesTray() {
    const direct = document.querySelector(
      "#stories-bar, #storiesBar, #story-bar, #storyBar, .stories-bar, .stories-tray, .stories-row, .stories-strip, .story-bar, .stories-container"
    );
    if (
      direct &&
      !direct.querySelector('input[type="search"], input[placeholder*="Search" i]')
    ) {
      direct.classList.add("tc-stories-tray");
      return;
    }

    // "My Story" label se exact horizontal stories tray pakrein
    const labels = document.querySelectorAll("div, span, p, button");
    for (const el of labels) {
      if ((el.textContent || "").trim().toLowerCase() !== "my story") continue;
      let box = el.parentElement;
      while (box && box !== document.body) {
        const txt = box.textContent || "";
        const hasSearchOrTabs =
          !!box.querySelector('input[type="search"], input[placeholder*="Search" i]') ||
          (txt.includes("All") && txt.includes("Personal") && txt.includes("Bots"));
        if (hasSearchOrTabs) break;

        const rect = box.getBoundingClientRect();
        const h = Math.max(rect.height, box.scrollHeight);
        if (h >= 64 && h <= 165 && rect.width > 180) {
          box.classList.add("tc-stories-tray");
          return;
        }
        box = box.parentElement;
      }
    }
  }

  function findArchivedRow() {
    const items = document.querySelectorAll("div, button, li");
    for (const el of items) {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt.toLowerCase().startsWith("archived chats")) continue;
      if (txt.length > 75) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 180 && !el.querySelector(".tc-archived-sync")) {
        el.classList.add("tc-archived-sync");
        return el;
      }
    }
    return document.querySelector(".tc-archived-sync");
  }

  function setPullReveal(open) {
    document.body.classList.toggle("tc-stories-open", open);
    const arch = findArchivedRow();
    if (arch) {
      arch.classList.toggle("tc-archive-force-open", open);
    }
  }

  function findChatScroller(target) {
    let node = target;
    while (node && node !== document.body) {
      const st = window.getComputedStyle(node);
      if (
        (st.overflowY === "auto" || st.overflowY === "scroll") &&
        node.scrollHeight >= node.clientHeight
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return (
      document.querySelector(".chat-list, .chats-list, #chat-list, #chatList, .sidebar-body") ||
      document.scrollingElement
    );
  }

  let startY = 0;
  let startX = 0;
  let canPull = false;

  document.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (e.target.closest("#tcCameraModal, #tcProfileBackdrop, .modal, .messages, .chat-messages, .settings-view, .settings-panel")) {
        canPull = false;
        return;
      }
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      const scroller = findChatScroller(e.target);
      canPull = !scroller || scroller.scrollTop <= 4;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      const dx = e.touches[0].clientX - startX;

      // Stories ko left/right swipe karte waqt drawer band na ho
      if (Math.abs(dx) > Math.abs(dy)) return;

      if (canPull && dy > 42) {
        setPullReveal(true);
      } else if (document.body.classList.contains("tc-stories-open") && dy < -28) {
        setPullReveal(false);
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "scroll",
    (e) => {
      if (
        document.body.classList.contains("tc-stories-open") &&
        e.target &&
        typeof e.target.scrollTop === "number" &&
        e.target.scrollTop > 30
      ) {
        setPullReveal(false);
      }
    },
    true
  );

  function initStoriesPullReveal() {
    tagStoriesTray();
    findArchivedRow();
    let _uiTrayTimer = 0;
    const obs = new MutationObserver((muts) => {
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      if (_uiTrayTimer) return;
      _uiTrayTimer = setTimeout(() => {
        _uiTrayTimer = 0;
        tagStoriesTray();
        findArchivedRow();
      }, 180);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initStoriesPullReveal);
  } else {
    initStoriesPullReveal();
  }
  document.addEventListener(
    "click",
    (e) => {
      if (e.target.closest(".bottom-nav, [data-nav], [data-tab]")) {
        setPullReveal(false);
      }
    },
    true
  );
})();

  patchThemeSystem();
  bindChatControls();
  bindAvatarHooks();
  ensurePlusUploadButton();
  setupAvatarLightbox();
  setupUsernameClickToCopy();
  if (window.App) window.App.renderAll();
  hydrateAllAvatars();
})();
;
/* === js/voiceAndProfile.js === */
(() => {
  "use strict";

  let activeChatId = null;
  let lastAuthHeader = null;

  // WAV Recorder state
  let audioStream = null;
  let recCtx = null;
  let sourceNode = null;
  let processorNode = null;
  let pcmBuffers = [];
  let recSampleRate = 16000;
  let isCapturing = false;

  // Player state
  const audioBufferCache = new Map();
  let activePlayback = null;

  const ICONS = {
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  // ===== 1. Active Chat ID & Auth Token Tracking =====
  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    try {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      const match = url.match(/\/api\/chats\/(\d+)(?:\/|$)/i);
      if (match) activeChatId = Number(match[1]);

      if (init && init.headers) {
        if (init.headers instanceof Headers) {
          const auth = init.headers.get("Authorization") || init.headers.get("authorization");
          if (auth) lastAuthHeader = auth;
        } else if (typeof init.headers === "object") {
          const auth = init.headers.Authorization || init.headers.authorization;
          if (auth) lastAuthHeader = auth;
        }
      }
    } catch (_) {}
    return origFetch(input, init);
  };

  function getCurrentChatId() {
    try {
      if (window.Store) {
        if (typeof window.Store.getActiveChat === "function") {
          const c = window.Store.getActiveChat();
          if (c && c.id) return Number(c.id);
        }
        if (window.Store.state && window.Store.state.activeChatId) {
          return Number(window.Store.state.activeChatId);
        }
      }
    } catch (_) {}
    return activeChatId;
  }

  function getAuthHeader() {
    if (lastAuthHeader) return lastAuthHeader;
    const keys = ["token", "auth_token", "access_token", "teleclone_token", "jwt", "tc_token"];
    for (const k of keys) {
      const v = localStorage.getItem(k);
      if (v && v.length > 15) return v.startsWith("Bearer ") ? v : `Bearer ${v}`;
    }
    for (let i = 0; i < localStorage.length; i++) {
      const v = localStorage.getItem(localStorage.key(i)) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) return `Bearer ${v}`;
    }
    return "";
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? "0" : ""}${r}`;
  }

  function showToast(msg) {
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ===== 2. Real 16kHz Mono WAV Recorder (Exposed as window.TCVoice) =====
  function downsampleBuffer(chunks, inRate, outRate) {
    let totalLen = 0;
    for (const c of chunks) totalLen += c.length;
    const merged = new Float32Array(totalLen);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.length;
    }

    if (outRate >= inRate) return merged;
    const ratio = inRate / outRate;
    const newLen = Math.round(merged.length / ratio);
    const result = new Float32Array(newLen);
    let pos = 0;
    for (let i = 0; i < newLen; i++) {
      const nextPos = Math.min(merged.length, Math.round((i + 1) * ratio));
      let sum = 0;
      let count = 0;
      for (let j = pos; j < nextPos; j++) {
        sum += merged[j];
        count++;
      }
      result[i] = count > 0 ? sum / count : 0;
      pos = nextPos;
    }
    return result;
  }

  function encodeWavBlob(samples, rate) {
    // Agar awaaz halka ho to softly normalize karein taake clear sunai de
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    const gain = peak > 0.005 && peak < 0.45 ? Math.min(4.0, 0.85 / peak) : 1.0;

    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeStr = (off, s) => {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let idx = 44;
    for (let i = 0; i < samples.length; i++, idx += 2) {
      let s = Math.max(-1, Math.min(1, samples[i] * gain));
      view.setInt16(idx, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([view], { type: "audio/wav" });
  }

  async function cleanupRecorder() {
    isCapturing = false;
    try { if (processorNode) processorNode.disconnect(); } catch (_) {}
    try { if (sourceNode) sourceNode.disconnect(); } catch (_) {}
    processorNode = null;
    sourceNode = null;

    if (audioStream) {
      audioStream.getTracks().forEach((tr) => tr.stop());
      audioStream = null;
    }
    if (recCtx) {
      try { await recCtx.close(); } catch (_) {}
      recCtx = null;
    }
  }

  window.TCVoice = {
    async start() {
      stopActivePlayback();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Microphone is not supported on this device");
        return false;
      }

      // User gesture ke andar AudioContext pehle bana lein
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      try {
        recCtx = new AudioContextCls();
        if (recCtx.state === "suspended") await recCtx.resume();
      } catch (err) {
        showToast("Could not start audio engine");
        return false;
      }

      try {
        audioStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      } catch (err1) {
        try {
          audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (err2) {
          await cleanupRecorder();
          const code = (err2 && err2.name) || "PermissionError";
          showToast(`Mic error (${code}) — allow microphone permission in Settings > Apps > TeleClone`);
          return false;
        }
      }

      try {
        if (recCtx.state === "suspended") await recCtx.resume();
        recSampleRate = recCtx.sampleRate || 44100;
        sourceNode = recCtx.createMediaStreamSource(audioStream);
        processorNode = recCtx.createScriptProcessor(4096, 1, 1);
        pcmBuffers = [];
        isCapturing = true;

        const silentGain = recCtx.createGain();
        silentGain.gain.value = 0;

        processorNode.onaudioprocess = (ev) => {
          if (!isCapturing) return;
          pcmBuffers.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
        };

        sourceNode.connect(processorNode);
        processorNode.connect(silentGain);
        silentGain.connect(recCtx.destination);
        return true;
      } catch (err) {
        console.error("[TCVoice start]", err);
        await cleanupRecorder();
        showToast("Microphone recording failed");
        return false;
      }
    },

    async cancel() {
      pcmBuffers = [];
      await cleanupRecorder();
    },

   async stopAndUpload(durationStr) {
      const captured = pcmBuffers.slice();
      const inRate = recSampleRate;
      pcmBuffers = [];
      await cleanupRecorder();

      if (!captured.length) {
        showToast("No audio recorded — please check microphone permission");
        return null;
      }

      const targetRate = 16000;
      let samples = downsampleBuffer(captured, inRate, targetRate);
      if (window.TCVoiceChanger && typeof window.TCVoiceChanger.openPreview === "function") {
        const chosen = await window.TCVoiceChanger.openPreview(samples, targetRate, durationStr);
        if (!chosen) return null;
        samples = chosen.samples;
        if (chosen.durationStr) durationStr = chosen.durationStr;
      }
      const wavBlob = encodeWavBlob(samples, targetRate);

      const auth = getAuthHeader();
      const filename = `voice_${Date.now()}.wav`;

      // Foran chat mein voice note show karein (uploading spinner + clock ke sath)
      const activeCid = getCurrentChatId();
      const localUrl = URL.createObjectURL(wavBlob);
      const tempId =
        activeCid && window.TCOptimistic
          ? window.TCOptimistic.pushPending(activeCid, {
              text: "",
              attachment: {
                type: "voice",
                name: filename,
                size: `${Math.max(1, Math.round(wavBlob.size / 1024))} KB`,
                src: localUrl,
                duration: durationStr || "0:01",
                label: "Voice message",
                _uploading: true
              }
            })
          : null;

      const fd = new FormData();
      fd.append("file", wavBlob, filename);

      try {
        const res = await origFetch("/api/upload", {
          method: "POST",
          headers: auth ? { Authorization: auth } : {},
          body: fd
        });
        if (!res.ok) throw new Error(`Upload ${res.status}`);
        const data = await res.json();
        const att = data.attachment || {};
        return {
          type: "voice",
          name: att.name || filename,
          size: att.size || "",
          src: att.src || "",
          duration: durationStr || "0:01",
          label: "Voice message",
          _tempId: tempId
        };
      } catch (err) {
        console.error("[TCVoice upload]", err);
        if (tempId && activeCid && window.TCOptimistic) {
          window.TCOptimistic.markFailed(activeCid, tempId);
        }
        showToast(`Voice upload error: ${err.message}`);
        return null;
      }
    }
  };
  // ===== 3. Universal Voice Bubble Player (Sender & Receiver Dono Ke Liye) =====
  function stopActivePlayback() {
    if (!activePlayback) return;
    const p = activePlayback;
    activePlayback = null;
    if (p.rafId) cancelAnimationFrame(p.rafId);
    if (p.audio) {
      try { p.audio.pause(); } catch (_) {}
    }
    if (p.webSource) {
      try { p.webSource.stop(); } catch (_) {}
    }
    if (p.webCtx) {
      try { p.webCtx.close(); } catch (_) {}
    }
    if (p.btn) p.btn.textContent = "▶";
    if (p.progressEl) p.progressEl.style.width = "0%";
    if (p.durEl && p.origDuration) p.durEl.textContent = p.origDuration;
  }

  async function fetchAudioBytes(src) {
    const absUrl = new URL(src, window.location.origin).href;
    if (audioBufferCache.has(absUrl)) {
      return audioBufferCache.get(absUrl).slice(0);
    }
    const auth = getAuthHeader();
    const res = await origFetch(absUrl, {
      headers: auth ? { Authorization: auth } : {}
    });
    if (!res.ok) throw new Error(`Audio HTTP ${res.status}`);
    const arr = await res.arrayBuffer();
    if (!arr || arr.byteLength < 64) throw new Error("Audio file is empty");
    audioBufferCache.set(absUrl, arr);
    return arr.slice(0);
  }

  const TC_VOICE_PLAY_SVG =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="margin-left:2px"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
  const TC_VOICE_PAUSE_SVG =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/></svg>';
  const TC_VOICE_SPIN_HTML = '<span class="msg-upload-mini-spin"></span>';

  const tcDecodedCache = new Map();
  const tcPeaksCache = new Map();
  let tcVoiceState = null;

  function tcRenderWaveProgress(card, pct) {
    const safePct = Math.max(0, Math.min(100, pct));
    const bars = card.querySelectorAll(".tc-v-bar");
    if (bars.length) {
      const lit = Math.round((safePct / 100) * bars.length);
      for (let i = 0; i < bars.length; i++) {
        bars[i].classList.toggle("is-played", i < lit);
      }
    }
    const prog = card.querySelector(".voice-wave-progress");
    if (prog) prog.style.width = safePct + "%";
  }

  function tcApplyRealPeaks(card, src, decoded) {
    if (!card || !decoded) return;
    const bars = card.querySelectorAll(".tc-v-bar");
    if (!bars.length) return;
    let heights = tcPeaksCache.get(src);
    if (!heights) {
      const data = decoded.getChannelData(0);
      const step = Math.max(1, Math.floor(data.length / bars.length));
      const raw = [];
      let maxP = 0.01;
      for (let i = 0; i < bars.length; i++) {
        let peak = 0;
        const s = i * step;
        const e = Math.min(data.length, s + step);
        const stride = Math.max(1, Math.floor((e - s) / 40));
        for (let j = s; j < e; j += stride) {
          const v = Math.abs(data[j]);
          if (v > peak) peak = v;
        }
        raw.push(peak);
        if (peak > maxP) maxP = peak;
      }
      heights = raw.map((p) => Math.max(18, Math.min(98, Math.round(20 + (p / maxP) * 78))));
      tcPeaksCache.set(src, heights);
    }
    for (let i = 0; i < bars.length && i < heights.length; i++) {
      bars[i].style.height = heights[i] + "%";
    }
  }

  function tcGetCurrentElapsed(st) {
    if (!st) return 0;
    if (st.paused) return st.pauseOffset || 0;
    if (st.audio) return st.audio.currentTime || 0;
    if (st.webCtx) {
      return Math.min(st.totalDur, st.startOffset + (st.webCtx.currentTime - st.startTime) * st.rate);
    }
    return 0;
  }

  function tcTeardownAudioNode(st) {
    if (!st) return;
    if (st.rafId) {
      cancelAnimationFrame(st.rafId);
      st.rafId = null;
    }
    if (st.webSource) {
      try { st.webSource.onended = null; } catch (_) {}
      try { st.webSource.stop(); } catch (_) {}
      try { st.webSource.disconnect(); } catch (_) {}
      st.webSource = null;
    }
    if (st.webCtx) {
      try { st.webCtx.close(); } catch (_) {}
      st.webCtx = null;
    }
    if (st.audio) {
      try { st.audio.pause(); } catch (_) {}
      if (st.blobUrl) {
        try { URL.revokeObjectURL(st.blobUrl); } catch (_) {}
        st.blobUrl = null;
      }
      st.audio = null;
    }
  }

  function tcResetVoiceState(st) {
    if (!st) return;
    tcTeardownAudioNode(st);
    if (st.btn) st.btn.innerHTML = TC_VOICE_PLAY_SVG;
    if (st.card) {
      st.card.classList.remove("is-playing", "is-paused");
      tcRenderWaveProgress(st.card, 0);
    }
    if (st.durEl && st.origDuration) st.durEl.textContent = st.origDuration;
    if (tcVoiceState === st) tcVoiceState = null;
  }

  async function tcStartFromOffset(st, offsetSec) {
    tcTeardownAudioNode(st);
    const seekSec = Math.max(0, Math.min(Math.max(0.01, st.totalDur - 0.05), offsetSec || 0));
    st.paused = false;
    st.pauseOffset = seekSec;
    st.card.classList.add("is-playing", "is-listened");
    st.card.classList.remove("is-paused");
    st.btn.innerHTML = TC_VOICE_PAUSE_SVG;

    const AudioContextCls = window.AudioContext || window.webkitAudioContext;
    if (AudioContextCls && st.decoded) {
      const webCtx = new AudioContextCls();
      if (webCtx.state === "suspended") await webCtx.resume();
      const webSource = webCtx.createBufferSource();
      webSource.buffer = st.decoded;
      webSource.playbackRate.value = st.rate;
      webSource.connect(webCtx.destination);

      st.webCtx = webCtx;
      st.webSource = webSource;
      st.startOffset = seekSec;
      st.startTime = webCtx.currentTime;

      const tick = () => {
        if (tcVoiceState !== st || st.paused) return;
        const elapsed = tcGetCurrentElapsed(st);
        const pct = st.totalDur > 0 ? (elapsed / st.totalDur) * 100 : 0;
        tcRenderWaveProgress(st.card, pct);
        if (st.durEl) st.durEl.textContent = formatTime(elapsed);
        if (elapsed < st.totalDur) {
          st.rafId = requestAnimationFrame(tick);
        }
      };
      st.rafId = requestAnimationFrame(tick);

      webSource.onended = () => {
        if (tcVoiceState === st && !st.paused) {
          tcResetVoiceState(st);
        }
      };

      webSource.start(0, seekSec);
      return;
    }

    // Fallback: HTMLAudioElement
    const blobUrl = URL.createObjectURL(new Blob([st.rawBuf], { type: "audio/wav" }));
    const audio = new Audio(blobUrl);
    audio.muted = false;
    audio.volume = 1.0;
    audio.playbackRate = st.rate;
    st.audio = audio;
    st.blobUrl = blobUrl;

    audio.addEventListener("timeupdate", () => {
      if (tcVoiceState !== st || st.paused) return;
      const d = isFinite(audio.duration) && audio.duration > 0 ? audio.duration : st.totalDur || 1;
      st.totalDur = d;
      tcRenderWaveProgress(st.card, (audio.currentTime / d) * 100);
      if (st.durEl) st.durEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener("ended", () => {
      if (tcVoiceState === st && !st.paused) tcResetVoiceState(st);
    });

    await audio.play();
    if (seekSec > 0 && isFinite(audio.duration) && seekSec < audio.duration) {
      try { audio.currentTime = seekSec; } catch (_) {}
    }
  }

  async function togglePlayVoiceCard(card, btn, seekRatio) {
    const src = (btn.getAttribute("data-voice-src") || card.getAttribute("data-voice-src") || "").trim();
    if (!src) {
      showToast("This is an expired sample voice note - record a new voice message");
      return;
    }

    const isSeek = typeof seekRatio === "number" && isFinite(seekRatio);

    // Same card interaction: Seek, Pause, or Resume
    if (tcVoiceState && tcVoiceState.card === card) {
      const st = tcVoiceState;
      if (isSeek) {
        await tcStartFromOffset(st, seekRatio * (st.totalDur || 1));
        return;
      }
      if (!st.paused) {
        st.pauseOffset = tcGetCurrentElapsed(st);
        st.paused = true;
        tcTeardownAudioNode(st);
        st.btn.innerHTML = TC_VOICE_PLAY_SVG;
        st.card.classList.remove("is-playing");
        st.card.classList.add("is-paused");
        return;
      } else {
        await tcStartFromOffset(st, st.pauseOffset || 0);
        return;
      }
    }

    if (typeof stopActivePlayback === "function") {
      try { stopActivePlayback(); } catch (_) {}
    }
    if (tcVoiceState) tcResetVoiceState(tcVoiceState);

    const durEl = card.querySelector(".voice-duration");
    const origDuration = durEl ? durEl.textContent : "0:01";
    const rate = parseFloat(card.dataset.tcRate || "1") || 1;

    btn.innerHTML = TC_VOICE_SPIN_HTML;

    try {
      const rawBuf = await fetchAudioBytes(src);
      let decoded = tcDecodedCache.get(src) || null;
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;

      if (!decoded && AudioContextCls) {
        try {
          const tmpCtx = new AudioContextCls();
          decoded = await tmpCtx.decodeAudioData(rawBuf.slice(0));
          try { tmpCtx.close(); } catch (_) {}
          tcDecodedCache.set(src, decoded);
        } catch (webErr) {
          console.warn("[Voice WebAudio decode fallback]", webErr);
        }
      }

      if (decoded) tcApplyRealPeaks(card, src, decoded);

      const totalDur = decoded ? decoded.duration || 1 : 1;
      const st = {
        card,
        btn,
        src,
        durEl,
        origDuration,
        rawBuf,
        decoded,
        totalDur,
        rate,
        paused: false,
        pauseOffset: 0,
        startOffset: 0,
        startTime: 0,
        webCtx: null,
        webSource: null,
        audio: null,
        blobUrl: null,
        rafId: null
      };
      tcVoiceState = st;

      const initialOffset = isSeek ? seekRatio * totalDur : 0;
      await tcStartFromOffset(st, initialOffset);
    } catch (err) {
      console.error("[VoicePlay]", err);
      btn.innerHTML = TC_VOICE_PLAY_SVG;
      card.classList.remove("is-playing", "is-paused");
      showToast("Audio play error: " + (err && err.message ? err.message : "Failed"));
    }
  }

  document.addEventListener(
    "click",
    (e) => {
      // 1. Playback speed toggle (1x -> 1.5x -> 2x)
      const speedBtn = e.target.closest(".tc-v-speed");
      if (speedBtn) {
        const card = speedBtn.closest(".msg-voice-card");
        if (!card) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const rates = [1, 1.5, 2];
        const cur = parseFloat(card.dataset.tcRate || "1") || 1;
        const next = rates[(rates.indexOf(cur) + 1) % rates.length];
        card.dataset.tcRate = String(next);
        speedBtn.textContent = next + "x";
        speedBtn.classList.toggle("is-fast", next > 1);

        if (tcVoiceState && tcVoiceState.card === card) {
          if (!tcVoiceState.paused && tcVoiceState.webCtx && tcVoiceState.webSource) {
            const nowElapsed = tcGetCurrentElapsed(tcVoiceState);
            tcVoiceState.startOffset = nowElapsed;
            tcVoiceState.startTime = tcVoiceState.webCtx.currentTime;
            tcVoiceState.rate = next;
            try { tcVoiceState.webSource.playbackRate.value = next; } catch (_) {}
          } else {
            tcVoiceState.rate = next;
            if (tcVoiceState.audio) tcVoiceState.audio.playbackRate = next;
          }
        }
        return;
      }

      // 2. Tap anywhere on waveform to seek
      const wave = e.target.closest(".msg-voice-card .voice-wave");
      if (wave) {
        const card = wave.closest(".msg-voice-card");
        const btn = card && card.querySelector(".voice-play-btn");
        if (!card || !btn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const rect = wave.getBoundingClientRect();
        const ratio = rect.width > 0 ? Math.max(0, Math.min(0.98, (e.clientX - rect.left) / rect.width)) : 0;
        togglePlayVoiceCard(card, btn, ratio);
        return;
      }

      // 3. Play / Pause circular button
      const btn = e.target.closest(".voice-play-btn");
      if (!btn) return;
      const card = btn.closest(".msg-voice-card");
      if (!card) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      togglePlayVoiceCard(card, btn);
    },
    true
  );

  // ===== 4. Chat Header Click -> Pro User Info Profile Sheet =====
  function readHeaderFallback(header) {
    const img = header ? header.querySelector("img") : null;
    const titleEl = header
      ? header.querySelector("h1, h2, h3, .chat-title, .chat-name, .user-name, .peer-name, .name")
      : null;
    return {
      title: (titleEl && titleEl.textContent.trim()) || "User",
      avatar: (img && img.getAttribute("src")) || ""
    };
  }

  document.addEventListener(
    "click",
    (e) => {
      const header = e.target.closest(
        ".chat-header, #chatHeader, .conversation-header, .chat-top-bar"
      );
      if (!header) return;

      const chatId = getCurrentChatId();
      if (!chatId) return;

      const clickedBtn = e.target.closest("button");
      if (clickedBtn) {
        const cls = (clickedBtn.className || "").toLowerCase();
        const aria = (clickedBtn.getAttribute("aria-label") || "").toLowerCase();
        const isAvatarBtn =
          cls.includes("avatar") || cls.includes("profile") || cls.includes("user") || aria.includes("profile");
        if (!isAvatarBtn) return;
      }

      e.preventDefault();
      e.stopPropagation();
      openUserInfoSheet(chatId, readHeaderFallback(header));
    },
    true
  );

  async function openUserInfoSheet(chatId, fallback) {
    const auth = getAuthHeader();
    if (!auth) {
      showToast("Login session not found");
      return;
    }

    renderProfileSheet({ loading: true });

    try {
      const res = await origFetch(`/api/chats/${chatId}/info`, {
        headers: { Authorization: auth }
      });
      if (!res.ok) {
        showToast(`User info error (${res.status})`);
        renderProfileSheet({
          loading: false,
          data: { chat: { title: fallback.title, avatar: fallback.avatar, type: "private" }, user: null }
        });
        return;
      }
      const data = await res.json();
      if (data && data.chat && !data.chat.avatar && fallback.avatar) {
        data.chat.avatar = fallback.avatar;
      }
      renderProfileSheet({ loading: false, data });
    } catch (err) {
      console.error("[UserInfo]", err);
      showToast("Could not load user info");
      renderProfileSheet({
        loading: false,
        data: { chat: { title: fallback.title, avatar: fallback.avatar, type: "private" }, user: null }
      });
    }
  }

  function closeProfileSheet() {
    const el = document.getElementById("tcProfileBackdrop");
    if (el) el.remove();
  }

  function copyValue(val, label) {
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => showToast(`${label} copied`));
    } else {
      const ta = document.createElement("textarea");
      ta.value = val;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label} copied`);
    }
  }

  function renderProfileSheet({ loading, data }) {
    closeProfileSheet();

    const backdrop = document.createElement("div");
    backdrop.id = "tcProfileBackdrop";
    backdrop.className = "tc-profile-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeProfileSheet();
    });

    if (loading) {
      backdrop.innerHTML = `
        <div class="tc-profile-sheet">
          <div class="tc-ps-loading">Loading profile...</div>
        </div>`;
      document.body.appendChild(backdrop);
      return;
    }

    const chat = (data && data.chat) || {};
    const u = (data && data.user) || {};
    const isGroup = ["group", "channel"].includes((chat.type || "").toLowerCase());

    const title = isGroup ? (chat.title || "Group") : (u.name || chat.title || "User");
    const avatar = isGroup ? (chat.avatar || "") : (u.avatar || chat.avatar || "");
    const username = u.username ? (u.username.startsWith("@") ? u.username : `@${u.username}`) : "";
    const phone = u.phone || "";
    const bio = isGroup ? (chat.description || "") : (u.bio || "");
    const subStatus = isGroup
      ? `${chat.member_count || 1} members`
      : (u.is_bot ? "Bot" : (u.last_seen || "TeleClone User"));
    const initial = (title.trim()[0] || "U").toUpperCase();

    const avatarHtml = avatar
      ? `<img src="${avatar}" alt="${title}" class="tc-ps-avatar-img" />`
      : `<div class="tc-ps-avatar-fallback">${initial}</div>`;

    const downloadBtnHtml = avatar
      ? `<a href="${avatar}" download class="tc-ps-dl-btn" title="Download Photo">${ICONS.download}<span>Save Photo</span></a>`
      : "";

    const rows = [];
    if (!isGroup && username) {
      rows.push(`
        <div class="tc-ps-row" data-copy="${username}" data-label="Username">
          <div class="tc-ps-row-text">
            <div class="tc-ps-val">${username}</div>
            <div class="tc-ps-key">Username</div>
          </div>
          <span class="tc-ps-copy">${ICONS.copy}</span>
        </div>`);
    }
    if (!isGroup && phone) {
      rows.push(`
        <div class="tc-ps-row" data-copy="${phone}" data-label="Phone">
          <div class="tc-ps-row-text">
            <div class="tc-ps-val">${phone}</div>
            <div class="tc-ps-key">Mobile</div>
          </div>
          <span class="tc-ps-copy">${ICONS.copy}</span>
        </div>`);
    }
    if (bio) {
      rows.push(`
        <div class="tc-ps-row">
          <div class="tc-ps-row-text">
            <div class="tc-ps-val">${bio}</div>
            <div class="tc-ps-key">${isGroup ? "Description" : "Bio"}</div>
          </div>
        </div>`);
    }
    if (!rows.length) {
      rows.push(`
        <div class="tc-ps-row">
          <div class="tc-ps-row-text">
            <div class="tc-ps-val">No extra info added yet</div>
            <div class="tc-ps-key">Info</div>
          </div>
        </div>`);
    }

    backdrop.innerHTML = `
      <div class="tc-profile-sheet">
        <div class="tc-ps-topbar">
          <span>${isGroup ? "Group Info" : "User Info"}</span>
          <button type="button" class="tc-ps-close">${ICONS.close}</button>
        </div>
        <div class="tc-ps-hero">
          <div class="tc-ps-avatar-wrap">${avatarHtml}</div>
          <h3 class="tc-ps-name">${title}</h3>
          <div class="tc-ps-sub">${subStatus}</div>
          ${downloadBtnHtml}
        </div>
        <div class="tc-ps-card">
          ${rows.join("")}
        </div>
      </div>
    `;

    backdrop.querySelector(".tc-ps-close").addEventListener("click", closeProfileSheet);
    backdrop.querySelectorAll(".tc-ps-row[data-copy]").forEach((row) => {
      row.addEventListener("click", () => {
        copyValue(row.getAttribute("data-copy"), row.getAttribute("data-label"));
      });
    });

    document.body.appendChild(backdrop);
  }
})();
;
/* === js/offlineMode.js === */
(() => {
  "use strict";

  const SHELL_CACHE = "teleclone-shell-v23";
  const MEDIA_CACHE = "teleclone-media-v1";
  const TOKEN_TRACK_KEY = "tc_offline_token_sig";
  const cachedMediaSet = new Set();

  let bannerEl = null;
  let hideTimer = null;
  let isCurrentlyOffline = !navigator.onLine;

  // ===== 1. Register Service Worker & Warm App Shell Cache =====
  function registerOfflineSW() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then(() => {
        if (navigator.onLine) warmShellAssets();
      })
      .catch((err) => console.warn("[OfflineSW]", err));
  }

  async function warmShellAssets() {
    // Service Worker caches versioned JS/CSS automatically on first load (no boot flood)
    if ("caches" in window) caches.delete("teleclone-shell-v1").catch(() => {});
  }

  // Account switch ya logout par purane account ki API cache clear karein
  function syncAccountCachePrivacy() {
    let token = "";
    for (let i = 0; i < localStorage.length; i++) {
      const v = localStorage.getItem(localStorage.key(i)) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        token = v;
        break;
      }
    }
    const sig = token ? token.slice(-16) : "";
    const prev = localStorage.getItem(TOKEN_TRACK_KEY) || "";
    if (prev && prev !== sig) {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_API_CACHE" });
      }
      if ("caches" in window) caches.delete("teleclone-api-v2").catch(() => {});
    }
    localStorage.setItem(TOKEN_TRACK_KEY, sig);
  }

  // ===== 2. Auto-Cache Downloaded / Played Media (Photos, Videos, Voice) =====
  async function saveMediaToOfflineCache(rawUrl) {
    if (!rawUrl || !navigator.onLine || !("caches" in window)) return;
    let url;
    try {
      url = new URL(rawUrl, window.location.origin);
    } catch (_) {
      return;
    }
    if (url.origin !== window.location.origin || !url.pathname.startsWith("/uploads/")) return;
    if (cachedMediaSet.has(url.pathname)) return;
    cachedMediaSet.add(url.pathname);

    try {
      const cache = await caches.open(MEDIA_CACHE);
      const exists = await cache.match(url.pathname);
      if (exists) return;
      const res = await fetch(url.href);
      if (res && res.status === 200) {
        await cache.put(url.pathname, res.clone());
      }
    } catch (_) {
      cachedMediaSet.delete(url.pathname);
    }
  }

  function scanVisibleMedia() {
    if (!navigator.onLine) return;
    document.querySelectorAll('img[src*="/uploads/"]').forEach((img) => {
      saveMediaToOfflineCache(img.getAttribute("src"));
    });
    document.querySelectorAll('[data-voice-src*="/uploads/"]').forEach((el) => {
      saveMediaToOfflineCache(el.getAttribute("data-voice-src"));
    });
  }

  // Video play karne par ya koi photo/video/file download click par full file cache kar lein
  document.addEventListener(
    "play",
    (e) => {
      const target = e.target;
      if (!target || (target.tagName !== "VIDEO" && target.tagName !== "AUDIO")) return;
      const src = target.currentSrc || target.getAttribute("src");
      if (src) saveMediaToOfflineCache(src);
    },
    true
  );

  document.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest('a[href*="/uploads/"]');
      if (link) saveMediaToOfflineCache(link.getAttribute("href"));
    },
    true
  );

  // ===== 3. Telegram-Style Top "Connect to internet" Banner =====
  function ensureBanner() {
    if (bannerEl) return bannerEl;
    bannerEl = document.createElement("div");
    bannerEl.id = "tcOfflineBanner";
    bannerEl.className = "tc-offline-banner";
    bannerEl.innerHTML = `
      <span class="tc-ob-spinner"></span>
      <span class="tc-ob-text">Connect to internet</span>
    `;
    document.body.appendChild(bannerEl);
    return bannerEl;
  }

  function showOfflineBanner() {
    isCurrentlyOffline = true;
    clearTimeout(hideTimer);
    const el = ensureBanner();
    el.classList.remove("is-online");
    el.classList.add("is-visible");
    el.querySelector(".tc-ob-text").textContent = "Connect to internet";
    document.body.classList.add("tc-offline-active");
  }

  function showBackOnlineBanner() {
    const wasOffline = isCurrentlyOffline;
    isCurrentlyOffline = false;
    clearTimeout(hideTimer);

    if (!wasOffline) {
      if (bannerEl) bannerEl.classList.remove("is-visible");
      document.body.classList.remove("tc-offline-active");
      return;
    }

    const el = ensureBanner();
    el.classList.add("is-visible", "is-online");
    el.querySelector(".tc-ob-text").textContent = "Connected";

    hideTimer = setTimeout(() => {
      el.classList.remove("is-visible", "is-online");
      document.body.classList.remove("tc-offline-active");
    }, 1800);

    // Net wapas aane par fresh chats sync karein (bina page reload kiye)
    try {
      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
    } catch (_) {}
  }

  // Real connectivity verify karein (sirf navigator.onLine par bharosa nahi)
  async function checkConnectivity() {
    if (!navigator.onLine) {
      showOfflineBanner();
      return;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res && res.ok) showBackOnlineBanner();
      else showOfflineBanner();
    } catch (_) {
      showOfflineBanner();
    }
  }

  window.addEventListener("offline", showOfflineBanner);
  window.addEventListener("online", () => {
    checkConnectivity();
    warmShellAssets();
  });

  window.addEventListener("DOMContentLoaded", () => {
    registerOfflineSW();
    syncAccountCachePrivacy();

    if (!navigator.onLine) showOfflineBanner();
    else checkConnectivity();

    scanVisibleMedia();
    let _offScanTimer = 0;
    const scheduleScanMedia = () => {
      if (!navigator.onLine || _offScanTimer) return;
      _offScanTimer = setTimeout(() => {
        _offScanTimer = 0;
        if (window._tcIsScrolling) {
          scheduleScanMedia();
          return;
        }
        if (navigator.onLine) scanVisibleMedia();
      }, 450);
    };
    const obs = new MutationObserver(scheduleScanMedia);
    obs.observe(document.body, { childList: true, subtree: true });

    // Har 12 second mein check karein agar offline ho to net wapas aaya ya nahi
    setInterval(() => {
      if (isCurrentlyOffline && navigator.onLine) checkConnectivity();
      syncAccountCachePrivacy();
    }, 12000);
  });
})();
;
/* === js/cameraCapture.js === */
(() => {
  "use strict";

  let activeChatId = null;
  let lastAuthHeader = null;
  let cameraStream = null;
  let facingMode = "environment"; // default: back camera
  let capturedBlob = null;
  let capturedPreviewUrl = null;
  let isSending = false;

  const ICONS = {
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    flip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    retake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>`
  };

  // ===== 1. Active Chat ID & Auth Token Track Karein =====
  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    try {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      const match = url.match(/\/api\/chats\/(\d+)(?:\/|$)/i);
      if (match) activeChatId = Number(match[1]);

      if (init && init.headers) {
        if (init.headers instanceof Headers) {
          const auth = init.headers.get("Authorization") || init.headers.get("authorization");
          if (auth) lastAuthHeader = auth;
        } else if (typeof init.headers === "object") {
          const auth = init.headers.Authorization || init.headers.authorization;
          if (auth) lastAuthHeader = auth;
        }
      }
    } catch (_) {}
    return origFetch(input, init);
  };

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function getAppObj() {
    try {
      if (window.App) return window.App;
      if (typeof App !== "undefined") return App;
    } catch (_) {}
    return null;
  }

  function getCurrentChatId() {
    const st = getStoreObj();
    try {
      if (st) {
        if (typeof st.getActiveChat === "function") {
          const c = st.getActiveChat();
          if (c && c.id) return Number(c.id);
        }
        if (st.state && st.state.activeChatId) return Number(st.state.activeChatId);
      }
    } catch (_) {}
    return activeChatId;
  }

  function getAuthHeader() {
    if (lastAuthHeader) return lastAuthHeader;
    const keys = ["token", "auth_token", "access_token", "teleclone_token", "jwt", "tc_token"];
    for (const k of keys) {
      const v = localStorage.getItem(k);
      if (v && v.length > 15) return v.startsWith("Bearer ") ? v : `Bearer ${v}`;
    }
    for (let i = 0; i < localStorage.length; i++) {
      const v = localStorage.getItem(localStorage.key(i)) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) return `Bearer ${v}`;
    }
    return "";
  }

  function showToast(msg) {
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ===== 2. Hidden Native Camera Input (Fallback / Phone Camera App) =====
  function getNativeCameraInput() {
    let input = document.getElementById("tcNativeCameraInput");
    if (!input) {
      input = document.createElement("input");
      input.id = "tcNativeCameraInput";
      input.type = "file";
      input.accept = "image/*";
      input.setAttribute("capture", "environment");
      input.style.display = "none";
      input.addEventListener("change", async () => {
        const file = input.files && input.files[0];
        input.value = "";
        if (!file) return;
        try {
          const compressed = await compressImageFile(file);
          stopCameraStream();
          openCameraModalUI();
          showPreviewStage(compressed);
        } catch (err) {
          console.error("[NativeCamera]", err);
          showToast("Could not read photo");
        }
      });
      document.body.appendChild(input);
    }
    return input;
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const maxSide = 1600;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxSide || h > maxSide) {
          const scale = maxSide / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : resolve(file)),
          "image/jpeg",
          0.86
        );
      };
      img.onerror = (e) => {
        URL.revokeObjectURL(url);
        reject(e);
      };
      img.src = url;
    });
  }
// ===== 3. "+" Menu (#plus-attach-menu) aur #attach-menu mein Camera Button Inject Karein =====
  function injectCameraOption() {
    // 1. Asli "+" button ka menu (js/uiFixes.js wala #plus-attach-menu)
    const plusMenu = document.getElementById("plus-attach-menu");
    if (plusMenu && !document.getElementById("tcPlusCameraBtn")) {
      const btn = document.createElement("button");
      btn.id = "tcPlusCameraBtn";
      btn.type = "button";
      btn.className = "plus-menu-item tc-attach-camera-item";
      btn.innerHTML = `<span class="tc-cam-menu-ico">${ICONS.camera}</span><span>Camera</span>`;

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        plusMenu.classList.add("hidden");
        const plusBtn = document.getElementById("plus-attach-btn");
        if (plusBtn) plusBtn.classList.remove("open");
        openCameraFlow();
      });

      plusMenu.insertBefore(btn, plusMenu.firstChild);
    }

    // 2. Backup: purana #attach-menu (agar kahin use ho)
    const attachMenu = document.getElementById("attach-menu");
    if (attachMenu && !document.getElementById("tcAttachCameraBtn")) {
      const btn2 = document.createElement("button");
      btn2.id = "tcAttachCameraBtn";
      btn2.type = "button";
      btn2.className = "attach-item tc-attach-camera-item";
      btn2.innerHTML = `<span class="tc-cam-menu-ico">${ICONS.camera}</span><span>Camera</span>`;

      btn2.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        attachMenu.classList.add("hidden");
        openCameraFlow();
      });

      attachMenu.insertBefore(btn2, attachMenu.firstChild);
    }
  }

  // ===== 4. Fullscreen Live Camera Modal + Preview + Send =====
  function openCameraFlow() {
    if (!getCurrentChatId()) {
      showToast("Please open a chat first");
      return;
    }
    facingMode = "environment";
    openCameraModalUI();
    startCameraStream();
  }

  function openCameraModalUI() {
    let modal = document.getElementById("tcCameraModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "tcCameraModal";
    modal.className = "tc-cam-modal";
    modal.innerHTML = `
      <div class="tc-cam-top">
        <button type="button" class="tc-cam-icon-btn" id="tcCamCloseBtn" title="Close">${ICONS.close}</button>
        <button type="button" class="tc-cam-pill-btn" id="tcCamNativeBtn">Phone Camera</button>
        <button type="button" class="tc-cam-icon-btn" id="tcCamFlipBtn" title="Switch Camera">${ICONS.flip}</button>
      </div>

      <div class="tc-cam-stage">
        <video id="tcCamVideo" autoplay playsinline muted></video>
        <img id="tcCamPreview" class="hidden" alt="Preview" />
        <div id="tcCamFallback" class="tc-cam-fallback hidden">
          <div class="tc-cam-fb-icon">${ICONS.camera}</div>
          <p id="tcCamFallbackText">In-app camera permission is not granted. Capture a photo using your phone camera:</p>
          <button type="button" class="tc-cam-fb-btn" id="tcCamFallbackBtn">Open Phone Camera</button>
        </div>
      </div>

      <div class="tc-cam-controls" id="tcCamShootBar">
        <button type="button" class="tc-cam-shutter" id="tcCamShutterBtn" aria-label="Take Photo"></button>
      </div>

      <div class="tc-cam-preview-bar hidden" id="tcCamPreviewBar">
        <button type="button" class="tc-cam-icon-btn" id="tcCamRetakeBtn" title="Retake">${ICONS.retake}</button>
        <input type="text" id="tcCamCaptionInput" class="tc-cam-caption" placeholder="Add a caption..." autocomplete="off" />
        <button type="button" class="tc-cam-send-btn" id="tcCamSendBtn" title="Send Photo">${ICONS.send}</button>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector("#tcCamCloseBtn").addEventListener("click", closeCameraModal);
    modal.querySelector("#tcCamNativeBtn").addEventListener("click", () => {
      getNativeCameraInput().click();
    });
    modal.querySelector("#tcCamFallbackBtn").addEventListener("click", () => {
      getNativeCameraInput().click();
    });
    modal.querySelector("#tcCamFlipBtn").addEventListener("click", () => {
      facingMode = facingMode === "environment" ? "user" : "environment";
      startCameraStream();
    });
    modal.querySelector("#tcCamShutterBtn").addEventListener("click", captureFromVideo);
    modal.querySelector("#tcCamRetakeBtn").addEventListener("click", () => {
      clearCapturedPhoto();
      showLiveStage();
      startCameraStream();
    });
    modal.querySelector("#tcCamSendBtn").addEventListener("click", sendCapturedPhoto);
    modal.querySelector("#tcCamCaptionInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendCapturedPhoto();
      }
    });

    return modal;
  }

  function showLiveStage() {
    const modal = document.getElementById("tcCameraModal");
    if (!modal) return;
    modal.querySelector("#tcCamVideo").classList.remove("hidden");
    modal.querySelector("#tcCamPreview").classList.add("hidden");
    modal.querySelector("#tcCamFallback").classList.add("hidden");
    modal.querySelector("#tcCamShootBar").classList.remove("hidden");
    modal.querySelector("#tcCamPreviewBar").classList.add("hidden");
    modal.querySelector("#tcCamFlipBtn").style.visibility = "visible";
  }

  function showPreviewStage(blob) {
    const modal = document.getElementById("tcCameraModal");
    if (!modal) return;
    clearCapturedPhoto();
    capturedBlob = blob;
    capturedPreviewUrl = URL.createObjectURL(blob);

    const img = modal.querySelector("#tcCamPreview");
    img.src = capturedPreviewUrl;
    img.classList.remove("hidden");

    modal.querySelector("#tcCamVideo").classList.add("hidden");
    modal.querySelector("#tcCamFallback").classList.add("hidden");
    modal.querySelector("#tcCamShootBar").classList.add("hidden");
    modal.querySelector("#tcCamPreviewBar").classList.remove("hidden");
    modal.querySelector("#tcCamFlipBtn").style.visibility = "hidden";
    modal.querySelector("#tcCamCaptionInput").value = "";
  }

  function showCameraFallback(reason) {
    const modal = document.getElementById("tcCameraModal");
    if (!modal) return;
    modal.querySelector("#tcCamVideo").classList.add("hidden");
    modal.querySelector("#tcCamPreview").classList.add("hidden");
    modal.querySelector("#tcCamShootBar").classList.add("hidden");
    modal.querySelector("#tcCamPreviewBar").classList.add("hidden");
    modal.querySelector("#tcCamFallback").classList.remove("hidden");
    if (reason) modal.querySelector("#tcCamFallbackText").textContent = reason;
  }

  async function startCameraStream() {
    stopCameraStream();
    showLiveStage();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCameraFallback("Direct viewfinder is not available. Open Phone Camera below:");
      return;
    }

    const modal = document.getElementById("tcCameraModal");
    if (!modal) return;
    const video = modal.querySelector("#tcCamVideo");

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 960 }
        },
        audio: false
      });
    } catch (err1) {
      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      } catch (err2) {
        console.warn("[CameraStream]", err2);
        showCameraFallback("Direct camera is blocked — tap Phone Camera below to take a photo:");
        return;
      }
    }

    video.srcObject = cameraStream;
    video.style.transform = facingMode === "user" ? "scaleX(-1)" : "none";
    try {
      await video.play();
    } catch (_) {}
  }

  function stopCameraStream() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      cameraStream = null;
    }
    const video = document.getElementById("tcCamVideo");
    if (video) video.srcObject = null;
  }

  function clearCapturedPhoto() {
    capturedBlob = null;
    if (capturedPreviewUrl) {
      URL.revokeObjectURL(capturedPreviewUrl);
      capturedPreviewUrl = null;
    }
  }

  function closeCameraModal() {
    stopCameraStream();
    clearCapturedPhoto();
    isSending = false;
    const modal = document.getElementById("tcCameraModal");
    if (modal) modal.remove();
  }

  function captureFromVideo() {
    const video = document.getElementById("tcCamVideo");
    if (!video || !video.videoWidth || !video.videoHeight) {
      showToast("Camera is getting ready...");
      return;
    }

    const maxSide = 1600;
    let w = video.videoWidth;
    let h = video.videoHeight;
    if (w > maxSide || h > maxSide) {
      const scale = maxSide / Math.max(w, h);
      w = Math.round(w * scale);
      h = Math.round(h * scale);
    }

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    if (facingMode === "user") {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, w, h);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          showToast("Failed to capture photo");
          return;
        }
        stopCameraStream();
        showPreviewStage(blob);
      },
      "image/jpeg",
      0.86
    );
  }

  async function sendCapturedPhoto() {
    if (isSending || !capturedBlob) return;
    const chatId = getCurrentChatId();
    if (!chatId) {
      showToast("No active chat found");
      return;
    }

    isSending = true;
    const sendBtn = document.getElementById("tcCamSendBtn");
    const captionInput = document.getElementById("tcCamCaptionInput");
    const caption = captionInput ? captionInput.value.trim() : "";

    if (sendBtn) sendBtn.disabled = true;
    showToast("Uploading photo...");

    try {
      const auth = getAuthHeader();
      const filename = `camera_${Date.now()}.jpg`;
      const fd = new FormData();
      fd.append("file", capturedBlob, filename);

      const upRes = await origFetch("/api/upload", {
        method: "POST",
        headers: auth ? { Authorization: auth } : {},
        body: fd
      });

      if (!upRes.ok) throw new Error(`Upload ${upRes.status}`);
      const upData = await upRes.json();
      const att = upData.attachment || {
        type: "photo",
        name: filename,
        src: upData.src || upData.url || "",
        label: "Photo"
      };
      att.type = "photo";
      att.label = "Photo";

      const st = getStoreObj();
      if (st && typeof st.addMessage === "function") {
        st.addMessage(chatId, {
          sender: "me",
          text: caption,
          attachment: att
        });
        const app = getAppObj();
        if (app && typeof app.renderAll === "function") app.renderAll();
      } else {
        const msgRes = await origFetch(`/api/chats/${chatId}/messages`, {
          method: "POST",
          headers: {
            ...(auth ? { Authorization: auth } : {}),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ text: caption, attachment: att })
        });
        if (!msgRes.ok) throw new Error(`Send ${msgRes.status}`);
      }

      closeCameraModal();
      showToast("Photo sent");
    } catch (err) {
      console.error("[CameraSend]", err);
      isSending = false;
      if (sendBtn) sendBtn.disabled = false;
      showToast(`Photo send error: ${err.message}`);
    }
  }
// ===== Init =====
  function initCameraPlugin() {
    injectCameraOption();
    let _camObsTimer = 0;
    const obs = new MutationObserver((muts) => {
      if (window._tcIsScrolling) return;
      const mc = document.getElementById("messages-container");
      if (mc && muts.every((m) => mc.contains(m.target))) return;
      if (_camObsTimer) return;
      _camObsTimer = setTimeout(() => {
        _camObsTimer = 0;
        injectCameraOption();
      }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    document.addEventListener(
      "click",
      (e) => {
        if (e.target.closest("#plus-attach-btn, #attach-btn")) {
          setTimeout(injectCameraOption, 20);
          setTimeout(injectCameraOption, 120);
        }
      },
      true
    );
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initCameraPlugin);
  } else {
    initCameraPlugin();
  }
})();
;
/* === js/chatEnhancements.js === */
(() => {
  "use strict";

  const ZW_MARK = "\u200B";
  const ZW_ZERO = "\u200C";
  const ZW_ONE = "\u200D";

  const ICONS = {
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    forward: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    msg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
  };

  let cachedMe = null;
  let selectMode = false;
  let selectChatId = null;
  const selectedMsgIds = new Set();

  function showToast(msg) {
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function getAuthHeader() {
    const keys = ["token", "auth_token", "access_token", "teleclone_token", "jwt", "tc_token"];
    for (const k of keys) {
      const v = localStorage.getItem(k);
      if (v && v.length > 15) return v.startsWith("Bearer ") ? v : `Bearer ${v}`;
    }
    for (let i = 0; i < localStorage.length; i++) {
      const v = localStorage.getItem(localStorage.key(i)) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) return `Bearer ${v}`;
    }
    return "";
  }

  async function apiJson(url, opts = {}) {
    const auth = getAuthHeader();
    const headers = { ...(opts.headers || {}) };
    if (auth) headers.Authorization = auth;
    if (opts.body && typeof opts.body === "object") {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body && typeof opts.body === "object" ? JSON.stringify(opts.body) : opts.body
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Error ${res.status}`);
    return data;
  }

  async function getCurrentUserInfo() {
    if (cachedMe && cachedMe.name) return cachedMe;
    const st = getStoreObj();
    if (st && typeof st.getState === "function") {
      const s = st.getState();
      const u = s.user || s.currentUser || s.profile;
      if (u && (u.name || u.fullName || u.username)) {
        cachedMe = {
          id: u.id || u.userId || null,
          name: u.name || u.fullName || u.username || "User",
          username: (u.username || "").replace(/^@/, "")
        };
      }
    }
    if (!cachedMe || !cachedMe.id) {
      for (const ep of ["/api/auth/me", "/api/me"]) {
        try {
          const res = await apiJson(ep);
          const u = res.user || res;
          if (u && (u.name || u.username || u.id)) {
            cachedMe = {
              id: u.id || u.user_id || null,
              name: u.name || u.full_name || u.username || "User",
              username: (u.username || "").replace(/^@/, "")
            };
            break;
          }
        } catch (_) {}
      }
    }
    return cachedMe || { id: null, name: "User", username: "" };
  }

  // ===== 1. Invisible Forward Metadata Encoder / Parser =====
  function encodeForwardMeta(meta) {
    try {
      const clean = {};
      if (meta.n) clean.n = String(meta.n).slice(0, 60);
      if (meta.u) clean.u = String(meta.u).replace(/^@/, "").slice(0, 40);
      if (meta.i) clean.i = Number(meta.i) || String(meta.i);
      const bytes = new TextEncoder().encode(JSON.stringify(clean));
      let bits = "";
      for (let b = 0; b < bytes.length; b++) {
        const bin = bytes[b].toString(2).padStart(8, "0");
        for (let k = 0; k < 8; k++) {
          bits += bin[k] === "1" ? ZW_ONE : ZW_ZERO;
        }
      }
      return ZW_MARK + bits + ZW_MARK;
    } catch (_) {
      return "";
    }
  }

  function decodeForwardMeta(bitsStr) {
    if (!bitsStr || bitsStr.length % 8 !== 0) return null;
    try {
      const bytes = new Uint8Array(bitsStr.length / 8);
      for (let i = 0; i < bytes.length; i++) {
        let val = 0;
        for (let b = 0; b < 8; b++) {
          val = (val << 1) | (bitsStr[i * 8 + b] === ZW_ONE ? 1 : 0);
        }
        bytes[i] = val;
      }
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      return null;
    }
  }

  function parseForwarded(rawText) {
    if (!rawText || typeof rawText !== "string") return null;
    const match = rawText.match(
      /^↪️(?:\u200B([\u200C\u200D]+)\u200B)?\s*Forwarded from\s+([^\n:]+):?(?:\r?\n([\s\S]*))?$/
    );
    if (!match) return null;

    const meta = match[1] ? decodeForwardMeta(match[1]) : null;
    const name = ((meta && meta.n) || match[2] || "User").trim();
    const username = ((meta && meta.u) || "").replace(/^@/, "").trim();
    const userId = (meta && meta.i) || "";
    const body = (match[3] || "").trim();

    return { name, username, userId, body };
  }

  function buildForwardedText(senderMeta, bodyText) {
    const safeName = (senderMeta.name || "User").trim();
    const encoded = encodeForwardMeta({
      n: safeName,
      u: senderMeta.username || "",
      i: senderMeta.userId || ""
    });
    const header = `↪️${encoded} Forwarded from ${safeName}`;
    const cleanBody = (bodyText || "").trim();
    return cleanBody ? `${header}\n${cleanBody}` : header;
  }

  function renderForwardHeader(fwdInfo) {
    if (!fwdInfo || !fwdInfo.name) return "";
    return `
      <div class="msg-forward-header"
           data-fwd-name="${escapeHtml(fwdInfo.name)}"
           data-fwd-username="${escapeHtml(fwdInfo.username || "")}"
           data-fwd-uid="${escapeHtml(String(fwdInfo.userId || ""))}">
        <span class="msg-fwd-label">Forwarded from</span>
        <span class="msg-fwd-author">${escapeHtml(fwdInfo.name)}</span>
      </div>
    `;
  }

  // ===== 2. Reply Click -> Jump & Highlight =====
  function jumpToRepliedMessage(replyBox) {
    const container =
      replyBox.closest("#messages-container, .messages-container, .messages, .chat-messages") || document;
    const replyId = (replyBox.getAttribute("data-reply-id") || "").trim();
    const replyText = (replyBox.getAttribute("data-reply-text") || "").trim();
    const currentRow = replyBox.closest(".msg-row");

    let targetRow = null;
    if (replyId) {
      const allRows = container.querySelectorAll(".msg-row[data-msg-id]");
      for (const row of allRows) {
        if (String(row.getAttribute("data-msg-id")) === replyId) {
          targetRow = row;
          break;
        }
      }
    }

    if (!targetRow && replyText) {
      const cleanNeedle = replyText.replace(/^📎\s*/, "").trim().toLowerCase();
      const rows = Array.from(container.querySelectorAll(".msg-row"));
      const limitIdx = currentRow ? rows.indexOf(currentRow) : rows.length;
      for (let i = limitIdx - 1; i >= 0; i--) {
        const row = rows[i];
        const msgText = (row.querySelector(".msg-text")?.textContent || "").trim().toLowerCase();
        const fileName = (row.querySelector(".msg-file-name")?.textContent || "").trim().toLowerCase();
        const hasPhoto = !!row.querySelector(".msg-media-img") && cleanNeedle.includes("photo");
        const hasVideo = !!row.querySelector(".msg-video-wrap") && cleanNeedle.includes("video");
        const hasVoice = !!row.querySelector(".msg-voice-card") && cleanNeedle.includes("voice");

        if (
          (msgText && (msgText === cleanNeedle || msgText.includes(cleanNeedle))) ||
          (fileName && fileName.includes(cleanNeedle)) ||
          hasPhoto ||
          hasVideo ||
          hasVoice
        ) {
          targetRow = row;
          break;
        }
      }
    }

    if (!targetRow) {
      showToast("Original message not found in this chat");
      return;
    }

    targetRow.scrollIntoView({ behavior: "smooth", block: "center" });
    targetRow.classList.remove("tc-reply-flash");
    void targetRow.offsetWidth;
    targetRow.classList.add("tc-reply-flash");
    clearTimeout(targetRow._flashTid);
    targetRow._flashTid = setTimeout(() => {
      targetRow.classList.remove("tc-reply-flash");
    }, 2000);
  }

  // ===== 3. Media Download & Fullscreen Lightbox =====
  async function downloadMediaFile(src, fallbackName) {
    if (!src) return;
    const absUrl = new URL(src, window.location.origin);
    const baseName = fallbackName || decodeURIComponent(absUrl.pathname.split("/").pop() || "media");

    if ("caches" in window && absUrl.pathname.startsWith("/uploads/")) {
      caches
        .open("teleclone-media-v1")
        .then((c) => fetch(absUrl.href).then((r) => (r.ok ? c.put(absUrl.pathname, r) : null)))
        .catch(() => {});
    }

    let downloadUrl = absUrl.href;
    if (absUrl.origin === window.location.origin && absUrl.pathname.startsWith("/uploads/")) {
      const uploadedName = absUrl.pathname.split("/").pop();
      downloadUrl = `/api/media/download/${encodeURIComponent(uploadedName)}`;
    }

    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = baseName;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 1200);
    showToast("Downloading...");
  }

  function closeMediaViewer() {
    const el = document.getElementById("tcMediaViewer");
    if (!el) return;
    const vid = el.querySelector("video");
    if (vid) {
      try { vid.pause(); } catch (_) {}
      vid.src = "";
    }
    el.remove();
  }

  function openMediaViewer(type, src, name) {
    // Pause any active video before closing old viewer
    const prevVid = document.getElementById("tcMvVideo");
    if (prevVid) {
      try { prevVid.pause(); prevVid.removeAttribute("src"); prevVid.load(); } catch (_) {}
    }
    closeMediaViewer();
    if (!src) return;

    // Pause any playing inline audio/video in chat
    document.querySelectorAll("audio, video").forEach((m) => {
      try { if (!m.paused) m.pause(); } catch (_) {}
    });

    const isVideo =
      type === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv)(\?.*)?$/i.test(String(src)) ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv)$/i.test(String(name || ""));

    const viewer = document.createElement("div");
    viewer.id = "tcMediaViewer";
    viewer.className = "tc-media-viewer";

    const safeSrc = escapeHtml(src);
    const safeName = escapeHtml(name || (isVideo ? "Video" : "Photo"));

    const bodyHtml = isVideo
      ? `
        <div class="tc-mv-video-shell">
          <video id="tcMvVideo" class="tc-mv-video" src="${safeSrc}" controls playsinline webkit-playsinline preload="auto" controlsList="nodownload"></video>
          <div class="tc-mv-loader" id="tcMvLoader"><div class="tc-mv-spin"></div></div>
          <button type="button" class="tc-mv-bigplay hidden" id="tcMvBigPlay" aria-label="Play video">&#9654;</button>
          <div class="tc-mv-vid-err hidden" id="tcMvVidErr">
            <div>Video could not play in this player.</div>
            <div class="tc-mv-err-btns">
              <button type="button" class="tc-mv-btn" id="tcMvRetryBtn">Retry</button>
              <button type="button" class="tc-mv-btn tc-mv-dl" id="tcMvErrDlBtn">Download</button>
            </div>
          </div>
        </div>
        <div class="tc-mv-vid-bar" id="tcMvVidBar">
          <button type="button" class="tc-mv-pill" id="tcMvBack10">-10s</button>
          <button type="button" class="tc-mv-pill" id="tcMvFwd10">+10s</button>
          <button type="button" class="tc-mv-pill" id="tcMvSpeed">1x</button>
          <button type="button" class="tc-mv-pill" id="tcMvMute">Sound</button>
        </div>
      `
      : `<img id="tcMvImg" class="tc-mv-img" src="${safeSrc}" alt="${safeName}" />`;

    viewer.innerHTML = `
      <div class="tc-mv-topbar">
        <div class="tc-mv-title">${safeName}</div>
        <div class="tc-mv-actions">
          <button type="button" class="tc-mv-btn tc-mv-dl" id="tcMvDownloadBtn" title="Download">
            ${ICONS.download}<span>Download</span>
          </button>
          <button type="button" class="tc-mv-btn tc-mv-close" id="tcMvCloseBtn" title="Close">
            ${ICONS.close}
          </button>
        </div>
      </div>
      <div class="tc-mv-stage" id="tcMvStage">${bodyHtml}</div>
    `;

    const safeClose = () => {
      const v = viewer.querySelector("#tcMvVideo");
      if (v) {
        try { v.pause(); v.removeAttribute("src"); v.load(); } catch (_) {}
      }
      document.removeEventListener("keydown", onEsc);
      closeMediaViewer();
    };
    const onEsc = (ev) => {
      if (ev.key === "Escape") safeClose();
    };
    document.addEventListener("keydown", onEsc);

    viewer.querySelector("#tcMvCloseBtn").addEventListener("click", safeClose);
    viewer.querySelector("#tcMvDownloadBtn").addEventListener("click", () => {
      downloadMediaFile(src, name);
    });
    viewer.querySelector("#tcMvStage").addEventListener("click", (e) => {
      if (e.target.id === "tcMvStage") safeClose();
    });

    const imgEl = viewer.querySelector("#tcMvImg");
    if (imgEl) {
      imgEl.addEventListener("click", (e) => {
        e.stopPropagation();
        imgEl.classList.toggle("zoomed");
      });
    }

    document.body.appendChild(viewer);

    const vidEl = viewer.querySelector("#tcMvVideo");
    if (vidEl) {
      const loader = viewer.querySelector("#tcMvLoader");
      const bigPlay = viewer.querySelector("#tcMvBigPlay");
      const errBox = viewer.querySelector("#tcMvVidErr");
      const speedBtn = viewer.querySelector("#tcMvSpeed");
      const muteBtn = viewer.querySelector("#tcMvMute");
      const speeds = [1, 1.25, 1.5, 2];
      let sIdx = 0;

      const hideLoader = () => loader && loader.classList.add("hidden");
      const showLoader = () => loader && loader.classList.remove("hidden");

      vidEl.addEventListener("canplay", hideLoader);
      vidEl.addEventListener("loadeddata", hideLoader);
      vidEl.addEventListener("playing", () => {
        hideLoader();
        if (bigPlay) bigPlay.classList.add("hidden");
        if (errBox) errBox.classList.add("hidden");
      });
      vidEl.addEventListener("waiting", showLoader);
      vidEl.addEventListener("pause", () => {
        hideLoader();
        if (bigPlay && !vidEl.ended) bigPlay.classList.remove("hidden");
      });
      vidEl.addEventListener("ended", () => {
        if (bigPlay) bigPlay.classList.remove("hidden");
      });
      vidEl.addEventListener("error", () => {
        hideLoader();
        if (bigPlay) bigPlay.classList.add("hidden");
        if (errBox) errBox.classList.remove("hidden");
      });

      const tryPlay = () => {
        if (errBox) errBox.classList.add("hidden");
        const p = vidEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            hideLoader();
            if (bigPlay) bigPlay.classList.remove("hidden");
          });
        }
      };

      if (bigPlay) {
        bigPlay.addEventListener("click", (ev) => {
          ev.stopPropagation();
          bigPlay.classList.add("hidden");
          tryPlay();
        });
      }

      const retryBtn = viewer.querySelector("#tcMvRetryBtn");
      if (retryBtn) {
        retryBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          showLoader();
          if (errBox) errBox.classList.add("hidden");
          const sep = src.includes("?") ? "&" : "?";
          vidEl.src = src + sep + "r=" + Date.now();
          vidEl.load();
          tryPlay();
        });
      }
      const errDlBtn = viewer.querySelector("#tcMvErrDlBtn");
      if (errDlBtn) {
        errDlBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          downloadMediaFile(src, name);
        });
      }

      viewer.querySelector("#tcMvBack10").addEventListener("click", (ev) => {
        ev.stopPropagation();
        vidEl.currentTime = Math.max(0, (vidEl.currentTime || 0) - 10);
      });
      viewer.querySelector("#tcMvFwd10").addEventListener("click", (ev) => {
        ev.stopPropagation();
        const dur = isFinite(vidEl.duration) ? vidEl.duration : (vidEl.currentTime || 0) + 10;
        vidEl.currentTime = Math.min(dur, (vidEl.currentTime || 0) + 10);
      });
      speedBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        sIdx = (sIdx + 1) % speeds.length;
        vidEl.playbackRate = speeds[sIdx];
        speedBtn.textContent = speeds[sIdx] + "x";
      });
      muteBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        vidEl.muted = !vidEl.muted;
        muteBtn.textContent = vidEl.muted ? "Muted" : "Sound";
      });

      // Start playback immediately inside tap gesture
      tryPlay();
    }
  }

  // ===== 4. Multi-Select Mode inside Chat =====
  function getActiveChatSafe() {
    const st = getStoreObj();
    if (!st) return null;
    if (typeof st.getActiveChat === "function") return st.getActiveChat();
    if (typeof st.getState === "function") {
      const s = st.getState();
      return (s.chats || []).find((c) => String(c.id) === String(s.activeChatId)) || null;
    }
    return null;
  }

  function ensureSelectBar() {
    let bar = document.getElementById("tcSelectBar");
    if (bar) return bar;

    bar = document.createElement("div");
    bar.id = "tcSelectBar";
    bar.className = "tc-select-bar hidden";
    bar.innerHTML = `
      <button type="button" class="tc-sb-btn tc-sb-cancel" id="tcSbCancel" title="Cancel">${ICONS.close}</button>
      <div class="tc-sb-count" id="tcSbCount">0 selected</div>
      <div class="tc-sb-actions">
        <button type="button" class="tc-sb-btn tc-sb-del" id="tcSbDelete" title="Delete Selected">
          ${ICONS.trash}<span>Delete</span>
        </button>
        <button type="button" class="tc-sb-btn tc-sb-fwd" id="tcSbForward" title="Forward Selected">
          ${ICONS.forward}<span>Forward</span>
        </button>
      </div>
    `;

    bar.querySelector("#tcSbCancel").addEventListener("click", exitSelectMode);

    bar.querySelector("#tcSbForward").addEventListener("click", () => {
      const chat = getActiveChatSafe();
      if (!chat || !selectedMsgIds.size) return;
      const orderedMsgs = (chat.messages || []).filter((m) => selectedMsgIds.has(String(m.id)));
      if (!orderedMsgs.length) return;
      openForwardModal(orderedMsgs, chat, () => exitSelectMode());
    });

    bar.querySelector("#tcSbDelete").addEventListener("click", () => {
      const st = getStoreObj();
      const chat = getActiveChatSafe();
      if (!st || !chat || !selectedMsgIds.size) return;
      const ids = Array.from(selectedMsgIds);
      ids.forEach((id) => {
        try { st.deleteMessage(chat.id, id); } catch (_) {}
      });
      exitSelectMode();
      if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function") {
        window.ChatUI.renderActiveChat(true);
      }
      showToast(ids.length === 1 ? "Message deleted" : `${ids.length} messages deleted`);
    });

    document.body.appendChild(bar);
    return bar;
  }

  function syncSelectionVisuals() {
    const bar = document.getElementById("tcSelectBar");
    if (!selectMode) {
      document.body.classList.remove("tc-select-mode");
      if (bar) bar.classList.add("hidden");
      document.querySelectorAll(".msg-row.tc-msg-selected").forEach((r) => {
        r.classList.remove("tc-msg-selected");
      });
      document.querySelectorAll(".tc-msg-chk").forEach((c) => c.remove());
      return;
    }

    const activeChat = getActiveChatSafe();
    if (!activeChat || String(activeChat.id) !== String(selectChatId)) {
      exitSelectMode();
      return;
    }

    document.body.classList.add("tc-select-mode");
    const sb = ensureSelectBar();
    sb.classList.remove("hidden");

    const countEl = sb.querySelector("#tcSbCount");
    const fwdBtn = sb.querySelector("#tcSbForward");
    const delBtn = sb.querySelector("#tcSbDelete");
    if (countEl) countEl.textContent = `${selectedMsgIds.size} selected`;
    if (fwdBtn) fwdBtn.disabled = selectedMsgIds.size === 0;
    if (delBtn) delBtn.disabled = selectedMsgIds.size === 0;

    document.querySelectorAll("#messages-container .msg-row[data-msg-id]").forEach((row) => {
      const mid = String(row.getAttribute("data-msg-id"));
      const isSel = selectedMsgIds.has(mid);
      row.classList.toggle("tc-msg-selected", isSel);

      let chk = row.querySelector(":scope > .tc-msg-chk");
      if (!chk) {
        chk = document.createElement("div");
        chk.className = "tc-msg-chk";
        row.insertBefore(chk, row.firstChild);
      }
      chk.innerHTML = isSel ? ICONS.check : "";
    });
  }

  function enterSelectMode(initialMsgId) {
    const chat = getActiveChatSafe();
    if (!chat) return;
    selectMode = true;
    selectChatId = String(chat.id);
    selectedMsgIds.clear();
    if (initialMsgId !== undefined && initialMsgId !== null) {
      selectedMsgIds.add(String(initialMsgId));
    }
    syncSelectionVisuals();
  }

  function toggleMsgSelection(msgId) {
    if (!selectMode) return;
    const key = String(msgId);
    if (selectedMsgIds.has(key)) selectedMsgIds.delete(key);
    else selectedMsgIds.add(key);

    if (selectedMsgIds.size === 0) {
      exitSelectMode();
      return;
    }
    syncSelectionVisuals();
  }

  function exitSelectMode() {
    selectMode = false;
    selectChatId = null;
    selectedMsgIds.clear();
    syncSelectionVisuals();
  }

  // ===== 5. Resolve Original Sender Metadata Before Forwarding =====
  async function resolveSenderMetaForMessage(msg, sourceChat, chatInfoCache) {
    // 1. Agar yeh message pehle se forwarded hai to asli original sender barkarar rakhein
    const existingFwd = parseForwarded(msg.text);
    if (existingFwd && existingFwd.name) {
      return {
        name: existingFwd.name,
        username: existingFwd.username || "",
        userId: existingFwd.userId || ""
      };
    }

    // 2. Agar yeh message mera apna bheja hua hai to mera asli naam + username + id lagayein
    if (msg.sender === "me") {
      const me = await getCurrentUserInfo();
      return {
        name: me.name || "User",
        username: me.username || "",
        userId: me.id || ""
      };
    }

    // 3. Doosre user ka message (DM / Group / Channel)
    let name = msg.senderName || (sourceChat && sourceChat.name) || "User";
    let username = (msg.senderUsername || "").replace(/^@/, "");
    let userId = msg.senderId || msg.sender_id || msg.userId || msg.user_id || "";

    if (sourceChat && sourceChat.type === "personal") {
      if (!username && sourceChat.username) username = String(sourceChat.username).replace(/^@/, "");
      if (!userId) userId = sourceChat.peerUserId || sourceChat.otherUserId || sourceChat.targetUserId || "";

      // Agar username ya userId abhi bhi empty ho to /api/chats/{id}/info se 1 baar fetch karein
      if ((!username || !userId) && sourceChat.id) {
        const key = String(sourceChat.id);
        if (!chatInfoCache.has(key)) {
          try {
            const info = await apiJson(`/api/chats/${sourceChat.id}/info`);
            chatInfoCache.set(key, info);
          } catch (_) {
            chatInfoCache.set(key, null);
          }
        }
        const info = chatInfoCache.get(key);
        if (info) {
          const u = info.user || info.peer || info;
          if (!name && u.name) name = u.name;
          if (!username && u.username) username = String(u.username).replace(/^@/, "");
          if (!userId && (u.userId || u.user_id || u.peerUserId)) {
            userId = u.userId || u.user_id || u.peerUserId;
          }
        }
      }
    }

    return { name, username, userId };
  }

  // ===== 6. Multi-Message & Multi-Chat Forward Sheet =====
  function closeForwardModal() {
    const el = document.getElementById("tcForwardBackdrop");
    if (el) el.remove();
  }

  function openForwardModal(msgOrList, sourceChat, onComplete) {
    closeForwardModal();
    const msgs = Array.isArray(msgOrList) ? msgOrList : [msgOrList];
    if (!msgs.length) return;

    const st = getStoreObj();
    if (!st || typeof st.getState !== "function") {
      showToast("Failed to load chats");
      return;
    }

    const allChats = (st.getState().chats || []).slice();
    if (!allChats.length) {
      showToast("No chats available to forward to");
      return;
    }

    allChats.sort((a, b) => {
      if (a.type === "saved" && b.type !== "saved") return -1;
      if (b.type === "saved" && a.type !== "saved") return 1;
      return 0;
    });

    const selectedChatIds = new Set();

    const backdrop = document.createElement("div");
    backdrop.id = "tcForwardBackdrop";
    backdrop.className = "tc-fwd-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeForwardModal();
    });

    let previewLabel = `${msgs.length} messages selected`;
    if (msgs.length === 1) {
      const first = msgs[0];
      const parsed = parseForwarded(first.text);
      const body = parsed ? parsed.body : (first.text || "");
      previewLabel =
        body.trim() ||
        (first.attachment ? `📎 ${first.attachment.label || first.attachment.name || "Media"}` : "Message");
    }

    backdrop.innerHTML = `
      <div class="tc-fwd-sheet">
        <div class="tc-fwd-header">
          <div>
            <div class="tc-fwd-title">Forward ${msgs.length > 1 ? `(${msgs.length} items)` : "to..."}</div>
            <div class="tc-fwd-preview">${escapeHtml(previewLabel.slice(0, 65))}</div>
          </div>
          <button type="button" class="tc-fwd-close" id="tcFwdClose">${ICONS.close}</button>
        </div>
        <div class="tc-fwd-search-wrap">
          <span class="tc-fwd-search-ico">${ICONS.search}</span>
          <input type="text" id="tcFwdSearch" class="tc-fwd-search" placeholder="Search chats, users, groups..." autocomplete="off" />
        </div>
        <div class="tc-fwd-list" id="tcFwdList"></div>
        <div class="tc-fwd-footer">
          <button type="button" id="tcFwdSendBtn" class="tc-fwd-send-btn" disabled>
            ${ICONS.send}<span>Select a chat</span>
          </button>
        </div>
      </div>
    `;

    const listEl = backdrop.querySelector("#tcFwdList");
    const searchEl = backdrop.querySelector("#tcFwdSearch");
    const sendBtn = backdrop.querySelector("#tcFwdSendBtn");

    function updateSendBtn() {
      const count = selectedChatIds.size;
      sendBtn.disabled = count === 0;
      sendBtn.innerHTML =
        count > 0
          ? `${ICONS.send}<span>Forward ${msgs.length > 1 ? `${msgs.length} items ` : ""}to ${count} chat${count > 1 ? "s" : ""}</span>`
          : `${ICONS.send}<span>Select a chat</span>`;
    }

    function renderChatList(filterText) {
      const q = (filterText || "").trim().toLowerCase();
      const filtered = allChats.filter((c) => {
        if (!q) return true;
        const n = (c.name || "").toLowerCase();
        const u = (c.username || "").toLowerCase();
        return n.includes(q) || u.includes(q);
      });

      if (!filtered.length) {
        listEl.innerHTML = `<div class="tc-fwd-empty">No chats found</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((c) => {
          const idStr = String(c.id);
          const isSel = selectedChatIds.has(idStr);
          const avatarHtml = c.avatarUrl
            ? `<img src="${escapeHtml(c.avatarUrl)}" alt="" class="tc-fwd-av-img" />`
            : `<div class="tc-fwd-av-fallback">${escapeHtml((c.name || "C").trim()[0].toUpperCase())}</div>`;
          const sub =
            c.type === "saved"
              ? "Saved Messages"
              : c.username
              ? c.username.startsWith("@") ? c.username : `@${c.username}`
              : c.type || "Chat";

          return `
            <div class="tc-fwd-row ${isSel ? "selected" : ""}" data-fwd-id="${escapeHtml(idStr)}">
              <div class="tc-fwd-av">${avatarHtml}</div>
              <div class="tc-fwd-info">
                <div class="tc-fwd-name">${escapeHtml(c.name || "Chat")}</div>
                <div class="tc-fwd-sub">${escapeHtml(sub)}</div>
              </div>
              <div class="tc-fwd-check">${isSel ? ICONS.check : ""}</div>
            </div>
          `;
        })
        .join("");
    }

    listEl.addEventListener("click", (e) => {
      const row = e.target.closest(".tc-fwd-row");
      if (!row) return;
      const cid = row.getAttribute("data-fwd-id");
      if (selectedChatIds.has(cid)) selectedChatIds.delete(cid);
      else selectedChatIds.add(cid);
      renderChatList(searchEl.value);
      updateSendBtn();
    });

    searchEl.addEventListener("input", () => renderChatList(searchEl.value));
    backdrop.querySelector("#tcFwdClose").addEventListener("click", closeForwardModal);

    sendBtn.addEventListener("click", async () => {
      if (!selectedChatIds.size) return;
      sendBtn.disabled = true;
      sendBtn.innerHTML = `<span>Forwarding...</span>`;

      const chatInfoCache = new Map();
      const prepared = [];

      for (const m of msgs) {
        const senderMeta = await resolveSenderMetaForMessage(m, sourceChat, chatInfoCache);
        const existingParsed = parseForwarded(m.text);
        const cleanBody = existingParsed ? existingParsed.body : (m.text || "");
        prepared.push({
          text: buildForwardedText(senderMeta, cleanBody),
          attachment: m.attachment ? { ...m.attachment } : null
        });
      }

      const targets = Array.from(selectedChatIds)
        .map((id) => allChats.find((c) => String(c.id) === id))
        .filter(Boolean);

      for (const targetChat of targets) {
        for (let i = 0; i < prepared.length; i++) {
          st.addMessage(targetChat.id, {
            sender: "me",
            text: prepared[i].text,
            attachment: prepared[i].attachment
          });
          if (i < prepared.length - 1) {
            await new Promise((r) => setTimeout(r, 110));
          }
        }
      }

      if (window.App && typeof window.App.renderAll === "function") {
        window.App.renderAll();
      }
      closeForwardModal();
      if (typeof onComplete === "function") onComplete();
      showToast(
        targets.length === 1
          ? `Forwarded ${prepared.length > 1 ? `${prepared.length} items` : "message"}`
          : `Forwarded to ${targets.length} chats`
      );
    });

    renderChatList("");
    updateSendBtn();
    document.body.appendChild(backdrop);
  }

  // ===== 7. Clickable Forwarded Sender Profile Sheet + Direct Message =====
  function closeFwdProfileSheet() {
    const el = document.getElementById("tcFwdProfileBackdrop");
    if (el) el.remove();
  }

  async function openDirectChatWithProfile(profile) {
    const st = getStoreObj();
    const chats = (st && typeof st.getState === "function" && st.getState().chats) || [];

    // 1. Agar apni profile hai to Saved Messages open karein
    const me = await getCurrentUserInfo();
    if (
      (profile.userId && me.id && String(profile.userId) === String(me.id)) ||
      (profile.username && me.username && profile.username.toLowerCase() === me.username.toLowerCase())
    ) {
      const saved = chats.find((c) => c.type === "saved");
      if (saved && window.App && typeof window.App.openChat === "function") {
        closeFwdProfileSheet();
        window.App.openChat(String(saved.id));
        return;
      }
    }

    // 2. Agar is user ke sath pehle se personal chat maujood hai to seedha open karein
    if (profile.existingChatId && window.App && typeof window.App.openChat === "function") {
      closeFwdProfileSheet();
      window.App.openChat(String(profile.existingChatId));
      return;
    }

    // 3. Naya DM chat start karein (/api/chats/direct)
    if (!profile.userId) {
      showToast("User account not found");
      return;
    }

    try {
      const res = await apiJson("/api/chats/direct", {
        method: "POST",
        body: { targetUserId: Number(profile.userId) }
      });

      const newChat = res.chat || res;
      const newChatId = newChat && newChat.id ? String(newChat.id) : null;
      if (!newChatId) throw new Error("Could not create chat");

      // Store mein ensure karein taake openChat() turant load kar le
      if (st && typeof st.getState === "function") {
        const list = st.getState().chats || [];
        if (!list.some((c) => String(c.id) === newChatId)) {
          list.unshift({
            ...newChat,
            id: newChatId,
            name: newChat.name || profile.name || "Chat",
            username: newChat.username || profile.username || "",
            avatarUrl: newChat.avatarUrl || profile.avatarUrl || "",
            type: newChat.type || "personal",
            messages: newChat.messages || []
          });
        }
      }

      closeFwdProfileSheet();
      if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      if (window.App && typeof window.App.openChat === "function") {
        window.App.openChat(newChatId);
      }
    } catch (err) {
      showToast(err.message || "Could not start conversation");
    }
  }

  async function resolveForwardedUserProfile({ name, username, userId }) {
    const cleanName = (name || "").trim();
    const cleanUname = (username || "").replace(/^@/, "").trim();
    const st = getStoreObj();
    const chats = (st && typeof st.getState === "function" && st.getState().chats) || [];

    const result = {
      userId: userId ? Number(userId) || userId : null,
      name: cleanName || "User",
      username: cleanUname,
      bio: "",
      phone: "",
      avatarUrl: "",
      statusText: "",
      existingChatId: null
    };

    // 1. Local existing chats mein check karein
    const existing = chats.find((c) => {
      if (c.type !== "personal") return false;
      if (result.userId && String(c.peerUserId || c.otherUserId || "") === String(result.userId)) return true;
      if (cleanUname && c.username && c.username.replace(/^@/, "").toLowerCase() === cleanUname.toLowerCase()) return true;
      if (cleanName && c.name && c.name.trim().toLowerCase() === cleanName.toLowerCase()) return true;
      return false;
    });

    if (existing) {
      result.existingChatId = String(existing.id);
      result.name = existing.name || result.name;
      result.username = (existing.username || result.username || "").replace(/^@/, "");
      result.avatarUrl = existing.avatarUrl || "";
      result.bio = existing.bio || "";
      result.userId = result.userId || existing.peerUserId || existing.otherUserId || null;

      try {
        const info = await apiJson(`/api/chats/${existing.id}/info`);
        const u = info.user || info.peer || info;
        result.name = u.name || result.name;
        result.username = (u.username || result.username || "").replace(/^@/, "");
        result.bio = u.bio || u.about || result.bio;
        result.phone = u.phone || result.phone;
        result.avatarUrl = u.avatarUrl || u.avatar_url || u.avatar || result.avatarUrl;
        result.statusText = u.online ? "online" : (u.lastSeen || u.status || "");
        if (!result.userId) result.userId = u.userId || u.user_id || u.peerUserId || null;
      } catch (_) {}
    }

    // 2. Global user search (/api/search) se exact userId, avatar, bio uthayein
    const query = cleanUname || cleanName;
    if (query && (!result.userId || !result.avatarUrl || !result.bio)) {
      try {
        const data = await apiJson(`/api/search?q=${encodeURIComponent(query)}`);
        const candidates = [
          ...(Array.isArray(data.users) ? data.users : []),
          ...(Array.isArray(data.results) ? data.results : []),
          ...(Array.isArray(data) ? data : [])
        ];

        const match =
          candidates.find((u) => result.userId && String(u.id || u.userId) === String(result.userId)) ||
          candidates.find(
            (u) => cleanUname && u.username && String(u.username).replace(/^@/, "").toLowerCase() === cleanUname.toLowerCase()
          ) ||
          candidates.find(
            (u) => cleanName && (u.name || u.fullName) && String(u.name || u.fullName).trim().toLowerCase() === cleanName.toLowerCase()
          ) ||
          candidates[0];

        if (match) {
          result.userId = result.userId || match.id || match.userId || match.user_id || null;
          result.name = match.name || match.fullName || match.full_name || result.name;
          result.username = (match.username || result.username || "").replace(/^@/, "");
          result.bio = match.bio || match.about || result.bio;
          result.phone = match.phone || result.phone;
          result.avatarUrl = match.avatarUrl || match.avatar_url || match.avatar || result.avatarUrl;
          result.statusText = match.online ? "online" : (match.lastSeen || result.statusText);
        }
      } catch (_) {}
    }

    return result;
  }

  async function openForwardedSenderProfile({ name, username, userId }) {
    closeFwdProfileSheet();

    const backdrop = document.createElement("div");
    backdrop.id = "tcFwdProfileBackdrop";
    backdrop.className = "tc-fp-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeFwdProfileSheet();
    });

    backdrop.innerHTML = `
      <div class="tc-fp-sheet">
        <button type="button" class="tc-fp-close" id="tcFpClose">${ICONS.close}</button>
        <div class="tc-fp-body" id="tcFpBody">
          <div class="tc-fp-loading">Loading profile...</div>
        </div>
      </div>
    `;
    backdrop.querySelector("#tcFpClose").addEventListener("click", closeFwdProfileSheet);
    document.body.appendChild(backdrop);

    const profile = await resolveForwardedUserProfile({ name, username, userId });
    const bodyEl = backdrop.querySelector("#tcFpBody");
    if (!bodyEl) return;

    const me = await getCurrentUserInfo();
    const isSelf =
      (profile.userId && me.id && String(profile.userId) === String(me.id)) ||
      (profile.username && me.username && profile.username.toLowerCase() === me.username.toLowerCase());

    const avatarHtml = profile.avatarUrl
      ? `<img src="${escapeHtml(profile.avatarUrl)}" alt="" class="tc-fp-av-img" />`
      : `<div class="tc-fp-av-fallback">${escapeHtml((profile.name || "U").trim()[0].toUpperCase())}</div>`;

    const canMessage = Boolean(profile.existingChatId || profile.userId || isSelf);
    const msgBtnLabel = isSelf ? "Saved Messages" : "Send Message";

    bodyEl.innerHTML = `
      <div class="tc-fp-hero">
        <div class="tc-fp-avatar">${avatarHtml}</div>
        <div class="tc-fp-name">${escapeHtml(profile.name)}</div>
        ${profile.statusText ? `<div class="tc-fp-status">${escapeHtml(profile.statusText)}</div>` : ""}
      </div>

      <div class="tc-fp-info-card">
        ${
          profile.username
            ? `<div class="tc-fp-row" id="tcFpCopyUser">
                <div>
                  <div class="tc-fp-val">@${escapeHtml(profile.username)}</div>
                  <div class="tc-fp-lbl">Username (tap to copy)</div>
                </div>
                <span class="tc-fp-copy-ico">${ICONS.copy}</span>
              </div>`
            : ""
        }
        ${
          profile.phone
            ? `<div class="tc-fp-row">
                <div>
                  <div class="tc-fp-val">${escapeHtml(profile.phone)}</div>
                  <div class="tc-fp-lbl">Mobile</div>
                </div>
              </div>`
            : ""
        }
        <div class="tc-fp-row">
          <div>
            <div class="tc-fp-val">${escapeHtml(profile.bio || "No bio yet")}</div>
            <div class="tc-fp-lbl">Bio</div>
          </div>
        </div>
      </div>

      <button type="button" class="tc-fp-msg-btn" id="tcFpMsgBtn" ${canMessage ? "" : "disabled"}>
        ${ICONS.msg}<span>${canMessage ? msgBtnLabel : "User Not Found"}</span>
      </button>
    `;

    const copyRow = bodyEl.querySelector("#tcFpCopyUser");
    if (copyRow && profile.username) {
      copyRow.addEventListener("click", () => {
        navigator.clipboard?.writeText(`@${profile.username}`).catch(() => {});
        showToast(`@${profile.username} copied`);
      });
    }

    const msgBtn = bodyEl.querySelector("#tcFpMsgBtn");
    if (msgBtn && canMessage) {
      msgBtn.addEventListener("click", () => openDirectChatWithProfile(profile));
    }

    // Profile avatar tap -> fullscreen viewer
    const avImg = bodyEl.querySelector(".tc-fp-av-img");
    if (avImg && profile.avatarUrl) {
      avImg.addEventListener("click", () => openMediaViewer("photo", profile.avatarUrl, profile.name));
    }
  }

  // ===== Global Click Listeners (Capture Phase) =====
  document.addEventListener(
    "click",
    (e) => {
      // A. Selection Mode Active -> Kisi bhi message par tap karne se tick toggle ho
      if (selectMode) {
        if (e.target.closest("#tcSelectBar, #tcForwardBackdrop")) return;
        const msgRow = e.target.closest("#messages-container .msg-row[data-msg-id]");
        if (msgRow) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          toggleMsgSelection(msgRow.getAttribute("data-msg-id"));
          return;
        }
        if (e.target.closest(".chat-item, #back-to-chats-btn, .back-btn, .bottom-nav")) {
          exitSelectMode();
        }
        return;
      }

      // B. "Forwarded from Name" Click -> Open Original Sender Profile + Message Button
      const fwdHeader = e.target.closest(".msg-forward-header");
      if (fwdHeader) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openForwardedSenderProfile({
          name: fwdHeader.getAttribute("data-fwd-name") || "",
          username: fwdHeader.getAttribute("data-fwd-username") || "",
          userId: fwdHeader.getAttribute("data-fwd-uid") || ""
        });
        return;
      }

      // C. Reply Quote Click -> Jump & Highlight
      const replyBox = e.target.closest(".msg-reply-box");
      if (replyBox) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        jumpToRepliedMessage(replyBox);
        return;
      }

      // D. Chat Photo / Video Click -> Protected Viewer (if timed) OR Normal Viewer
      // v94: skip download controls so video lightbox never opens on download tap
      if (e.target.closest(".tc-vid-dl-btn, .tc-vid-more-btn, .tc-album-more-btn, #tc-header-dl-btn, #tc-dl-sheet-backdrop")) return;
      const mediaWrap = e.target.closest(".msg-media-wrap");
      if (mediaWrap) {
        if (mediaWrap.classList.contains("is-uploading")) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (mediaWrap.getAttribute("data-protected") === "1" && window.TCProtectedMedia) {
          const msgRow = mediaWrap.closest("[data-msg-id]");
          const msgId = mediaWrap.getAttribute("data-msg-id") || (msgRow ? msgRow.getAttribute("data-msg-id") : "");
          const st = getStoreObj();
          const chatId = mediaWrap.getAttribute("data-chat-id") || (st && st.getState ? st.getState().activeChatId : "");
          window.TCProtectedMedia.open({
            chatId,
            msgId,
            mediaType: mediaWrap.getAttribute("data-media-type") || "photo",
            src: mediaWrap.getAttribute("data-media-src") || "",
            ttlSeconds: Number(mediaWrap.getAttribute("data-ttl-sec") || 0),
            expiresAt: Number(mediaWrap.getAttribute("data-expires-at") || 0),
            sender: mediaWrap.getAttribute("data-sender") || "them"
          });
          return;
        }
        openMediaViewer(
          mediaWrap.getAttribute("data-media-type") || "photo",
          mediaWrap.getAttribute("data-media-src") || "",
          mediaWrap.getAttribute("data-media-name") || ""
        );
        return;
      }

      // E. Document / File Download Button
      const dlBtn = e.target.closest(".msg-file-dl-btn");
      if (dlBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        downloadMediaFile(
          dlBtn.getAttribute("data-dl-src") || "",
          dlBtn.getAttribute("data-dl-name") || "file"
        );
      }
    },
    true
  );

  // Re-render hone par selection checkboxes barkarar rakhein
  window.addEventListener("DOMContentLoaded", () => {
    const mc = document.getElementById("messages-container");
    if (mc) {
      const obs = new MutationObserver(() => {
        if (selectMode) syncSelectionVisuals();
      });
      obs.observe(mc, { childList: true });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMediaViewer();
      closeForwardModal();
      closeFwdProfileSheet();
      if (selectMode) exitSelectMode();
    }
  });

  window.TCChatEnhancements = {
    parseForwarded,
    renderForwardHeader,
    openForwardModal,
    openMediaViewer,
    downloadMediaFile,
    enterSelectMode,
    exitSelectMode
  };
})();
;
/* === js/proSettings.js === */
(() => {
  "use strict";

  const MAX_ACCOUNTS = 3;
  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const PREFS_KEY = "tc_user_prefs_v1";
  const PASSCODE_KEY = "tc_passcode_hash_v1";
  const WALLPAPER_IMG_KEY = "tc_custom_wallpaper_img";

  const DEFAULT_PREFS = {
    theme: "oled",
    bubbleColor: "theme",
    wallpaper: "default",
    fontSize: 15,
    animations: true,
    enterToSend: true,
    phonePrivacy: "everybody",
    lastSeen: "everybody",
    profilePhotoPrivacy: "everybody",
    forwardLinkPrivacy: "everybody",
    notifSound: true,
    notifVibrate: true,
    notifTone: "chime",
    notifPreview: true,
    notifBadges: true,
    autoDownloadPhotos: true,
    autoDownloadVideos: false,
    autoDownloadVoice: true,
    powerSaving: false,
    hiddenFolders: []
  };

  const WALLPAPERS = [
    { id: "default", label: "Default", css: "none" },
    { id: "midnight", label: "Midnight", css: "radial-gradient(circle at 20% 20%, #1e1b4b 0%, #0b0c12 65%, #05060a 100%)" },
    { id: "ocean", label: "Deep Ocean", css: "linear-gradient(160deg, #0b192c 0%, #0d2b45 50%, #09131f 100%)" },
    { id: "forest", label: "Forest", css: "linear-gradient(160deg, #0b1f17 0%, #133827 52%, #07120d 100%)" },
    { id: "nebula", label: "Purple Glow", css: "linear-gradient(155deg, #24103a 0%, #14122b 52%, #090912 100%)" },
    { id: "sunset", label: "Warm Dusk", css: "linear-gradient(160deg, #2c1522 0%, #1d1527 52%, #0e0c14 100%)" }
  ];

  const ICONS = {
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.4" y2="16.4"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="3.6"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2c-3.8 0-7.5 1.9-7.5 4.7V20h15v-1.3c0-2.8-3.7-4.7-7.5-4.7z"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v3l4.2-3H20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM7 10h10v1.8H7V10zm0 3.5h7v1.8H7v-1.8z"/></svg>`,
    key: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.65 10A6 6 0 1 0 7 18a5.96 5.96 0 0 0 5.65-4H16v3h2v-3h2v-4h-7.35zM7 14a2 2 0 1 1 2-2 2 2 0 0 1-2 2z"/></svg>`,
    bell: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10v4h4l5 5V5L7 10H3zm13.5 2A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`,
    pie: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 2v9h9a9 9 0 1 1-9-9zm2 0a9 9 0 0 1 9 9h-9V2z"/></svg>`,
    folder: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
  };

  let currentUser = null;
  let activeSubPage = null; // null | "account" | "chat" | "privacy" | "notifications" | "storage" | "folders" | "power"
  let searchMode = false;
  let searchQuery = "";
  let isRenderingSettings = false;
  let audioCtx = null;

  // ===== Helpers =====
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function detectJwtKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k;
      }
    }
    return localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt";
  }

  function getActiveToken() {
    const key = detectJwtKey();
    return localStorage.getItem(key) || "";
  }

  function setActiveToken(token) {
    const key = detectJwtKey();
    if (token) localStorage.setItem(key, token);
    else localStorage.removeItem(key);
  }

  async function apiReq(url, opts = {}) {
    const token = opts.token !== undefined ? opts.token : getActiveToken();
    const headers = { ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const isFD = opts.body instanceof FormData;
    if (opts.body && !isFD && typeof opts.body === "object") {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body && !isFD && typeof opts.body === "object" ? JSON.stringify(opts.body) : opts.body
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Request failed (${res.status})`);
    return data;
  }

  function getPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return { ...DEFAULT_PREFS, ...raw };
    } catch (_) {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(patch) {
    const next = { ...getPrefs(), ...patch };
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    applyPreferences(next);
    return next;
  }

  // ===== 1. Multi-Account Storage (Max 3 Accounts) =====
  function getSavedAccounts() {
    try {
      const arr = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      return Array.isArray(arr) ? arr.slice(0, MAX_ACCOUNTS) : [];
    } catch (_) {
      return [];
    }
  }

  function setSavedAccounts(list) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list.slice(0, MAX_ACCOUNTS)));
  }

  function upsertSavedAccount(userObj, token) {
    if (!userObj || !token) return getSavedAccounts();
    const list = getSavedAccounts();
    const uid = String(userObj.id || userObj.user_id || "");
    const phone = String(userObj.phone || "");
    const entry = {
      id: uid,
      name: userObj.name || userObj.fullName || userObj.username || "User",
      username: String(userObj.username || "").replace(/^@/, ""),
      phone,
      bio: userObj.bio || "",
      avatarUrl: userObj.avatarUrl || userObj.avatar_url || "",
      color: userObj.avatarColor || userObj.avatar_color || userObj.color || "linear-gradient(135deg,#f59e0b,#ea580c)",
      token
    };

    const idx = list.findIndex(
      (a) => (uid && String(a.id) === uid) || (phone && a.phone === phone) || a.token === token
    );
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...entry };
    } else if (list.length < MAX_ACCOUNTS) {
      list.push(entry);
    } else {
      throw new Error(`Maximum of ${MAX_ACCOUNTS} accounts allowed`);
    }
    setSavedAccounts(list);
    return list;
  }

  async function clearApiOfflineCache() {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_API_CACHE" });
      }
      if ("caches" in window) {
        await caches.delete("teleclone-api-v1");
      }
    } catch (_) {}
  }

  async function switchToAccount(account) {
    if (!account || !account.token) return;
    if (window._tcSwitchingAccount) return;
    window._tcSwitchingAccount = true;
    document.body.classList.add("tc-acc-switching");

    try {
      toast(`Switching to ${account.name}...`);
      await clearApiOfflineCache();
      setActiveToken(account.token);
      currentUser = account;
      activeSubPage = null;
      searchMode = false;

      const ok =
        typeof window.LiveBridgeHotSwitch === "function"
          ? await window.LiveBridgeHotSwitch(account.token)
          : false;

      if (!ok) {
        window.location.reload();
        return;
      }

      // Close side drawer if open
      const navDrawer = document.getElementById("nav-drawer");
      const drawerOv = document.getElementById("drawer-overlay");
      if (navDrawer) navDrawer.classList.remove("open");
      if (drawerOv) drawerOv.classList.add("hidden");

      // Switch smoothly to Chats tab so new account chats show immediately
      const chatsTabBtn = document.querySelector('.bottom-nav-item[data-btab="chats"]');
      if (chatsTabBtn) chatsTabBtn.click();

      syncCurrentAccountProfile().catch(() => {});
      toast(`Switched to ${account.name}`);
    } finally {
      window._tcSwitchingAccount = false;
      requestAnimationFrame(() => {
        setTimeout(() => document.body.classList.remove("tc-acc-switching"), 80);
      });
    }
  }

  async function removeOrLogoutAccount(targetId, isActive) {
    const list = getSavedAccounts();
    const remaining = list.filter((a) => String(a.id) !== String(targetId));
    setSavedAccounts(remaining);

    if (!isActive) {
      toast("Account removed");
      renderSettingsView();
      return;
    }

    await clearApiOfflineCache();
    if (remaining.length > 0) {
      await switchToAccount(remaining[0]);
    } else {
      setActiveToken("");
      toast("Logged out");
      setTimeout(() => window.location.reload(), 160);
    }
  }

  async function syncCurrentAccountProfile() {
    const token = getActiveToken();
    if (!token) return null;

    // Pehle saved list se instant fallback uthayein (offline support)
    const saved = getSavedAccounts().find((a) => a.token === token);
    if (saved && !currentUser) currentUser = saved;

    if (navigator.onLine) {
      try {
        const res = await apiReq("/api/auth/me", { token });
        const u = res.user || res;
        if (u && (u.id || u.username || u.name)) {
          currentUser = {
            id: String(u.id || u.user_id || ""),
            name: u.name || u.username || "User",
            username: String(u.username || "").replace(/^@/, ""),
            phone: u.phone || "",
            bio: u.bio || "",
            avatarUrl: u.avatarUrl || u.avatar_url || "",
            color: u.avatarColor || u.avatar_color || "linear-gradient(135deg,#6366f1,#3b82f6)",
            token
          };
          upsertSavedAccount(currentUser, token);
          try {
  const priv = await apiReq("/api/auth/privacy", { token });
  if (priv && priv.phonePrivacy) {
    savePrefs({ phonePrivacy: priv.phonePrivacy });
  }
} catch (_) {}
        }
      } catch (_) {}
    }
    return currentUser;
  }

  // ===== 2. Apply Live Preferences (Themes, Wallpapers, Font Size, Folders, Power Save) =====
  function applyPreferences(prefsInput) {
    const p = prefsInput || getPrefs();
    const root = document.documentElement;
    const body = document.body;

    // Theme
    body.classList.remove("tc-theme-oled", "tc-theme-dark", "tc-theme-blue", "tc-theme-light");
    body.classList.add(`tc-theme-${p.theme || "oled"}`);
    root.setAttribute("data-theme", p.theme === "light" ? "light" : "dark");
    root.style.setProperty("--tc-msg-font-size", `${Number(p.fontSize) || 15}px`);

    // Outgoing Media & Voice Bubble Theme Colors (v91)
    const themePalettes = {
      oled: { bg: "linear-gradient(155deg, #5a9c3b 0%, #4b8630 58%, #3d7026 100%)", solid: "#4b8630", accent: "#7bc65b" },
      dark: { bg: "linear-gradient(155deg, #7462e8 0%, #6150d4 58%, #5040ba 100%)", solid: "#6150d4", accent: "#8c7dff" },
      blue: { bg: "linear-gradient(155deg, #3288d6 0%, #2674bd 58%, #1e62a3 100%)", solid: "#2674bd", accent: "#3ea6ff" },
      light: { bg: "linear-gradient(155deg, #3b82f6 0%, #2563eb 58%, #1d4ed8 100%)", solid: "#2563eb", accent: "#2563eb" }
    };
    const customPalettes = {
      green: { bg: "linear-gradient(155deg, #5a9c3b 0%, #4b8630 58%, #3d7026 100%)", solid: "#4b8630", accent: "#7bc65b" },
      amber: { bg: "linear-gradient(155deg, #c98642 0%, #b87231 58%, #a66228 100%)", solid: "#b87231", accent: "#e09b52" },
      blue: { bg: "linear-gradient(155deg, #3288d6 0%, #2674bd 58%, #1e62a3 100%)", solid: "#2674bd", accent: "#3ea6ff" },
      purple: { bg: "linear-gradient(155deg, #7b66eb 0%, #6651d6 58%, #5340ba 100%)", solid: "#6651d6", accent: "#9583ff" },
      teal: { bg: "linear-gradient(155deg, #25968a 0%, #1d7f74 58%, #16685f 100%)", solid: "#1d7f74", accent: "#3cc4b5" },
      rose: { bg: "linear-gradient(155deg, #c95272 0%, #b0415f 58%, #96334e 100%)", solid: "#b0415f", accent: "#eb7392" },
      slate: { bg: "linear-gradient(155deg, #3b4252 0%, #2e3440 58%, #252a34 100%)", solid: "#2e3440", accent: "#8fa3bf" }
    };
    const basePal = themePalettes[p.theme || "oled"] || themePalettes.oled;
    const activePal = (p.bubbleColor && p.bubbleColor !== "theme" && customPalettes[p.bubbleColor]) || basePal;
    root.style.setProperty("--tc-out-bubble-bg", activePal.bg);
    root.style.setProperty("--tc-out-bubble-solid", activePal.solid);
    root.style.setProperty("--tc-theme-accent", activePal.accent);

    // Wallpaper
    const customImg = localStorage.getItem(WALLPAPER_IMG_KEY) || "";
    if (p.wallpaper === "custom" && customImg) {
      root.style.setProperty("--tc-chat-wallpaper", `url("${customImg}") center/cover no-repeat`);
      body.classList.add("tc-has-wallpaper");
    } else {
      const wp = WALLPAPERS.find((w) => w.id === p.wallpaper);
      if (wp && wp.css !== "none") {
        root.style.setProperty("--tc-chat-wallpaper", wp.css);
        body.classList.add("tc-has-wallpaper");
      } else {
        root.style.setProperty("--tc-chat-wallpaper", "none");
        body.classList.remove("tc-has-wallpaper");
      }
    }

    // Power Saving & Animations
    body.classList.toggle("tc-power-save", Boolean(p.powerSaving || !p.animations));
    body.classList.toggle("tc-hide-badges", !p.notifBadges);

    // Chat Folders visibility
    const hidden = new Set(Array.isArray(p.hiddenFolders) ? p.hiddenFolders : []);
    document.querySelectorAll("#folders-bar [data-folder], .folder-tab[data-folder], #folder-tabs button").forEach((btn) => {
      const fid = (btn.dataset.folder || btn.textContent || "").trim().toLowerCase();
      if (fid === "all") return;
      btn.style.display = hidden.has(fid) ? "none" : "";
    });
  }

  // ===== 3. Sound Notification Synth (Zero external audio files needed) =====
  function playNotifSound(toneName) {
    const p = getPrefs();
    const tone = toneName || p.notifTone || "chime";
    if (tone === "muted") return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (tone === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (tone === "crystal") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(1046, now);
        osc.frequency.setValueAtTime(1318, now + 0.09);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (_) {}
  }

  // ===== 4. Real 4-Digit Passcode Lock Screen =====
  function hashPin(pin) {
    let h = 2166136261;
    const s = `tc_salt_${pin}_91`;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return String(h >>> 0);
  }

  function hasPasscode() {
    return Boolean(localStorage.getItem(PASSCODE_KEY));
  }

  function showPasscodeLockScreen() {
    if (!hasPasscode() || document.getElementById("tcLockOverlay")) return;
    let entered = "";

    const ov = document.createElement("div");
    ov.id = "tcLockOverlay";
    ov.className = "tc-lock-overlay";
    ov.innerHTML = `
      <div class="tc-lock-box">
        <div class="tc-lock-ico">${ICONS.lock}</div>
        <div class="tc-lock-title">Enter Passcode</div>
        <div class="tc-lock-sub" id="tcLockSub">TeleClone is locked</div>
        <div class="tc-lock-dots" id="tcLockDots">
          <span></span><span></span><span></span><span></span>
        </div>
        <div class="tc-lock-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"]
            .map((k) =>
              k === ""
                ? `<div></div>`
                : `<button type="button" class="tc-lock-key" data-key="${k}">${k}</button>`
            )
            .join("")}
        </div>
      </div>
    `;

    const dots = ov.querySelectorAll("#tcLockDots span");
    const sub = ov.querySelector("#tcLockSub");

    function updateDots() {
      dots.forEach((d, idx) => d.classList.toggle("filled", idx < entered.length));
    }

    ov.addEventListener("click", (e) => {
      const btn = e.target.closest(".tc-lock-key");
      if (!btn) return;
      const k = btn.dataset.key;
      if (k === "⌫") {
        entered = entered.slice(0, -1);
        updateDots();
        return;
      }
      if (entered.length >= 4) return;
      entered += k;
      updateDots();

      if (entered.length === 4) {
        if (hashPin(entered) === localStorage.getItem(PASSCODE_KEY)) {
          ov.remove();
        } else {
          sub.textContent = "Wrong passcode, try again";
          sub.style.color = "#f87171";
          if (navigator.vibrate) navigator.vibrate([70, 50, 70]);
          ov.querySelector("#tcLockDots").classList.add("shake");
          setTimeout(() => {
            entered = "";
            updateDots();
            ov.querySelector("#tcLockDots")?.classList.remove("shake");
          }, 420);
        }
      }
    });

    document.body.appendChild(ov);
  }

  // ===== 5. Profile Photo Upload Helper =====
  function pickAndUploadProfilePhoto() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return;
      toast("Uploading photo...");
      try {
        // 1. Pehle /api/upload par bhejein
        const fd = new FormData();
        fd.append("file", file, file.name || "avatar.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const photoUrl = (up.attachment && up.attachment.src) || up.src || up.url || "";

        // 2. /api/profile/photo update karein (JSON, fallback FormData)
        let savedUrl = photoUrl;
        try {
          const r = await apiReq("/api/profile/photo", {
            method: "PUT",
            body: { avatarUrl: photoUrl, avatar_url: photoUrl, url: photoUrl }
          });
          if (r.user && (r.user.avatarUrl || r.user.avatar_url)) {
            savedUrl = r.user.avatarUrl || r.user.avatar_url;
          }
        } catch (_) {
          const fd2 = new FormData();
          fd2.append("file", file, file.name || "avatar.jpg");
          const r2 = await apiReq("/api/profile/photo", { method: "PUT", body: fd2 });
          if (r2.user && (r2.user.avatarUrl || r2.user.avatar_url)) {
            savedUrl = r2.user.avatarUrl || r2.user.avatar_url;
          }
        }

        if (currentUser && savedUrl) {
          currentUser.avatarUrl = savedUrl;
          upsertSavedAccount(currentUser, getActiveToken());
        }
        toast("Profile photo updated!");
        renderSettingsView();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      } catch (err) {
        toast(err.message || "Failed to update photo");
      }
    };
    input.click();
  }

  // ===== 6. Add Account OTP Modal (Up to 3 Accounts) =====
  function openAddAccountModal() {
    const saved = getSavedAccounts();
    if (saved.length >= MAX_ACCOUNTS) {
      toast(`Maximum ${MAX_ACCOUNTS} accounts allowed. Please log out of one account first.`);
      return;
    }

    const old = document.getElementById("tcAddAccBackdrop");
    if (old) old.remove();

    let step = "phone"; // phone | otp | register
    let pendingPhone = "";
    let demoOtpCode = "";

    const backdrop = document.createElement("div");
    backdrop.id = "tcAddAccBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    function renderStep() {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card">
          <div class="tc-st-modal-head">
            <h3>Add Account (${saved.length}/${MAX_ACCOUNTS})</h3>
            <button type="button" class="tc-st-circle-btn" id="tcAddAccClose">${ICONS.close}</button>
          </div>
          ${
            step === "phone"
              ? `
                <p class="tc-st-modal-desc">Enter another phone number — your existing accounts will stay signed in.</p>
                <input id="tcAddAccPhone" class="tc-st-input" type="tel" placeholder="+92 300 1234567" value="${esc(pendingPhone)}" autocomplete="tel" />
                <div class="tc-st-modal-err" id="tcAddAccErr"></div>
                <button type="button" class="tc-st-primary-btn" id="tcAddAccSendOtp">Continue</button>
              `
              : `
                <p class="tc-st-modal-desc">Verify OTP code (${esc(pendingPhone)})</p>
                ${demoOtpCode ? `<div class="tc-st-otp-hint">Verification Code: <strong>${esc(demoOtpCode)}</strong></div>` : ""}
                <input id="tcAddAccOtp" class="tc-st-input" type="text" inputmode="numeric" maxlength="6" placeholder="5-digit OTP code" value="${esc(demoOtpCode)}" />
                ${
                  step === "register"
                    ? `
                      <input id="tcAddAccName" class="tc-st-input" type="text" placeholder="Your Full Name" />
                      <input id="tcAddAccUser" class="tc-st-input" type="text" placeholder="Username (optional)" />
                    `
                    : ""
                }
                <div class="tc-st-modal-err" id="tcAddAccErr"></div>
                <button type="button" class="tc-st-primary-btn" id="tcAddAccVerify">${step === "register" ? "Create & Switch Account" : "Login & Switch"}</button>
              `
          }
        </div>
      `;

      backdrop.querySelector("#tcAddAccClose").onclick = () => backdrop.remove();
      const errEl = backdrop.querySelector("#tcAddAccErr");

      if (step === "phone") {
        const btn = backdrop.querySelector("#tcAddAccSendOtp");
        btn.onclick = async () => {
          const ph = (backdrop.querySelector("#tcAddAccPhone").value || "").trim();
          if (ph.length < 7) {
            errEl.textContent = "Please enter a valid phone number";
            return;
          }
          btn.disabled = true;
          btn.textContent = "Sending OTP...";
          errEl.textContent = "";
          try {
            const res = await apiReq("/api/auth/request-otp", {
              method: "POST",
              token: "",
              body: { phone: ph }
            });
            pendingPhone = res.phone || ph;
            demoOtpCode = res.demoOtp || "";
            step = res.isNewUser ? "register" : "otp";
            renderStep();
          } catch (err) {
            errEl.textContent = err.message;
            btn.disabled = false;
            btn.textContent = "Continue";
          }
        };
      } else {
        const btn = backdrop.querySelector("#tcAddAccVerify");
        btn.onclick = async () => {
          const code = (backdrop.querySelector("#tcAddAccOtp").value || "").trim();
          const nameInput = backdrop.querySelector("#tcAddAccName");
          const userInput = backdrop.querySelector("#tcAddAccUser");
          const name = nameInput ? nameInput.value.trim() : null;
          const username = userInput ? userInput.value.trim() : null;

          if (!code) {
            errEl.textContent = "Please enter the OTP code";
            return;
          }
          btn.disabled = true;
          btn.textContent = "Verifying...";
          errEl.textContent = "";

          try {
            const res = await apiReq("/api/auth/verify-otp", {
              method: "POST",
              token: "",
              body: { phone: pendingPhone, code, name: name || null, username: username || null }
            });

            if (res.needsRegistration) {
              step = "register";
              renderStep();
              return;
            }

            if (!res.token || !res.user) throw new Error("Login failed");
            upsertSavedAccount(res.user, res.token);
            backdrop.remove();
            await clearApiOfflineCache();
            setActiveToken(res.token);
            toast(`Logged in as ${res.user.name || "Account"}`);
            setTimeout(() => window.location.reload(), 180);
          } catch (err) {
            errEl.textContent = err.message;
            btn.disabled = false;
            btn.textContent = step === "register" ? "Create & Switch Account" : "Login & Switch";
          }
        };
      }
    }

    renderStep();
    document.body.appendChild(backdrop);
  }

  // ===== 7. QR Code Profile Share Modal =====
  function openQrModal() {
    const old = document.getElementById("tcQrBackdrop");
    if (old) old.remove();

    const u = currentUser || { name: "User", username: "", phone: "" };
    const handle = u.username ? `@${u.username}` : u.phone || u.name;
    const shareLink = `${window.location.origin}/?u=${encodeURIComponent(u.username || u.name)}`;

    // Deterministic clean visual QR pattern seeded from username
    let seed = 7;
    for (let i = 0; i < handle.length; i++) seed = (seed * 31 + handle.charCodeAt(i)) % 9973;
    const cells = [];
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 11; c++) {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const on = corner || ((seed + r * 17 + c * 29 + r * c * 7) % 3 !== 0);
        if (on) cells.push(`<rect x="${c * 14 + 12}" y="${r * 14 + 12}" width="11" height="11" rx="2.5" fill="#7bc65b"/>`);
      }
    }

    const backdrop = document.createElement("div");
    backdrop.id = "tcQrBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card" style="text-align:center;">
        <div class="tc-st-modal-head">
          <h3>My QR Code</h3>
          <button type="button" class="tc-st-circle-btn" id="tcQrClose">${ICONS.close}</button>
        </div>
        <div class="tc-qr-frame">
          <svg viewBox="0 0 178 178" width="178" height="178">${cells.join("")}</svg>
        </div>
        <div style="font-size:17px;font-weight:700;margin-top:10px;">${esc(u.name)}</div>
        <div style="font-size:13.5px;color:#7bc65b;margin:4px 0 14px;">${esc(handle)}</div>
        <button type="button" class="tc-st-primary-btn" id="tcQrCopyBtn">Copy Profile Link</button>
      </div>
    `;
    backdrop.querySelector("#tcQrClose").onclick = () => backdrop.remove();
    backdrop.querySelector("#tcQrCopyBtn").onclick = () => {
      navigator.clipboard?.writeText(u.username ? `@${u.username}` : shareLink).catch(() => {});
      toast("Username copied!");
    };
    document.body.appendChild(backdrop);
  }

  // ===== 8. Main Settings Home UI (Exact Screenshot Design) =====
  function renderSettingsHome(panel) {
    const u = currentUser || { name: "User", username: "", phone: "", avatarUrl: "", color: "linear-gradient(135deg,#6366f1,#3b82f6)" };
    const activeToken = getActiveToken();
    const accounts = getSavedAccounts();
    const otherAccounts = accounts.filter((a) => a.token !== activeToken);

    const avatarInner = u.avatarUrl
      ? `<img src="${esc(u.avatarUrl)}" alt="${esc(u.name)}" class="tc-st-av-img" />`
      : `<div class="tc-st-av-fallback" style="background:${esc(u.color)}">${esc((u.name || "U").trim()[0].toUpperCase())}</div>`;

    const subLineParts = [];
    if (u.phone) subLineParts.push(u.phone);
    if (u.username) subLineParts.push(`@${u.username}`);
    const subLine = subLineParts.join(" • ") || "Tap Account to edit profile";

    const menuItems = [
      { id: "account", icon: ICONS.user, bg: "#2e96f5", title: "Account", sub: "Number, Username, Bio" },
      { id: "chat", icon: ICONS.chat, bg: "#f59e0b", title: "Chat Settings", sub: "Wallpaper, Night Mode, Animations" },
      { id: "privacy", icon: ICONS.key, bg: "#49c65c", title: "Privacy & Security", sub: "Phone Number, Passcode Lock, Last Seen" },
      { id: "notifications", icon: ICONS.bell, bg: "#ef4444", title: "Notifications", sub: "Sounds, Calls, Badges" },
      { id: "storage", icon: ICONS.pie, bg: "#3b82f6", title: "Data and Storage", sub: "Media download settings" },
      { id: "folders", icon: ICONS.folder, bg: "#0ea5e9", title: "Chat Folders", sub: "Manage tabs & filters" },
      { id: "power", icon: ICONS.bolt, bg: "#f97316", title: "Power Saving", sub: "Animations & battery optimization" }
    ];

    const q = searchQuery.trim().toLowerCase();
    const visibleItems = q
      ? menuItems.filter((it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q))
      : menuItems;

    panel.innerHTML = `
      <div class="tc-st-root">
        <div class="tc-st-topbar">
          <button type="button" class="tc-st-float-btn" id="tcStQrBtn" title="QR Code">${ICONS.qr}</button>
          <div class="tc-st-float-pill">
            <button type="button" class="tc-st-pill-ico" id="tcStSearchBtn" title="Search Settings">${ICONS.search}</button>
            <button type="button" class="tc-st-pill-ico" id="tcStMoreBtn" title="More">${ICONS.dots}</button>
          </div>
          <div class="tc-st-more-menu hidden" id="tcStMoreMenu">
            ${accounts.length < MAX_ACCOUNTS ? `<button type="button" data-more="add">➕ Add Account (${accounts.length}/${MAX_ACCOUNTS})</button>` : ""}
            <button type="button" data-more="edit">✏️ Edit Info</button>
            <button type="button" data-more="photo">📷 Set Profile Photo</button>
            ${hasPasscode() ? `<button type="button" data-more="lock">🔒 Lock App Now</button>` : ""}
            <button type="button" class="danger" data-more="logout">🚪 Log Out</button>
          </div>
        </div>

        ${
          searchMode
            ? `
              <div class="tc-st-searchbar">
                <span>${ICONS.search}</span>
                <input id="tcStSearchInput" type="text" placeholder="Search settings..." value="${esc(searchQuery)}" autocomplete="off" />
                <button type="button" id="tcStSearchClose">${ICONS.close}</button>
              </div>
            `
            : `
              <div class="tc-st-hero">
                <div class="tc-st-avatar-wrap">
                  <div class="tc-st-avatar" id="tcStAvatarClick">${avatarInner}</div>
                  <button type="button" class="tc-st-cam-badge" id="tcStCamBadge" title="Change Photo">${ICONS.camera}</button>
                </div>
                <div class="tc-st-name">${esc(u.name)}</div>
                <div class="tc-st-handle">${esc(subLine)}</div>
              </div>

              <div class="tc-st-card tc-st-accounts-card">
                <div class="tc-st-card-label">
                  <span>Accounts</span>
                  <span class="tc-st-acc-quota">${accounts.length}/${MAX_ACCOUNTS}</span>
                </div>
                ${
                  otherAccounts
                    .map((acc) => {
                      const av = acc.avatarUrl
                        ? `<img src="${esc(acc.avatarUrl)}" alt="" />`
                        : `<div class="tc-st-mini-fb" style="background:${esc(acc.color)}">${esc((acc.name || "A")[0].toUpperCase())}</div>`;
                      return `
                        <div class="tc-st-acc-row" data-switch-token="${esc(acc.token)}">
                          <div class="tc-st-mini-av">${av}</div>
                          <div class="tc-st-acc-info">
                            <div class="tc-st-acc-name">${esc(acc.name)}</div>
                            <div class="tc-st-acc-sub">${esc(acc.username ? `@${acc.username}` : acc.phone)}</div>
                          </div>
                          <span class="tc-st-acc-badge">Switch</span>
                          <span class="tc-st-chev">${ICONS.chev}</span>
                        </div>
                      `;
                    })
                    .join("")
                }
                ${
                  accounts.length < MAX_ACCOUNTS
                    ? `
                      <button type="button" class="tc-st-add-acc-row" id="tcStAddAccountBtn">
                        <span class="tc-st-add-ico">${ICONS.plus}</span>
                        <span>Add Account</span>
                      </button>
                    `
                    : `<div class="tc-st-acc-limit">All 3 account slots active</div>`
                }
              </div>
            `
        }

        <div class="tc-st-card tc-st-menu-card">
          ${
            visibleItems.length
              ? visibleItems
                  .map(
                    (it) => `
                <button type="button" class="tc-st-row" data-st-page="${it.id}">
                  <span class="tc-st-row-ico" style="background:${it.bg}">${it.icon}</span>
                  <span class="tc-st-row-text">
                    <span class="tc-st-row-title">${esc(it.title)}</span>
                    <span class="tc-st-row-sub">${esc(it.sub)}</span>
                  </span>
                </button>
              `
                  )
                  .join("")
              : `<div class="tc-st-empty">No matching settings found</div>`
          }
        </div>
      </div>
    `;

    // Bind events
    panel.querySelector("#tcStQrBtn").onclick = openQrModal;

    panel.querySelector("#tcStSearchBtn").onclick = () => {
      searchMode = !searchMode;
      if (!searchMode) searchQuery = "";
      renderSettingsView();
      const inp = panel.querySelector("#tcStSearchInput");
      if (inp) inp.focus();
    };

    const sInput = panel.querySelector("#tcStSearchInput");
    if (sInput) {
      sInput.oninput = () => {
        searchQuery = sInput.value;
        renderSettingsView();
        const fresh = panel.querySelector("#tcStSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(fresh.value.length, fresh.value.length);
        }
      };
    }
    const sClose = panel.querySelector("#tcStSearchClose");
    if (sClose) {
      sClose.onclick = () => {
        searchMode = false;
        searchQuery = "";
        renderSettingsView();
      };
    }

    const moreMenu = panel.querySelector("#tcStMoreMenu");
    panel.querySelector("#tcStMoreBtn").onclick = (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle("hidden");
    };
    moreMenu.onclick = (e) => {
      const btn = e.target.closest("[data-more]");
      if (!btn) return;
      moreMenu.classList.add("hidden");
      const act = btn.dataset.more;
      if (act === "add") openAddAccountModal();
      else if (act === "edit") {
        activeSubPage = "account";
        renderSettingsView();
      } else if (act === "photo") pickAndUploadProfilePhoto();
      else if (act === "lock") showPasscodeLockScreen();
      else if (act === "logout") removeOrLogoutAccount(u.id, true);
    };

    const camBtn = panel.querySelector("#tcStCamBadge");
    if (camBtn) camBtn.onclick = pickAndUploadProfilePhoto;

    const avClick = panel.querySelector("#tcStAvatarClick");
    if (avClick) {
      avClick.onclick = () => {
        if (u.avatarUrl && window.TCChatEnhancements) {
          window.TCChatEnhancements.openMediaViewer("photo", u.avatarUrl, u.name);
        } else {
          pickAndUploadProfilePhoto();
        }
      };
    }

    const addBtn = panel.querySelector("#tcStAddAccountBtn");
    if (addBtn) addBtn.onclick = openAddAccountModal;

    panel.querySelectorAll("[data-switch-token]").forEach((row) => {
      row.onclick = () => {
        const acc = accounts.find((a) => a.token === row.dataset.switchToken);
        if (acc) switchToAccount(acc);
      };
    });

    panel.querySelectorAll("[data-st-page]").forEach((btn) => {
      btn.onclick = () => {
        activeSubPage = btn.dataset.stPage;
        renderSettingsView();
      };
    });
  }

  // ===== 9. Working Sub-Pages =====
  async function computeCacheStats() {
    let mediaBytes = 0;
    let mediaCount = 0;
    let apiBytes = 0;
    if ("caches" in window) {
      try {
        const mc = await caches.open("teleclone-media-v1");
        const keys = await mc.keys();
        mediaCount = keys.length;
        for (const req of keys) {
          const res = await mc.match(req);
          if (res) {
            const cl = Number(res.headers.get("Content-Length") || 0);
            if (cl > 0) mediaBytes += cl;
            else {
              const blob = await res.clone().blob();
              mediaBytes += blob.size;
            }
          }
        }
      } catch (_) {}
      try {
        const ac = await caches.open("teleclone-api-v1");
        const keys = await ac.keys();
        for (const req of keys) {
          const res = await ac.match(req);
          if (res) {
            const blob = await res.clone().blob();
            apiBytes += blob.size;
          }
        }
      } catch (_) {}
    }
    return { mediaBytes, mediaCount, apiBytes };
  }

  function formatBytes(bytes) {
    if (!bytes) return "0 KB";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function renderSubHeader(title) {
    return `
      <div class="tc-st-subhead">
        <button type="button" class="tc-st-float-btn" id="tcStBackBtn">${ICONS.back}</button>
        <h2>${esc(title)}</h2>
      </div>
    `;
  }

  function renderSubPage(panel) {
    const p = getPrefs();
    const u = currentUser || { name: "", username: "", phone: "", bio: "" };

    if (activeSubPage === "account") {
      const saved = getSavedAccounts();
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Account")}
          <div class="tc-st-card tc-st-form-card">
            <label class="tc-st-lbl">Display Name</label>
            <input id="tcAccName" class="tc-st-input" type="text" maxlength="64" value="${esc(u.name)}" />

            <label class="tc-st-lbl">Username</label>
            <input id="tcAccUsername" class="tc-st-input" type="text" maxlength="32" placeholder="username" value="${esc(u.username)}" />

            <label class="tc-st-lbl">Bio</label>
            <textarea id="tcAccBio" class="tc-st-input tc-st-textarea" maxlength="160" placeholder="Add a few words about yourself...">${esc(u.bio)}</textarea>

            <label class="tc-st-lbl">Phone Number</label>
            <div class="tc-st-readonly" id="tcAccPhoneCopy">${esc(u.phone || "Not linked")} <span>Tap to copy</span></div>

            <button type="button" class="tc-st-primary-btn" id="tcAccSaveBtn">Save Changes</button>
          </div>

          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Logged-in Accounts (${saved.length}/${MAX_ACCOUNTS})</span></div>
            ${saved
              .map((a) => {
                const isMe = a.token === getActiveToken();
                return `
                  <div class="tc-st-manage-acc">
                    <div>
                      <div style="font-weight:600;font-size:14.5px;">${esc(a.name)} ${isMe ? `<span class="tc-st-active-pill">Active</span>` : ""}</div>
                      <div style="font-size:12px;color:#8e94a5;">${esc(a.phone || "@" + a.username)}</div>
                    </div>
                    <button type="button" class="tc-st-danger-sm" data-rm-acc="${esc(a.id)}" data-rm-active="${isMe ? "1" : "0"}">${isMe ? "Log Out" : "Remove"}</button>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      panel.querySelector("#tcAccPhoneCopy").onclick = () => {
        if (!u.phone) return;
        navigator.clipboard?.writeText(u.phone).catch(() => {});
        toast("Phone number copied");
      };

      panel.querySelector("#tcAccSaveBtn").onclick = async () => {
        const btn = panel.querySelector("#tcAccSaveBtn");
        const name = panel.querySelector("#tcAccName").value.trim();
        const username = panel.querySelector("#tcAccUsername").value.trim().replace(/^@/, "");
        const bio = panel.querySelector("#tcAccBio").value.trim();
        if (!name) {
          toast("Name cannot be empty");
          return;
        }
        btn.disabled = true;
        btn.textContent = "Saving...";
        try {
          const res = await apiReq("/api/auth/profile", {
            method: "PUT",
            body: { name, username, bio }
          });
          if (res && res.user) {
            currentUser = {
              ...currentUser,
              name: res.user.name || name,
              username: String(res.user.username || username).replace(/^@/, ""),
              bio: res.user.bio !== undefined ? res.user.bio : bio
            };
            upsertSavedAccount(currentUser, getActiveToken());
          }
          toast("Profile updated!");
          if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
          activeSubPage = null;
          renderSettingsView();
        } catch (err) {
          toast(err.message || "Update failed");
          btn.disabled = false;
          btn.textContent = "Save Changes";
        }
      };

      panel.querySelectorAll("[data-rm-acc]").forEach((btn) => {
        btn.onclick = () => removeOrLogoutAccount(btn.dataset.rmAcc, btn.dataset.rmActive === "1");
      });
    } else if (activeSubPage === "chat") {
      const hasCustomWp = Boolean(localStorage.getItem(WALLPAPER_IMG_KEY));
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Chat Settings")}
          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Theme</span></div>
            <div class="tc-st-theme-grid">
              ${[
                { id: "oled", name: "OLED Black", bg: "#000000", accent: "#7bc65b" },
                { id: "dark", name: "Midnight", bg: "#16171f", accent: "#7c6af7" },
                { id: "blue", name: "Telegram Blue", bg: "#17212b", accent: "#3ea6ff" },
                { id: "light", name: "Day Light", bg: "#f1f5f9", accent: "#2563eb" }
              ]
                .map(
                  (t) => `
                  <button type="button" class="tc-st-theme-btn ${p.theme === t.id ? "active" : ""}" data-set-theme="${t.id}">
                    <span class="tc-st-theme-swatch" style="background:${t.bg};border-color:${t.accent};">
                      <i style="background:${t.accent};"></i>
                    </span>
                    <span>${t.name}</span>
                  </button>
                `
                )
                .join("")}
            </div>
            <div class="tc-st-card-label" style="margin-top:14px;"><span>Bubble Color</span></div>
            <div class="tc-st-color-row">
              ${[
                { id: "theme", name: "Auto", color: "conic-gradient(#7bc65b, #3ea6ff, #7c6af7, #c98642, #7bc65b)" },
                { id: "green", name: "Green", color: "#5a9c3b" },
                { id: "amber", name: "Amber", color: "#c98642" },
                { id: "blue", name: "Blue", color: "#3288d6" },
                { id: "purple", name: "Purple", color: "#7b66eb" },
                { id: "teal", name: "Teal", color: "#25968a" },
                { id: "rose", name: "Rose", color: "#c95272" },
                { id: "slate", name: "Slate", color: "#3b4252" }
              ]
                .map(
                  (c) => `
                  <button type="button" class="tc-st-color-chip ${(p.bubbleColor || "theme") === c.id ? "active" : ""}" data-set-bubble-color="${c.id}" title="${c.name}">
                    <span class="tc-st-color-dot" style="background:${c.color};"></span>
                    <span>${c.name}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Chat Wallpaper</span></div>
            <div class="tc-st-wp-grid">
              ${WALLPAPERS.map(
                (w) => `
                  <button type="button" class="tc-st-wp-tile ${p.wallpaper === w.id ? "active" : ""}" data-set-wp="${w.id}" style="background:${w.css === "none" ? "#101218" : w.css};">
                    <span>${w.label}</span>
                  </button>
                `
              ).join("")}
            </div>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button type="button" class="tc-st-secondary-btn" id="tcWpUploadBtn" style="flex:1;">🖼️ Choose from Gallery</button>
              ${hasCustomWp ? `<button type="button" class="tc-st-danger-sm" id="tcWpClearBtn">Reset</button>` : ""}
            </div>
          </div>

          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label">
              <span>Message Text Size</span>
              <strong id="tcFontVal">${p.fontSize}px</strong>
            </div>
            <input type="range" id="tcFontSlider" class="tc-st-slider" min="12" max="20" step="1" value="${p.fontSize}" />
            <div class="tc-st-preview-bubble" id="tcFontPreview" style="font-size:${p.fontSize}px;">
              Hello! This is a live message preview.
            </div>

            <label class="tc-st-toggle-row">
              <span>Smooth Animations</span>
              <input type="checkbox" id="tcPrefAnim" ${p.animations ? "checked" : ""} />
            </label>
          </div>
        </div>
      `;

      panel.querySelectorAll("[data-set-theme]").forEach((b) => {
        b.onclick = () => {
          savePrefs({ theme: b.dataset.setTheme, bubbleColor: "theme" });
          renderSettingsView();
        };
      });
      panel.querySelectorAll("[data-set-bubble-color]").forEach((b) => {
        b.onclick = () => {
          savePrefs({ bubbleColor: b.dataset.setBubbleColor });
          renderSettingsView();
        };
      });

      panel.querySelectorAll("[data-set-wp]").forEach((b) => {
        b.onclick = () => {
          savePrefs({ wallpaper: b.dataset.setWp });
          toast("Wallpaper updated");
          renderSettingsView();
        };
      });

      panel.querySelector("#tcWpUploadBtn").onclick = () => {
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = "image/*";
        inp.onchange = () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          const img = new Image();
          const url = URL.createObjectURL(f);
          img.onload = () => {
            URL.revokeObjectURL(url);
            const maxW = 900;
            const scale = Math.min(1, maxW / Math.max(img.width, img.height));
            const cv = document.createElement("canvas");
            cv.width = Math.round(img.width * scale);
            cv.height = Math.round(img.height * scale);
            cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
            try {
              localStorage.setItem(WALLPAPER_IMG_KEY, cv.toDataURL("image/jpeg", 0.72));
              savePrefs({ wallpaper: "custom" });
              toast("Custom wallpaper set!");
              renderSettingsView();
            } catch (_) {
              toast("Photo is too large, please select a smaller image");
            }
          };
          img.src = url;
        };
        inp.click();
      };

      const clearWp = panel.querySelector("#tcWpClearBtn");
      if (clearWp) {
        clearWp.onclick = () => {
          localStorage.removeItem(WALLPAPER_IMG_KEY);
          savePrefs({ wallpaper: "default" });
          toast("Wallpaper reset");
          renderSettingsView();
        };
      }

      const slider = panel.querySelector("#tcFontSlider");
      slider.oninput = () => {
        const v = Number(slider.value);
        panel.querySelector("#tcFontVal").textContent = `${v}px`;
        panel.querySelector("#tcFontPreview").style.fontSize = `${v}px`;
        savePrefs({ fontSize: v });
      };

      panel.querySelector("#tcPrefAnim").onchange = (e) => savePrefs({ animations: e.target.checked });
    } else if (activeSubPage === "privacy") {
      const locked = hasPasscode();
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Privacy & Security")}
          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label">
              <span>Passcode Lock</span>
              <span class="tc-st-active-pill" style="background:${locked ? "rgba(73,198,92,0.2)" : "rgba(255,255,255,0.08)"};color:${locked ? "#7bc65b" : "#94a3b8"};">${locked ? "ON" : "OFF"}</span>
            </div>
            <p class="tc-st-modal-desc">A 4-digit PIN passcode will be required when opening the app.</p>
            <input id="tcPinInput" class="tc-st-input" type="password" inputmode="numeric" maxlength="4" placeholder="${locked ? "Enter new 4-digit PIN" : "Set 4-digit PIN"}" />
            <div style="display:flex;gap:8px;">
              <button type="button" class="tc-st-primary-btn" id="tcPinSaveBtn" style="flex:1;">${locked ? "Change Passcode" : "Enable Passcode"}</button>
              ${locked ? `<button type="button" class="tc-st-danger-sm" id="tcPinDisableBtn">Disable</button>` : ""}
            </div>
            ${locked ? `<button type="button" class="tc-st-secondary-btn" id="tcPinLockNowBtn" style="width:100%;margin-top:8px;">🔒 Lock App Now</button>` : ""}
          </div>

          
        <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Privacy Controls</span></div>

            <div class="tc-st-select-row" style="border-bottom:none;padding-bottom:4px;">
              <span>Phone Number</span>
              <select id="tcPrivPhone" class="tc-st-select">
                <option value="everybody" ${p.phonePrivacy === "everybody" ? "selected" : ""}>Everybody</option>
                <option value="contacts" ${p.phonePrivacy === "contacts" ? "selected" : ""}>My Contacts</option>
                <option value="nobody" ${p.phonePrivacy === "nobody" ? "selected" : ""}>Nobody</option>
              </select>
            </div>
            <div id="tcPrivPhoneHint" style="font-size:12px;color:#8e94a5;padding:0 0 12px;border-bottom:1px solid rgba(255,255,255,0.06);">
              ${
                p.phonePrivacy === "nobody"
                  ? "Nobody will be able to see your phone number."
                  : p.phonePrivacy === "contacts"
                  ? "Only your saved contacts can see your phone number."
                  : "Everyone can see your phone number."
              }
            </div>

            <div class="tc-st-select-row">
              <span>Last Seen & Online</span>
              <select id="tcPrivLastSeen" class="tc-st-select">
                <option value="everybody" ${p.lastSeen === "everybody" ? "selected" : ""}>Everybody</option>
                <option value="contacts" ${p.lastSeen === "contacts" ? "selected" : ""}>My Contacts</option>
                <option value="nobody" ${p.lastSeen === "nobody" ? "selected" : ""}>Nobody</option>
              </select>
            </div>

            <div class="tc-st-select-row">
              <span>Profile Photos</span>
              <select id="tcPrivPhoto" class="tc-st-select">
                <option value="everybody" ${p.profilePhotoPrivacy === "everybody" ? "selected" : ""}>Everybody</option>
                <option value="contacts" ${p.profilePhotoPrivacy === "contacts" ? "selected" : ""}>My Contacts</option>
                <option value="nobody" ${p.profilePhotoPrivacy === "nobody" ? "selected" : ""}>Nobody</option>
              </select>
            </div>

            <div class="tc-st-select-row">
              <span>Forwarded Messages Link</span>
              <select id="tcPrivFwd" class="tc-st-select">
                <option value="everybody" ${p.forwardLinkPrivacy === "everybody" ? "selected" : ""}>Everybody</option>
                <option value="contacts" ${p.forwardLinkPrivacy === "contacts" ? "selected" : ""}>My Contacts</option>
                <option value="nobody" ${p.forwardLinkPrivacy === "nobody" ? "selected" : ""}>Nobody</option>
              </select>
            </div>
          </div>
        
        </div>
      `;

      panel.querySelector("#tcPinSaveBtn").onclick = () => {
        const pin = (panel.querySelector("#tcPinInput").value || "").trim();
        if (!/^\d{4}$/.test(pin)) {
          toast("Please enter an exact 4-digit passcode");
          return;
        }
        localStorage.setItem(PASSCODE_KEY, hashPin(pin));
        toast("Passcode Lock enabled!");
        renderSettingsView();
      };
      const disBtn = panel.querySelector("#tcPinDisableBtn");
      if (disBtn) {
        disBtn.onclick = () => {
          localStorage.removeItem(PASSCODE_KEY);
          toast("Passcode Lock disabled");
          renderSettingsView();
        };
      }
      const lockBtn = panel.querySelector("#tcPinLockNowBtn");
      if (lockBtn) lockBtn.onclick = showPasscodeLockScreen;
      panel.querySelector("#tcPrivPhone").onchange = async (e) => {
     const val = e.target.value;
     savePrefs({ phonePrivacy: val });
     const hint = panel.querySelector("#tcPrivPhoneHint");
     if (hint) {
       hint.textContent =
         val === "nobody"
           ? "Nobody will be able to see your phone number."
           : val === "contacts"
           ? "Only your saved contacts can see your phone number."
           : "Everyone can see your phone number.";
     }
     try {
       await apiReq("/api/auth/privacy", {
         method: "PUT",
         body: { phonePrivacy: val }
       });
       toast(val === "nobody" ? "Phone number hidden from everyone" : "Phone number privacy updated");
     } catch (err) {
       toast(err.message || "Could not save to server");
     }
   };

      panel.querySelector("#tcPrivLastSeen").onchange = (e) => {
        savePrefs({ lastSeen: e.target.value });
        toast("Last Seen privacy saved");
      };
      panel.querySelector("#tcPrivPhoto").onchange = (e) => {
        savePrefs({ profilePhotoPrivacy: e.target.value });
        toast("Profile photo privacy saved");
      };
      panel.querySelector("#tcPrivFwd").onchange = (e) => {
        savePrefs({ forwardLinkPrivacy: e.target.value });
        toast("Forward privacy saved");
      };
    } else if (activeSubPage === "notifications") {
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Notifications")}
          <div class="tc-st-card tc-st-form-card">
            <label class="tc-st-toggle-row">
              <span>In-App Sounds</span>
              <input type="checkbox" id="tcNotifSound" ${p.notifSound ? "checked" : ""} />
            </label>
            <label class="tc-st-toggle-row">
              <span>Vibrate</span>
              <input type="checkbox" id="tcNotifVib" ${p.notifVibrate ? "checked" : ""} />
            </label>
            <label class="tc-st-toggle-row">
              <span>Message Preview</span>
              <input type="checkbox" id="tcNotifPrev" ${p.notifPreview ? "checked" : ""} />
            </label>
            <label class="tc-st-toggle-row">
              <span>Unread Count Badges</span>
              <input type="checkbox" id="tcNotifBadge" ${p.notifBadges ? "checked" : ""} />
            </label>

            <div class="tc-st-select-row" style="margin-top:8px;">
              <span>Alert Tone</span>
              <select id="tcNotifTone" class="tc-st-select">
                <option value="chime" ${p.notifTone === "chime" ? "selected" : ""}>Default Chime</option>
                <option value="pop" ${p.notifTone === "pop" ? "selected" : ""}>Soft Pop</option>
                <option value="crystal" ${p.notifTone === "crystal" ? "selected" : ""}>Crystal</option>
                <option value="muted" ${p.notifTone === "muted" ? "selected" : ""}>Muted</option>
              </select>
            </div>
            <button type="button" class="tc-st-secondary-btn" id="tcTestToneBtn" style="width:100%;margin-top:10px;">🔔 Test Sound & Vibration</button>
          </div>
        </div>
      `;

      panel.querySelector("#tcNotifSound").onchange = (e) => savePrefs({ notifSound: e.target.checked });
      panel.querySelector("#tcNotifVib").onchange = (e) => savePrefs({ notifVibrate: e.target.checked });
      panel.querySelector("#tcNotifPrev").onchange = (e) => savePrefs({ notifPreview: e.target.checked });
      panel.querySelector("#tcNotifBadge").onchange = (e) => savePrefs({ notifBadges: e.target.checked });
      panel.querySelector("#tcNotifTone").onchange = (e) => {
        savePrefs({ notifTone: e.target.value });
        playNotifSound(e.target.value);
      };
      panel.querySelector("#tcTestToneBtn").onclick = () => {
        const latest = getPrefs();
        if (latest.notifSound) playNotifSound(latest.notifTone);
        if (latest.notifVibrate && navigator.vibrate) navigator.vibrate(120);
      };
    } else if (activeSubPage === "storage") {
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Data and Storage")}
          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Offline Cache Usage</span></div>
            <div class="tc-st-stat-grid">
              <div class="tc-st-stat-box">
                <div class="tc-st-stat-num" id="tcMediaCacheSz">...</div>
                <div class="tc-st-stat-lbl" id="tcMediaCacheCnt">Cached Media</div>
              </div>
              <div class="tc-st-stat-box">
                <div class="tc-st-stat-num" id="tcApiCacheSz">...</div>
                <div class="tc-st-stat-lbl">Offline Chats</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button type="button" class="tc-st-primary-btn" id="tcClearMediaCacheBtn" style="flex:1;">Clear Media Cache</button>
              <button type="button" class="tc-st-secondary-btn" id="tcClearApiCacheBtn">Clear Chat Cache</button>
            </div>
          </div>

          <div class="tc-st-card tc-st-form-card">
            <div class="tc-st-card-label"><span>Automatic Media Download</span></div>
            <label class="tc-st-toggle-row">
              <span>Photos</span>
              <input type="checkbox" id="tcAutoPhoto" ${p.autoDownloadPhotos ? "checked" : ""} />
            </label>
            <label class="tc-st-toggle-row">
              <span>Videos</span>
              <input type="checkbox" id="tcAutoVideo" ${p.autoDownloadVideos ? "checked" : ""} />
            </label>
            <label class="tc-st-toggle-row">
              <span>Voice Messages</span>
              <input type="checkbox" id="tcAutoVoice" ${p.autoDownloadVoice ? "checked" : ""} />
            </label>
          </div>
        </div>
      `;

      computeCacheStats().then(({ mediaBytes, mediaCount, apiBytes }) => {
        const mEl = panel.querySelector("#tcMediaCacheSz");
        const cEl = panel.querySelector("#tcMediaCacheCnt");
        const aEl = panel.querySelector("#tcApiCacheSz");
        if (mEl) mEl.textContent = formatBytes(mediaBytes);
        if (cEl) cEl.textContent = `Cached Media (${mediaCount})`;
        if (aEl) aEl.textContent = formatBytes(apiBytes);
      });

      panel.querySelector("#tcClearMediaCacheBtn").onclick = async () => {
        if ("caches" in window) await caches.delete("teleclone-media-v1").catch(() => {});
        toast("Media cache cleared!");
        renderSettingsView();
      };
      panel.querySelector("#tcClearApiCacheBtn").onclick = async () => {
        await clearApiOfflineCache();
        toast("Offline chat cache cleared!");
        renderSettingsView();
      };
      panel.querySelector("#tcAutoPhoto").onchange = (e) => savePrefs({ autoDownloadPhotos: e.target.checked });
      panel.querySelector("#tcAutoVideo").onchange = (e) => savePrefs({ autoDownloadVideos: e.target.checked });
      panel.querySelector("#tcAutoVoice").onchange = (e) => savePrefs({ autoDownloadVoice: e.target.checked });
    } else if (activeSubPage === "folders") {
      const hidden = new Set(p.hiddenFolders || []);
      const folders = [
        { id: "personal", label: "Personal Chats" },
        { id: "bots", label: "Bots" },
        { id: "groups", label: "Groups" },
        { id: "channels", label: "Channels" }
      ];
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Chat Folders")}
          <div class="tc-st-card tc-st-form-card">
            <p class="tc-st-modal-desc">Toggle the folder tabs you want to show on your Chats screen:</p>
            ${folders
              .map(
                (f) => `
              <label class="tc-st-toggle-row">
                <span>${f.label}</span>
                <input type="checkbox" data-folder-toggle="${f.id}" ${!hidden.has(f.id) ? "checked" : ""} />
              </label>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      panel.querySelectorAll("[data-folder-toggle]").forEach((cb) => {
        cb.onchange = () => {
          const nextHidden = new Set(getPrefs().hiddenFolders || []);
          if (cb.checked) nextHidden.delete(cb.dataset.folderToggle);
          else nextHidden.add(cb.dataset.folderToggle);
          savePrefs({ hiddenFolders: Array.from(nextHidden) });
          toast("Chat folders updated");
        };
      });
    } else if (activeSubPage === "power") {
      panel.innerHTML = `
        <div class="tc-st-root">
          ${renderSubHeader("Power Saving")}
          <div class="tc-st-card tc-st-form-card">
            <p class="tc-st-modal-desc">Power Saving Mode reduces battery usage by disabling heavy transitions, blur effects, and background animations.</p>
            <label class="tc-st-toggle-row">
              <span>Enable Power Saving Mode</span>
              <input type="checkbox" id="tcPowerToggle" ${p.powerSaving ? "checked" : ""} />
            </label>
          </div>
        </div>
      `;
      panel.querySelector("#tcPowerToggle").onchange = (e) => {
        savePrefs({ powerSaving: e.target.checked });
        toast(e.target.checked ? "Power Saving ON" : "Power Saving OFF");
      };
    }

    const backBtn = panel.querySelector("#tcStBackBtn");
    if (backBtn) {
      backBtn.onclick = () => {
        activeSubPage = null;
        renderSettingsView();
      };
    }
  }

  // ===== 10. Mount & Sync With Bottom Nav =====
  function isSettingsTabActive() {
    const btn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
    return Boolean(btn && btn.classList.contains("active"));
  }

  function renderSettingsView() {
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel || !isSettingsTabActive()) {
      document.body.classList.remove("tc-pro-settings-open");
      return;
    }

    isRenderingSettings = true;
    document.body.classList.add("tc-pro-settings-open");
    panel.classList.remove("hidden");
    panel.classList.add("tc-pro-settings-panel");

    if (activeSubPage) renderSubPage(panel);
    else renderSettingsHome(panel);

    const stRoot = panel.querySelector(".tc-st-root") || panel;
    if (stRoot && !stRoot.querySelector(".tc-st-bottom-spacer")) {
      const sp = document.createElement("div");
      sp.className = "tc-st-bottom-spacer";
      sp.setAttribute("aria-hidden", "true");
      stRoot.appendChild(sp);
    }

    isRenderingSettings = false;
  }

  function scheduleSettingsMount() {
    setTimeout(async () => {
      if (!isSettingsTabActive()) {
        document.body.classList.remove("tc-pro-settings-open");
        activeSubPage = null;
        searchMode = false;
        searchQuery = "";
        return;
      }
      if (!currentUser) await syncCurrentAccountProfile();
      renderSettingsView();
    }, 15);
  }

  // Bottom Nav aur Profile->Settings button par hook
  document.addEventListener(
    "click",
    (e) => {
      const btab = e.target.closest(".bottom-nav-item[data-btab]");
      if (btab) {
        if (btab.dataset.btab === "settings") {
          activeSubPage = null;
          scheduleSettingsMount();
        } else {
          document.body.classList.remove("tc-pro-settings-open");
          const panel = document.getElementById("sidebar-tab-panel");
          if (panel) panel.classList.remove("tc-pro-settings-panel");
        }
        return;
      }

      // Profile tab ke andar wale "Settings" card par click -> seedha Pro Settings kholein
      const profSetBtn = e.target.closest("#prof-settings-btn");
      if (profSetBtn) {
        const navSettingsBtn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
        if (navSettingsBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          navSettingsBtn.click();
        }
      }
    },
    true
  );

  // Incoming message notification sound + vibration
  function watchIncomingMessagesForSound() {
    const mc = document.getElementById("messages-container");
    if (!mc) return;
    let lastCount = mc.querySelectorAll(".msg-row.incoming").length;
    const obs = new MutationObserver(() => {
      const cur = mc.querySelectorAll(".msg-row.incoming").length;
      if (cur > lastCount) {
        const p = getPrefs();
        if (p.notifSound) playNotifSound(p.notifTone);
        if (p.notifVibrate && navigator.vibrate) navigator.vibrate(90);
      }
      lastCount = cur;
    });
    obs.observe(mc, { childList: true });
  }

  // ===== Init =====
  async function initProSettings() {
    applyPreferences();
    showPasscodeLockScreen();
    await syncCurrentAccountProfile();
    watchIncomingMessagesForSound();

    // Agar panel re-render ho jaye jab Settings active ho to dubara render karein
    const panel = document.getElementById("sidebar-tab-panel");
    if (panel) {
      const obs = new MutationObserver(() => {
        if (isRenderingSettings) return;
        if (isSettingsTabActive() && !panel.querySelector(".tc-st-root")) {
          renderSettingsView();
        }
      });
      obs.observe(panel, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initProSettings);
  } else {
    initProSettings();
  }

  window.TCProSettings = {
    openSettings: () => {
      const btn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
      if (btn) btn.click();
    },
    openAddAccount: openAddAccountModal,
    switchToAccount,
    lockNow: showPasscodeLockScreen,
    getPrefs,
    applyPreferences
  };
})();
;
/* === js/proProfile.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";

  const POST_GRADIENTS = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #fc466b, #3f5efb)",
    "linear-gradient(135deg, #f7971e, #ffd200)",
    "linear-gradient(135deg, #0f2027, #2c5364)",
    "linear-gradient(135deg, #c31432, #240b36)"
  ];

  const ICONS = {
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="12" cy="19" r="1.9"/></svg>`,
    camPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.2"/><path d="M18.5 16v4M16.5 18h4"/></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="3.6"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94a7.9 7.9 0 0 0 .06-.94 7.9 7.9 0 0 0-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.28 7.28 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54a7.28 7.28 0 0 0-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58a7.9 7.9 0 0 0-.06.94 7.9 7.9 0 0 0 .06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96a7.28 7.28 0 0 0 1.62.94l.36 2.54a.48.48 0 0 0 .48.41h3.84a.48.48 0 0 0 .48-.41l.36-2.54a7.28 7.28 0 0 0 1.62-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64zM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6z"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>`,
    archive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>`
  };

  let profileUser = null;
  let profilePosts = [];
  let postsSubTab = "active"; // "active" | "archived"
  let isRenderingProfile = false;
  let isLoadingData = false;

  // ===== Helpers =====
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2500);
  }

  function detectJwtKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k;
      }
    }
    return localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt";
  }

  function getActiveToken() {
    return localStorage.getItem(detectJwtKey()) || "";
  }

  async function apiReq(url, opts = {}) {
    const token = getActiveToken();
    const headers = { ...(opts.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const isFD = opts.body instanceof FormData;
    if (opts.body && !isFD && typeof opts.body === "object") {
      headers["Content-Type"] = "application/json";
    }
    const res = await fetch(url, {
      method: opts.method || "GET",
      headers,
      body: opts.body && !isFD && typeof opts.body === "object" ? JSON.stringify(opts.body) : opts.body
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Error ${res.status}`);
    return data;
  }

  function isVideoUrl(url) {
    return /\.(mp4|mov|m4v|mkv|3gp|avi|webm)(\?.*)?$/i.test(String(url || ""));
  }

  function syncSavedAccountCache(user) {
    if (!user) return;
    const token = getActiveToken();
    if (!token) return;
    try {
      const arr = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      if (!Array.isArray(arr)) return;
      const idx = arr.findIndex((a) => a.token === token || String(a.id) === String(user.id));
      if (idx >= 0) {
        arr[idx] = {
          ...arr[idx],
          name: user.name || arr[idx].name,
          username: String(user.username || "").replace(/^@/, ""),
          bio: user.bio !== undefined ? user.bio : arr[idx].bio,
          avatarUrl: user.avatarUrl !== undefined ? user.avatarUrl : arr[idx].avatarUrl
        };
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(arr));
      }
    } catch (_) {}
  }

  // Bottom Nav ke Profile icon par user ki asli DP lagayein (screenshot jaisa)
  function updateBottomNavAvatar(user) {
    const btn = document.querySelector('.bottom-nav-item[data-btab="profile"] .bottom-nav-icon-wrap');
    if (!btn || !user) return;
    if (user.avatarUrl) {
      btn.innerHTML = `<img src="${esc(user.avatarUrl)}" alt="Profile" class="tc-bnav-avatar" />`;
    }
  }

  async function fetchProfileAndPosts(silent = false) {
    const token = getActiveToken();
    if (!token) return;

    // Instant saved fallback (offline friendly)
    if (!profileUser) {
      try {
        const arr = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
        const found = Array.isArray(arr) ? arr.find((a) => a.token === token) : null;
        if (found) profileUser = { ...found };
      } catch (_) {}
    }

    if (!silent) {
      isLoadingData = true;
      renderProfileView();
    }

    try {
      const [meRes, postsRes] = await Promise.all([
        apiReq("/api/auth/me").catch(() => null),
        apiReq("/api/profile/posts").catch(() => null)
      ]);

      if (meRes && (meRes.user || meRes.id)) {
        const u = meRes.user || meRes;
        profileUser = {
          id: String(u.id || u.user_id || ""),
          name: u.name || u.username || "User",
          username: String(u.username || "").replace(/^@/, ""),
          phone: u.phone || "",
          bio: u.bio || "",
          avatarUrl: u.avatarUrl || u.avatar_url || "",
          color: u.avatarColor || u.avatar_color || "linear-gradient(135deg,#6366f1,#3b82f6)"
        };
        syncSavedAccountCache(profileUser);
        updateBottomNavAvatar(profileUser);
      }

      if (postsRes && Array.isArray(postsRes.posts)) {
        profilePosts = postsRes.posts;
      }
    } finally {
      isLoadingData = false;
      renderProfileView();
    }
  }

  // ===== 1. Set / Remove Profile Photo =====
  function pickProfilePhoto() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return;
      toast("Uploading photo...");
      try {
        const fd = new FormData();
        fd.append("file", file, file.name || "avatar.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const photoUrl = (up.attachment && up.attachment.src) || up.src || up.url || "";
        if (!photoUrl) throw new Error("Upload URL not returned");

        const res = await apiReq("/api/profile/photo", {
          method: "PUT",
          body: { avatarUrl: photoUrl }
        });

        const updatedUrl =
          (res.user && (res.user.avatarUrl || res.user.avatar_url)) || photoUrl;
        if (profileUser) {
          profileUser.avatarUrl = updatedUrl;
          syncSavedAccountCache(profileUser);
          updateBottomNavAvatar(profileUser);
        }
        toast("Profile photo updated!");
        renderProfileView();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      } catch (err) {
        toast(err.message || "Failed to upload photo");
      }
    };
    input.click();
  }

  async function removeProfilePhoto() {
    try {
      await apiReq("/api/profile/photo", {
        method: "PUT",
        body: { avatarUrl: "" }
      });
      if (profileUser) {
        profileUser.avatarUrl = "";
        syncSavedAccountCache(profileUser);
      }
      toast("Profile photo removed");
      renderProfileView();
      if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
    } catch (err) {
      toast(err.message || "Could not remove photo");
    }
  }

  // ===== 2. Edit Info Modal =====
  function openEditInfoModal() {
    const old = document.getElementById("tcPfEditBackdrop");
    if (old) old.remove();

    const u = profileUser || { name: "", username: "", bio: "" };
    const backdrop = document.createElement("div");
    backdrop.id = "tcPfEditBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card">
        <div class="tc-st-modal-head">
          <h3>Edit Info</h3>
          <button type="button" class="tc-st-circle-btn" id="tcPfEditClose">${ICONS.close}</button>
        </div>
        <label class="tc-st-lbl">Name</label>
        <input id="tcPfEditName" class="tc-st-input" type="text" maxlength="64" value="${esc(u.name)}" />

        <label class="tc-st-lbl">Username</label>
        <input id="tcPfEditUser" class="tc-st-input" type="text" maxlength="32" placeholder="username" value="${esc(u.username)}" />

        <label class="tc-st-lbl">Bio</label>
        <textarea id="tcPfEditBio" class="tc-st-input tc-st-textarea" maxlength="160" placeholder="Write something about yourself...">${esc(u.bio)}</textarea>

        <div class="tc-st-modal-err" id="tcPfEditErr"></div>
        <button type="button" class="tc-st-primary-btn" id="tcPfEditSave">Save Changes</button>
      </div>
    `;

    backdrop.querySelector("#tcPfEditClose").onclick = () => backdrop.remove();
    backdrop.querySelector("#tcPfEditSave").onclick = async () => {
      const btn = backdrop.querySelector("#tcPfEditSave");
      const errEl = backdrop.querySelector("#tcPfEditErr");
      const name = backdrop.querySelector("#tcPfEditName").value.trim();
      const username = backdrop.querySelector("#tcPfEditUser").value.trim().replace(/^@/, "");
      const bio = backdrop.querySelector("#tcPfEditBio").value.trim();

      if (!name) {
        errEl.textContent = "Name is required";
        return;
      }
      btn.disabled = true;
      btn.textContent = "Saving...";
      errEl.textContent = "";

      try {
        const res = await apiReq("/api/auth/profile", {
          method: "PUT",
          body: { name, username, bio }
        });
        if (res && res.user) {
          profileUser = {
            ...profileUser,
            name: res.user.name || name,
            username: String(res.user.username || username).replace(/^@/, ""),
            bio: res.user.bio !== undefined ? res.user.bio : bio
          };
          syncSavedAccountCache(profileUser);
        }
        backdrop.remove();
        toast("Profile updated!");
        renderProfileView();
        if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
      } catch (err) {
        errEl.textContent = err.message || "Update failed";
        btn.disabled = false;
        btn.textContent = "Save Changes";
      }
    };

    document.body.appendChild(backdrop);
  }

  // ===== 3. QR Code Modal =====
  function openProfileQrModal() {
    const old = document.getElementById("tcPfQrBackdrop");
    if (old) old.remove();

    const u = profileUser || { name: "User", username: "", phone: "" };
    const handle = u.username ? `@${u.username}` : u.phone || u.name;
    let seed = 11;
    for (let i = 0; i < handle.length; i++) seed = (seed * 31 + handle.charCodeAt(i)) % 9973;

    const cells = [];
    for (let r = 0; r < 11; r++) {
      for (let c = 0; c < 11; c++) {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
        const on = corner || ((seed + r * 17 + c * 29 + r * c * 7) % 3 !== 0);
        if (on) cells.push(`<rect x="${c * 14 + 12}" y="${r * 14 + 12}" width="11" height="11" rx="2.5" fill="#7bc65b"/>`);
      }
    }

    const backdrop = document.createElement("div");
    backdrop.id = "tcPfQrBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card" style="text-align:center;">
        <div class="tc-st-modal-head">
          <h3>My QR Code</h3>
          <button type="button" class="tc-st-circle-btn" id="tcPfQrClose">${ICONS.close}</button>
        </div>
        <div class="tc-qr-frame">
          <svg viewBox="0 0 178 178" width="178" height="178">${cells.join("")}</svg>
        </div>
        <div style="font-size:17px;font-weight:700;margin-top:10px;">${esc(u.name)}</div>
        <div style="font-size:13.5px;color:#7bc65b;margin:4px 0 14px;">${esc(handle)}</div>
        <button type="button" class="tc-st-primary-btn" id="tcPfQrCopy">Copy Username</button>
      </div>
    `;
    backdrop.querySelector("#tcPfQrClose").onclick = () => backdrop.remove();
    backdrop.querySelector("#tcPfQrCopy").onclick = () => {
      navigator.clipboard?.writeText(handle).catch(() => {});
      toast("Copied!");
    };
    document.body.appendChild(backdrop);
  }

  // ===== 4. Add a Post Modal (Photo / Video / Text Card) =====
  function openAddPostModal() {
    const old = document.getElementById("tcAddPostBackdrop");
    if (old) old.remove();

    let selectedFile = null;
    let previewUrl = "";
    let selectedBg = POST_GRADIENTS[0];

    const backdrop = document.createElement("div");
    backdrop.id = "tcAddPostBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        backdrop.remove();
      }
    });

    backdrop.innerHTML = `
      <div class="tc-st-modal-card">
        <div class="tc-st-modal-head">
          <h3>New Profile Post</h3>
          <button type="button" class="tc-st-circle-btn" id="tcPostClose">${ICONS.close}</button>
        </div>

        <div class="tc-pf-post-preview" id="tcPostPreview" style="background:${selectedBg};">
          <div class="tc-pf-post-ph">Select a Photo/Video or write a text post</div>
        </div>

        <input type="file" id="tcPostFileInp" accept="image/*,video/*" style="display:none;" />

        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <button type="button" class="tc-st-secondary-btn" id="tcPostPickBtn" style="flex:1;">🖼️ Choose Photo / Video</button>
          <button type="button" class="tc-st-danger-sm hidden" id="tcPostClearMedia">Remove</button>
        </div>

        <div class="tc-pf-bg-row" id="tcPostBgRow">
          ${POST_GRADIENTS.map(
            (g, i) => `<button type="button" class="tc-pf-bg-dot ${i === 0 ? "active" : ""}" data-bg="${esc(g)}" style="background:${g};"></button>`
          ).join("")}
        </div>

        <textarea id="tcPostCaption" class="tc-st-input tc-st-textarea" maxlength="500" placeholder="Add a caption or status text..."></textarea>
        <div class="tc-st-modal-err" id="tcPostErr"></div>
        <button type="button" class="tc-st-primary-btn" id="tcPostSubmit">Publish Post</button>
      </div>
    `;

    const previewBox = backdrop.querySelector("#tcPostPreview");
    const fileInp = backdrop.querySelector("#tcPostFileInp");
    const clearBtn = backdrop.querySelector("#tcPostClearMedia");
    const bgRow = backdrop.querySelector("#tcPostBgRow");
    const capEl = backdrop.querySelector("#tcPostCaption");
    const errEl = backdrop.querySelector("#tcPostErr");

    function updatePreview() {
      if (selectedFile && previewUrl) {
        bgRow.classList.add("hidden");
        clearBtn.classList.remove("hidden");
        if (selectedFile.type.startsWith("video/")) {
          previewBox.style.background = "#000";
          previewBox.innerHTML = `<video src="${previewUrl}" controls playsinline muted style="width:100%;height:100%;object-fit:cover;"></video>`;
        } else {
          previewBox.style.background = "#000";
          previewBox.innerHTML = `<img src="${previewUrl}" alt="Preview" style="width:100%;height:100%;object-fit:cover;" />`;
        }
      } else {
        bgRow.classList.remove("hidden");
        clearBtn.classList.add("hidden");
        previewBox.style.background = selectedBg;
        const txt = capEl.value.trim();
        previewBox.innerHTML = txt
          ? `<div class="tc-pf-post-txt-prev">${esc(txt)}</div>`
          : `<div class="tc-pf-post-ph">Select a Photo/Video or write a text post</div>`;
      }
    }

    backdrop.querySelector("#tcPostClose").onclick = () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      backdrop.remove();
    };
    backdrop.querySelector("#tcPostPickBtn").onclick = () => fileInp.click();

    fileInp.onchange = () => {
      const f = fileInp.files && fileInp.files[0];
      if (!f) return;
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      selectedFile = f;
      previewUrl = URL.createObjectURL(f);
      updatePreview();
    };

    clearBtn.onclick = () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      selectedFile = null;
      previewUrl = "";
      fileInp.value = "";
      updatePreview();
    };

    bgRow.addEventListener("click", (e) => {
      const dot = e.target.closest(".tc-pf-bg-dot");
      if (!dot) return;
      selectedBg = dot.dataset.bg;
      bgRow.querySelectorAll(".tc-pf-bg-dot").forEach((d) => d.classList.toggle("active", d === dot));
      updatePreview();
    });

    capEl.oninput = () => {
      if (!selectedFile) updatePreview();
    };

    backdrop.querySelector("#tcPostSubmit").onclick = async () => {
      const btn = backdrop.querySelector("#tcPostSubmit");
      const caption = capEl.value.trim();
      if (!selectedFile && !caption) {
        errEl.textContent = "Please select a photo/video or enter some text";
        return;
      }

      btn.disabled = true;
      btn.textContent = selectedFile ? "Uploading media..." : "Publishing...";
      errEl.textContent = "";

      try {
        let mediaUrl = "";
        if (selectedFile) {
          const fd = new FormData();
          fd.append("file", selectedFile, selectedFile.name || "post_media");
          const up = await apiReq("/api/upload", { method: "POST", body: fd });
          mediaUrl = (up.attachment && up.attachment.src) || up.src || up.url || "";
          if (!mediaUrl) throw new Error("Media upload failed");
        }

        await apiReq("/api/profile/posts", {
          method: "POST",
          body: { caption, mediaUrl, bg: selectedBg }
        });

        if (previewUrl) URL.revokeObjectURL(previewUrl);
        backdrop.remove();
        postsSubTab = "active";
        toast("Post published!");
        await fetchProfileAndPosts(true);
      } catch (err) {
        errEl.textContent = err.message || "Could not publish post";
        btn.disabled = false;
        btn.textContent = "Publish Post";
      }
    };

    document.body.appendChild(backdrop);
  }

  // ===== 5. Fullscreen Post Viewer (Archive / Unarchive / Delete) =====
  function openPostViewer(post) {
    const old = document.getElementById("tcPostViewBackdrop");
    if (old) old.remove();

    const backdrop = document.createElement("div");
    backdrop.id = "tcPostViewBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.remove();
    });

    const mediaBlock = post.mediaUrl
      ? isVideoUrl(post.mediaUrl)
        ? `<video src="${esc(post.mediaUrl)}" controls autoplay playsinline class="tc-pf-pv-media"></video>`
        : `<img src="${esc(post.mediaUrl)}" alt="Post" class="tc-pf-pv-media" />`
      : `<div class="tc-pf-pv-textcard" style="background:${esc(post.bg)};">${esc(post.caption)}</div>`;

    backdrop.innerHTML = `
      <div class="tc-st-modal-card tc-pf-pv-card">
        <div class="tc-st-modal-head">
          <h3>${post.archived ? "Archived Post" : "Profile Post"}</h3>
          <button type="button" class="tc-st-circle-btn" id="tcPvClose">${ICONS.close}</button>
        </div>
        <div class="tc-pf-pv-stage">${mediaBlock}</div>
        ${post.mediaUrl && post.caption ? `<div class="tc-pf-pv-cap">${esc(post.caption)}</div>` : ""}
        <div class="tc-pf-pv-time">${esc(post.time || "")}</div>
        <div class="tc-pf-pv-actions">
          <button type="button" class="tc-st-secondary-btn" id="tcPvArchiveBtn" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;">
            ${ICONS.archive}<span>${post.archived ? "Unarchive" : "Archive"}</span>
          </button>
          <button type="button" class="tc-st-danger-sm" id="tcPvDeleteBtn" style="padding:11px 14px;display:inline-flex;align-items:center;gap:6px;">
            ${ICONS.trash}<span>Delete</span>
          </button>
        </div>
      </div>
    `;

    backdrop.querySelector("#tcPvClose").onclick = () => backdrop.remove();

    backdrop.querySelector("#tcPvArchiveBtn").onclick = async () => {
      try {
        await apiReq(`/api/profile/posts/${post.id}/archive`, {
          method: "PUT",
          body: { archived: !post.archived }
        });
        backdrop.remove();
        toast(post.archived ? "Moved to Posts" : "Moved to Archived Posts");
        await fetchProfileAndPosts(true);
      } catch (err) {
        toast(err.message || "Action failed");
      }
    };

    backdrop.querySelector("#tcPvDeleteBtn").onclick = async () => {
      try {
        await apiReq(`/api/profile/posts/${post.id}`, { method: "DELETE" });
        backdrop.remove();
        toast("Post deleted");
        await fetchProfileAndPosts(true);
      } catch (err) {
        toast(err.message || "Delete failed");
      }
    };

    document.body.appendChild(backdrop);
  }

  // ===== 6. Main Profile UI Renderer (Exact Screenshot Design) =====
  function isProfileTabActive() {
    const btn = document.querySelector('.bottom-nav-item[data-btab="profile"]');
    return Boolean(btn && btn.classList.contains("active"));
  }

  function renderProfileView() {
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel || !isProfileTabActive()) {
      document.body.classList.remove("tc-pro-profile-open");
      return;
    }

    isRenderingProfile = true;
    document.body.classList.remove("tc-pro-settings-open");
    document.body.classList.add("tc-pro-profile-open");
    panel.classList.remove("hidden", "tc-pro-settings-panel");
    panel.classList.add("tc-pro-profile-panel");

    const u = profileUser || {
      name: "Loading...",
      username: "",
      phone: "",
      bio: "",
      avatarUrl: "",
      color: "linear-gradient(135deg,#6366f1,#3b82f6)"
    };

    const avatarInner = u.avatarUrl
      ? `<img src="${esc(u.avatarUrl)}" alt="${esc(u.name)}" class="tc-pf-av-img" />`
      : `<div class="tc-pf-av-fallback" style="background:${esc(u.color)}">${esc((u.name || "U").trim()[0].toUpperCase())}</div>`;

    const visiblePosts = profilePosts.filter((p) => (postsSubTab === "archived" ? p.archived : !p.archived));

    const postsContentHtml = isLoadingData && !profilePosts.length
      ? `<div class="tc-pf-empty-sub" style="padding:26px 0;">Loading posts...</div>`
      : visiblePosts.length === 0
      ? `
        <div class="tc-pf-empty">
          <div class="tc-pf-empty-title">${postsSubTab === "archived" ? "No archived posts..." : "No posts yet..."}</div>
          <div class="tc-pf-empty-sub">${
            postsSubTab === "archived"
              ? "Archived photos and videos will appear here"
              : "Publish photos and videos to display on your profile page"
          }</div>
        </div>
      `
      : `
        <div class="tc-pf-grid">
          ${visiblePosts
            .map((post) => {
              if (post.mediaUrl) {
                if (isVideoUrl(post.mediaUrl)) {
                  return `
                    <button type="button" class="tc-pf-tile" data-post-id="${post.id}">
                      <video src="${esc(post.mediaUrl)}#t=0.1" preload="metadata" muted playsinline></video>
                      <span class="tc-pf-vid-badge">${ICONS.play}</span>
                    </button>
                  `;
                }
                return `
                  <button type="button" class="tc-pf-tile" data-post-id="${post.id}">
                    <img src="${esc(post.mediaUrl)}" alt="Post" loading="lazy" />
                  </button>
                `;
              }
              return `
                <button type="button" class="tc-pf-tile tc-pf-tile-txt" data-post-id="${post.id}" style="background:${esc(post.bg)};">
                  <span>${esc(post.caption.slice(0, 60))}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;

    panel.innerHTML = `
      <div class="tc-pf-root">
        <div class="tc-pf-topbar">
          <button type="button" class="tc-st-float-btn" id="tcPfQrBtn" title="QR Code">${ICONS.qr}</button>
          <button type="button" class="tc-st-float-btn" id="tcPfMoreBtn" title="More">${ICONS.dots}</button>
          <div class="tc-st-more-menu hidden" id="tcPfMoreMenu">
            <button type="button" data-pf-more="photo">📷 Set Profile Photo</button>
            ${u.avatarUrl ? `<button type="button" data-pf-more="rmphoto">🗑️ Remove Photo</button>` : ""}
            <button type="button" data-pf-more="edit">✏️ Edit Info</button>
            <button type="button" data-pf-more="post">➕ Add a Post</button>
            <button type="button" data-pf-more="settings">⚙️ Settings</button>
          </div>
        </div>

        <div class="tc-pf-hero">
          <div class="tc-pf-avatar" id="tcPfAvatarTap">${avatarInner}</div>
          <div class="tc-pf-name">${esc(u.name)}</div>
          <div class="tc-pf-status">${navigator.onLine ? "online" : "offline"}</div>
        </div>

        <div class="tc-pf-actions">
          <button type="button" class="tc-pf-act-card" id="tcPfSetPhotoBtn">
            <span class="tc-pf-act-ico">${ICONS.camPlus}</span>
            <span>Set Photo</span>
          </button>
          <button type="button" class="tc-pf-act-card" id="tcPfEditInfoBtn">
            <span class="tc-pf-act-ico">${ICONS.edit}</span>
            <span>Edit Info</span>
          </button>
          <button type="button" class="tc-pf-act-card" id="tcPfSettingsBtn">
            <span class="tc-pf-act-ico">${ICONS.gear}</span>
            <span>Settings</span>
          </button>
        </div>

        <div class="tc-pf-info-card">
          ${
            u.phone
              ? `
                <div class="tc-pf-info-row" data-copy-val="${esc(u.phone)}" data-copy-lbl="Phone number">
                  <div class="tc-pf-info-val">${esc(u.phone)}</div>
                  <div class="tc-pf-info-lbl">Mobile</div>
                </div>
              `
              : ""
          }
          ${
            u.username
              ? `
                <div class="tc-pf-info-row" data-copy-val="@${esc(u.username)}" data-copy-lbl="Username">
                  <div class="tc-pf-info-val">@${esc(u.username)}</div>
                  <div class="tc-pf-info-lbl">Username</div>
                </div>
              `
              : ""
          }
          ${
            u.bio
              ? `
                <div class="tc-pf-info-row" data-copy-val="${esc(u.bio)}" data-copy-lbl="Bio">
                  <div class="tc-pf-info-val">${esc(u.bio)}</div>
                  <div class="tc-pf-info-lbl">Bio</div>
                </div>
              `
              : ""
          }
        </div>

        <div class="tc-pf-tabs-wrap">
          <div class="tc-pf-tabs">
            <button type="button" class="tc-pf-tab ${postsSubTab === "active" ? "active" : ""}" data-pf-tab="active">Posts</button>
            <button type="button" class="tc-pf-tab ${postsSubTab === "archived" ? "active" : ""}" data-pf-tab="archived">Archived Posts</button>
          </div>
        </div>

        ${postsContentHtml}

        <div class="tc-pf-add-wrap">
          <button type="button" class="tc-pf-add-btn" id="tcPfAddPostBtn">
            ${ICONS.camera}<span>Add a post</span>
          </button>
        </div>
      </div>
    `;

    // Bindings
    panel.querySelector("#tcPfQrBtn").onclick = openProfileQrModal;

    const moreMenu = panel.querySelector("#tcPfMoreMenu");
    panel.querySelector("#tcPfMoreBtn").onclick = (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle("hidden");
    };
    moreMenu.onclick = (e) => {
      const btn = e.target.closest("[data-pf-more]");
      if (!btn) return;
      moreMenu.classList.add("hidden");
      const act = btn.dataset.pfMore;
      if (act === "photo") pickProfilePhoto();
      else if (act === "rmphoto") removeProfilePhoto();
      else if (act === "edit") openEditInfoModal();
      else if (act === "post") openAddPostModal();
      else if (act === "settings") {
        if (window.TCProSettings) window.TCProSettings.openSettings();
      }
    };

    panel.querySelector("#tcPfAvatarTap").onclick = () => {
      if (u.avatarUrl && window.TCChatEnhancements) {
        window.TCChatEnhancements.openMediaViewer("photo", u.avatarUrl, u.name);
      } else {
        pickProfilePhoto();
      }
    };

    panel.querySelector("#tcPfSetPhotoBtn").onclick = pickProfilePhoto;
    panel.querySelector("#tcPfEditInfoBtn").onclick = openEditInfoModal;
    panel.querySelector("#tcPfSettingsBtn").onclick = () => {
      if (window.TCProSettings) window.TCProSettings.openSettings();
      else document.querySelector('.bottom-nav-item[data-btab="settings"]')?.click();
    };

    panel.querySelectorAll(".tc-pf-info-row[data-copy-val]").forEach((row) => {
      row.onclick = () => {
        navigator.clipboard?.writeText(row.dataset.copyVal).catch(() => {});
        toast(`${row.dataset.copyLbl} copied`);
      };
    });

    panel.querySelectorAll("[data-pf-tab]").forEach((tbtn) => {
      tbtn.onclick = () => {
        postsSubTab = tbtn.dataset.pfTab;
        renderProfileView();
      };
    });

    panel.querySelectorAll(".tc-pf-tile[data-post-id]").forEach((tile) => {
      tile.onclick = () => {
        const post = profilePosts.find((p) => String(p.id) === String(tile.dataset.postId));
        if (post) openPostViewer(post);
      };
    });

    panel.querySelector("#tcPfAddPostBtn").onclick = openAddPostModal;

    isRenderingProfile = false;
  }

  function scheduleProfileMount() {
    setTimeout(() => {
      if (!isProfileTabActive()) {
        document.body.classList.remove("tc-pro-profile-open");
        const panel = document.getElementById("sidebar-tab-panel");
        if (panel) panel.classList.remove("tc-pro-profile-panel");
        return;
      }
      renderProfileView();
      fetchProfileAndPosts(true);
    }, 15);
  }

  document.addEventListener(
    "click",
    (e) => {
      const btab = e.target.closest(".bottom-nav-item[data-btab]");
      if (!btab) return;
      if (btab.dataset.btab === "profile") {
        scheduleProfileMount();
      } else {
        document.body.classList.remove("tc-pro-profile-open");
        const panel = document.getElementById("sidebar-tab-panel");
        if (panel) panel.classList.remove("tc-pro-profile-panel");
      }
    },
    true
  );

  // Outside click par 3-dots menu band karein
  document.addEventListener("click", () => {
    const m = document.getElementById("tcPfMoreMenu");
    if (m) m.classList.add("hidden");
  });

  async function initProProfile() {
    await fetchProfileAndPosts(true);

    // Agar bottomNav.js ka async load panel overwrite kare to Pro Profile foran wapas lagayein
    const panel = document.getElementById("sidebar-tab-panel");
    if (panel) {
      const obs = new MutationObserver(() => {
        if (isRenderingProfile) return;
        if (isProfileTabActive() && !panel.querySelector(".tc-pf-root")) {
          renderProfileView();
        }
      });
      obs.observe(panel, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initProProfile);
  } else {
    initProProfile();
  }

  window.TCProProfile = {
    refresh: () => fetchProfileAndPosts(true),
    openAddPost: openAddPostModal
  };
})();
;
/* === js/smoothRenderFix.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const SNAP_PREFIX = "tc_instant_chats_v1_";

  let firstServerSyncDone = false;
  let lastSnapshotSavedAt = 0;

  // ===== Helpers =====
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function getActiveToken() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k.startsWith(SNAP_PREFIX) || k === "tc_offline_token_sig") {
        continue;
      }
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k ? v : "";
      }
    }
    const cachedKey = localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt";
    return localStorage.getItem(cachedKey) || "";
  }

  function getSnapshotKey() {
    const tok = getActiveToken();
    return tok ? `${SNAP_PREFIX}${hashStr(tok)}` : "";
  }

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function getActiveChatSafe() {
    const st = getStoreObj();
    if (!st) return null;
    if (typeof st.getActiveChat === "function") return st.getActiveChat();
    if (typeof st.getState === "function") {
      const s = st.getState();
      return (s.chats || []).find((c) => String(c.id) === String(s.activeChatId)) || null;
    }
    return null;
  }

  // ===== 1. Instant Chat Snapshot (Eliminates Startup "No chats" Flash) =====
  function compactChatForCache(chat) {
    const rawMsgs = Array.isArray(chat.messages) ? chat.messages : [];
    const msgs = rawMsgs
      .filter((m) => {
        if (!m) return false;
        const idStr = String(m.id || "");
        if (m._pending || idStr.startsWith("temp_") || m.status === "sending" || m.status === "failed") return false;
        return true;
      })
      .slice(-25);
    const cleanMsgs = msgs.map((m) => {
      let att = m.attachment || null;
      if (att && typeof att.src === "string" && att.src.startsWith("data:") && att.src.length > 2000) {
        att = { ...att, src: "" };
      }
      return {
        id: m.id,
        sender: m.sender,
        senderName: m.senderName || "",
        text: m.text || "",
        time: m.time || "",
        timestamp: Number(m.timestamp) || 0,
        status: m.status || "",
        edited: Boolean(m.edited),
        silent: Boolean(m.silent),
        replyTo: m.replyTo || null,
        reactions: m.reactions || null,
        attachment: att,
        ttlSeconds: m.ttlSeconds || null,
        expiresAt: m.expiresAt || null
      };
    });

    return {
      id: chat.id,
      type: chat.type || "personal",
      name: chat.name || "",
      username: chat.username || "",
      avatarUrl: chat.avatarUrl || "",
      color: chat.color || "",
      initials: chat.initials || "",
      online: Boolean(chat.online),
      statusText: chat.statusText || "",
      unread: Number(chat.unreadCount ?? chat.unread) || 0,
      unreadCount: Number(chat.unreadCount ?? chat.unread) || 0,
      pinned: Boolean(chat.pinned),
      muted: Boolean(chat.muted),
      archived: Boolean(chat.archived),
      lastMessage: chat.lastMessage || "",
      lastTime: chat.lastTime || "",
      lastTimestamp: Number(chat.lastTimestamp) || 0,
      peerUserId: chat.peerUserId || chat.otherUserId || null,
      messages: cleanMsgs
    };
  }

  function saveChatsSnapshot(force = false) {
    const key = getSnapshotKey();
    if (!key) return;
    const now = Date.now();
    if (!force && now - lastSnapshotSavedAt < 3500) return;

    const st = getStoreObj();
    if (!st || typeof st.getState !== "function") return;
    const chats = st.getState().chats;
    if (!Array.isArray(chats) || chats.length === 0) return;

    try {
      const payload = chats.slice(0, 45).map(compactChatForCache);
      localStorage.setItem(key, JSON.stringify({ ts: now, chats: payload }));
      lastSnapshotSavedAt = now;
    } catch (_) {
      // Storage full ho to chota snapshot save karein
      try {
        const tiny = chats.slice(0, 20).map((c) => ({ ...compactChatForCache(c), messages: [] }));
        localStorage.setItem(key, JSON.stringify({ ts: now, chats: tiny }));
      } catch (__) {}
    }
  }

  function loadChatsSnapshot() {
    const key = getSnapshotKey();
    if (!key) return null;
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      if (parsed && Array.isArray(parsed.chats) && parsed.chats.length > 0) {
        let cleanedAny = false;
        const sanitized = parsed.chats.map((c) => {
          if (!c || !Array.isArray(c.messages)) return c;
          const filtered = c.messages.filter((m) => {
            if (!m) return false;
            const idStr = String(m.id || "");
            if (m._pending || idStr.startsWith("temp_") || m.status === "sending" || m.status === "failed") {
              cleanedAny = true;
              return false;
            }
            return true;
          });
          return { ...c, messages: filtered };
        });
        if (cleanedAny) {
          try {
            localStorage.setItem(key, JSON.stringify({ ts: parsed.ts || Date.now(), chats: sanitized }));
          } catch (_) {}
        }
        return sanitized;
      }
    } catch (_) {}
    return null;
  }

  function hydrateChatsInstantly() {
    const st = getStoreObj();
    if (!st || typeof st.getState !== "function") return false;
    const state = st.getState();
    if (Array.isArray(state.chats) && state.chats.length > 0) return true;

    const snap = loadChatsSnapshot();
    if (!snap) return false;

    state.chats = snap;
    if (window.App && typeof window.App.renderAll === "function") {
      window.App.renderAll();
    }
    return true;
  }

  // First-time users ke liye "No chats" ke bajaye smooth loading skeleton
  function buildSkeletonHtml() {
    const rows = [];
    for (let i = 0; i < 7; i++) {
      rows.push(`
        <div class="tc-skel-row">
          <div class="tc-skel-av"></div>
          <div class="tc-skel-lines">
            <div class="tc-skel-line w-60"></div>
            <div class="tc-skel-line w-85"></div>
          </div>
        </div>
      `);
    }
    return `<div class="tc-skel-wrap" id="tcChatsSkeleton">${rows.join("")}</div>`;
  }

  function guardEmptyChatList() {
    const list = document.getElementById("chat-list");
    if (!list) return;

    const applyGuard = () => {
      if (firstServerSyncDone) return;
      if (!getActiveToken()) return;

      const searchInp = document.getElementById("search-input") || document.getElementById("global-search");
      if (searchInp && searchInp.value.trim()) return;

      const hasRealItems = Boolean(list.querySelector(".chat-item, [data-chat-id]"));
      if (hasRealItems) return;

      // Agar local snapshot maujood hai to foran dikhayein
      if (hydrateChatsInstantly()) return;

      // Warna "No chats" ki jagah smooth shimmer skeleton dikhayein
      if (!list.querySelector("#tcChatsSkeleton")) {
        list.innerHTML = buildSkeletonHtml();
      }
    };

    applyGuard();
    const obs = new MutationObserver(() => applyGuard());
    obs.observe(list, { childList: true });

    // Safety fallback: 5.5 second baad agar waqai 0 chats hon to normal empty state allow karein
    setTimeout(() => {
      if (!firstServerSyncDone) {
        firstServerSyncDone = true;
        if (list.querySelector("#tcChatsSkeleton") && window.App && typeof window.App.renderAll === "function") {
          window.App.renderAll();
        }
      }
    }, 5500);
  }

  // Track /api/chats sync completion & auto-save fresh snapshot
  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const method = ((init && init.method) || "GET").toUpperCase();
    const promise = origFetch(input, init);

    if (method === "GET" && /\/api\/chats(\?|$)/.test(url)) {
      promise
        .then((res) => {
          if (res && res.ok) {
            firstServerSyncDone = true;
            setTimeout(() => saveChatsSnapshot(true), 200);
          }
        })
        .catch(() => {});
    } else if (method === "GET" && /\/api\/chats\/[^/]+\/messages/.test(url)) {
      promise
        .then((res) => {
          if (res && res.ok) {
            setTimeout(() => saveChatsSnapshot(false), 250);
          }
        })
        .catch(() => {});
    }
    return promise;
  };

  // ===== 2. Smart DOM Diffing on #messages-container (Stops Chat Screen Fluctuation) =====
  function patchRowInPlace(existingRow, newRow) {
    const oldBubble = existingRow.querySelector(":scope > .msg-bubble");
    const newBubble = newRow.querySelector(":scope > .msg-bubble");
    if (!oldBubble || !newBubble) {
      existingRow.innerHTML = newRow.innerHTML;
      return;
    }

    // Check karein ke photo/video/voice src wahi hai to media element ko bilkul touch na karein (zero blink!)
    const oldMedia = oldBubble.querySelector(".msg-media-wrap");
    const newMedia = newBubble.querySelector(".msg-media-wrap");
    const oldVoice = oldBubble.querySelector(".msg-voice-card");
    const newVoice = newBubble.querySelector(".msg-voice-card");

    const sameMedia =
      oldMedia &&
      newMedia &&
      oldMedia.getAttribute("data-media-src") === newMedia.getAttribute("data-media-src");
    const sameVoice =
      oldVoice &&
      newVoice &&
      oldVoice.getAttribute("data-voice-src") === newVoice.getAttribute("data-voice-src");

    if (sameMedia || sameVoice) {
      const syncPart = (selector) => {
        const oEl = oldBubble.querySelector(selector);
        const nEl = newBubble.querySelector(selector);
        if (oEl && nEl) {
          if (oEl.innerHTML !== nEl.innerHTML) oEl.innerHTML = nEl.innerHTML;
        } else if (!oEl && nEl) {
          const meta = oldBubble.querySelector(".msg-meta");
          oldBubble.insertBefore(nEl.cloneNode(true), meta || null);
        } else if (oEl && !nEl) {
          oEl.remove();
        }
      };
      syncPart(".msg-text");
      syncPart(".msg-reactions");
      syncPart(".msg-meta");
      return;
    }

    // Pure text bubble update (checkbox sibling safe rehta hai)
    oldBubble.innerHTML = newBubble.innerHTML;
  }

  function installAntiFlickerPatcher() {
    const container = document.getElementById("messages-container");
    if (!container || container._tcPatched) return;

    const protoDesc =
      Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML") ||
      Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerHTML");
    if (!protoDesc || !protoDesc.set || !protoDesc.get) return;

    const nativeGet = protoDesc.get;
    const nativeSet = protoDesc.set;

    Object.defineProperty(container, "innerHTML", {
      configurable: true,
      get() {
        return nativeGet.call(this);
      },
      set(html) {
        const activeChat = getActiveChatSafe();
        const curChatId = activeChat ? String(activeChat.id) : "";
        const prevChatId = this.dataset.tcChatId || "";
        const htmlStr = String(html || "");

        // Nayi chat open hui ya empty/bot-intro screen hai -> normal full render
        const hasMsgRow = htmlStr.includes("data-msg-id=");
        const hasExistingRows = Boolean(this.querySelector(".msg-row[data-msg-id]"));

        if (!curChatId || curChatId !== prevChatId || !hasMsgRow || !hasExistingRows) {
          nativeSet.call(this, htmlStr);
          this.dataset.tcChatId = curChatId;
          this.querySelectorAll(":scope > .msg-row[data-msg-id]").forEach((r) => {
            r.dataset.tcRawHtml = r.innerHTML;
          });
          return;
        }

        const _ld = document.getElementById("tcMsgLoadNotice");
        if (_ld && _ld.parentNode === this) _ld.remove();

        // Same chat re-render -> Smart DOM diffing (0 blink, 0 scroll jump)
        const distFromBottom = this.scrollHeight - this.scrollTop - this.clientHeight;
        const wasNearBottom = distFromBottom < 110;
        const savedScrollTop = this.scrollTop;

        const tmp = document.createElement("div");
        nativeSet.call(tmp, htmlStr);
        const newChildren = Array.from(tmp.children);

        const existingMap = new Map();
        let existingDivider = null;
        for (const ch of Array.from(this.children)) {
          const mid = ch.getAttribute("data-msg-id");
          if (mid) existingMap.set(mid, ch);
          else if (!existingDivider && ch.classList.contains("date-divider")) existingDivider = ch;
        }

        const newIds = new Set();
        for (const n of newChildren) {
          const mid = n.getAttribute("data-msg-id");
          if (mid) newIds.add(mid);
        }

        // Deleted ya replace hue old rows hatayein
        for (const [mid, oldNode] of existingMap.entries()) {
          if (!newIds.has(mid)) oldNode.remove();
        }

        let appendedNewMsg = false;

        // Har node ko bina untouched nodes hilaye exact position par rakhein
        for (let i = 0; i < newChildren.length; i++) {
          const newNode = newChildren[i];
          const mid = newNode.getAttribute("data-msg-id");
          let nodeToKeep = null;

          if (mid && existingMap.has(mid)) {
            nodeToKeep = existingMap.get(mid);
            const rawNew = newNode.innerHTML;
            if (nodeToKeep.dataset.tcRawHtml !== rawNew) {
              patchRowInPlace(nodeToKeep, newNode);
              nodeToKeep.dataset.tcRawHtml = rawNew;
            }
            // Search highlight sync karein
            nodeToKeep.classList.toggle("highlight", newNode.classList.contains("highlight"));
          } else if (
            !mid &&
            newNode.classList.contains("date-divider") &&
            existingDivider &&
            existingDivider.textContent === newNode.textContent
          ) {
            nodeToKeep = existingDivider;
          } else {
            nodeToKeep = newNode;
            if (mid) {
              nodeToKeep.dataset.tcRawHtml = newNode.innerHTML;
              appendedNewMsg = true;
            }
          }

          if (this.children[i] !== nodeToKeep) {
            this.insertBefore(nodeToKeep, this.children[i] || null);
          }
        }

        // Extra leftover nodes clean karein
        while (this.children.length > newChildren.length) {
          this.lastElementChild.remove();
        }

        // Scroll ko stable rakhein (outgoing new message par hamesha bottom par layein)
        const lastChildEl = this.lastElementChild;
        const appendedMine =
          appendedNewMsg &&
          Boolean(
            lastChildEl &&
              (lastChildEl.classList.contains("outgoing") ||
                lastChildEl.classList.contains("msg-out") ||
                lastChildEl.classList.contains("sent") ||
                lastChildEl.classList.contains("from-me") ||
                lastChildEl.getAttribute("data-sender") === "me")
          );
        if ((wasNearBottom && appendedNewMsg) || appendedMine) {
          this.scrollTop = this.scrollHeight;
        } else if (!wasNearBottom) {
          this.scrollTop = savedScrollTop;
        }
      }
    });

    container._tcPatched = true;
  }

  // ===== 3. Prevent Unwanted Scroll Jumps & Coalesce Rapid Render Bursts =====
  function wrapChatAndAppRenders() {
    if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function" && !window.ChatUI._tcWrapped) {
      const origRender = window.ChatUI.renderActiveChat.bind(window.ChatUI);
      let lastChatIdSeen = "";
      let lastMsgCountSeen = 0;

      window.ChatUI.renderActiveChat = function (keepScroll) {
        const container = document.getElementById("messages-container");
        const chat = getActiveChatSafe();
        const curId = chat ? String(chat.id) : "";
        const msgs = (chat && chat.messages) || [];
        const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;

        let effectiveKeepScroll = Boolean(keepScroll);

        // Agar user purane messages parh raha hai aur background update aaye to neeche jump na kare
        if (!effectiveKeepScroll && container && curId && curId === lastChatIdSeen) {
          const distFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
          const userSentNew = Boolean(lastMsg && lastMsg.sender === "me" && (msgs.length > lastMsgCountSeen || lastMsg._pending || (lastMsg._justConfirmedAt && Date.now() - lastMsg._justConfirmedAt < 4000)));
          if (distFromBottom > 140 && !userSentNew) {
            effectiveKeepScroll = true;
          }
        }

        lastChatIdSeen = curId;
        lastMsgCountSeen = msgs.length;
        return origRender(effectiveKeepScroll);
      };
      window.ChatUI._tcWrapped = true;
    }

    // Multiple WebSocket events ek hi second mein aayein to 1 smooth frame mein render karein
    if (window.App && typeof window.App.renderAll === "function" && !window.App._tcWrapped) {
      const origAll = window.App.renderAll.bind(window.App);
      let rafId = 0;
      window.App.renderAll = function () {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          origAll();
          clearTimeout(window._tcSnapTimer);
          window._tcSnapTimer = setTimeout(() => {
            if (window._tcIsScrolling) return;
            if (typeof requestIdleCallback === "function") {
              requestIdleCallback(() => saveChatsSnapshot(false), { timeout: 2000 });
            } else {
              saveChatsSnapshot(false);
            }
          }, 1200);
        });
      };
      window.App._tcWrapped = true;
    }
  }

  // ===== Init =====
  function boot() {
    installAntiFlickerPatcher();
    wrapChatAndAppRenders();
    hydrateChatsInstantly();
    guardEmptyChatList();

    // Agar liveBridge thodi der baad ChatUI/App ready kare to dobara check kar lein
    setTimeout(() => {
      installAntiFlickerPatcher();
      wrapChatAndAppRenders();
    }, 350);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveChatsSnapshot(true);
  });
  window.addEventListener("pagehide", () => saveChatsSnapshot(true));
})();
;
/* === js/optimisticSend.js === */
(() => {
  "use strict";

  const resolvedTempIds = new Set();
  const activeInFlightTempIds = new Set();

  function extractTempCreatedAt(m) {
    if (!m) return 0;
    const direct = Number(m._createdAt || m.timestamp || 0);
    if (Number.isFinite(direct) && direct > 1000000000000) return direct;
    const match = String(m._tempId || m.id || "").match(/^temp_(\d{10,})_/);
    return match ? Number(match[1]) : 0;
  }

  function sortMessagesClean(list) {
    if (!Array.isArray(list) || list.length < 2) return list;
    list.sort((a, b) => {
      const aId = String(a && a.id || "");
      const bId = String(b && b.id || "");
      const aLivePend = Boolean(a && a._pending && activeInFlightTempIds.has(a._tempId || aId));
      const bLivePend = Boolean(b && b._pending && activeInFlightTempIds.has(b._tempId || bId));
      if (aLivePend && bLivePend) return extractTempCreatedAt(a) - extractTempCreatedAt(b);
      if (aLivePend !== bLivePend) return aLivePend ? 1 : -1;
      const aNum = Number(aId);
      const bNum = Number(bId);
      const aOk = Number.isFinite(aNum) && aNum > 0;
      const bOk = Number.isFinite(bNum) && bNum > 0;
      if (aOk && bOk && aNum !== bNum) return aNum - bNum;
      return (extractTempCreatedAt(a) || Number(a && a.timestamp || 0)) - (extractTempCreatedAt(b) || Number(b && b.timestamp || 0));
    });
    return list;
  }
  const pendingRawUploads = new Map(); // chatId -> tempId (for uiFixes + button)

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function getActiveChatId() {
    const st = getStoreObj();
    if (!st) return "";
    if (typeof st.getState === "function" && st.getState().activeChatId) {
      return String(st.getState().activeChatId);
    }
    if (typeof st.getActiveChat === "function") {
      const c = st.getActiveChat();
      if (c && c.id) return String(c.id);
    }
    return "";
  }

  function getChatSafe(cid) {
    const st = getStoreObj();
    if (!st) return null;
    if (typeof st.getChatById === "function") {
      const c = st.getChatById(String(cid));
      if (c) return c;
    }
    if (typeof st.getState === "function") {
      return (st.getState().chats || []).find((c) => String(c.id) === String(cid)) || null;
    }
    return null;
  }

  function formatNowTime() {
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${m} ${ampm}`;
  }

  function formatFileSize(bytes) {
    if (!bytes) return "";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function buildAttachmentMeta(name, mime, sizeBytes, localUrl) {
    const fname = name || "file";
    const ftype = (mime || "").toLowerCase();
    const lower = fname.toLowerCase();

    const isImg =
      ftype.startsWith("image/") || /\.(jpg|jpeg|png|gif|webp|jfif)$/.test(lower);
    const isVid =
      ftype.startsWith("video/") || /\.(mp4|mov|m4v|mkv|3gp|avi)$/.test(lower);
    const isAud =
      !isVid &&
      (ftype.startsWith("audio/") || /\.(wav|webm|ogg|opus|mp3|m4a|aac)$/.test(lower));

    const type = isImg ? "photo" : isVid ? "video" : isAud ? "voice" : "file";
    const label = isImg ? "Photo" : isVid ? "Video" : isAud ? "Voice message" : fname;

    return {
      type,
      name: fname,
      size: formatFileSize(sizeBytes),
      src: localUrl || "",
      label,
      duration: isAud ? "0:01" : undefined,
      _uploading: true
    };
  }

  function scrollMessagesToBottom() {
    const el =
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages") ||
      document.querySelector(".messages-container");
    if (el) {
      el.scrollTop = el.scrollHeight;
      requestAnimationFrame(() => {
        el.scrollTop = el.scrollHeight;
      });
    }
  }

  function refreshChatUI(cid, scrollDown) {
    const activeId = getActiveChatId();
    if (activeId && String(activeId) === String(cid) && window.ChatUI) {
      window.ChatUI.renderActiveChat(!scrollDown);
      if (scrollDown) scrollMessagesToBottom();
    }
    if (window.App && typeof window.App.renderAll === "function") {
      window.App.renderAll();
    }
  }

  function releaseBlobLater(url) {
    if (url && url.startsWith("blob:")) {
      setTimeout(() => {
        try { URL.revokeObjectURL(url); } catch (_) {}
      }, 4500);
    }
  }

  // ===== 1. Push Instant Optimistic Message =====
  function pushPending(cid, msgData = {}) {
    const chat = getChatSafe(cid);
    if (!chat) return null;

    if (!Array.isArray(chat.messages)) chat.messages = [];
    const tempId = `temp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    let att = null;
    let localUrl = "";
    if (msgData.attachment) {
      att = { ...msgData.attachment };
      const srcStr = String(att.src || "");
      if (srcStr.startsWith("blob:")) localUrl = srcStr;
      if (att._uploading === undefined) {
        att._uploading = Boolean(srcStr.startsWith("blob:") || srcStr.startsWith("data:") || att.type === "voice");
      }
    }

    const pendingMsg = {
      id: tempId,
      _tempId: tempId,
      _pending: true,
      _localUrl: localUrl,
      sender: "me",
      text: msgData.text || "",
      _origText: (msgData.text || "").trim(),
      _createdAt: Date.now(),
      replyTo: msgData.replyTo || null,
      attachment: att,
      poll: msgData.poll || null,
      silent: Boolean(msgData.silent),
      time: formatNowTime(),
      timestamp: Date.now(),
      status: "sending"
    };

    activeInFlightTempIds.add(tempId);
    chat.messages.push(pendingMsg);

    const preview =
      pendingMsg.text ||
      (att ? `📎 ${att.label || att.name || "Media"}` : "Message");
    chat.lastMessage = preview.replace(/\n/g, " ").slice(0, 70);
    chat.lastSender = "You";
    chat.lastTime = pendingMsg.time;
    chat.lastTimestamp = pendingMsg.timestamp;

    refreshChatUI(cid, true);
    return tempId;
  }

  function pushPendingFile(cid, file, caption = "") {
    if (!file) return null;
    const localUrl = URL.createObjectURL(file);
    const att = buildAttachmentMeta(file.name, file.type, file.size, localUrl);
    return pushPending(cid, { text: caption || "", attachment: att });
  }

  // ===== 2. Upgrade Pending Bubble When Server Confirms (HTTP POST) =====
  function markSent(cid, tempId, serverMsg) {
    const chat = getChatSafe(cid);
    if (!chat) return;
    if (!Array.isArray(chat.messages)) chat.messages = [];

    const nowMs = Date.now();
    const idx = tempId
      ? chat.messages.findIndex((m) => m._tempId === tempId || String(m.id) === String(tempId))
      : -1;

    if (tempId && resolvedTempIds.has(tempId) && idx === -1) {
      // Ensure serverMsg still exists even if loadChatMessages wiped it
      if (serverMsg && serverMsg.id && !chat.messages.some((m) => String(m.id) === String(serverMsg.id))) {
        chat.messages.push({ ...serverMsg, status: serverMsg.status || "sent", _justConfirmedAt: nowMs });
        refreshChatUI(cid, true);
      }
      return;
    }

    if (idx === -1) {
      // Temp bubble missing (e.g. race with loadChatMessages) -> insert confirmed message directly
      if (serverMsg && serverMsg.id) {
        if (!chat.messages.some((m) => String(m.id) === String(serverMsg.id))) {
          chat.messages.push({ ...serverMsg, status: serverMsg.status || "sent", _justConfirmedAt: nowMs });
        }
        if (tempId) { resolvedTempIds.add(tempId); activeInFlightTempIds.delete(tempId); }
        refreshChatUI(cid, true);
      }
      return;
    }

    const old = chat.messages[idx];
    if (tempId) resolvedTempIds.add(tempId);

    if (serverMsg && serverMsg.id) {
      const existingIdx = chat.messages.findIndex((m, i) => i !== idx && String(m.id) === String(serverMsg.id));
      if (existingIdx !== -1) {
        chat.messages[existingIdx] = {
          ...chat.messages[existingIdx],
          ...serverMsg,
          status: serverMsg.status || "sent",
          _justConfirmedAt: nowMs
        };
        chat.messages.splice(idx, 1);
      } else {
        chat.messages[idx] = {
          ...serverMsg,
          status: serverMsg.status || "sent",
          _justConfirmedAt: nowMs
        };
      }
      releaseBlobLater(old._localUrl);
    } else {
      old._pending = false;
      old._justConfirmedAt = nowMs;
      old.status = "sent";
      if (old.attachment) delete old.attachment._uploading;
    }

    sortMessagesClean(chat.messages);
    refreshChatUI(cid, false);
  }

  // ===== 3. Mark Failed If Upload/Send Fails =====
  function markFailed(cid, tempId) {
    if (!tempId) return;
    const chat = getChatSafe(cid);
    if (!chat || !Array.isArray(chat.messages)) return;

    const m = chat.messages.find((x) => x._tempId === tempId || String(x.id) === String(tempId));
    if (!m) return;

    activeInFlightTempIds.delete(tempId);
    m._pending = false;
    m.status = "failed";
    if (m.attachment) delete m.attachment._uploading;
    refreshChatUI(cid, false);
  }

  // ===== 4. Deduplicate Incoming WebSocket "new_message" Against Pending Bubble =====
  function reconcileIncoming(cid, serverMsg) {
    const chat = getChatSafe(cid);
    if (!chat || !Array.isArray(chat.messages) || !serverMsg) return false;

    const sid = String(serverMsg.id);
    const alreadyIdx = chat.messages.findIndex((m) => String(m.id) === sid);
    if (alreadyIdx !== -1) {
      chat.messages[alreadyIdx] = { ...chat.messages[alreadyIdx], ...serverMsg };
      return true;
    }

    const now = Date.now();
    const sText = (serverMsg.text || "").trim();
    const sHasAtt = Boolean(serverMsg.attachment);
    const sType = sHasAtt ? (serverMsg.attachment.type || "") : "";

    let matchIdx = -1;
    for (let i = 0; i < chat.messages.length; i++) {
      const m = chat.messages[i];
      const isCandidate =
        m.sender === "me" &&
        (m._pending || (m._justConfirmedAt && now - m._justConfirmedAt < 10000));
      if (!isCandidate) continue;

      const mHasAtt = Boolean(m.attachment);
      if (sHasAtt !== mHasAtt) continue;

      if (sHasAtt) {
        const mType = m.attachment.type || "";
        if (mType === sType || !sType || !mType) {
          matchIdx = i;
          break;
        }
      } else if ((m.text || "").trim() === sText) {
        matchIdx = i;
        break;
      }
    }

    if (matchIdx === -1) return false;

    const old = chat.messages[matchIdx];
    if (old._tempId) { resolvedTempIds.add(old._tempId); activeInFlightTempIds.delete(old._tempId); }
    activeInFlightTempIds.delete(String(old.id || ""));
    chat.messages[matchIdx] = {
      ...serverMsg,
      status: serverMsg.status || "sent",
      _justConfirmedAt: Date.now()
    };
    releaseBlobLater(old._localUrl);
    sortMessagesClean(chat.messages);
    return true;
  }

  // ===== 5. Auto-Intercept uiFixes.js "+" Binary Upload Button =====
  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const method = ((init && init.method) || "GET").toUpperCase();

    // Case A: uiFixes.js binary /api/upload (X-Filename header)
    if (method === "POST" && /\/api\/upload(\?|$)/.test(url) && init && init.headers) {
      const h = init.headers;
      const xFname = h["X-Filename"] || h["x-filename"];
      const xFtype = h["X-File-Type"] || h["x-file-type"] || "";
      const ctype = (h["Content-Type"] || h["content-type"] || "").toLowerCase();

      if (xFname && ctype === "application/octet-stream" && init.body) {
        const activeCid = getActiveChatId();
        const modalOpen = Boolean(
          document.querySelector(".tc-pro-settings-open, .tc-pro-profile-open, #tcAddPostBackdrop")
        );
        if (activeCid && !modalOpen) {
          let fname = "file";
          try { fname = decodeURIComponent(xFname); } catch (_) { fname = xFname; }
          const blob = new Blob([init.body], { type: xFtype || "application/octet-stream" });
          const localUrl = URL.createObjectURL(blob);
          const att = buildAttachmentMeta(fname, xFtype, blob.size, localUrl);
          const msgInp = document.getElementById("msg-input");
          const cap = msgInp ? msgInp.value.trim() : "";

          const tempId = pushPending(activeCid, { text: cap, attachment: att });
          if (tempId) pendingRawUploads.set(String(activeCid), tempId);

          const p = origFetch(input, init);
          p.then((res) => {
            if (!res.ok && tempId) {
              markFailed(activeCid, tempId);
              pendingRawUploads.delete(String(activeCid));
            }
          }).catch(() => {
            if (tempId) {
              markFailed(activeCid, tempId);
              pendingRawUploads.delete(String(activeCid));
            }
          });
          return p;
        }
      }
    }

    // Case B: Follow-up POST /api/chats/{cid}/messages from uiFixes.js
    const msgPostMatch = method === "POST" && url.match(/\/api\/chats\/([^/]+)\/messages(\?|$)/);
    if (msgPostMatch && pendingRawUploads.has(String(msgPostMatch[1]))) {
      const cid = String(msgPostMatch[1]);
      const tempId = pendingRawUploads.get(cid);
      pendingRawUploads.delete(cid);

      const p = origFetch(input, init);
      p.then((res) => {
        if (!res.ok) {
          markFailed(cid, tempId);
        } else {
          res
            .clone()
            .json()
            .then((data) => {
              if (data && data.message && data.message.id) {
                markSent(cid, tempId, {
                  id: String(data.message.id),
                  sender: "me",
                  text: data.message.text || "",
                  attachment: data.message.attachment || null,
                  time: data.message.time || formatNowTime(),
                  timestamp: data.message.timestamp || Date.now(),
                  status: data.message.status || "sent",
                  ttlSeconds: data.message.ttlSeconds || null,
                  expiresAt: data.message.expiresAt || null
                });
              } else {
                markSent(cid, tempId, null);
              }
            })
            .catch(() => markSent(cid, tempId, null));
        }
      }).catch(() => markFailed(cid, tempId));
      return p;
    }

    return origFetch(input, init);
  };

  // ===== 4B. Reconcile Local Pending/Temp Messages Against Fresh Server List =====
  function reconcileWithServerList(cid, localMsgs, serverMsgs) {
    const list = Array.isArray(localMsgs) ? localMsgs : [];
    const srv = Array.isArray(serverMsgs) ? serverMsgs : [];
    const serverIds = new Set(srv.map((s) => String(s.id)));
    let minServerNumId = Infinity;
    let maxServerNumId = 0;
    for (const s of srv) {
      const n = Number(s.id);
      if (Number.isFinite(n) && n > 0) {
        if (n < minServerNumId) minServerNumId = n;
        if (n > maxServerNumId) maxServerNumId = n;
      }
    }
    const now = Date.now();
    const usedServerIds = new Set();

    const extraLocal = list.filter((m) => {
      if (!m) return false;
      const mid = String(m.id || "");
      if (serverIds.has(mid)) return false;

      const tid = String(m._tempId || (mid.startsWith("temp_") ? mid : ""));
      const isTemp = Boolean(m._pending || mid.startsWith("temp_") || tid.startsWith("temp_") || m.status === "sending" || m.status === "failed");
      if (isTemp) {
        // Only keep temp messages actively in-flight in THIS session; purge all cached/failed/zombie temp_ entries!
        if (!tid || !activeInFlightTempIds.has(tid) || !m._pending) return false;
        if (resolvedTempIds.has(tid) || resolvedTempIds.has(mid)) {
          activeInFlightTempIds.delete(tid);
          return false;
        }

        const createdAt = extractTempCreatedAt(m);
        if (!createdAt || now - createdAt > 60000) {
          activeInFlightTempIds.delete(tid);
          return false;
        }

        const mText = (m.text || "").trim();
        const mOrig = (m._origText || mText).trim();
        const mHasAtt = Boolean(m.attachment);
        const mType = mHasAtt ? (m.attachment.type || "") : "";

        const matchedSrv = srv.find((s) => {
          if (!s || s.sender !== "me") return false;
          const sid = String(s.id);
          if (usedServerIds.has(sid)) return false;
          const sTs = Number(s.timestamp || 0);
          if (createdAt && sTs && Math.abs(sTs - createdAt) > 180000) return false;

          const sHasAtt = Boolean(s.attachment);
          if (mHasAtt !== sHasAtt) return false;
          if (mHasAtt) {
            const sType = s.attachment.type || "";
            return !sType || !mType || sType === mType;
          }
          const sText = (s.text || "").trim();
          return Boolean(sText) && (sText === mText || (mOrig && sText === mOrig));
        });

        if (matchedSrv) {
          usedServerIds.add(String(matchedSrv.id));
          resolvedTempIds.add(tid);
          activeInFlightTempIds.delete(tid);
          releaseBlobLater(m._localUrl);
          return false;
        }
        return true;
      }

      if (m._justConfirmedAt && now - m._justConfirmedAt < 25000) return true;
      const numId = Number(mid);
      if (Number.isFinite(numId) && numId > 0) {
        if (numId > maxServerNumId) return true;
        if (minServerNumId !== Infinity && numId < minServerNumId) return true;
      }
      return false;
    });

    const combined = srv.concat(extraLocal);
    sortMessagesClean(combined);
    return combined;
  }

  window.TCOptimistic = {
    pushPending,
    pushPendingFile,
    markSent,
    markFailed,
    reconcileIncoming,
    reconcileWithServerList,
    sortMessagesClean
  };
})();
;
/* === js/googleAuth.js === */
(() => {
  "use strict";

  const DEFAULT_JWT_KEY = "teleclone_live_jwt";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const MAX_ACCOUNTS = 3;

  const COUNTRIES = [
    { code: "+92", label: "🇵🇰 +92 (Pakistan)" },
    { code: "+91", label: "🇮🇳 +91 (India)" },
    { code: "+971", label: "🇦🇪 +971 (UAE)" },
    { code: "+966", label: "🇸🇦 +966 (Saudi Arabia)" },
    { code: "+44", label: "🇬🇧 +44 (UK)" },
    { code: "+1", label: "🇺🇸 +1 (USA / Canada)" },
    { code: "+90", label: "🇹🇷 +90 (Turkey)" },
    { code: "+60", label: "🇲🇾 +60 (Malaysia)" }
  ];

  const EMAIL_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`;

  const GOOGLE_SVG = `<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#EA4335" d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.08 1.37 15.3 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4.06 3.15C6.31 6.96 8.92 5.04 12 5.04z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.9c2.18-2.01 3.69-4.97 3.69-8.72z"/><path fill="#FBBC05" d="M5.34 14.25A7.19 7.19 0 0 1 4.96 12c0-.78.14-1.54.38-2.25L1.28 6.6A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.06-3.15z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.73-2.9c-1.08.72-2.45 1.16-4.2 1.16-3.08 0-5.69-1.92-6.66-4.6L1.28 17.4C3.25 21.31 7.31 24 12 24z"/></svg>`;

  let activePollTimer = null;
  let activePollSid = "";
  let activePollAction = "login";
  let pendingSetup = null;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function isNativeApk() {
    try {
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function") {
        if (window.Capacitor.isNativePlatform()) return true;
      }
    } catch (_) {}
    return /; wv\)/i.test(navigator.userAgent || "");
  }

  function resolveJwtKey() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return k;
      }
    }
    return localStorage.getItem(JWT_KEY_CACHE) || DEFAULT_JWT_KEY;
  }

  function saveAccountAndLogin(userObj, token) {
    const jwtKey = resolveJwtKey();
    localStorage.setItem(jwtKey, token);
    localStorage.setItem(JWT_KEY_CACHE, jwtKey);

    try {
      const list = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      const arr = Array.isArray(list) ? list : [];
      const uid = String(userObj.id || "");
      const entry = {
        id: uid,
        name: userObj.name || userObj.username || "User",
        username: String(userObj.username || "").replace(/^@/, ""),
        phone: userObj.phone || "",
        bio: userObj.bio || "",
        avatarUrl: userObj.avatarUrl || "",
        color: userObj.avatarColor || "linear-gradient(135deg,#6366f1,#3b82f6)",
        token
      };
      const idx = arr.findIndex((a) => (uid && String(a.id) === uid) || a.token === token);
      if (idx >= 0) arr[idx] = { ...arr[idx], ...entry };
      else if (arr.length < MAX_ACCOUNTS) arr.push(entry);
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(arr.slice(0, MAX_ACCOUNTS)));
    } catch (_) {}

    if ("caches" in window) {
      caches.delete("teleclone-api-v1").catch(() => {});
    }
    toast(`Welcome, ${userObj.name || "User"}!`);
    setTimeout(() => window.location.reload(), 180);
  }

  function makeSid() {
    return `g_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function stopPolling() {
    if (activePollTimer) {
      clearInterval(activePollTimer);
      activePollTimer = null;
    }
    activePollSid = "";
  }

  async function checkPollOnce(sid) {
    if (!sid) return;
    try {
      const res = await fetch(`/api/auth/google/poll?sid=${encodeURIComponent(sid)}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return;

      if (data.status === "login" && data.token && data.user) {
        stopPolling();
        closeAddModal();
        saveAccountAndLogin(data.user, data.token);
      } else if (data.status === "needs_profile" && data.setupToken) {
        stopPolling();
        pendingSetup = {
          setupToken: data.setupToken,
          email: data.email || "",
          name: data.name || "",
          picture: data.picture || "",
          action: data.action || activePollAction
        };
        if (pendingSetup.action === "add") {
          openAddGoogleModal("setup");
        } else {
          renderOledAuthScreen("setup");
        }
      } else if (data.status === "error") {
        stopPolling();
        const msg = data.detail || "Google sign-in failed";
        showAuthError(msg);
        toast(msg);
      }
    } catch (_) {}
  }

  function startGoogleOAuth(action = "login") {
    stopPolling();
    const sid = makeSid();
    activePollSid = sid;
    activePollAction = action;
    const native = isNativeApk();
    const mode = native ? "app" : "web";
    const startUrl = `${window.location.origin}/api/auth/google/start?sid=${encodeURIComponent(sid)}&mode=${mode}&action=${encodeURIComponent(action)}`;

    if (!native) {
      window.location.href = startUrl;
      return;
    }

    // APK mode: Chrome/system browser kholein aur background mein poll karein
    if (action === "add") openAddGoogleModal("waiting");
    else renderOledAuthScreen("waiting");

    window.location.href = startUrl;

    let attempts = 0;
    activePollTimer = setInterval(() => {
      attempts++;
      if (attempts > 150) {
        stopPolling();
        showAuthError("Login timed out — please try again");
        return;
      }
      checkPollOnce(sid);
    }, 2000);
  }

  function showAuthError(msg) {
    const el = document.getElementById("tcGAuthErr") || document.getElementById("tcAddGErr");
    if (el) el.textContent = msg || "";
  }

  function suggestUsername(name, email) {
    const base = (email ? email.split("@")[0] : name || "user")
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "")
      .slice(0, 16);
    return base.length >= 4 ? base : `${base || "user"}_${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function buildProfileFormHtml(prefix) {
    const s = pendingSetup || { name: "", email: "", picture: "" };
    const suggested = suggestUsername(s.name, s.email);
    return `
      <div class="tc-ga-setup-head">
        <div class="tc-ga-avatar">
          ${
            s.picture
              ? `<img src="${esc(s.picture)}" alt="" />`
              : `<span>${esc((s.name || "U")[0].toUpperCase())}</span>`
          }
        </div>
        <div class="tc-ga-email-pill">${esc(s.email || "Google Verified")}</div>
      </div>

      <label class="tc-ga-lbl">Full Name</label>
      <input id="${prefix}Name" class="tc-ga-input" type="text" maxlength="64" placeholder="Your full name" value="${esc(s.name)}" />

      <label class="tc-ga-lbl">Phone Number (No OTP required)</label>
      <div class="tc-ga-phone-row">
        <select id="${prefix}Country" class="tc-ga-country">
          ${COUNTRIES.map((c) => `<option value="${c.code}">${c.label}</option>`).join("")}
        </select>
        <input id="${prefix}Phone" class="tc-ga-input tc-ga-phone-inp" type="tel" inputmode="numeric" placeholder="300 1234567" autocomplete="tel-national" />
      </div>

      <label class="tc-ga-lbl">Username</label>
      <div class="tc-ga-user-wrap">
        <span>@</span>
        <input id="${prefix}User" class="tc-ga-input" type="text" maxlength="32" placeholder="username" value="${esc(suggested)}" />
      </div>

      <div id="${prefix}Err" class="tc-ga-err"></div>
      <button type="button" id="${prefix}Submit" class="tc-ga-primary">Create Account</button>
    `;
  }

  function bindProfileForm(root, prefix, onBack) {
    const submitBtn = root.querySelector(`#${prefix}Submit`);
    const errEl = root.querySelector(`#${prefix}Err`);

    submitBtn.onclick = async () => {
      const name = (root.querySelector(`#${prefix}Name`).value || "").trim();
      const cc = root.querySelector(`#${prefix}Country`).value || "+92";
      let rawPhone = (root.querySelector(`#${prefix}Phone`).value || "").replace(/[^\d+]/g, "");
      if (rawPhone.startsWith("0")) rawPhone = rawPhone.slice(1);
      const fullPhone = rawPhone.startsWith("+") ? rawPhone : `${cc}${rawPhone}`;
      const username = (root.querySelector(`#${prefix}User`).value || "").trim().replace(/^@/, "");

      errEl.textContent = "";
      if (!name) return (errEl.textContent = "Please enter your name");
      if (rawPhone.length < 7) return (errEl.textContent = "Please enter a valid phone number");
      if (!pendingSetup || !pendingSetup.setupToken) {
        errEl.textContent = "Session expired — please continue with Google again";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Creating account...";
      try {
        const completeUrl = pendingSetup.mode === "email" ? "/api/auth/email/complete" : "/api/auth/google/complete";
        const res = await fetch(completeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            setupToken: pendingSetup.setupToken,
            name,
            phone: fullPhone,
            username
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.detail || "Could not create account");

        pendingSetup = null;
        closeAddModal();
        saveAccountAndLogin(data.user, data.token);
      } catch (err) {
        errEl.textContent = err.message;
        submitBtn.disabled = false;
        submitBtn.textContent = "Create Account";
      }
    };

    const backBtn = root.querySelector(`#${prefix}Back`);
    if (backBtn && onBack) backBtn.onclick = onBack;
  }

  // ===== Email + Password Form Helper (Sign In / Create Account) =====
  function buildEmailFormHtml(prefix) {
    return `
      <div class="tc-ea-tabs" id="${prefix}Tabs">
        <button type="button" class="tc-ea-tab active" data-mode="login">Sign In</button>
        <button type="button" class="tc-ea-tab" data-mode="register">Create Account</button>
      </div>

      <div style="text-align:left;">
        <label class="tc-ga-lbl" for="${prefix}Email">Email Address</label>
        <input id="${prefix}Email" class="tc-ga-input" type="email" autocomplete="email" placeholder="you@example.com" />

        <label class="tc-ga-lbl" for="${prefix}Pass">Password</label>
        <div class="tc-ea-pass-wrap">
          <input id="${prefix}Pass" class="tc-ga-input tc-ea-pass-inp" type="password" autocomplete="current-password" placeholder="At least 6 characters" />
          <button type="button" class="tc-ea-eye" id="${prefix}Eye" aria-label="Show password">Show</button>
        </div>
      </div>

      <div id="${prefix}Err" class="tc-ga-err"></div>
      <button type="button" id="${prefix}Submit" class="tc-ga-primary">Sign In</button>
    `;
  }

  function bindEmailForm(root, prefix, onBack, isAddModal) {
    let mode = "login";
    const tabs = root.querySelectorAll(`#${prefix}Tabs .tc-ea-tab`);
    const emailInp = root.querySelector(`#${prefix}Email`);
    const passInp = root.querySelector(`#${prefix}Pass`);
    const eyeBtn = root.querySelector(`#${prefix}Eye`);
    const errEl = root.querySelector(`#${prefix}Err`);
    const submitBtn = root.querySelector(`#${prefix}Submit`);

    tabs.forEach((btn) => {
      btn.onclick = () => {
        mode = btn.dataset.mode === "register" ? "register" : "login";
        tabs.forEach((b) => b.classList.toggle("active", b === btn));
        passInp.autocomplete = mode === "register" ? "new-password" : "current-password";
        submitBtn.textContent = mode === "register" ? "Continue" : "Sign In";
        errEl.textContent = "";
      };
    });

    eyeBtn.onclick = () => {
      const showing = passInp.type === "text";
      passInp.type = showing ? "password" : "text";
      eyeBtn.textContent = showing ? "Show" : "Hide";
    };

    const doSubmit = async () => {
      const email = (emailInp.value || "").trim().toLowerCase();
      const password = passInp.value || "";
      errEl.textContent = "";

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = "Please enter a valid email address";
        emailInp.focus();
        return;
      }
      if (password.length < 6) {
        errEl.textContent = "Password must be at least 6 characters";
        passInp.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = mode === "register" ? "Checking email..." : "Signing in...";
      try {
        if (mode === "register") {
          const res = await fetch("/api/auth/email/start", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.detail || "Could not continue with email");

          pendingSetup = {
            mode: "email",
            setupToken: data.setupToken,
            email: data.email || email,
            name: data.name || "",
            picture: "",
            action: isAddModal ? "add" : "login"
          };
          if (isAddModal) openAddGoogleModal("setup");
          else renderOledAuthScreen("setup");
          return;
        }

        const res = await fetch("/api/auth/email/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.detail || "Authentication failed");

        closeAddModal();
        saveAccountAndLogin(data.user, data.token);
      } catch (err) {
        errEl.textContent = err.message;
        submitBtn.disabled = false;
        submitBtn.textContent = mode === "register" ? "Continue" : "Sign In";
      }
    };

    submitBtn.onclick = doSubmit;
    [emailInp, passInp].forEach((inp) => {
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          doSubmit();
        }
      });
    });

    const backBtn = root.querySelector(`#${prefix}Back`);
    if (backBtn && onBack) backBtn.onclick = onBack;
    setTimeout(() => emailInp && emailInp.focus(), 40);
  }

  // ===== 1. Main Fullscreen OLED Auth Screen =====
  function renderOledAuthScreen(view = "welcome") {
    const screen = document.getElementById("auth-screen");
    if (!screen) return;

    screen.classList.remove("hidden");
    screen.classList.add("tc-ga-screen");

    if (view === "setup") {
      const isEmailSetup = Boolean(pendingSetup && pendingSetup.mode === "email");
      screen.innerHTML = `
        <div class="tc-ga-card">
          <h2 class="tc-ga-title">Complete Your Profile</h2>
          <p class="tc-ga-sub">${
            isEmailSetup
              ? "Set your phone number and username \u2014 you can always sign back in with your email and password."
              : "Set your phone number and username \u2014 you can always sign back in with Google."
          }</p>
          ${buildProfileFormHtml("tcGAuth")}
          <button type="button" id="tcGAuthBack" class="tc-ga-ghost">${
            isEmailSetup ? "Use another email" : "Use another Google account"
          }</button>
        </div>
      `;
      bindProfileForm(screen, "tcGAuth", () => {
        const backView = pendingSetup && pendingSetup.mode === "email" ? "email" : "welcome";
        pendingSetup = null;
        renderOledAuthScreen(backView);
      });
      return;
    }

    if (view === "email") {
      screen.innerHTML = `
        <div class="tc-ga-card">
          <h2 class="tc-ga-title">Continue with Email</h2>
          <p class="tc-ga-sub">Sign in or set a password for your email account.</p>
          ${buildEmailFormHtml("tcEmailAuth")}
          <button type="button" id="tcEmailAuthBack" class="tc-ga-ghost">\u2190 Back to Sign-In options</button>
        </div>
      `;
      bindEmailForm(screen, "tcEmailAuth", () => renderOledAuthScreen("welcome"), false);
      return;
    }

    if (view === "waiting") {
      screen.innerHTML = `
        <div class="tc-ga-card" style="text-align:center;">
          <div class="tc-ga-spinner"></div>
          <h2 class="tc-ga-title">Completing Google Sign-In...</h2>
          <p class="tc-ga-sub">Select your Google account in the browser — the app will reopen automatically once verified.</p>
          <div id="tcGAuthErr" class="tc-ga-err"></div>
          <button type="button" id="tcGAuthCancel" class="tc-ga-ghost">Cancel</button>
        </div>
      `;
      screen.querySelector("#tcGAuthCancel").onclick = () => {
        stopPolling();
        renderOledAuthScreen("welcome");
      };
      return;
    }

    screen.innerHTML = `
      <div class="tc-ga-card" style="text-align:center;">
        <div class="tc-ga-logo">
          <svg viewBox="0 0 24 24" width="38" height="38" fill="#fff"><path d="M21.9 3.6a1.1 1.1 0 0 0-1.15-.17L2.6 10.6a1.1 1.1 0 0 0 .06 2.07l4.65 1.55 1.8 5.47a1.1 1.1 0 0 0 1.82.43l2.63-2.55 4.68 3.43a1.1 1.1 0 0 0 1.72-.66l2.6-15.6a1.1 1.1 0 0 0-.66-1.14zM9.7 13.7l8.2-5.4-6.4 6.7-.3 2.7-1.1-3.4-3.3-1.1 2.9.5z"/></svg>
        </div>
        <h2 class="tc-ga-title">Sign in to TeleClone</h2>
        <p class="tc-ga-sub">Sign in with your Google account to keep your chats, profile, and contacts synced and secure.</p>

        <button type="button" id="tcGoogleLoginBtn" class="tc-ga-google-btn">
          ${GOOGLE_SVG}
          <span>Continue with Google</span>
        </button>

        <div class="tc-ga-or"><span>or</span></div>

        <button type="button" id="tcEmailLoginBtn" class="tc-ga-email-btn">
          ${EMAIL_SVG}
          <span>Continue with Email</span>
        </button>

        <div id="tcGAuthErr" class="tc-ga-err"></div>
        <div class="tc-ga-note">Fast • Secure • Instant Re-login on any phone</div>
      </div>
    `;

    screen.querySelector("#tcGoogleLoginBtn").onclick = () => startGoogleOAuth("login");
    screen.querySelector("#tcEmailLoginBtn").onclick = () => renderOledAuthScreen("email");
  }

  // ===== 2. Add Account Modal for 3-Account Switcher (Settings) =====
  function closeAddModal() {
    const old = document.getElementById("tcAddGoogleBackdrop");
    if (old) old.remove();
  }

  function openAddGoogleModal(view = "start") {
    closeAddModal();
    let count = 0;
    try {
      const arr = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      count = Array.isArray(arr) ? arr.length : 0;
    } catch (_) {}

    if (view === "start" && count >= MAX_ACCOUNTS) {
      toast(`You can sign in to a maximum of ${MAX_ACCOUNTS} accounts`);
      return;
    }

    const backdrop = document.createElement("div");
    backdrop.id = "tcAddGoogleBackdrop";
    backdrop.className = "tc-st-modal-backdrop";
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        stopPolling();
        closeAddModal();
      }
    });

    if (view === "setup") {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card">
          <div class="tc-st-modal-head">
            <h3>Complete New Account</h3>
            <button type="button" class="tc-st-circle-btn" id="tcAddGClose">✕</button>
          </div>
          ${buildProfileFormHtml("tcAddG")}
        </div>
      `;
      backdrop.querySelector("#tcAddGClose").onclick = closeAddModal;
      bindProfileForm(backdrop, "tcAddG");
    } else if (view === "email") {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card">
          <div class="tc-st-modal-head">
            <h3>Continue with Email</h3>
            <button type="button" class="tc-st-circle-btn" id="tcAddGClose">\u2715</button>
          </div>
          ${buildEmailFormHtml("tcAddEmail")}
          <button type="button" id="tcAddEmailBack" class="tc-ga-ghost">\u2190 Back</button>
        </div>
      `;
      backdrop.querySelector("#tcAddGClose").onclick = closeAddModal;
      bindEmailForm(backdrop, "tcAddEmail", () => openAddGoogleModal("start"), true);
    } else if (view === "waiting") {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card" style="text-align:center;">
          <div class="tc-ga-spinner"></div>
          <h3 style="margin:0 0 8px;">Select Google Account</h3>
          <p class="tc-st-modal-desc">Select another Google account in your browser.</p>
          <div id="tcAddGErr" class="tc-ga-err"></div>
          <button type="button" class="tc-ga-ghost" id="tcAddGCancel">Cancel</button>
        </div>
      `;
      backdrop.querySelector("#tcAddGCancel").onclick = () => {
        stopPolling();
        closeAddModal();
      };
    } else {
      backdrop.innerHTML = `
        <div class="tc-st-modal-card" style="text-align:center;">
          <div class="tc-st-modal-head">
            <h3>Add Account (${count}/${MAX_ACCOUNTS})</h3>
            <button type="button" class="tc-st-circle-btn" id="tcAddGClose">✕</button>
          </div>
          <p class="tc-st-modal-desc">Add another Google account — your existing accounts will stay signed in.</p>
          <button type="button" id="tcAddGBtn" class="tc-ga-google-btn" style="margin-top:6px;">
            ${GOOGLE_SVG}
            <span>Continue with Google</span>
          </button>
          <div class="tc-ga-or"><span>or</span></div>
          <button type="button" id="tcAddEmailBtn" class="tc-ga-email-btn">
            ${EMAIL_SVG}
            <span>Continue with Email</span>
          </button>
          <div id="tcAddGErr" class="tc-ga-err"></div>
        </div>
      `;
      backdrop.querySelector("#tcAddGClose").onclick = closeAddModal;
      backdrop.querySelector("#tcAddGBtn").onclick = () => startGoogleOAuth("add");
      backdrop.querySelector("#tcAddEmailBtn").onclick = () => openAddGoogleModal("email");
    }

    document.body.appendChild(backdrop);
  }

  // Settings ke "Add Account" button ko Google modal par route karein
  document.addEventListener(
    "click",
    (e) => {
      const addBtn = e.target.closest("#tcStAddAccountBtn, [data-more='add']");
      if (!addBtn) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const moreMenu = document.getElementById("tcStMoreMenu");
      if (moreMenu) moreMenu.classList.add("hidden");
      openAddGoogleModal("start");
    },
    true
  );

  // App resume hone par foran poll check karein (Android Chrome -> TeleClone return)
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && activePollSid) {
      checkPollOnce(activePollSid);
    }
  });

  // Deep link callback hook (MainActivity.java -> window.dispatchEvent)
  window.addEventListener("tc-google-callback", (e) => {
    const det = (e && e.detail) || {};
    if (det.sid) {
      activePollAction = det.action || activePollAction || "login";
      checkPollOnce(det.sid);
    }
  });

  // ===== Init =====
  function initGoogleAuth() {
    // 1. Check URL query params (Web OAuth callback return)
    const params = new URLSearchParams(window.location.search);
    const returnedSid = params.get("google_sid");
    const returnedAction = params.get("google_action") || "login";
    if (returnedSid) {
      params.delete("google_sid");
      params.delete("google_action");
      const cleanQs = params.toString();
      window.history.replaceState({}, "", `${window.location.pathname}${cleanQs ? "?" + cleanQs : ""}`);
      activePollAction = returnedAction;
      checkPollOnce(returnedSid);
    }

    // 2. Replace legacy OTP screen whenever #auth-screen becomes visible
    const screen = document.getElementById("auth-screen");
    if (!screen) return;

    const upgradeIfVisible = () => {
      if (!screen.classList.contains("hidden") && !screen.querySelector(".tc-ga-card")) {
        renderOledAuthScreen(pendingSetup ? "setup" : "welcome");
      }
    };

    upgradeIfVisible();
    const obs = new MutationObserver(() => upgradeIfVisible());
    obs.observe(screen, { attributes: true, attributeFilter: ["class"] });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initGoogleAuth);
  } else {
    initGoogleAuth();
  }

  window.TCGoogleAuth = {
    openAddAccount: () => openAddGoogleModal("start"),
    handleDeepLinkSid: (sid, action) => {
      activePollAction = action || "login";
      checkPollOnce(sid);
    }
  };
})();
;
/* === js/voiceCall.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const DEFAULT_ICE_SERVERS = [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun2.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" }
  ];

  const ICONS = {
    micOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
    micOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
    speaker: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    videoOn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    videoOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
    flipCam: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><path d="M9 13a3 3 0 0 1 5.12-2.12L15 12"/><path d="M15 14a3 3 0 0 1-5.12 2.12L9 15"/></svg>`,
    minimize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`
  };

  let activeCall = null;
  let cachedIceServers = DEFAULT_ICE_SERVERS;
  let toneCtx = null;
  let toneInterval = null;

  // ===== Helpers =====
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function getStoreObj() {
    try {
      if (window.Store) return window.Store;
      if (typeof Store !== "undefined") return Store;
    } catch (_) {}
    return null;
  }

  function getActiveToken() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k === ACCOUNTS_KEY || k === JWT_KEY_CACHE || k === "tc_offline_token_sig") continue;
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return v;
      }
    }
    return localStorage.getItem(localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt") || "";
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function sendSignal(payload) {
    if (window.TCWS && typeof window.TCWS.send === "function") {
      return window.TCWS.send(payload);
    }
    return false;
  }

  async function loadIceServers() {
    try {
      const res = await fetch("/api/calls/ice");
      const data = await res.json().catch(() => ({}));
      if (data && Array.isArray(data.iceServers) && data.iceServers.length) {
        cachedIceServers = data.iceServers;
      }
    } catch (_) {}
    return cachedIceServers;
  }

  function logCallHistory(call, statusOverride) {
    if (!call || call.logged) return;
    call.logged = true;
    const token = getActiveToken();
    if (!token) return;

    const elapsedSec = call.connectedAt ? Math.max(1, Math.round((Date.now() - call.connectedAt) / 1000)) : 0;
    const finalStatus = statusOverride || (elapsedSec > 0 ? "completed" : "missed");

    fetch("/api/calls/log", {
      method: "POST",
      keepalive: true,
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        callId: call.callId || "",
        direction: call.direction || "outgoing",
        targetUserId: call.targetUserId ? Number(call.targetUserId) : null,
        chatId: call.chatId ? Number(call.chatId) : null,
        callType: call.callType === "video" ? "video" : "voice",
        status: finalStatus,
        duration: formatDuration(elapsedSec)
      })
    }).catch(() => {});
  }

  // ===== Built-in Web Audio Ringtone & Ringback =====
  function stopTone() {
    if (toneInterval) {
      clearInterval(toneInterval);
      toneInterval = null;
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(0); } catch (_) {}
    }
    if (toneCtx) {
      try { toneCtx.close(); } catch (_) {}
      toneCtx = null;
    }
  }

  function playToneBurst(freqs, durationMs, gainLevel) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!toneCtx) toneCtx = new AC();
      if (toneCtx.state === "suspended") toneCtx.resume().catch(() => {});

      const now = toneCtx.currentTime;
      const gain = toneCtx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
      gain.connect(toneCtx.destination);

      freqs.forEach((f) => {
        const osc = toneCtx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + durationMs / 1000 + 0.04);
      });
    } catch (_) {}
  }

  function startRingbackTone() {
    stopTone();
    const beep = () => playToneBurst([440, 480], 1100, 0.045);
    beep();
    toneInterval = setInterval(beep, 3000);
  }

  function startIncomingRingtone() {
    stopTone();
    const chime = () => {
      playToneBurst([587.33, 880], 260, 0.08);
      setTimeout(() => {
        if (activeCall && activeCall.state === "incoming") {
          playToneBurst([659.25, 987.77], 340, 0.08);
        }
      }, 280);
      if (navigator.vibrate) {
        try { navigator.vibrate([320, 180, 320]); } catch (_) {}
      }
    };
    chime();
    toneInterval = setInterval(chime, 2300);
  }

  // ===== Persistent Remote Audio Element (Never cuts out on minimize) =====
  function getRemoteAudioEl() {
    let el = document.getElementById("tcRemoteCallAudio");
    if (!el) {
      el = document.createElement("audio");
      el.id = "tcRemoteCallAudio";
      el.autoplay = true;
      el.playsInline = true;
      el.style.display = "none";
      document.body.appendChild(el);
    }
    return el;
  }

  function attachMediaStreams() {
    const call = activeCall;
    if (!call) return;

    if (call.remoteStream) {
      const audioEl = getRemoteAudioEl();
      if (audioEl.srcObject !== call.remoteStream) {
        audioEl.srcObject = call.remoteStream;
      }
      audioEl.muted = false;
      audioEl.volume = call.speakerOn ? 1.0 : 0.65;
      audioEl.play().catch(() => {});

      const hasRemVidTrack =
        typeof call.remoteStream.getVideoTracks === "function" &&
        call.remoteStream.getVideoTracks().some((t) => t.readyState !== "ended");
      if (hasRemVidTrack && !call.hasRemoteVideo) {
        call.hasRemoteVideo = true;
      }

      const remoteVid = document.getElementById("tcRemoteCallVideo");
      if (remoteVid) {
        if (remoteVid.srcObject !== call.remoteStream) {
          remoteVid.srcObject = call.remoteStream;
        }
        if (call.callType === "video" && call.hasRemoteVideo && call.state === "connected") {
          remoteVid.classList.add("visible");
        }
        remoteVid.muted = true; // Audio handled by persistent #tcRemoteCallAudio
        remoteVid.play().catch(() => {});
      }
    }

    if (call.localStream) {
      const localVid = document.getElementById("tcLocalCallVideo");
      if (localVid) {
        if (localVid.srcObject !== call.localStream) {
          localVid.srcObject = call.localStream;
        }
        localVid.muted = true;
        localVid.play().catch(() => {});
      }
    }
  }

  async function acquireAudioOnly(audioCfg) {
    const audioAttempts = [audioCfg, true];
    let lastErr = null;
    for (let i = 0; i < audioAttempts.length; i++) {
      try {
        return await navigator.mediaDevices.getUserMedia({ audio: audioAttempts[i], video: false });
      } catch (e) {
        lastErr = e;
        if (e && (e.name === "NotAllowedError" || e.name === "PermissionDeniedError")) {
          throw e;
        }
        await new Promise((r) => setTimeout(r, 350));
      }
    }
    // Final single retry if Android mic was briefly busy
    try {
      return await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch (e) {
      throw lastErr || e;
    }
  }

  async function acquireMediaStream(wantVideo, facingMode) {
    const audioCfg = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true
    };
    if (!wantVideo) {
      return {
        stream: await acquireAudioOnly(audioCfg),
        hasVideo: false
      };
    }

    const attempts = [
      { facingMode: facingMode || "user", width: { ideal: 720 }, height: { ideal: 1280 } },
      { facingMode: facingMode || "user" },
      true
    ];

    for (let i = 0; i < attempts.length; i++) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: i === 0 ? audioCfg : true,
          video: attempts[i]
        });
        if (stream.getVideoTracks().length > 0) {
          return { stream, hasVideo: true };
        }
        stream.getTracks().forEach((t) => t.stop());
      } catch (e) {
        if (e && (e.name === "NotAllowedError" || e.name === "PermissionDeniedError")) {
          throw e;
        }
        if (i < attempts.length - 1) {
          await new Promise((r) => setTimeout(r, 350));
        }
      }
    }

    const stream = await acquireAudioOnly(audioCfg);
    toast("Camera unavailable - continuing with audio");
    return { stream, hasVideo: false };
  }

  // ===== WebRTC PeerConnection =====
  async function createPeerConnection(call) {
    let iceServers = [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }];
    try {
      const loaded = await loadIceServers();
      if (Array.isArray(loaded) && loaded.length > 0) {
        iceServers = loaded;
      }
    } catch (_) {}
    const pc = new RTCPeerConnection({ iceServers });
    call.pc = pc;
    call.remoteStream = new MediaStream();

    pc.onicecandidate = (ev) => {
      if (ev.candidate && activeCall && activeCall.callId === call.callId) {
        sendSignal({
          type: "call_ice",
          callId: call.callId,
          targetUserId: call.targetUserId ? Number(call.targetUserId) : null,
          chatId: call.chatId ? Number(call.chatId) : null,
          candidate: ev.candidate
        });
      }
    };

    pc.ontrack = (ev) => {
      const incoming = [];
      if (ev.streams && ev.streams[0]) {
        ev.streams[0].getTracks().forEach((tr) => incoming.push(tr));
      }
      if (ev.track && !incoming.some((t) => t.id === ev.track.id)) {
        incoming.push(ev.track);
      }

      let gotVideo = false;
      incoming.forEach((tr) => {
        if (!call.remoteStream.getTracks().some((t) => t.id === tr.id)) {
          call.remoteStream.addTrack(tr);
        }
        if (tr.kind === "video") {
          gotVideo = true;
          tr.onunmute = () => {
            if (!activeCall || activeCall.callId !== call.callId) return;
            call.hasRemoteVideo = true;
            renderCallUI();
            attachMediaStreams();
          };
        }
      });

      if (gotVideo) {
        call.hasRemoteVideo = true;
        renderCallUI();
      }
      attachMediaStreams();
    };

    pc.onconnectionstatechange = () => {
      if (!activeCall || activeCall.callId !== call.callId) return;
      const st = pc.connectionState;
      if (st === "connected") {
        onCallConnected(call);
      } else if (st === "failed" || st === "closed") {
        endActiveCall(false, "Connection lost");
      } else if (st === "disconnected") {
        updateCallStatusText("Reconnecting...");
        setTimeout(() => {
          if (activeCall && activeCall.callId === call.callId && pc.connectionState === "disconnected") {
            endActiveCall(false, "Call disconnected");
          }
        }, 7000);
      }
    };

    return pc;
  }

  async function flushQueuedIce(call) {
    if (!call || !call.pc || !call.pc.remoteDescription || !call.iceQueue.length) return;
    const queue = call.iceQueue.splice(0, call.iceQueue.length);
    for (const cand of queue) {
      try {
        await call.pc.addIceCandidate(new RTCIceCandidate(cand));
      } catch (_) {}
    }
  }

  function onCallConnected(call) {
    if (call.state === "connected") return;
    stopTone();
    clearTimeout(call.ringTimeout);
    call.state = "connected";
    call.connectedAt = Date.now();
    renderCallUI();

    clearInterval(call.durationTimer);
    call.durationTimer = setInterval(() => {
      if (!activeCall || activeCall.callId !== call.callId) return;
      const secs = Math.floor((Date.now() - call.connectedAt) / 1000);
      const lbl = formatDuration(secs);
      const statusEl = document.getElementById("tcCallStatusTxt");
      const miniEl = document.getElementById("tcCallMiniTimer");
      if (statusEl) statusEl.textContent = lbl;
      if (miniEl) miniEl.textContent = lbl;
    }, 1000);
  }

  function updateCallStatusText(txt) {
    const statusEl = document.getElementById("tcCallStatusTxt");
    const miniEl = document.getElementById("tcCallMiniTimer");
    if (statusEl) statusEl.textContent = txt;
    if (miniEl) miniEl.textContent = txt;
  }

  // ===== Outgoing Voice / Video Call =====
  async function startCall({ targetUserId, chatId, name, avatarUrl, color, callType = "voice" }) {
    if (activeCall) {
      activeCall.minimized = false;
      renderCallUI();
      return;
    }
    if (!window.TCWS || !window.TCWS.isOpen()) {
      toast("Connecting to server — please try again in a moment");
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast("Calling is not supported on this browser");
      return;
    }

    const isVideo = callType === "video";
    const callId = `vc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const call = {
      callId,
      callType: isVideo ? "video" : "voice",
      direction: "outgoing",
      state: "calling",
      targetUserId: targetUserId ? String(targetUserId) : null,
      chatId: chatId ? String(chatId) : null,
      peerName: name || "User",
      peerAvatar: avatarUrl || "",
      peerColor: color || "linear-gradient(135deg,#334155,#1e293b)",
      muted: false,
      speakerOn: true,
      cameraOff: !isVideo,
      facingMode: "user",
      hasRemoteVideo: false,
      minimized: false,
      localStream: null,
      remoteStream: null,
      pc: null,
      iceQueue: [],
      pendingOffer: null,
      connectedAt: 0,
      durationTimer: null,
      ringTimeout: null,
      logged: false
    };

    activeCall = call;
    renderCallUI();

    try {
      const { stream, hasVideo } = await acquireMediaStream(isVideo, call.facingMode);
      if (!activeCall || activeCall.callId !== callId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      call.localStream = stream;
      call.cameraOff = !hasVideo;

      const pc = await createPeerConnection(call);
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));
      if (isVideo && !hasVideo && typeof pc.addTransceiver === "function") {
        try {
          pc.addTransceiver("video", { direction: "recvonly" });
        } catch (_) {}
      }

      const offer = await pc.createOffer({
        offerToReceiveAudio: true,
        offerToReceiveVideo: call.callType === "video"
      });
      await pc.setLocalDescription(offer);

      const sent = sendSignal({
        type: "call_offer",
        callId,
        callType: call.callType,
        targetUserId: call.targetUserId ? Number(call.targetUserId) : null,
        chatId: call.chatId ? Number(call.chatId) : null,
        sdp: offer
      });

      if (!sent) {
        endActiveCall(false, "Server connection lost");
        return;
      }

      renderCallUI();
      startRingbackTone();
      call.ringTimeout = setTimeout(() => {
        if (activeCall && activeCall.callId === callId && activeCall.state !== "connected") {
          endActiveCall(true, "No answer", "missed");
        }
      }, 35000);
    } catch (err) {
      const ename = (err && err.name) || "";
      let msg = "Could not start call";
      if (ename === "NotAllowedError" || ename === "PermissionDeniedError") {
        msg = "Camera or microphone permission denied - allow access in Settings";
      } else if (ename === "NotReadableError" || ename === "AbortError") {
        msg = "Microphone or camera is busy in another app - close it and try again";
      } else if (ename === "NotFoundError" || ename === "DevicesNotFoundError") {
        msg = "No microphone found on this device";
      } else if (ename) {
        msg = "Could not start call (" + ename + ")";
      }
      console.error("[voiceCall] startCall error:", err);
      endActiveCall(false, msg);
    }
  }

  // ===== Accept Incoming Voice / Video Call =====
  async function acceptIncomingCall() {
    const call = activeCall;
    if (!call || call.state !== "incoming" || !call.pendingOffer) return;

    stopTone();
    clearTimeout(call.ringTimeout);
    call.state = "connecting";
    renderCallUI();

    try {
      const wantVideo = call.callType === "video";
      const { stream, hasVideo } = await acquireMediaStream(wantVideo, call.facingMode);

      if (!activeCall || activeCall.callId !== call.callId) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      call.localStream = stream;
      call.cameraOff = !hasVideo;

      const pc = await createPeerConnection(call);
      await pc.setRemoteDescription(new RTCSessionDescription(call.pendingOffer));
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));
      await flushQueuedIce(call);

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      sendSignal({
        type: "call_answer",
        callId: call.callId,
        callType: call.callType,
        targetUserId: Number(call.targetUserId),
        chatId: call.chatId ? Number(call.chatId) : null,
        sdp: answer
      });

      renderCallUI();

      setTimeout(() => {
        if (activeCall && activeCall.callId === call.callId && activeCall.state === "connecting") {
          onCallConnected(call);
        }
      }, 1600);
    } catch (err) {
      sendSignal({
        type: "call_reject",
        callId: call.callId,
        targetUserId: Number(call.targetUserId),
        reason: "Permissions unavailable"
      });
      endActiveCall(false, "Microphone/camera permission is required to answer");
    }
  }

  // ===== Decline / End / Controls =====
  function declineIncomingCall() {
    const call = activeCall;
    if (!call) return;
    sendSignal({
      type: "call_reject",
      callId: call.callId,
      targetUserId: call.targetUserId ? Number(call.targetUserId) : null,
      chatId: call.chatId ? Number(call.chatId) : null
    });
    endActiveCall(false, "Call declined", "missed");
  }

  function endActiveCall(notifyPeer = true, noticeMsg = "", historyStatus = null) {
    if (window.TCConferenceCall && window.TCConferenceCall.recorder && window.TCConferenceCall.recorder.isRecording()) { window.TCConferenceCall.recorder.stop(true); }
    const call = activeCall;
    if (!call) return;
    activeCall = null;

    stopTone();
    clearTimeout(call.ringTimeout);
    clearInterval(call.durationTimer);

    if (notifyPeer) {
      sendSignal({
        type: "call_end",
        callId: call.callId,
        targetUserId: call.targetUserId ? Number(call.targetUserId) : null,
        chatId: call.chatId ? Number(call.chatId) : null
      });
    }

    logCallHistory(call, historyStatus);

    if (call.localStream) {
      call.localStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
    }
    if (call.pc) {
      try { call.pc.close(); } catch (_) {}
    }

    const audioEl = document.getElementById("tcRemoteCallAudio");
    if (audioEl) {
      audioEl.pause();
      audioEl.srcObject = null;
    }

    const ov = document.getElementById("tcVoiceCallOverlay");
    if (ov) ov.remove();
    const am = document.getElementById("tcAddMemberModal");
    if (am) am.remove();
    const bar = document.getElementById("tcVoiceCallMiniBar");
    if (bar) bar.remove();

    if (noticeMsg) toast(noticeMsg);
  }

  function toggleMute() {
    if (!activeCall) return;
    activeCall.muted = !activeCall.muted;
    if (activeCall.localStream) {
      activeCall.localStream.getAudioTracks().forEach((t) => {
        t.enabled = !activeCall.muted && !activeCall.onHold;
      });
    }
    renderCallUI();
  }

  function toggleSpeaker() {
    if (!activeCall) return;
    activeCall.speakerOn = !activeCall.speakerOn;
    const audioEl = document.getElementById("tcRemoteCallAudio");
    if (audioEl) {
      audioEl.volume = activeCall.speakerOn ? 1.0 : 0.65;
    }
    renderCallUI();
  }

  function toggleHold() {
    if (!activeCall) return;
    if (activeCall.state !== "connected") {
      toast("Call connect hone ke baad Hold use karein");
      return;
    }
    activeCall.onHold = !activeCall.onHold;
    if (activeCall.localStream) {
      activeCall.localStream.getAudioTracks().forEach((t) => {
        t.enabled = !activeCall.muted && !activeCall.onHold;
      });
    }
    const audioEl = document.getElementById("tcRemoteCallAudio");
    if (audioEl) audioEl.muted = Boolean(activeCall.onHold);
    sendSignal({
      type: "call_hold",
      callId: activeCall.callId,
      targetUserId: activeCall.targetUserId,
      chatId: activeCall.chatId,
      onHold: activeCall.onHold
    });
    toast(activeCall.onHold ? "Call on hold" : "Call resumed");
    renderCallUI();
  }

  function toggleCallRecording() {
    if (!activeCall) return;
    const rec = window.TCConferenceCall && window.TCConferenceCall.recorder;
    if (!rec) {
      toast("Recorder ready nahi hai");
      return;
    }
    if (rec.isRecording()) {
      rec.stop(false);
      renderCallUI();
      return;
    }
    if (activeCall.state !== "connected") {
      toast("Call connect hone ke baad Record karein");
      return;
    }
    const streams = [];
    if (activeCall.localStream) streams.push(activeCall.localStream);
    const audioEl = document.getElementById("tcRemoteCallAudio");
    if (audioEl && audioEl.srcObject) streams.push(audioEl.srcObject);
    if (activeCall.remoteStream && !streams.includes(activeCall.remoteStream)) streams.push(activeCall.remoteStream);
    rec.start(streams, activeCall.peerName || "VoiceCall", (sec) => {
      const el = document.getElementById("tcVcRecBadgeTxt");
      if (el) el.textContent = "REC " + formatDuration(sec);
    });
    renderCallUI();
  }

  function toggleCamera() {
    if (!activeCall || activeCall.callType !== "video" || !activeCall.localStream) return;
    const vTracks = activeCall.localStream.getVideoTracks();
    if (!vTracks.length) {
      toast("No camera available");
      return;
    }
    activeCall.cameraOff = !activeCall.cameraOff;
    vTracks.forEach((t) => {
      t.enabled = !activeCall.cameraOff;
    });
    renderCallUI();
  }

  async function switchCamera() {
    const call = activeCall;
    if (!call || call.callType !== "video" || !call.localStream) return;

    const nextMode = call.facingMode === "user" ? "environment" : "user";
    try {
      let newStream;
      try {
        newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { exact: nextMode }, width: { ideal: 720 }, height: { ideal: 1280 } },
          audio: false
        });
      } catch (_) {
        newStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: nextMode },
          audio: false
        });
      }

      const newTrack = newStream.getVideoTracks()[0];
      if (!newTrack) return;
      newTrack.enabled = !call.cameraOff;

      // Replace track inside RTCPeerConnection without dropping the call
      if (call.pc) {
        const sender = call.pc.getSenders().find((s) => s.track && s.track.kind === "video");
        if (sender) {
          await sender.replaceTrack(newTrack);
        }
      }

      // Swap track on localStream and stop old camera track
      const oldTracks = call.localStream.getVideoTracks();
      oldTracks.forEach((ot) => {
        call.localStream.removeTrack(ot);
        try { ot.stop(); } catch (_) {}
      });
      call.localStream.addTrack(newTrack);
      call.facingMode = nextMode;

      renderCallUI();
    } catch (_) {
      toast("Could not switch camera on this device");
    }
  }

  // ===== Incoming Signaling Handler =====
  window.addEventListener("tc-call-signal", async (e) => {
    const data = e && e.detail;
    if (!data || !data.type) return;

    if (data.type === "call_offer") {
      if (activeCall || (window.TCConferenceCall && window.TCConferenceCall.isActive())) {
        sendSignal({
          type: "call_busy",
          callId: data.callId,
          targetUserId: Number(data.fromUserId)
        });
        return;
      }

      const caller = data.caller || {};
      const isVid = data.callType === "video";
      activeCall = {
        callId: data.callId,
        callType: isVid ? "video" : "voice",
        direction: "incoming",
        state: "incoming",
        targetUserId: String(data.fromUserId),
        chatId: data.chatId ? String(data.chatId) : null,
        peerName: caller.name || caller.username || "Incoming Caller",
        peerAvatar: caller.avatarUrl || "",
        peerColor: caller.avatarColor || "linear-gradient(135deg,#334155,#1e293b)",
        muted: false,
        speakerOn: true,
        cameraOff: !isVid,
        facingMode: "user",
        hasRemoteVideo: false,
        minimized: false,
        localStream: null,
        remoteStream: null,
        pc: null,
        iceQueue: [],
        pendingOffer: data.sdp,
        connectedAt: 0,
        durationTimer: null,
        ringTimeout: null,
        logged: false
      };

      sendSignal({
        type: "call_ringing",
        callId: data.callId,
        targetUserId: Number(data.fromUserId)
      });

      renderCallUI();
      startIncomingRingtone();

      activeCall.ringTimeout = setTimeout(() => {
        if (activeCall && activeCall.callId === data.callId && activeCall.state === "incoming") {
          endActiveCall(false, isVid ? "Missed video call" : "Missed voice call", "missed");
        }
      }, 36000);
      return;
    }

    if (!activeCall || (data.callId && data.callId !== activeCall.callId)) return;

    if (data.fromUserId && !activeCall.targetUserId) {
      activeCall.targetUserId = String(data.fromUserId);
    }

    if (data.type === "call_ringing") {
      if (activeCall.state === "calling") {
        activeCall.state = "ringing";
        updateCallStatusText("Ringing...");
      }
    } else if (data.type === "call_answer") {
      try {
        if (activeCall.pc && data.sdp) {
          await activeCall.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
          await flushQueuedIce(activeCall);
          onCallConnected(activeCall);
        }
      } catch (_) {
        endActiveCall(true, "Failed to establish call connection");
      }
    } else if (data.type === "call_ice") {
      if (data.candidate) {
        if (activeCall.pc && activeCall.pc.remoteDescription) {
          try {
            await activeCall.pc.addIceCandidate(new RTCIceCandidate(data.candidate));
          } catch (_) {}
        } else {
          activeCall.iceQueue.push(data.candidate);
        }
      }
    } else if (data.type === "call_reject") {
      endActiveCall(false, "Call declined", "missed");
    } else if (data.type === "call_busy") {
      endActiveCall(false, `${activeCall.peerName} is busy on another call`, "missed");
    } else if (data.type === "call_offline") {
      endActiveCall(false, `${activeCall.peerName} is offline`, "missed");
    } else if (data.type === "call_hold") {
      activeCall.peerOnHold = Boolean(data.onHold);
      renderCallUI();
      toast(activeCall.peerOnHold ? `${activeCall.peerName} put the call on hold` : `${activeCall.peerName} resumed the call`);
    } else if (data.type === "call_end") {
      endActiveCall(false, "Call ended");
    }
  });

  // ===== Render OLED Voice & Video Call Screen =====
  function renderCallUI() {
    const call = activeCall;
    const oldOv = document.getElementById("tcVoiceCallOverlay");
    const oldBar = document.getElementById("tcVoiceCallMiniBar");

    if (!call) {
      if (oldOv) oldOv.remove();
      if (oldBar) oldBar.remove();
      return;
    }

    const isVideo = call.callType === "video";
    const statusLabel =
      call.state === "incoming"
        ? isVideo
          ? "Incoming video call..."
          : "Incoming voice call..."
        : call.state === "calling"
        ? "Calling..."
        : call.state === "ringing"
        ? "Ringing..."
        : call.state === "connecting"
        ? "Connecting..."
        : formatDuration(Math.floor((Date.now() - call.connectedAt) / 1000));

    // Minimized top bar
    if (call.minimized) {
      if (oldOv) oldOv.remove();
      let bar = oldBar;
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "tcVoiceCallMiniBar";
        bar.className = "tc-vc-minibar";
        document.body.appendChild(bar);
      }
      bar.innerHTML = `
        <div class="tc-vc-mini-left" id="tcCallMiniExpand">
          <span class="tc-vc-mini-dot"></span>
          <span class="tc-vc-mini-name">${esc(call.peerName)}</span>
          <span class="tc-vc-mini-time" id="tcCallMiniTimer">${esc(statusLabel)}</span>
        </div>
        <button type="button" class="tc-vc-mini-end" id="tcCallMiniEnd">End</button>
      `;
      bar.querySelector("#tcCallMiniExpand").onclick = () => {
        call.minimized = false;
        renderCallUI();
      };
      bar.querySelector("#tcCallMiniEnd").onclick = (e) => {
        e.stopPropagation();
        endActiveCall(true, "Call ended");
      };
      return;
    }

    if (oldBar) oldBar.remove();

    let ov = oldOv;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "tcVoiceCallOverlay";
      ov.className = "tc-vc-overlay";
      document.body.appendChild(ov);
    }
    ov.classList.toggle("tc-vc-video-mode", isVideo);

    const avInner = call.peerAvatar
      ? `<img src="${esc(call.peerAvatar)}" alt="${esc(call.peerName)}" />`
      : `<div class="tc-vc-av-fb" style="background:${esc(call.peerColor)}">${esc((call.peerName || "U")[0].toUpperCase())}</div>`;

    const isPulsing = call.state === "calling" || call.state === "ringing" || call.state === "incoming";
    const showRemoteStage = isVideo && call.hasRemoteVideo && call.state === "connected";
    const showLocalPip = isVideo && call.localStream && !call.cameraOff;

    let controlsHtml = "";
    if (call.state === "incoming") {
      controlsHtml = `
        <div class="tc-vc-controls tc-vc-incoming-ctrls">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcVcDeclineBtn" aria-label="Decline">
              ${ICONS.phone}
            </button>
            <span>Decline</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-accept" id="tcVcAcceptBtn" aria-label="Accept">
              ${isVideo ? ICONS.videoOn : ICONS.phone}
            </button>
            <span>Accept</span>
          </div>
        </div>
      `;
    } else if (isVideo) {
      controlsHtml = `
        <div class="tc-vc-controls tc-vc-video-ctrls">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcVcFlipBtn" aria-label="Flip Camera">
              ${ICONS.flipCam}
            </button>
            <span>Flip</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${call.cameraOff ? "active-warn" : ""}" id="tcVcCamBtn" aria-label="Camera">
              ${call.cameraOff ? ICONS.videoOff : ICONS.videoOn}
            </button>
            <span>${call.cameraOff ? "Cam Off" : "Camera"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${call.muted ? "active-warn" : ""}" id="tcVcMuteBtn" aria-label="Mute">
              ${call.muted ? ICONS.micOff : ICONS.micOn}
            </button>
            <span>${call.muted ? "Unmute" : "Mute"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcVcEndBtn" aria-label="End Call">
              ${ICONS.phone}
            </button>
            <span>End</span>
          </div>
        </div>
      `;
    } else {
      const isRecNow = Boolean(window.TCConferenceCall && window.TCConferenceCall.recorder && window.TCConferenceCall.recorder.isRecording());
      controlsHtml = `
        <div class="tc-vc-controls tc-vc-controls-grid">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${call.muted ? "active-warn" : ""}" id="tcVcMuteBtn" aria-label="Mute">
              ${call.muted ? ICONS.micOff : ICONS.micOn}
            </button>
            <span>${call.muted ? "Unmute" : "Mute"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${call.onHold ? "active-hold" : ""}" id="tcVcHoldBtn" aria-label="Hold">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>
            </button>
            <span>${call.onHold ? "Resume" : "Hold"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${isRecNow ? "active-rec" : ""}" id="tcVcRecBtn" aria-label="Record">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><circle cx="12" cy="12" r="7"></circle></svg>
            </button>
            <span>${isRecNow ? "Stop Rec" : "Record"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${call.speakerOn ? "active" : ""}" id="tcVcSpeakerBtn" aria-label="Speaker">
              ${ICONS.speaker}
            </button>
            <span>Speaker</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcVcAddBtn" aria-label="Add Member">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
            </button>
            <span>Add</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcVcEndBtn" aria-label="End Call">
              ${ICONS.phone}
            </button>
            <span>End</span>
          </div>
        </div>
      `;
    }

    ov.innerHTML = `
      ${
        isVideo
          ? `<video id="tcRemoteCallVideo" class="tc-vc-remote-vid ${showRemoteStage ? "visible" : ""}" autoplay playsinline muted></video>`
          : ""
      }
      ${
        showLocalPip
          ? `<div class="tc-vc-pip-box">
               <video id="tcLocalCallVideo" class="tc-vc-local-vid ${call.facingMode === "user" ? "mirrored" : ""}" autoplay playsinline muted></video>
             </div>`
          : ""
      }
      <div class="tc-vc-shell">
        <div class="tc-vc-top">
          <button type="button" class="tc-vc-min-btn" id="tcVcMinBtn" title="Minimize">${ICONS.minimize}</button>
          <div class="tc-vc-top-meta">
            <div class="tc-vc-badge">${isVideo ? "Video Call" : "Voice Call"}</div>
            <div class="tc-conf-status-pills">
              ${call.onHold ? '<span class="tc-call-hold-pill">ON HOLD</span>' : call.peerOnHold ? '<span class="tc-call-hold-pill">PEER ON HOLD</span>' : ""}
              ${window.TCConferenceCall && window.TCConferenceCall.recorder && window.TCConferenceCall.recorder.isRecording() ? '<span class="tc-call-rec-pill"><span class="dot"></span><span id="tcVcRecBadgeTxt">REC ' + formatDuration(window.TCConferenceCall.recorder.getElapsed()) + '</span></span>' : ""}
            </div>
            ${
              showRemoteStage
                ? `<div class="tc-vc-top-name">${esc(call.peerName)}</div>
                   <div class="tc-vc-top-timer" id="tcCallStatusTxt">${esc(statusLabel)}</div>`
                : ""
            }
          </div>
          <div style="width:42px;"></div>
        </div>

        ${
          showRemoteStage
            ? `<div style="flex:1;"></div>`
            : `<div class="tc-vc-center">
                 <div class="tc-vc-ring-wrap ${isPulsing ? "pulsing" : ""}">
                   <div class="tc-vc-avatar">${avInner}</div>
                 </div>
                 <div class="tc-vc-name">${esc(call.peerName)}</div>
                 <div class="tc-vc-status ${call.state === "connected" ? "live" : ""}" id="tcCallStatusTxt">${esc(statusLabel)}</div>
               </div>`
        }

        ${controlsHtml}
      </div>
    `;

    ov.querySelector("#tcVcMinBtn").onclick = () => {
      call.minimized = true;
      renderCallUI();
    };

    const acceptBtn = ov.querySelector("#tcVcAcceptBtn");
    const declineBtn = ov.querySelector("#tcVcDeclineBtn");
    const muteBtn = ov.querySelector("#tcVcMuteBtn");
    const spkBtn = ov.querySelector("#tcVcSpeakerBtn");
    const camBtn = ov.querySelector("#tcVcCamBtn");
    const flipBtn = ov.querySelector("#tcVcFlipBtn");
    const endBtn = ov.querySelector("#tcVcEndBtn");

    if (acceptBtn) acceptBtn.onclick = acceptIncomingCall;
    if (declineBtn) declineBtn.onclick = declineIncomingCall;
    if (muteBtn) muteBtn.onclick = toggleMute;
    if (spkBtn) spkBtn.onclick = toggleSpeaker;
    if (camBtn) camBtn.onclick = toggleCamera;
    if (flipBtn) flipBtn.onclick = switchCamera;
    if (endBtn) endBtn.onclick = () => endActiveCall(true, "Call ended");
    const holdBtn = ov.querySelector("#tcVcHoldBtn");
    const recBtn = ov.querySelector("#tcVcRecBtn");
    const addBtn = ov.querySelector("#tcVcAddBtn");
    if (holdBtn) holdBtn.onclick = toggleHold;
    if (recBtn) recBtn.onclick = toggleCallRecording;
    if (addBtn) addBtn.onclick = () => {
      if (!activeCall || activeCall.state !== "connected") {
        toast("Call connect hone ke baad member add karein");
        return;
      }
      if (window.TCConferenceCall) {
        window.TCConferenceCall.openAddMemberModal({ mode: "upgrade", existingPeerId: activeCall.targetUserId });
      }
    };

    attachMediaStreams();
  }

  // ===== Inject Video Call Button Next to #chat-call-btn =====
  function ensureChatHeaderVideoButton() {
    const voiceBtn = document.getElementById("chat-call-btn");
    if (!voiceBtn || document.getElementById("chat-video-call-btn")) return;

    const vidBtn = document.createElement("button");
    vidBtn.id = "chat-video-call-btn";
    vidBtn.type = "button";
    vidBtn.className = voiceBtn.className || "icon-btn";
    vidBtn.title = "Video Call";
    vidBtn.setAttribute("aria-label", "Video Call");
    vidBtn.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>`;
    voiceBtn.insertAdjacentElement("afterend", vidBtn);
  }

  function triggerActiveChatCall(callType) {
    const st = getStoreObj();
    const chat =
      st && typeof st.getActiveChat === "function"
        ? st.getActiveChat()
        : st && typeof st.getState === "function"
        ? (st.getState().chats || []).find((c) => String(c.id) === String(st.getState().activeChatId))
        : null;

    if (!chat) {
      toast("Open a chat first to place a call");
      return;
    }
    if (chat.type === "group" && callType === "voice" && window.TCConferenceCall) {
      window.TCConferenceCall.startOrJoinGroupCall(chat);
      return;
    }
    if (chat.type !== "personal" || chat.isBot) {
      toast(`${callType === "video" ? "Video" : "Voice"} calls work in 1-on-1 chats (Group Voice Call works in Groups)`);
      return;
    }

    startCall({
      targetUserId: chat.peerUserId || chat.otherUserId || chat.targetUserId || null,
      chatId: chat.id,
      name: chat.name,
      avatarUrl: chat.avatarUrl || "",
      color: chat.color || "",
      callType
    });
  }

  // Hook both Voice (#chat-call-btn) & Video (#chat-video-call-btn) header buttons
  document.addEventListener(
    "click",
    (e) => {
      const voiceBtn = e.target.closest("#chat-call-btn");
      const videoBtn = e.target.closest("#chat-video-call-btn");
      if (!voiceBtn && !videoBtn) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      triggerActiveChatCall(videoBtn ? "video" : "voice");
    },
    true
  );

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", ensureChatHeaderVideoButton);
  } else {
    ensureChatHeaderVideoButton();
  }
  setTimeout(ensureChatHeaderVideoButton, 600);

  window.addEventListener("beforeunload", () => {
    if (activeCall) endActiveCall(true, "");
  });

  // ===== LIVE RECENT CALLS LOG UI =====
  let callsFilter = "all";
  let cachedCallsList = [];

  function closeLiveCallsModal() {
    const el = document.getElementById("tcCallsLogOverlay");
    if (el) el.remove();
  }

  function closeAppDrawerSafe() {
    ["drawer", "side-drawer", "nav-drawer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.remove("open", "active");
    });
    document.querySelectorAll(".drawer.open, .side-drawer.open").forEach((el) => el.classList.remove("open"));
    const ov = document.getElementById("drawer-overlay") || document.querySelector(".drawer-overlay");
    if (ov) {
      if (!ov.classList.contains("hidden")) {
        try { ov.click(); } catch (_) {}
      }
      ov.classList.add("hidden");
      ov.classList.remove("open", "active");
    }
  }

  function findChatIdForPeer(peerUserId) {
    try {
      const st = getStoreObj();
      const chats = st && typeof st.getState === "function" ? st.getState().chats || [] : [];
      const match = chats.find((c) => String(c.peerUserId || c.otherUserId || "") === String(peerUserId));
      return match ? match.id : null;
    } catch (_) {
      return null;
    }
  }

  function renderCallsListBody() {
    const body = document.getElementById("tcCallsLogBody");
    const missedBadge = document.getElementById("tcCallsMissedCount");
    if (!body) return;

    const missedCount = cachedCallsList.filter((c) => c.direction === "incoming" && c.status === "missed").length;
    if (missedBadge) {
      missedBadge.textContent = missedCount > 0 ? String(missedCount) : "";
      missedBadge.style.display = missedCount > 0 ? "inline-flex" : "none";
    }

    const items =
      callsFilter === "missed"
        ? cachedCallsList.filter((c) => c.direction === "incoming" && c.status === "missed")
        : cachedCallsList;

    if (!items.length) {
      body.innerHTML = `<div class="tc-cl-empty">${
        callsFilter === "missed" ? "No missed calls." : "No recent calls yet."
      }</div>`;
      return;
    }

    body.innerHTML = items
      .map((c, idx) => {
        const isIncoming = c.direction === "incoming";
        const isMissed = c.status === "missed";
        const isVideo = c.callType === "video";
        const isIncomingMissed = isIncoming && isMissed;
        const typeLbl = isVideo ? "Video" : "Voice";
        const arrow = isIncoming ? "\u2199" : "\u2197";

        let subText = "";
        let arrowClass = "ok";
        if (isIncomingMissed) {
          subText = `Missed ${typeLbl.toLowerCase()} call`;
          arrowClass = "missed";
        } else if (isIncoming) {
          subText = `Incoming ${typeLbl.toLowerCase()} \u2022 ${c.duration || "00:00"}`;
        } else if (isMissed) {
          subText = `Outgoing ${typeLbl.toLowerCase()} \u2022 No answer`;
          arrowClass = "muted";
        } else {
          subText = `Outgoing ${typeLbl.toLowerCase()} \u2022 ${c.duration || "00:00"}`;
        }

        const av = c.avatarUrl
          ? `<img src="${esc(c.avatarUrl)}" alt="${esc(c.name)}" />`
          : `<div class="tc-cl-av-fb" style="background:${esc(c.color || "linear-gradient(135deg,#334155,#1e293b)")}">${esc(c.initials || (c.name || "U")[0].toUpperCase())}</div>`;

        return `
          <div class="tc-cl-row" data-cl-idx="${idx}">
            <div class="tc-cl-av">${av}</div>
            <div class="tc-cl-info">
              <div class="tc-cl-name ${isIncomingMissed ? "missed" : ""}">${esc(c.name || "Unknown")}</div>
              <div class="tc-cl-sub">
                <span class="tc-cl-arrow ${arrowClass}">${arrow}</span>
                <span>${esc(subText)}</span>
                ${c.time ? `<span class="tc-cl-time">\u2022 ${esc(c.time)}</span>` : ""}
              </div>
            </div>
            <div class="tc-cl-actions">
              <button type="button" class="tc-cl-act-btn" data-cl-redial="voice" data-cl-idx="${idx}" title="Voice Call">${ICONS.phone}</button>
              <button type="button" class="tc-cl-act-btn" data-cl-redial="video" data-cl-idx="${idx}" title="Video Call">${ICONS.videoOn}</button>
            </div>
          </div>
        `;
      })
      .join("");

    body.querySelectorAll("[data-cl-redial]").forEach((btn) => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const item = items[Number(btn.getAttribute("data-cl-idx"))];
        if (!item) return;
        const ctype = btn.getAttribute("data-cl-redial") === "video" ? "video" : "voice";
        closeLiveCallsModal();
        startCall({
          targetUserId: item.peerUserId,
          chatId: findChatIdForPeer(item.peerUserId),
          name: item.name,
          avatarUrl: item.avatarUrl || "",
          color: item.color || "",
          callType: ctype
        });
      };
    });
  }

  async function fetchLiveCalls() {
    const body = document.getElementById("tcCallsLogBody");
    const token = getActiveToken();
    if (!token) {
      if (body) body.innerHTML = '<div class="tc-cl-empty">Please sign in to view call history.</div>';
      return;
    }
    if (body && !cachedCallsList.length) {
      body.innerHTML = '<div class="tc-cl-empty">Loading calls...</div>';
    }
    try {
      const res = await fetch(`/api/calls?_t=${Date.now()}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Could not load calls");
      cachedCallsList = Array.isArray(data.calls) ? data.calls : [];
      renderCallsListBody();
    } catch (err) {
      if (body) body.innerHTML = `<div class="tc-cl-empty">${esc(err.message || "Failed to load calls")}</div>`;
    }
  }

  function openLiveCallsModal() {
    closeLiveCallsModal();
    callsFilter = "all";
    closeAppDrawerSafe();

    const ov = document.createElement("div");
    ov.id = "tcCallsLogOverlay";
    ov.className = "tc-cl-overlay";
    ov.innerHTML = `
      <div class="tc-cl-sheet">
        <div class="tc-cl-head">
          <button type="button" class="tc-cl-icon-btn" id="tcCallsCloseBtn" aria-label="Back">&#8592;</button>
          <div class="tc-cl-title">Recent Calls</div>
          <button type="button" class="tc-cl-icon-btn" id="tcCallsRefreshBtn" title="Refresh">&#8635;</button>
        </div>
        <div class="tc-cl-tabs">
          <button type="button" class="tc-cl-tab active" data-cl-tab="all">All</button>
          <button type="button" class="tc-cl-tab" data-cl-tab="missed">Missed <span id="tcCallsMissedCount" class="tc-cl-badge"></span></button>
        </div>
        <div id="tcCallsLogBody" class="tc-cl-body">
          <div class="tc-cl-empty">Loading calls...</div>
        </div>
      </div>
    `;

    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeLiveCallsModal();
    });
    ov.querySelector("#tcCallsCloseBtn").onclick = closeLiveCallsModal;
    ov.querySelector("#tcCallsRefreshBtn").onclick = fetchLiveCalls;
    ov.querySelectorAll("[data-cl-tab]").forEach((tab) => {
      tab.onclick = () => {
        callsFilter = tab.getAttribute("data-cl-tab") === "missed" ? "missed" : "all";
        ov.querySelectorAll("[data-cl-tab]").forEach((t) => t.classList.toggle("active", t === tab));
        renderCallsListBody();
      };
    });

    document.body.appendChild(ov);
    fetchLiveCalls();
  }

  function hookDrawerCallsAction() {
    if (window.SocialUI && typeof window.SocialUI.handleAction === "function" && !window.SocialUI._tcCallsHooked) {
      const origHandle = window.SocialUI.handleAction.bind(window.SocialUI);
      window.SocialUI.handleAction = function (action) {
        if (action === "calls") {
          openLiveCallsModal();
          return true;
        }
        return origHandle(action);
      };
      window.SocialUI._tcCallsHooked = true;
    }
  }

  if (!window._tcDrawerCallsClickBound) {
    window._tcDrawerCallsClickBound = true;
    document.addEventListener(
      "click",
      (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('[data-action="calls"]') : null;
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openLiveCallsModal();
      },
      true
    );
  }

  hookDrawerCallsAction();
  window.addEventListener("DOMContentLoaded", hookDrawerCallsAction);
  setTimeout(hookDrawerCallsAction, 600);
  // ===== END LIVE RECENT CALLS LOG UI =====

  // ===== IN-CHAT CALL CARD ENHANCER =====
  const CALL_MSG_RE = /^(?:\uD83D\uDCDE|\uD83D\uDCF9)\s+(Missed\s+)?(Voice|Video)\s+Call(?:\s*(?:\u2022|-)?\s+(\d{1,2}:\d{2}))?$/;

  function enhanceInChatCallCards() {
    const container =
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages") ||
      document.querySelector(".messages-container") ||
      document.querySelector(".chat-messages");
    if (!container) return;

    const nodes = container.querySelectorAll(".msg-text, .message-text, .bubble-text, .msg-body");
    nodes.forEach((el) => {
      if (el.dataset.tcCallCard === "1") return;
      if (el.children.length > 0) return;
      if (el.closest(".reply-preview, .reply-quote, .msg-reply, .chat-item, .chat-list")) return;

      const raw = (el.textContent || "").trim();
      const m = CALL_MSG_RE.exec(raw);
      if (!m) return;

      const isMissed = Boolean(m[1]);
      const isVideo = m[2] === "Video";
      const duration = m[3] || "";
      const isOut = Boolean(el.closest(".outgoing, .msg-out, .sent, .from-me, [data-sender='me']"));

      let title = isVideo ? "Video Call" : "Voice Call";
      let sub = duration || "Completed";
      if (isMissed) {
        title = isOut
          ? (isVideo ? "Cancelled Video Call" : "Cancelled Voice Call")
          : (isVideo ? "Missed Video Call" : "Missed Voice Call");
        sub = isOut ? "No answer" : "Tap to call back";
      } else {
        sub = (isOut ? "Outgoing" : "Incoming") + (duration ? " \u2022 " + duration : "");
      }

      el.dataset.tcCallCard = "1";
      el.innerHTML =
        '<div class="tc-chat-call-card ' + (isMissed ? "missed" : "completed") + '" data-tc-card-call="' + (isVideo ? "video" : "voice") + '">' +
          '<div class="tc-ccc-ico">' + (isVideo ? ICONS.videoOn : ICONS.phone) + "</div>" +
          '<div class="tc-ccc-meta">' +
            '<div class="tc-ccc-title">' + esc(title) + "</div>" +
            '<div class="tc-ccc-sub">' + esc(sub) + "</div>" +
          "</div>" +
        "</div>";

      const card = el.querySelector(".tc-chat-call-card");
      if (card) {
        card.onclick = (ev) => {
          ev.stopPropagation();
          triggerActiveChatCall(isVideo ? "video" : "voice");
        };
      }
    });
  }

  let _tcCardRaf = 0;
  function scheduleEnhanceCallCards() {
    if (_tcCardRaf || window._tcIsScrolling) return;
    _tcCardRaf = requestAnimationFrame(() => {
      _tcCardRaf = 0;
      enhanceInChatCallCards();
    });
  }

  function startCallCardObserver() {
    enhanceInChatCallCards();
    const target =
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages") ||
      document.body;
    if (!target || target._tcCallCardObs) return;
    const obs = new MutationObserver(scheduleEnhanceCallCards);
    obs.observe(target, { childList: true, subtree: true });
    target._tcCallCardObs = obs;
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", startCallCardObserver);
  } else {
    startCallCardObserver();
  }
  // ===== END IN-CHAT CALL CARD ENHANCER =====


  window.TCVoiceCall = {
    startCall,
    startVideoCall: (opts) => startCall({ ...(opts || {}), callType: "video" }),
    endCall: () => endActiveCall(true, "Call ended"),
    isActive: () => Boolean(activeCall) || Boolean(window.TCConferenceCall && window.TCConferenceCall.isActive()),
    getActiveCall: () => activeCall,
    sendSignal,
    loadIceServers,
    silentDetachForConference: () => endActiveCall(false, "", "completed"),
    toggleHold,
    toggleRecord: toggleCallRecording,
    openCallsLog: openLiveCallsModal
  };
})();
;
/* === js/conferenceCall.js === */
(function () {
  if (window.__tcConfCallLoaded) return;
  window.__tcConfCallLoaded = true;

  const ICONS = {
    micOn: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    micOff: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`,
    hold: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`,
    rec: `<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><circle cx="12" cy="12" r="7"></circle></svg>`,
    addUser: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>`,
    speaker: `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
    minimize: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function toast(msg) {
    if (!msg) return;
    if (window.UI && typeof window.UI.showToast === "function") {
      window.UI.showToast(msg);
      return;
    }
    const old = document.getElementById("tcConfToast");
    if (old) old.remove();
    const t = document.createElement("div");
    t.id = "tcConfToast";
    t.textContent = msg;
    t.style.cssText = "position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:rgba(20,22,28,.95);color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;z-index:999999;border:1px solid rgba(255,255,255,.12);";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  function fmtDur(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function sendSig(payload) {
    if (window.TCVoiceCall && typeof window.TCVoiceCall.sendSignal === "function") {
      window.TCVoiceCall.sendSignal(payload);
    } else if (window.TCLive && typeof window.TCLive.send === "function") {
      window.TCLive.send(payload);
    }
  }

  async function getIce() {
    if (window.TCVoiceCall && typeof window.TCVoiceCall.loadIceServers === "function") {
      return await window.TCVoiceCall.loadIceServers();
    }
    return [{ urls: "stun:stun.l.google.com:19302" }];
  }

  function getStoreObj() {
    return window.Store || window.AppStore || null;
  }

  // ===== Mixed Audio Call Recorder (Shared for 1-on-1 & Conference) =====
  let recState = null;

  function startMixedRecording(initialStreams, labelName, onTick) {
    if (recState) return true;
    const streams = (initialStreams || []).filter((s) => s && s.getAudioTracks && s.getAudioTracks().length > 0);
    if (!streams.length) {
      toast("Audio stream ready nahi hai");
      return false;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const dest = ctx.createMediaStreamDestination();
      const sources = new Map();

      const addStream = (key, stream) => {
        if (!stream || sources.has(key)) return;
        try {
          if (!stream.getAudioTracks().length) return;
          const src = ctx.createMediaStreamSource(stream);
          src.connect(dest);
          sources.set(key, src);
        } catch (_) {}
      };

      streams.forEach((s, idx) => addStream(`init_${idx}`, s));

      const mimeCandidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", ""];
      let mime = "";
      for (const m of mimeCandidates) {
        if (!m || (window.MediaRecorder && MediaRecorder.isTypeSupported(m))) {
          mime = m;
          break;
        }
      }

      const mr = mime ? new MediaRecorder(dest.stream, { mimeType: mime }) : new MediaRecorder(dest.stream);
      const chunks = [];
      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mr.onstop = () => {
        try {
          if (chunks.length > 0) {
            const blob = new Blob(chunks, { type: mime || "audio/webm" });
            const ext = (mime || "").includes("mp4") ? "m4a" : "webm";
            const d = new Date();
            const pad = (n) => String(n).padStart(2, "0");
            const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
            const safeName = String(labelName || "Call").replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 24);
            const filename = `TeleClone-${safeName}-${stamp}.${ext}`;
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            setTimeout(() => {
              a.remove();
              URL.revokeObjectURL(url);
            }, 3000);
            toast(`Recording saved: ${filename}`);
          }
        } catch (_) {}
        try { ctx.close(); } catch (_) {}
      };

      mr.start(1000);
      const startedAt = Date.now();
      const timer = setInterval(() => {
        if (onTick && recState) onTick(Math.floor((Date.now() - startedAt) / 1000));
      }, 1000);

      recState = { mr, ctx, dest, addStream, timer, startedAt };
      toast("Call recording started");
      return true;
    } catch (err) {
      toast("Recording supported nahi hai is browser par");
      return false;
    }
  }

  function stopMixedRecording(silent) {
    if (!recState) return false;
    const st = recState;
    recState = null;
    clearInterval(st.timer);
    try {
      if (st.mr && st.mr.state !== "inactive") st.mr.stop();
    } catch (_) {
      try { st.ctx.close(); } catch (__) {}
    }
    if (!silent) toast("Stopping recording...");
    return true;
  }

  function isMixedRecording() {
    return Boolean(recState);
  }

  function getRecordingElapsed() {
    return recState ? Math.floor((Date.now() - recState.startedAt) / 1000) : 0;
  }

  function attachStreamToActiveRecording(key, stream) {
    if (recState && recState.addStream && stream) {
      recState.addStream(key, stream);
    }
  }

  // ===== Conference / Group Call State =====
  let activeConf = null;      // { roomId, chatId, title, hostId, selfUserId, localStream, peers: Map(uid -> peerObj), muted, onHold, speakerOn, minimized, startedAt, timer }
  let pendingInvite = null;   // { room, inviter, isGroup, chatId, timeout }
  let inviteRingInterval = null;
  let speakingInterval = null;
  let speakCtx = null;
  const activeGroupCalls = {}; // chatId -> { roomId, chatId, title, participantCount, hostName }
  let pendingContactsCb = null;

  function stopInviteRing() {
    if (inviteRingInterval) {
      clearInterval(inviteRingInterval);
      inviteRingInterval = null;
    }
  }

  function playInviteRing() {
    stopInviteRing();
    const beep = () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        const c = new AC();
        [523.25, 659.25].forEach((freq, i) => {
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = "sine";
          o.frequency.value = freq;
          g.gain.setValueAtTime(0.06, c.currentTime + i * 0.16);
          g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i * 0.16 + 0.15);
          o.connect(g);
          g.connect(c.destination);
          o.start(c.currentTime + i * 0.16);
          o.stop(c.currentTime + i * 0.16 + 0.16);
        });
        setTimeout(() => c.close().catch(() => {}), 700);
      } catch (_) {}
    };
    beep();
    inviteRingInterval = setInterval(beep, 2400);
  }

  async function ensureLocalMic() {
    if (activeConf && activeConf.localStream) return activeConf.localStream;
    try {
      return await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        video: false
      });
    } catch (_) {
      return await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    }
  }

  function getAudioBin() {
    let bin = document.getElementById("tcConfAudioBin");
    if (!bin) {
      bin = document.createElement("div");
      bin.id = "tcConfAudioBin";
      bin.style.display = "none";
      document.body.appendChild(bin);
    }
    return bin;
  }

  function attachSpeakingAnalyser(key, stream) {
    if (!stream || !stream.getAudioTracks().length) return null;
    try {
      if (!speakCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        speakCtx = new AC();
      }
      if (speakCtx.state === "suspended") speakCtx.resume().catch(() => {});
      const src = speakCtx.createMediaStreamSource(stream);
      const analyser = speakCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      return { analyser, data: new Uint8Array(analyser.frequencyBinCount) };
    } catch (_) {
      return null;
    }
  }

  function startSpeakingMonitor() {
    if (speakingInterval) clearInterval(speakingInterval);
    speakingInterval = setInterval(() => {
      if (!activeConf) return;
      const checkLevel = (an) => {
        if (!an) return false;
        an.analyser.getByteTimeDomainData(an.data);
        let sum = 0;
        for (let i = 0; i < an.data.length; i++) {
          const v = (an.data[i] - 128) / 128;
          sum += v * v;
        }
        return Math.sqrt(sum / an.data.length) > 0.035;
      };

      const selfTile = document.querySelector(`.tc-conf-tile[data-uid="self"]`);
      if (selfTile) {
        const speaking = !activeConf.muted && !activeConf.onHold && checkLevel(activeConf.selfAnalyser);
        selfTile.classList.toggle("speaking", speaking);
      }

      activeConf.peers.forEach((p, uid) => {
        const tile = document.querySelector(`.tc-conf-tile[data-uid="${uid}"]`);
        if (tile) {
          const speaking = !p.muted && !p.onHold && !activeConf.onHold && checkLevel(p.analyser);
          tile.classList.toggle("speaking", speaking);
        }
      });
    }, 180);
  }

  async function createMeshPeer(peerInfo, shouldOffer) {
    if (!activeConf) return null;
    const uid = Number(peerInfo.id);
    let existing = activeConf.peers.get(uid);
    if (existing && existing.pc) {
      try { existing.pc.close(); } catch (_) {}
    }

    const iceServers = await getIce();
    const pc = new RTCPeerConnection({ iceServers });
    const peerObj = {
      id: uid,
      name: peerInfo.name || `User ${uid}`,
      avatarUrl: peerInfo.avatarUrl || "",
      avatarColor: peerInfo.avatarColor || "linear-gradient(135deg,#334155,#1e293b)",
      muted: Boolean(peerInfo.muted),
      onHold: Boolean(peerInfo.onHold),
      pc,
      iceQueue: [],
      remoteStream: null,
      audioEl: null,
      analyser: null
    };
    activeConf.peers.set(uid, peerObj);

    if (activeConf.localStream) {
      activeConf.localStream.getTracks().forEach((tr) => {
        pc.addTrack(tr, activeConf.localStream);
      });
    }

    pc.onicecandidate = (ev) => {
      if (ev.candidate && activeConf) {
        sendSig({
          type: "call_conf_ice",
          roomId: activeConf.roomId,
          targetUserId: uid,
          candidate: ev.candidate
        });
      }
    };

    pc.ontrack = (ev) => {
      const stream = (ev.streams && ev.streams[0]) || new MediaStream([ev.track]);
      peerObj.remoteStream = stream;
      const bin = getAudioBin();
      let audio = document.getElementById(`tcConfAudio_${uid}`);
      if (!audio) {
        audio = document.createElement("audio");
        audio.id = `tcConfAudio_${uid}`;
        audio.autoplay = true;
        audio.playsInline = true;
        bin.appendChild(audio);
      }
      audio.srcObject = stream;
      audio.muted = Boolean(activeConf && activeConf.onHold);
      audio.volume = activeConf && activeConf.speakerOn ? 1.0 : 0.65;
      audio.play().catch(() => {});
      peerObj.audioEl = audio;
      peerObj.analyser = attachSpeakingAnalyser(`peer_${uid}`, stream);
      attachStreamToActiveRecording(`peer_${uid}`, stream);
    };

    if (shouldOffer) {
      try {
        const offer = await pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: false });
        await pc.setLocalDescription(offer);
        sendSig({
          type: "call_conf_offer",
          roomId: activeConf.roomId,
          targetUserId: uid,
          sdp: pc.localDescription
        });
      } catch (_) {}
    }

    renderConfUI();
    return peerObj;
  }

  function removeMeshPeer(uid) {
    if (!activeConf) return;
    const p = activeConf.peers.get(Number(uid));
    if (!p) return;
    try { if (p.pc) p.pc.close(); } catch (_) {}
    const audio = document.getElementById(`tcConfAudio_${uid}`);
    if (audio) {
      audio.srcObject = null;
      audio.remove();
    }
    activeConf.peers.delete(Number(uid));
    renderConfUI();
  }

  function leaveConference(notifyServer = true, msg = "") {
    if (isMixedRecording()) stopMixedRecording(true);
    if (speakingInterval) {
      clearInterval(speakingInterval);
      speakingInterval = null;
    }
    if (speakCtx) {
      try { speakCtx.close(); } catch (_) {}
      speakCtx = null;
    }

    const conf = activeConf;
    activeConf = null;

    if (conf) {
      if (conf.timer) clearInterval(conf.timer);
      if (notifyServer) {
        sendSig({ type: "call_conf_leave", roomId: conf.roomId });
      }
      conf.peers.forEach((p) => {
        try { if (p.pc) p.pc.close(); } catch (_) {}
      });
      if (conf.localStream) {
        conf.localStream.getTracks().forEach((t) => {
          try { t.stop(); } catch (_) {}
        });
      }
    }

    const bin = document.getElementById("tcConfAudioBin");
    if (bin) bin.innerHTML = "";
    const ov = document.getElementById("tcConfOverlay");
    if (ov) ov.remove();
    const mini = document.getElementById("tcConfMiniBar");
    if (mini) mini.remove();
    closeAddMemberModal();

    if (msg) toast(msg);
  }

  function toggleConfMute() {
    if (!activeConf) return;
    activeConf.muted = !activeConf.muted;
    if (activeConf.localStream) {
      activeConf.localStream.getAudioTracks().forEach((t) => {
        t.enabled = !activeConf.muted && !activeConf.onHold;
      });
    }
    sendSig({
      type: "call_conf_state",
      roomId: activeConf.roomId,
      muted: activeConf.muted,
      onHold: activeConf.onHold
    });
    renderConfUI();
  }

  function toggleConfHold() {
    if (!activeConf) return;
    activeConf.onHold = !activeConf.onHold;
    if (activeConf.localStream) {
      activeConf.localStream.getAudioTracks().forEach((t) => {
        t.enabled = !activeConf.muted && !activeConf.onHold;
      });
    }
    activeConf.peers.forEach((p) => {
      if (p.audioEl) p.audioEl.muted = activeConf.onHold;
    });
    sendSig({
      type: "call_conf_state",
      roomId: activeConf.roomId,
      muted: activeConf.muted,
      onHold: activeConf.onHold
    });
    toast(activeConf.onHold ? "Call put on hold" : "Call resumed");
    renderConfUI();
  }

  function toggleConfSpeaker() {
    if (!activeConf) return;
    activeConf.speakerOn = !activeConf.speakerOn;
    activeConf.peers.forEach((p) => {
      if (p.audioEl) p.audioEl.volume = activeConf.speakerOn ? 1.0 : 0.65;
    });
    renderConfUI();
  }

  function toggleConfRecord() {
    if (!activeConf) return;
    if (isMixedRecording()) {
      stopMixedRecording(false);
      renderConfUI();
      return;
    }
    const streams = [];
    if (activeConf.localStream) streams.push(activeConf.localStream);
    activeConf.peers.forEach((p) => {
      if (p.remoteStream) streams.push(p.remoteStream);
    });
    startMixedRecording(streams, activeConf.title || "Conference", (sec) => {
      const el = document.getElementById("tcConfRecBadgeTxt");
      if (el) el.textContent = `REC ${fmtDur(sec)}`;
    });
    renderConfUI();
  }

  function renderConfUI() {
    const oldOv = document.getElementById("tcConfOverlay");
    const oldMini = document.getElementById("tcConfMiniBar");

    if (!activeConf) {
      if (oldOv) oldOv.remove();
      if (oldMini) oldMini.remove();
      return;
    }

    const totalCount = 1 + activeConf.peers.size;
    const elapsed = fmtDur((Date.now() - activeConf.startedAt) / 1000);
    const recording = isMixedRecording();

    if (activeConf.minimized) {
      if (oldOv) oldOv.remove();
      let mini = oldMini;
      if (!mini) {
        mini = document.createElement("div");
        mini.id = "tcConfMiniBar";
        mini.className = "tc-conf-minibar";
        document.body.appendChild(mini);
      }
      mini.innerHTML = `
        <div class="tc-conf-mini-left">
          <span class="tc-conf-live-dot ${activeConf.onHold ? "hold" : ""}"></span>
          <div>
            <div class="tc-conf-mini-title">${esc(activeConf.title)} (${totalCount})</div>
            <div class="tc-conf-mini-sub" id="tcConfMiniTimer">${activeConf.onHold ? "On Hold" : elapsed}${recording ? " • REC" : ""}</div>
          </div>
        </div>
        <div class="tc-conf-mini-actions">
          <button type="button" id="tcConfMiniOpen">Open</button>
          <button type="button" class="danger" id="tcConfMiniLeave">Leave</button>
        </div>
      `;
      mini.querySelector("#tcConfMiniOpen").onclick = () => {
        activeConf.minimized = false;
        renderConfUI();
      };
      mini.querySelector("#tcConfMiniLeave").onclick = () => leaveConference(true, "Left call");
      return;
    }

    if (oldMini) oldMini.remove();
    let ov = oldOv;
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "tcConfOverlay";
      ov.className = "tc-conf-overlay";
      document.body.appendChild(ov);
    }

    const tileHtml = (uidKey, name, avatarUrl, avatarColor, muted, onHold, isSelf) => {
      const av = avatarUrl
        ? `<img src="${esc(avatarUrl)}" alt="" />`
        : `<div class="tc-conf-av-fallback" style="background:${esc(avatarColor || "linear-gradient(135deg,#334155,#1e293b)")}">${esc((name || "?")[0].toUpperCase())}</div>`;
      const badges = [];
      if (onHold) badges.push(`<span class="tc-conf-pill hold">On Hold</span>`);
      else if (muted) badges.push(`<span class="tc-conf-pill muted">Muted</span>`);
      return `
        <div class="tc-conf-tile ${onHold ? "on-hold" : ""}" data-uid="${uidKey}">
          <div class="tc-conf-av-ring">${av}</div>
          <div class="tc-conf-tile-name">${esc(isSelf ? "You" : name)}</div>
          <div class="tc-conf-tile-badges">${badges.join("")}</div>
        </div>
      `;
    };

    let tiles = tileHtml("self", "You", "", "linear-gradient(135deg,#2563eb,#1d4ed8)", activeConf.muted, activeConf.onHold, true);
    activeConf.peers.forEach((p, uid) => {
      tiles += tileHtml(String(uid), p.name, p.avatarUrl, p.avatarColor, p.muted, p.onHold, false);
    });

    ov.innerHTML = `
      <div class="tc-conf-shell">
        <div class="tc-conf-top">
          <button type="button" class="tc-vc-min-btn" id="tcConfMinBtn" title="Minimize">${ICONS.minimize}</button>
          <div class="tc-conf-head-meta">
            <div class="tc-conf-title">${esc(activeConf.title)}</div>
            <div class="tc-conf-sub">
              <span>${totalCount} participant${totalCount > 1 ? "s" : ""}</span>
              <span>•</span>
              <span id="tcConfTimerTxt">${activeConf.onHold ? "On Hold" : elapsed}</span>
            </div>
            <div class="tc-conf-status-pills">
              ${activeConf.onHold ? `<span class="tc-call-hold-pill">ON HOLD</span>` : ""}
              ${recording ? `<span class="tc-call-rec-pill"><span class="dot"></span><span id="tcConfRecBadgeTxt">REC ${fmtDur(getRecordingElapsed())}</span></span>` : ""}
            </div>
          </div>
          <button type="button" class="tc-vc-min-btn" id="tcConfTopAddBtn" title="Add Member">${ICONS.addUser}</button>
        </div>

        <div class="tc-conf-grid">${tiles}</div>

        <div class="tc-vc-controls tc-vc-controls-grid">
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.muted ? "active-warn" : ""}" id="tcConfMuteBtn">${activeConf.muted ? ICONS.micOff : ICONS.micOn}</button>
            <span>${activeConf.muted ? "Unmute" : "Mute"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.onHold ? "active-hold" : ""}" id="tcConfHoldBtn">${ICONS.hold}</button>
            <span>${activeConf.onHold ? "Resume" : "Hold"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${recording ? "active-rec" : ""}" id="tcConfRecBtn">${ICONS.rec}</button>
            <span>${recording ? "Stop Rec" : "Record"}</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn ${activeConf.speakerOn ? "active" : ""}" id="tcConfSpkBtn">${ICONS.speaker}</button>
            <span>Speaker</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn" id="tcConfAddBtn">${ICONS.addUser}</button>
            <span>Add</span>
          </div>
          <div class="tc-vc-btn-col">
            <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcConfLeaveBtn">${ICONS.phone}</button>
            <span>Leave</span>
          </div>
        </div>
      </div>
    `;

    ov.querySelector("#tcConfMinBtn").onclick = () => {
      activeConf.minimized = true;
      renderConfUI();
    };
    ov.querySelector("#tcConfTopAddBtn").onclick = () => openAddMemberModal({ mode: "conference" });
    ov.querySelector("#tcConfAddBtn").onclick = () => openAddMemberModal({ mode: "conference" });
    ov.querySelector("#tcConfMuteBtn").onclick = toggleConfMute;
    ov.querySelector("#tcConfHoldBtn").onclick = toggleConfHold;
    ov.querySelector("#tcConfRecBtn").onclick = toggleConfRecord;
    ov.querySelector("#tcConfSpkBtn").onclick = toggleConfSpeaker;
    ov.querySelector("#tcConfLeaveBtn").onclick = () => leaveConference(true, "Left call");
  }

  // ===== Incoming Conference / Group Invite UI =====
  function closeInviteUI() {
    stopInviteRing();
    if (pendingInvite && pendingInvite.timeout) clearTimeout(pendingInvite.timeout);
    pendingInvite = null;
    const el = document.getElementById("tcConfInviteOverlay");
    if (el) el.remove();
  }

  function showInviteUI(data) {
    closeInviteUI();
    pendingInvite = {
      room: data.room,
      inviter: data.inviter || { name: "Someone" },
      isGroup: Boolean(data.isGroup),
      chatId: data.chatId || null,
      timeout: setTimeout(() => closeInviteUI(), 35000)
    };
    playInviteRing();

    const ov = document.createElement("div");
    ov.id = "tcConfInviteOverlay";
    ov.className = "tc-conf-invite-overlay";
    const inv = pendingInvite.inviter;
    const title = pendingInvite.isGroup ? pendingInvite.room.title : "Conference Voice Call";
    const sub = pendingInvite.isGroup
      ? `${inv.name} started a group call (${pendingInvite.room.participantCount || 1} in call)`
      : `${inv.name} invited you to join a conference call`;
    const av = inv.avatarUrl
      ? `<img src="${esc(inv.avatarUrl)}" alt="" />`
      : `<div class="tc-conf-av-fallback" style="background:${esc(inv.avatarColor || "linear-gradient(135deg,#334155,#1e293b)")}">${esc((title || "?")[0].toUpperCase())}</div>`;

    ov.innerHTML = `
      <div class="tc-conf-invite-card">
        <div class="tc-vc-badge">${pendingInvite.isGroup ? "Group Voice Call" : "Conference Call"}</div>
        <div class="tc-conf-invite-av">${av}</div>
        <div class="tc-conf-invite-title">${esc(title)}</div>
        <div class="tc-conf-invite-sub">${esc(sub)}</div>
        <div class="tc-conf-invite-btns">
          <button type="button" class="tc-vc-round-btn tc-vc-decline" id="tcConfInvDecline">${ICONS.phone}</button>
          <button type="button" class="tc-vc-round-btn tc-vc-accept" id="tcConfInvAccept">${ICONS.phone}</button>
        </div>
      </div>
    `;
    document.body.appendChild(ov);

    ov.querySelector("#tcConfInvDecline").onclick = () => {
      if (pendingInvite) {
        sendSig({ type: "call_conf_reject", roomId: pendingInvite.room.roomId });
      }
      closeInviteUI();
    };
    ov.querySelector("#tcConfInvAccept").onclick = async () => {
      const invData = pendingInvite;
      closeInviteUI();
      if (!invData) return;
      await joinRoomById(invData.room.roomId);
    };
  }

  async function joinRoomById(roomId) {
    if (activeConf && activeConf.roomId === roomId) {
      activeConf.minimized = false;
      renderConfUI();
      return;
    }
    if (window.TCVoiceCall && typeof window.TCVoiceCall.getActiveCall === "function" && window.TCVoiceCall.getActiveCall()) {
      window.TCVoiceCall.endCall();
    }
    try {
      const stream = await ensureLocalMic();
      activeConf = {
        roomId,
        chatId: null,
        title: "Connecting...",
        hostId: 0,
        selfUserId: 0,
        localStream: stream,
        selfAnalyser: attachSpeakingAnalyser("self", stream),
        peers: new Map(),
        muted: false,
        onHold: false,
        speakerOn: true,
        minimized: false,
        startedAt: Date.now(),
        timer: null
      };
      sendSig({ type: "call_conf_join", roomId, muted: false });
      renderConfUI();
    } catch (_) {
      toast("Microphone permission chahiye call join karne ke liye");
    }
  }

  async function startOrJoinGroupCall(chat) {
    if (!chat || !chat.id) return;
    if (activeConf) {
      if (String(activeConf.chatId) === String(chat.id)) {
        activeConf.minimized = false;
        renderConfUI();
        return;
      }
      toast("Pehle mojooda call end karein");
      return;
    }
    if (window.TCVoiceCall && typeof window.TCVoiceCall.getActiveCall === "function" && window.TCVoiceCall.getActiveCall()) {
      toast("Pehle mojooda 1-on-1 call end karein");
      return;
    }
    try {
      const stream = await ensureLocalMic();
      activeConf = {
        roomId: "",
        chatId: Number(chat.id),
        title: chat.name || "Group Voice Call",
        hostId: 0,
        selfUserId: 0,
        localStream: stream,
        selfAnalyser: attachSpeakingAnalyser("self", stream),
        peers: new Map(),
        muted: false,
        onHold: false,
        speakerOn: true,
        minimized: false,
        startedAt: Date.now(),
        timer: null
      };
      sendSig({ type: "call_conf_group_start", chatId: Number(chat.id), title: chat.name || "Group Voice Call" });
      renderConfUI();
    } catch (_) {
      toast("Microphone access denied");
    }
  }

  // ===== Add Member Picker Modal (1-on-1 Upgrade OR Active Conference) =====
  function closeAddMemberModal() {
    const el = document.getElementById("tcAddMemberModal");
    if (el) el.remove();
  }

  function getFallbackContactsFromStore() {
    const st = getStoreObj();
    if (!st || typeof st.getState !== "function") return [];
    const chats = (st.getState().chats || []).filter((c) => c.type === "personal" && !c.isBot && !c.blockedByMe && !c.blockedMe);
    return chats
      .map((c) => ({
        id: Number(c.peerUserId || c.otherUserId || c.targetUserId || 0),
        name: c.name || "User",
        username: c.username || "",
        avatarUrl: c.avatarUrl || "",
        avatarColor: c.color || "linear-gradient(135deg,#334155,#1e293b)",
        online: Boolean(c.online)
      }))
      .filter((c) => c.id > 0);
  }

  function openAddMemberModal(opts) {
    closeAddMemberModal();
    const mode = (opts && opts.mode) || (activeConf ? "conference" : "upgrade");
    const excludeIds = new Set();
    if (activeConf) {
      if (activeConf.selfUserId) excludeIds.add(Number(activeConf.selfUserId));
      activeConf.peers.forEach((_p, uid) => excludeIds.add(Number(uid)));
    }
    if (opts && opts.existingPeerId) excludeIds.add(Number(opts.existingPeerId));

    const modal = document.createElement("div");
    modal.id = "tcAddMemberModal";
    modal.className = "tc-addmem-overlay";
    modal.innerHTML = `
      <div class="tc-addmem-card">
        <div class="tc-addmem-head">
          <div>
            <div class="tc-addmem-title">${mode === "upgrade" ? "Add Member (Conference)" : "Invite to Call"}</div>
            <div class="tc-addmem-sub">Select contacts to ring and add</div>
          </div>
          <button type="button" class="tc-addmem-close" id="tcAddMemClose">&times;</button>
        </div>
        <input type="text" class="tc-addmem-search" id="tcAddMemSearch" placeholder="Search contacts..." />
        <div class="tc-addmem-list" id="tcAddMemList"><div class="tc-addmem-empty">Loading contacts...</div></div>
        <div class="tc-addmem-foot">
          <button type="button" class="tc-addmem-btn primary" id="tcAddMemConfirm" disabled>Invite Selected</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const selected = new Set();
    let allContacts = [];

    const renderList = (query) => {
      const q = (query || "").trim().toLowerCase();
      const listEl = modal.querySelector("#tcAddMemList");
      const filtered = allContacts.filter(
        (c) => !excludeIds.has(Number(c.id)) && (!q || (c.name || "").toLowerCase().includes(q) || (c.username || "").toLowerCase().includes(q))
      );
      if (!filtered.length) {
        listEl.innerHTML = `<div class="tc-addmem-empty">Koi available contact nahi mila</div>`;
        return;
      }
      listEl.innerHTML = filtered
        .map((c) => {
          const isSel = selected.has(c.id);
          const av = c.avatarUrl
            ? `<img src="${esc(c.avatarUrl)}" alt="" />`
            : `<div class="tc-conf-av-fallback" style="background:${esc(c.avatarColor)}">${esc((c.name || "?")[0].toUpperCase())}</div>`;
          return `
            <div class="tc-addmem-row ${isSel ? "selected" : ""}" data-uid="${c.id}">
              <div class="tc-addmem-av">${av}${c.online ? `<span class="tc-addmem-dot"></span>` : ""}</div>
              <div class="tc-addmem-info">
                <div class="tc-addmem-name">${esc(c.name)}</div>
                <div class="tc-addmem-meta">${c.online ? "Online" : "Offline"}${c.username ? " • @" + esc(c.username) : ""}</div>
              </div>
              <div class="tc-addmem-chk">${isSel ? "✓" : "+"}</div>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".tc-addmem-row").forEach((row) => {
        row.onclick = () => {
          const id = Number(row.getAttribute("data-uid"));
          if (selected.has(id)) selected.delete(id);
          else selected.add(id);
          const btn = modal.querySelector("#tcAddMemConfirm");
          btn.disabled = selected.size === 0;
          btn.textContent = selected.size > 0 ? `Invite (${selected.size})` : "Invite Selected";
          renderList(modal.querySelector("#tcAddMemSearch").value);
        };
      });
    };

    modal.querySelector("#tcAddMemClose").onclick = closeAddMemberModal;
    modal.onclick = (e) => {
      if (e.target === modal) closeAddMemberModal();
    };
    modal.querySelector("#tcAddMemSearch").oninput = (e) => renderList(e.target.value);

    modal.querySelector("#tcAddMemConfirm").onclick = async () => {
      const ids = Array.from(selected);
      if (!ids.length) return;
      closeAddMemberModal();

      if (mode === "conference" && activeConf) {
        sendSig({ type: "call_conf_invite", roomId: activeConf.roomId, inviteUserIds: ids });
        toast(`Invited ${ids.length} member${ids.length > 1 ? "s" : ""}`);
        return;
      }

      // Upgrade active 1-on-1 call to a multi-party Conference Room!
      const cur = window.TCVoiceCall && window.TCVoiceCall.getActiveCall ? window.TCVoiceCall.getActiveCall() : null;
      if (!cur) return;
      const peerId = Number(cur.targetUserId || 0);
      const fromCallId = cur.callId || "";
      const wasMuted = Boolean(cur.muted);

      try {
        const stream = await ensureLocalMic();
        if (wasMuted) stream.getAudioTracks().forEach((t) => (t.enabled = false));
        if (window.TCVoiceCall && typeof window.TCVoiceCall.silentDetachForConference === "function") {
          window.TCVoiceCall.silentDetachForConference();
        }
        activeConf = {
          roomId: "",
          chatId: null,
          title: "Conference Call",
          hostId: 0,
          selfUserId: 0,
          localStream: stream,
          selfAnalyser: attachSpeakingAnalyser("self", stream),
          peers: new Map(),
          muted: wasMuted,
          onHold: false,
          speakerOn: true,
          minimized: false,
          startedAt: Date.now(),
          timer: null
        };
        sendSig({
          type: "call_conf_create",
          title: "Conference Call",
          existingPeerId: peerId || null,
          inviteUserIds: ids,
          fromCallId,
          muted: wasMuted
        });
        toast("Upgrading to Conference Call...");
        renderConfUI();
      } catch (_) {
        toast("Conference upgrade failed");
      }
    };

    // Request fresh contacts from backend (with live fallback)
    pendingContactsCb = (list) => {
      allContacts = list && list.length ? list : getFallbackContactsFromStore();
      renderList(modal.querySelector("#tcAddMemSearch") ? modal.querySelector("#tcAddMemSearch").value : "");
    };
    sendSig({ type: "call_conf_contacts_req" });
    setTimeout(() => {
      if (pendingContactsCb) {
        const cb = pendingContactsCb;
        pendingContactsCb = null;
        cb(getFallbackContactsFromStore());
      }
    }, 1200);
  }

  // ===== Live Group Call Banner inside Group Chat =====
  function getActiveChatSafe() {
    const st = getStoreObj();
    if (!st) return null;
    if (typeof st.getActiveChat === "function") return st.getActiveChat();
    if (typeof st.getState === "function") {
      const s = st.getState();
      return (s.chats || []).find((c) => String(c.id) === String(s.activeChatId)) || null;
    }
    return null;
  }

  function syncGroupCallBanner() {
    const old = document.getElementById("tcGroupCallBanner");
    const chat = getActiveChatSafe();
    const info = chat && chat.type === "group" ? activeGroupCalls[String(chat.id)] : null;

    if (!info || !info.active) {
      if (old) old.remove();
      return;
    }

    const header =
      document.getElementById("chat-header") ||
      document.querySelector(".chat-header") ||
      document.querySelector(".chat-top-bar");
    if (!header || !header.parentElement) return;

    let bar = old;
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "tcGroupCallBanner";
      bar.className = "tc-grp-call-banner";
      header.insertAdjacentElement("afterend", bar);
    }

    const inThisCall = activeConf && String(activeConf.chatId) === String(chat.id);
    bar.innerHTML = `
      <div class="tc-grp-call-left">
        <span class="tc-conf-live-dot"></span>
        <div>
          <div class="tc-grp-call-title">Group Voice Call Active</div>
          <div class="tc-grp-call-sub">${info.participantCount || 1} participant${(info.participantCount || 1) > 1 ? "s" : ""} listening</div>
        </div>
      </div>
      <button type="button" class="tc-grp-call-join" id="tcGrpBannerJoinBtn">${inThisCall ? "Open" : "Join"}</button>
    `;
    bar.querySelector("#tcGrpBannerJoinBtn").onclick = () => {
      if (inThisCall) {
        activeConf.minimized = false;
        renderConfUI();
      } else {
        joinRoomById(info.roomId);
      }
    };
  }

  // ===== Incoming Signaling Handler =====
  window.addEventListener("tc-call-signal", async (e) => {
    const data = e && e.detail;
    if (!data || !data.type) return;

    if (data.type === "call_conf_contacts_res") {
      if (pendingContactsCb) {
        const cb = pendingContactsCb;
        pendingContactsCb = null;
        cb(data.contacts || []);
      }
      return;
    }

    if (data.type === "call_group_status") {
      const cid = String(data.chatId || "");
      if (cid) {
        if (data.active) activeGroupCalls[cid] = data;
        else delete activeGroupCalls[cid];
        syncGroupCallBanner();
      }
      return;
    }

    if (data.type === "call_conf_error") {
      toast(data.message || "Conference call error");
      if (activeConf && !activeConf.roomId) leaveConference(false, "");
      return;
    }

    if (data.type === "call_conf_declined") {
      toast(`${data.name || "User"} declined the call invite`);
      return;
    }

    if (data.type === "call_conf_ended") {
      if (pendingInvite && pendingInvite.room && (!data.roomId || pendingInvite.room.roomId === data.roomId)) {
        closeInviteUI();
      }
      if (activeConf && (!data.roomId || !activeConf.roomId || activeConf.roomId === data.roomId)) {
        leaveConference(false, data.reason || "Call ended");
      }
      syncGroupCallBanner();
      return;
    }

    if (data.type === "call_conf_upgraded") {
      // Peer upgraded our active 1-on-1 call into a Conference room -> seamlessly switch!
      const cur = window.TCVoiceCall && window.TCVoiceCall.getActiveCall ? window.TCVoiceCall.getActiveCall() : null;
      const wasMuted = cur ? Boolean(cur.muted) : false;
      if (window.TCVoiceCall && typeof window.TCVoiceCall.silentDetachForConference === "function") {
        window.TCVoiceCall.silentDetachForConference();
      }
      try {
        const stream = await ensureLocalMic();
        if (wasMuted) stream.getAudioTracks().forEach((t) => (t.enabled = false));
        activeConf = {
          roomId: data.room.roomId,
          chatId: data.room.chatId || null,
          title: data.room.title || "Conference Call",
          hostId: data.room.hostId || 0,
          selfUserId: 0,
          localStream: stream,
          selfAnalyser: attachSpeakingAnalyser("self", stream),
          peers: new Map(),
          muted: wasMuted,
          onHold: false,
          speakerOn: true,
          minimized: false,
          startedAt: Date.now(),
          timer: null
        };
        sendSig({ type: "call_conf_join", roomId: data.room.roomId, muted: wasMuted });
        toast(`${(data.host && data.host.name) || "Peer"} switched to Conference Call`);
        renderConfUI();
      } catch (_) {
        toast("Could not join upgraded conference");
      }
      return;
    }

    if (data.type === "call_conf_invite") {
      if (activeConf) return;
      if (window.TCVoiceCall && window.TCVoiceCall.getActiveCall && window.TCVoiceCall.getActiveCall()) {
        return;
      }
      showInviteUI(data);
      return;
    }

    if (data.type === "call_conf_joined") {
      if (!activeConf) return;
      activeConf.roomId = data.room.roomId;
      activeConf.chatId = data.room.chatId || null;
      activeConf.title = data.room.title || activeConf.title;
      activeConf.hostId = data.room.hostId || 0;
      activeConf.selfUserId = Number(data.selfUserId || 0);

      if (!activeConf.timer) {
        activeConf.timer = setInterval(() => {
          if (!activeConf) return;
          const t = fmtDur((Date.now() - activeConf.startedAt) / 1000);
          const el = document.getElementById("tcConfTimerTxt");
          if (el && !activeConf.onHold) el.textContent = t;
          const mel = document.getElementById("tcConfMiniTimer");
          if (mel && !activeConf.onHold) mel.textContent = `${t}${isMixedRecording() ? " • REC" : ""}`;
        }, 1000);
      }

      startSpeakingMonitor();

      // New joiner creates WebRTC offers to all existing peers (strictly glare-free!)
      const peers = data.peers || [];
      for (const p of peers) {
        if (Number(p.id) !== activeConf.selfUserId) {
          await createMeshPeer(p, true);
        }
      }
      renderConfUI();
      syncGroupCallBanner();
      return;
    }

    if (!activeConf || (data.roomId && data.roomId !== activeConf.roomId)) return;

    if (data.type === "call_conf_peer_joined") {
      const p = data.peer;
      if (p && Number(p.id) !== activeConf.selfUserId) {
        toast(`${p.name} joined the call`);
        if (!activeConf.peers.has(Number(p.id))) {
          await createMeshPeer(p, false);
        }
      }
      return;
    }

    if (data.type === "call_conf_peer_left") {
      const p = activeConf.peers.get(Number(data.userId));
      if (p) toast(`${p.name} left the call`);
      removeMeshPeer(data.userId);
      return;
    }

    if (data.type === "call_conf_state") {
      const p = activeConf.peers.get(Number(data.userId));
      if (p) {
        p.muted = Boolean(data.muted);
        p.onHold = Boolean(data.onHold);
        renderConfUI();
      }
      return;
    }

    if (data.type === "call_conf_offer") {
      const fromId = Number(data.fromUserId);
      let p = activeConf.peers.get(fromId);
      if (!p || !p.pc) {
        p = await createMeshPeer({ id: fromId, name: `User ${fromId}` }, false);
      }
      if (!p || !p.pc) return;
      try {
        await p.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        for (const c of p.iceQueue) {
          try { await p.pc.addIceCandidate(new RTCIceCandidate(c)); } catch (_) {}
        }
        p.iceQueue = [];
        const answer = await p.pc.createAnswer();
        await p.pc.setLocalDescription(answer);
        sendSig({
          type: "call_conf_answer",
          roomId: activeConf.roomId,
          targetUserId: fromId,
          sdp: p.pc.localDescription
        });
      } catch (_) {}
      return;
    }

    if (data.type === "call_conf_answer") {
      const p = activeConf.peers.get(Number(data.fromUserId));
      if (!p || !p.pc) return;
      try {
        await p.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        for (const c of p.iceQueue) {
          try { await p.pc.addIceCandidate(new RTCIceCandidate(c)); } catch (_) {}
        }
        p.iceQueue = [];
      } catch (_) {}
      return;
    }

    if (data.type === "call_conf_ice") {
      const p = activeConf.peers.get(Number(data.fromUserId));
      if (!p || !p.pc || !data.candidate) return;
      if (p.pc.remoteDescription) {
        try { await p.pc.addIceCandidate(new RTCIceCandidate(data.candidate)); } catch (_) {}
      } else {
        p.iceQueue.push(data.candidate);
      }
    }
  });

  // Sync group banner when switching chats
  document.addEventListener("click", () => setTimeout(syncGroupCallBanner, 120), true);
  setTimeout(() => {
    sendSig({ type: "call_group_check" });
    syncGroupCallBanner();
  }, 1800);

  window.addEventListener("beforeunload", () => {
    if (activeConf) leaveConference(true, "");
  });

  window.TCConferenceCall = {
    isActive: () => Boolean(activeConf),
    startOrJoinGroupCall,
    joinRoomById,
    leaveConference,
    openAddMemberModal,
    syncGroupCallBanner,
    recorder: {
      start: startMixedRecording,
      stop: stopMixedRecording,
      isRecording: isMixedRecording,
      getElapsed: getRecordingElapsed,
      attachStream: attachStreamToActiveRecording
    }
  };
})();

;
/* === js/pushNotifications.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY_CACHE = "tc_detected_jwt_key";
  const FCM_TOKEN_KEY = "tc_fcm_device_token";

  let initialized = false;
  let lastSyncedKey = "";

  function getActiveToken() {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (
        !k ||
        k === ACCOUNTS_KEY ||
        k === JWT_KEY_CACHE ||
        k === FCM_TOKEN_KEY ||
        k === "tc_offline_token_sig"
      ) {
        continue;
      }
      const v = localStorage.getItem(k) || "";
      if (v.startsWith("eyJ") && v.split(".").length === 3) {
        localStorage.setItem(JWT_KEY_CACHE, k);
        return v;
      }
    }
    return localStorage.getItem(localStorage.getItem(JWT_KEY_CACHE) || "teleclone_jwt") || "";
  }

  async function syncTokenToServer(fcmToken) {
    const tok = (fcmToken || localStorage.getItem(FCM_TOKEN_KEY) || "").trim();
    const jwt = getActiveToken();
    if (!tok || !jwt) return;

    const pairKey = `${jwt.slice(-16)}:${tok.slice(-16)}`;
    if (pairKey === lastSyncedKey) return;

    try {
      const res = await fetch("/api/push/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`
        },
        body: JSON.stringify({ token: tok, platform: "android" })
      });
      if (res.ok) {
        lastSyncedKey = pairKey;
      }
    } catch (_) {}
  }

  function openChatFromPush(chatId) {
    if (!chatId) return;
    const cid = String(chatId);
    let tries = 0;
    const attempt = () => {
      tries++;
      if (window.App && typeof window.App.openChat === "function") {
        window.App.openChat(cid);
        return;
      }
      if (tries < 20) setTimeout(attempt, 250);
    };
    attempt();
  }

  async function initNativePush() {
    if (initialized) return;
    const cap = window.Capacitor;
    const Push = cap && cap.Plugins && cap.Plugins.PushNotifications;
    if (!Push) return;

    initialized = true;

    // Create high-importance Android channels for Messages & Calls
    try {
      if (typeof Push.createChannel === "function") {
        await Push.createChannel({
          id: "teleclone_messages",
          name: "Messages",
          description: "New chat messages",
          importance: 5,
          visibility: 1,
          sound: "default",
          vibration: true
        });
        await Push.createChannel({
          id: "teleclone_calls",
          name: "Incoming Calls",
          description: "Voice and video call alerts",
          importance: 5,
          visibility: 1,
          sound: "default",
          vibration: true
        });
      }
    } catch (_) {}

    Push.addListener("registration", (tokenObj) => {
      const tok = tokenObj && tokenObj.value ? String(tokenObj.value).trim() : "";
      if (!tok) return;
      localStorage.setItem(FCM_TOKEN_KEY, tok);
      syncTokenToServer(tok);
    });

    Push.addListener("registrationError", (err) => {
      console.warn("[TCPush] Registration error:", err);
    });

    // When user taps a notification from Android status bar, open that chat
    Push.addListener("pushNotificationActionPerformed", (action) => {
      const data = (action && action.notification && action.notification.data) || {};
      if (data.chatId) {
        openChatFromPush(data.chatId);
      }
    });

    try {
      let perm = await Push.checkPermissions();
      if (perm && perm.receive !== "granted") {
        perm = await Push.requestPermissions();
      }
      if (perm && perm.receive === "granted") {
        await Push.register();
      }
    } catch (err) {
      console.warn("[TCPush] Permission/register failed:", err);
    }

    // Re-sync cached token if account switched or app resumed
    syncTokenToServer();
    setTimeout(() => syncTokenToServer(), 2500);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncTokenToServer();
    });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initNativePush);
  } else {
    initNativePush();
  }

  window.TCPush = {
    syncNow: () => syncTokenToServer()
  };
})();
;
/* === js/mobileUxFix.js === */
(() => {
  "use strict";

  let lastRootBackAt = 0;

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
      return;
    }
    let t = document.getElementById("tcQuickToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "tcQuickToast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2000);
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const st = window.getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) {
      return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4 && r.right > 0 && r.left < window.innerWidth;
  }

  // ==================== 1. ENABLE ANDROID KEYBOARD SUGGESTIONS ====================
  const SKIP_INPUT_TYPES = new Set([
    "password",
    "email",
    "tel",
    "number",
    "url",
    "hidden",
    "file",
    "checkbox",
    "radio",
    "range",
    "date",
    "time",
    "color"
  ]);
  const SKIP_FIELD_RE = /(otp|code|phone|username|handle|password|passwd|token|pin)/i;

  function enableSuggestionsOnEl(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.dataset.tcSugDone === "1") return;
    const tag = el.tagName;
    if (tag !== "TEXTAREA" && tag !== "INPUT") return;

    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (tag === "INPUT" && SKIP_INPUT_TYPES.has(type)) return;

    const ident = (el.id || "") + " " + (el.name || "") + " " + (el.className || "");
    if (el.id !== "msg-input" && SKIP_FIELD_RE.test(ident)) return;

    // Remove autocomplete="off" and enable native correction/capitalization cleanly
    if (el.getAttribute("autocomplete") === "off") {
      el.removeAttribute("autocomplete");
    }
    el.setAttribute("autocorrect", "on");
    el.setAttribute("autocapitalize", "sentences");
    el.setAttribute("spellcheck", "true");
    el.spellcheck = true;
    el.dataset.tcSugDone = "1";
    if (tag === "TEXTAREA" && el.getAttribute("inputmode") === "text") {
      el.removeAttribute("inputmode");
    }

    const parentForm = el.closest("form");
    if (parentForm && parentForm.getAttribute("autocomplete") === "off") {
      parentForm.setAttribute("autocomplete", "on");
    }
  }

  function scanAllInputsForSuggestions() {
    document.querySelectorAll("textarea, input").forEach(enableSuggestionsOnEl);
  }

  document.addEventListener(
    "focusin",
    (e) => {
      enableSuggestionsOnEl(e.target);
    },
    true
  );

  // ==================== 2. SMART TELEGRAM-STYLE BACK BUTTON ====================
  function tryCloseBySelectors(containerSelectors, closeBtnSelectors) {
    for (const sel of containerSelectors) {
      const el = document.querySelector(sel);
      if (!isVisible(el)) continue;

      for (const btnSel of closeBtnSelectors) {
        const btn = el.querySelector(btnSel);
        if (btn && isVisible(btn)) {
          btn.click();
          return true;
        }
      }
      // Fallback: hide or remove overlay cleanly
      if (el.id === "app-modal" || el.id === "info-panel" || el.id === "story-viewer") {
        el.classList.add("hidden");
      } else {
        el.remove();
      }
      return true;
    }
    return false;
  }

  function closeOpenOverlays() {
    // A. Active fullscreen voice/video call -> minimize instead of dropping call
    const callOv = document.getElementById("tcVoiceCallOverlay");
    if (isVisible(callOv)) {
      const minBtn = document.getElementById("tcVcMinBtn");
      if (minBtn) {
        minBtn.click();
        return true;
      }
    }

    // B. Recent Calls Log modal
    if (tryCloseBySelectors(["#tcCallsLogOverlay"], ["#tcCallsCloseBtn"])) return true;

    // C. Camera capture / Media lightbox / Story viewer
    if (
      tryCloseBySelectors(
        [
          "#tcCameraOverlay",
          "#tcCamOverlay",
          ".tc-cam-overlay",
          "#media-viewer:not(.hidden)",
          "#image-lightbox:not(.hidden)",
          "#tcMediaViewer",
          "#tcMediaLightbox",
          ".tc-lightbox",
          ".media-lightbox:not(.hidden)",
          "#live-story-viewer",
          "#story-viewer:not(.hidden)",
          ".story-viewer:not(.hidden)"
        ],
        [
          "#tcCamCloseBtn",
          "#media-viewer-close",
          "#story-close-btn",
          ".tc-lightbox-close",
          ".close-btn",
          "[data-close]",
          "[aria-label='Close']",
          "[aria-label='Back']"
        ]
      )
    ) {
      return true;
    }

    // D. Peer Profile / Pro Profile / Pro Settings / Add Post overlays
    if (
      tryCloseBySelectors(
        [
          "#tcAddPostBackdrop",
          "#tcPeerProfileOverlay",
          "#tcPeerProfileBackdrop",
          ".tc-peer-overlay",
          ".tc-pp-overlay",
          "#tcProProfileOverlay",
          "#tcProSettingsOverlay",
          ".tc-ps-overlay",
          ".tc-pro-overlay",
          ".tc-sheet-backdrop.show",
          ".tc-modal-overlay.show"
        ],
        [
          "#tcPeerBackBtn",
          "#tcPeerCloseBtn",
          ".tc-pp-back",
          ".tc-ps-back",
          ".tc-back-btn",
          ".tc-close-btn",
          "[data-close]",
          "[aria-label='Back']",
          "[aria-label='Close']"
        ]
      )
    ) {
      return true;
    }

    // E. Any dynamic high z-index full-screen .tc-* overlay currently open
    const dynamicOverlays = Array.from(document.body.children).filter((el) => {
      if (!el || el.nodeType !== 1) return false;
      const id = el.id || "";
      const cls = typeof el.className === "string" ? el.className : "";
      if (id === "tcVoiceCallMiniBar" || id === "tcQuickToast" || id === "tcBottomNav") return false;
      if (!/(overlay|backdrop|modal|viewer|lightbox|sheet)/i.test(id + " " + cls)) return false;
      if (id === "drawer-overlay" || id === "app-modal") return false;
      const st = window.getComputedStyle(el);
      return st.position === "fixed" && Number(st.zIndex || 0) >= 900 && isVisible(el);
    });
    if (dynamicOverlays.length) {
      const topOv = dynamicOverlays[dynamicOverlays.length - 1];
      const backBtn = topOv.querySelector(
        "[aria-label='Back'], [aria-label='Close'], [data-close], .back-btn, .close-btn, button[id*='Close'], button[id*='Back']"
      );
      if (backBtn) {
        backBtn.click();
      } else if (topOv.classList.contains("open") || topOv.classList.contains("show")) {
        topOv.classList.remove("open", "show");
      } else {
        topOv.remove();
      }
      return true;
    }

    // F. Generic App Modal (#app-modal)
    const appModal = document.getElementById("app-modal");
    if (appModal && !appModal.classList.contains("hidden") && isVisible(appModal)) {
      const closeBtn = appModal.querySelector("#app-modal-close, .modal-close, [data-close]");
      if (closeBtn) closeBtn.click();
      else appModal.classList.add("hidden");
      return true;
    }

    // G. Chat Info Panel
    const infoPanel = document.getElementById("info-panel");
    if (infoPanel && !infoPanel.classList.contains("hidden") && isVisible(infoPanel)) {
      const closeBtn = infoPanel.querySelector("#info-close-btn, #close-info-btn, .close-btn");
      if (closeBtn) closeBtn.click();
      else infoPanel.classList.add("hidden");
      return true;
    }

    // H. Navigation Drawer
    const drawerOv = document.getElementById("drawer-overlay") || document.querySelector(".drawer-overlay");
    const openDrawer = document.querySelector("#drawer.open, #side-drawer.open, .drawer.open, .side-drawer.open");
    if (openDrawer || (drawerOv && !drawerOv.classList.contains("hidden") && isVisible(drawerOv))) {
      if (drawerOv) {
        try { drawerOv.click(); } catch (_) {}
        drawerOv.classList.add("hidden");
      }
      if (openDrawer) openDrawer.classList.remove("open", "active");
      return true;
    }

    // I. In-chat popups (More menu, Emoji picker, Attach menu, Search bar, Context menu)
    const popups = [
      "#chat-more-menu:not(.hidden)",
      "#emoji-picker:not(.hidden)",
      "#attach-menu:not(.hidden)",
      "#chat-search-bar:not(.hidden)",
      ".context-menu:not(.hidden)",
      ".tc-ctx-menu"
    ];
    for (const pSel of popups) {
      const pEl = document.querySelector(pSel);
      if (!isVisible(pEl)) continue;
      if (pEl.id === "chat-search-bar") {
        const toggle = document.getElementById("chat-search-toggle");
        if (toggle) toggle.click();
        else pEl.classList.add("hidden");
      } else {
        pEl.classList.add("hidden");
      }
      return true;
    }

    return false;
  }

  function closeActiveChatIfOpen() {
    // 1. Primary mobile back button inside chat header
    const backBtn = document.getElementById("mobile-back-btn") || document.querySelector(".chat-header .back-btn");
    if (isVisible(backBtn)) {
      backBtn.click();
      return true;
    }

    // 2. Fallback: active mobile chat panel class
    const openShell = document.querySelector(".app-container.chat-open, .app-shell.chat-open, body.chat-open");
    if (openShell) {
      openShell.classList.remove("chat-open");
      return true;
    }

    return false;
  }

  function returnToChatsTabIfNeeded() {
    const activeTab = document.querySelector(
      "#tcBottomNav .active, .tc-bottom-nav .active, .tc-bnav-item.active"
    );
    if (!activeTab) return false;
    const tabName = (
      activeTab.getAttribute("data-tab") ||
      activeTab.getAttribute("data-bnav") ||
      activeTab.textContent ||
      ""
    )
      .trim()
      .toLowerCase();
    if (tabName && !tabName.includes("chat")) {
      const chatsBtn = document.querySelector(
        '[data-tab="chats"], [data-bnav="chats"], #tcBottomNav button:nth-child(3)'
      );
      if (chatsBtn) {
        chatsBtn.click();
        return true;
      }
    }
    return false;
  }

  function handleBackAction() {
    if (closeOpenOverlays()) return true;
    if (closeActiveChatIfOpen()) return true;
    if (returnToChatsTabIfNeeded()) return true;
    return false;
  }

  // Native Android Capacitor Back Button Hook (requires @capacitor/app in APK)
  function initCapacitorBackButton() {
    const cap = window.Capacitor;
    const CapApp = cap && cap.Plugins && cap.Plugins.App;
    if (!CapApp || typeof CapApp.addListener !== "function") return false;
    if (window._tcCapBackBound) return true;
    window._tcCapBackBound = true;

    CapApp.addListener("backButton", () => {
      if (handleBackAction()) return;

      const now = Date.now();
      if (now - lastRootBackAt < 2000) {
        lastRootBackAt = 0;
        if (typeof CapApp.minimizeApp === "function") {
          CapApp.minimizeApp();
        } else if (typeof CapApp.exitApp === "function") {
          CapApp.exitApp();
        }
      } else {
        lastRootBackAt = now;
        toast("Press back again to exit");
      }
    });
    return true;
  }

  // Mobile Browser / PWA Back Button Hook (History API fallback)
  function initWebHistoryBackGuard() {
    if (window._tcWebBackBound) return;
    window._tcWebBackBound = true;

    let guardArmed = false;
    const armGuard = () => {
      if (window._tcCapBackBound || guardArmed) return;
      guardArmed = true;
      try {
        window.history.pushState({ tcGuard: 1 }, "", window.location.href);
      } catch (_) {}
    };

    document.addEventListener("pointerdown", armGuard, { passive: true });

    window.addEventListener("popstate", () => {
      if (window._tcCapBackBound) return;
      if (handleBackAction()) {
        try {
          window.history.pushState({ tcGuard: 1 }, "", window.location.href);
        } catch (_) {}
        return;
      }

      const now = Date.now();
      if (now - lastRootBackAt < 2000) {
        lastRootBackAt = 0;
        guardArmed = false;
        return;
      }
      lastRootBackAt = now;
      toast("Press back again to exit");
      try {
        window.history.pushState({ tcGuard: 1 }, "", window.location.href);
      } catch (_) {}
    });
  }

  function boot() {
    scanAllInputsForSuggestions();
    initCapacitorBackButton();
    initWebHistoryBackGuard();

    let sugTimer = 0;
    const obs = new MutationObserver(() => {
      if (window._tcIsScrolling || sugTimer) return;
      sugTimer = setTimeout(() => {
        sugTimer = 0;
        scanAllInputsForSuggestions();
      }, 450);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    setTimeout(initCapacitorBackButton, 600);
    setTimeout(initCapacitorBackButton, 1800);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCBackHandler = handleBackAction;
})();

;
/* === js/perfSmooth.js === */
(() => {
  "use strict";

  let scrollIdleTimer = 0;
  window._tcIsScrolling = false;

  function markScrolling() {
    window._tcIsScrolling = true;
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      window._tcIsScrolling = false;
      drainVideoQueue();
    }, 140);
  }

  // Viewport-only staggered video thumbnail loader (prevents chat/profile open network choke)
  const vidQueue = [];
  let vidDrainTimer = 0;

  function drainVideoQueue() {
    if (window._tcIsScrolling || vidDrainTimer || !vidQueue.length) return;
    vidDrainTimer = setTimeout(() => {
      vidDrainTimer = 0;
      if (window._tcIsScrolling) return;
      const v = vidQueue.shift();
      if (v && v.isConnected && v.dataset.tcVidHydrated !== "1") {
        v.dataset.tcVidHydrated = "1";
        v.preload = "metadata";
        try {
          if (v.readyState === 0) v.load();
        } catch (_) {}
      }
      if (vidQueue.length) drainVideoQueue();
    }, 75);
  }

  let vidObserver = null;
  if ("IntersectionObserver" in window) {
    vidObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const ent = entries[i];
          if (!ent.isIntersecting) continue;
          const v = ent.target;
          vidObserver.unobserve(v);
          if (v.dataset.tcVidHydrated === "1") continue;
          vidQueue.push(v);
        }
        drainVideoQueue();
      },
      { rootMargin: "220px 0px" }
    );
  }

  function optimizeMedia(root) {
    if (!root || !root.querySelectorAll) return;

    const imgs = root.querySelectorAll("img:not([data-tc-img-opt])");
    for (let i = 0; i < imgs.length; i++) {
      const img = imgs[i];
      img.setAttribute("decoding", "async");
      if (!img.getAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
      img.dataset.tcImgOpt = "1";
    }

    const vids = root.querySelectorAll("video[data-tc-lazy-vid]:not([data-tc-vid-bound])");
    for (let i = 0; i < vids.length; i++) {
      const v = vids[i];
      v.dataset.tcVidBound = "1";
      if (vidObserver) {
        vidObserver.observe(v);
      } else {
        v.preload = "metadata";
      }
    }
  }

  function bindSmoothScrollTrackers() {
    const ids = ["messages-container", "chat-list", "sidebar-tab-panel"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el || el._tcScrollOptBound) return;
      el._tcScrollOptBound = true;
      el.addEventListener("scroll", markScrolling, { passive: true });
      optimizeMedia(el);

      let mediaRaf = 0;
      const obs = new MutationObserver(() => {
        if (mediaRaf) return;
        mediaRaf = requestAnimationFrame(() => {
          mediaRaf = 0;
          optimizeMedia(el);
        });
      });
      obs.observe(el, { childList: true, subtree: true });
    });
  }

  // Catch dynamically opened profile/media modals without a permanent body MutationObserver
  function bindModalMediaHook() {
    if (window._tcModalMediaBound) return;
    window._tcModalMediaBound = true;
    document.addEventListener(
      "click",
      () => {
        setTimeout(() => optimizeMedia(document.body), 160);
      },
      { passive: true }
    );
  }

  function bindViewportKeyboardSmooth() {
    if (!window.visualViewport || window._tcVvSmoothBound) return;
    window._tcVvSmoothBound = true;
    let prevH = window.visualViewport.height;
    let vvRaf = 0;

    window.visualViewport.addEventListener("resize", () => {
      const curH = window.visualViewport.height;
      const shrunk = curH < prevH - 60;
      prevH = curH;
      if (!shrunk) return;

      const mc = document.getElementById("messages-container");
      if (!mc) return;
      const dist = mc.scrollHeight - mc.scrollTop - mc.clientHeight;
      if (dist < 180) {
        if (vvRaf) cancelAnimationFrame(vvRaf);
        vvRaf = requestAnimationFrame(() => {
          vvRaf = 0;
          mc.scrollTop = mc.scrollHeight;
        });
      }
    });
  }

  function fixChatHeaderSafeArea() {
    const headers = document.querySelectorAll("header.chat-header, .chat-header");
    for (let i = 0; i < headers.length; i++) {
      const hdr = headers[i];
      hdr.style.setProperty("padding-top", "calc(var(--tc-safe-top, env(safe-area-inset-top, 0px)) + 8px)", "important");
      hdr.style.setProperty("padding-bottom", "8px", "important");
      hdr.style.setProperty("height", "auto", "important");
      hdr.style.setProperty("min-height", "calc(56px + var(--tc-safe-top, env(safe-area-inset-top, 0px)))", "important");
      hdr.style.setProperty("max-height", "none", "important");
      hdr.style.setProperty("flex", "0 0 auto", "important");
      hdr.style.setProperty("box-sizing", "border-box", "important");
    }
  }

  function bindChatHeaderSafeTop() {
    fixChatHeaderSafeArea();
    if (window._tcChatHdrSafeBound) return;
    window._tcChatHdrSafeBound = true;
    document.addEventListener(
      "click",
      () => {
        requestAnimationFrame(fixChatHeaderSafeArea);
      },
      { passive: true }
    );
    window.addEventListener("resize", fixChatHeaderSafeArea, { passive: true });
    setTimeout(fixChatHeaderSafeArea, 400);
    setTimeout(fixChatHeaderSafeArea, 1400);
  }

  function bindSidebarSearchToggle() {
    if (window._tcSbSearchBound) return;
    window._tcSbSearchBound = true;
    const header = document.querySelector("header.sidebar-header");
    const openBtn = document.getElementById("sidebar-search-open-btn");
    const backBtn = document.getElementById("sidebar-search-back-btn");
    const input = document.getElementById("global-search");
    const clearBtn = document.getElementById("search-clear-btn");
    if (!header || !openBtn || !backBtn || !input) return;

    const openSearch = () => {
      header.classList.add("tc-search-open");
      setTimeout(() => {
        try { input.focus(); } catch (_) {}
      }, 30);
    };

    const closeSearch = () => {
      header.classList.remove("tc-search-open");
      input.value = "";
      if (window.Store && typeof window.Store.getState === "function") {
        const st = window.Store.getState();
        if (st) {
          st.searchQuery = "";
          st.searchFilter = "all";
        }
      }
      input.dispatchEvent(new Event("input", { bubbles: true }));
      if (clearBtn && !clearBtn.classList.contains("hidden")) {
        clearBtn.click();
      }
      const tabs = document.getElementById("search-tabs");
      if (tabs) tabs.classList.add("hidden");
      try { input.blur(); } catch (_) {}
    };

    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openSearch();
    });

    backBtn.addEventListener("click", (e) => {
      e.preventDefault();
      closeSearch();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSearch();
    });
  }

  function syncProfileStickyHeader(panel) {
    const root = panel && panel.querySelector(".tc-pf-root");
    if (!root) return;
    const topbar = root.querySelector(".tc-pf-topbar");
    const nameEl = root.querySelector(".tc-pf-name");
    const statusEl = root.querySelector(".tc-pf-status");
    if (topbar && nameEl) {
      let meta = topbar.querySelector(".tc-pf-sticky-meta");
      if (!meta) {
        meta = document.createElement("div");
        meta.className = "tc-pf-sticky-meta";
        meta.innerHTML = '<div class="tc-pf-sticky-name"></div><div class="tc-pf-sticky-status"></div>';
        topbar.appendChild(meta);
      }
      const sn = meta.querySelector(".tc-pf-sticky-name");
      const ss = meta.querySelector(".tc-pf-sticky-status");
      if (sn) sn.textContent = (nameEl.textContent || "").trim();
      if (ss) ss.textContent = statusEl ? (statusEl.textContent || "").trim() : "online";
    }
    root.classList.toggle("tc-pf-scrolled", panel.scrollTop > 46);
  }

  function bindProfileStickyHeader() {
    if (window._tcPfStickyBound) return;
    window._tcPfStickyBound = true;
    const panel = document.getElementById("sidebar-tab-panel");
    if (!panel) return;

    panel.addEventListener(
      "scroll",
      () => syncProfileStickyHeader(panel),
      { passive: true }
    );

    const mo = new MutationObserver(() => {
      if (panel.querySelector(".tc-pf-root")) {
        requestAnimationFrame(() => syncProfileStickyHeader(panel));
      }
    });
    mo.observe(panel, { childList: true });
    syncProfileStickyHeader(panel);
  }

    function bindComposerHeightSync() {
    if (window._tcCompHBound) return;
    window._tcCompHBound = true;
    const shell = document.getElementById("active-chat-shell");
    const comp = document.getElementById("chat-composer");
    if (!shell || !comp) return;

    const sync = () => {
      const h = comp.offsetHeight || 64;
      shell.style.setProperty("--tc-composer-h", h + "px");
    };
    sync();

    if (typeof ResizeObserver === "function") {
      try {
        new ResizeObserver(sync).observe(comp);
      } catch (_) {}
    }
    const inp = document.getElementById("msg-input");
    if (inp) {
      inp.addEventListener("input", () => requestAnimationFrame(sync));
      inp.addEventListener("focus", () => setTimeout(sync, 40));
      inp.addEventListener("blur", () => setTimeout(sync, 40));
    }
    window.addEventListener("resize", sync, { passive: true });
  }

    function bindArchiveAndSearchGuard() {
    if (window._tcArchGuardBound) return;
    window._tcArchGuardBound = true;

    const resetSearchIfClosed = () => {
      const head = document.querySelector("header.sidebar-header");
      const inp = document.getElementById("global-search");
      if (!head || head.classList.contains("tc-search-open")) return;
      const st = window.Store && window.Store.getState ? window.Store.getState() : null;
      if ((st && st.searchQuery) || (inp && inp.value)) {
        if (st) {
          st.searchQuery = "";
          st.searchFilter = "all";
        }
        if (inp) {
          inp.value = "";
          inp.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }
    };

    // Returning from any chat (e.g. @BotFather) ensures full chat list is visible
    const mobileBack = document.getElementById("mobile-back-btn");
    if (mobileBack) {
      mobileBack.addEventListener("click", () => {
        const head = document.querySelector("header.sidebar-header");
        if (head) head.classList.remove("tc-search-open");
        setTimeout(resetSearchIfClosed, 0);
      });
    }

    // Tapping "Chats" bottom nav tab exits Archive view and clears any stuck search
    const bNav = document.getElementById("bottom-nav");
    if (bNav) {
      bNav.addEventListener("click", (e) => {
        const chatsBtn = e.target.closest('[data-tab="chats"], [data-nav="chats"], .bottom-nav-item:first-child');
        if (!chatsBtn) return;
        const archHdr = document.getElementById("archive-view-header");
        const exitBtn = document.getElementById("exit-archive-btn");
        if (archHdr && !archHdr.classList.contains("hidden") && exitBtn) {
          exitBtn.click();
        }
        const head = document.querySelector("header.sidebar-header");
        if (head) head.classList.remove("tc-search-open");
        setTimeout(resetSearchIfClosed, 0);
      });
    }

    // Ensure #exit-archive-btn always has crisp arrow icon
    const exitBtn = document.getElementById("exit-archive-btn");
    if (exitBtn && !exitBtn.querySelector("svg")) {
      exitBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
    }
  }

    function bindArchivePullReveal() {
    if (window._tcArchPullV90) return;
    window._tcArchPullV90 = true;

    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    const setReveal = (open) => {
      const row = document.getElementById("archived-banner-row");
      if (open && !row) return;
      document.body.classList.toggle("tc-archive-revealed", open);
      document.body.classList.toggle("tc-stories-open", open);
      if (row) row.classList.toggle("tc-archive-force-open", open);
    };

    const isChatsHome = () => {
      const app = document.querySelector(".app-container");
      if (app && app.classList.contains("mobile-chat-open")) return false;
      const tabPanel = document.getElementById("sidebar-tab-panel");
      if (tabPanel && !tabPanel.classList.contains("hidden")) return false;
      const archHdr = document.querySelector("#chat-list .archived-view-header");
      if (archHdr) return false;
      return true;
    };

    let sY = 0;
    let sX = 0;
    let ready = false;

    sidebar.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || !isChatsHome()) {
          ready = false;
          return;
        }
        if (e.target.closest(".modal, #bottom-nav, #folders-bar, #stories-bar")) {
          ready = false;
          return;
        }
        const list = document.getElementById("chat-list");
        sY = e.touches[0].clientY;
        sX = e.touches[0].clientX;
        ready = !list || list.scrollTop <= 10;
      },
      { passive: true }
    );

    sidebar.addEventListener(
      "touchmove",
      (e) => {
        if (!e.touches || e.touches.length !== 1 || !isChatsHome()) return;
        const dy = e.touches[0].clientY - sY;
        const dx = e.touches[0].clientX - sX;
        if (Math.abs(dx) > Math.abs(dy) * 1.15) return;

        if (ready && dy > 22) {
          setReveal(true);
        } else if (document.body.classList.contains("tc-archive-revealed") && dy < -30) {
          setReveal(false);
        }
      },
      { passive: true }
    );

    // Desktop trackpad / mouse wheel reveal at top of chat list
    sidebar.addEventListener(
      "wheel",
      (e) => {
        if (!isChatsHome()) return;
        const list = document.getElementById("chat-list");
        if (e.deltaY < -10 && (!list || list.scrollTop <= 4)) {
          setReveal(true);
        } else if (e.deltaY > 18 && document.body.classList.contains("tc-archive-revealed")) {
          setReveal(false);
        }
      },
      { passive: true }
    );

    const chatList = document.getElementById("chat-list");
    if (chatList) {
      chatList.addEventListener(
        "scroll",
        () => {
          if (chatList.scrollTop > 48 && document.body.classList.contains("tc-archive-revealed")) {
            setReveal(false);
          }
        },
        { passive: true }
      );
    }

    // Tapping bottom "Chats" tab also exits uiFixes.js Archived Chats view cleanly
    const bNav = document.getElementById("bottom-nav");
    if (bNav) {
      bNav.addEventListener("click", (e) => {
        const chatsBtn = e.target.closest('[data-tab="chats"], [data-nav="chats"], .bottom-nav-item:first-child');
        if (!chatsBtn) return;
        const backBtn = document.getElementById("archived-back-btn");
        if (backBtn) backBtn.click();
      });
    }
  }

    function boot() {
    bindChatHeaderSafeTop();
    bindSidebarSearchToggle();
    bindProfileStickyHeader();
    bindComposerHeightSync();
    bindArchiveAndSearchGuard();
    bindArchivePullReveal();
    bindSmoothScrollTrackers();
    bindModalMediaHook();
    bindViewportKeyboardSmooth();
    setTimeout(bindSmoothScrollTrackers, 500);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

;
/* === js/translator.js === */
(() => {
  "use strict";

  const PREFS_KEY = "tc_translate_prefs_v1";
  const IN_CACHE_KEY = "tc_translate_in_cache_v1";
  const SENT_ORIG_KEY = "tc_translate_sent_orig_v1";

  const LANGUAGES = [
    { code: "ur-Latn", label: "Roman Urdu", short: "Roman Urdu" },
    { code: "ur", label: "Urdu (\u0627\u0631\u062F\u0648)", short: "Urdu" },
    { code: "en", label: "English", short: "English" },
    { code: "hi", label: "Hindi", short: "Hindi" },
    { code: "pa", label: "Punjabi", short: "Punjabi" },
    { code: "ar", label: "Arabic", short: "Arabic" },
    { code: "tr", label: "Turkish", short: "Turkish" },
    { code: "es", label: "Spanish", short: "Spanish" },
    { code: "fr", label: "French", short: "French" },
    { code: "de", label: "German", short: "German" },
    { code: "zh-CN", label: "Chinese", short: "Chinese" },
    { code: "ru", label: "Russian", short: "Russian" },
    { code: "ps", label: "Pashto", short: "Pashto" },
    { code: "fa", label: "Persian", short: "Persian" },
    { code: "id", label: "Indonesian", short: "Indonesian" },
    { code: "pt", label: "Portuguese", short: "Portuguese" }
  ];

  const GLOBE_SVG =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="2" y1="12" x2="22" y2="12"></line>' +
    '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>' +
    "</svg>";

  const CALL_MSG_RE = /^(?:\uD83D\uDCDE|\uD83D\uDCF9)\s+(?:Missed\s+)?(?:Voice|Video)\s+Call/;
  const URL_ONLY_RE = /^https?:\/\/\S+$/i;
  const HAS_LETTER_RE = /[A-Za-z\u0600-\u06FF\u0900-\u097F\u0400-\u04FF\u4E00-\u9FFF]/;

  let prefsMap = loadJson(PREFS_KEY, {});
  let inCache = loadJson(IN_CACHE_KEY, {});
  let sentOrigMap = loadJson(SENT_ORIG_KEY, {});
  const showOriginalSet = new Set();
  const inFlightKeys = new Set();
  const trQueue = [];
  let activeReqs = 0;
  let lastEngine = "";
  let lastSyncedChatId = "";

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v && typeof v === "object" ? v : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJsonTrimmed(key, obj, maxKeys) {
    try {
      const keys = Object.keys(obj);
      if (keys.length > maxKeys) {
        const drop = keys.length - maxKeys;
        for (let i = 0; i < drop; i++) delete obj[keys[i]];
      }
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getLangLabel(code) {
    const f = LANGUAGES.find((l) => l.code === code);
    return f ? f.short : code || "Auto";
  }

  function getStoreObj() {
    try {
      if (window.Store && typeof window.Store.getState === "function") return window.Store;
    } catch (_) {}
    return null;
  }

  function getActiveChatId() {
    const st = getStoreObj();
    if (!st) return "";
    const id = st.getState().activeChatId;
    return id !== null && id !== undefined ? String(id) : "";
  }

  function getActiveChat() {
    const st = getStoreObj();
    const cid = getActiveChatId();
    if (!st || !cid) return null;
    if (typeof st.getChatById === "function") return st.getChatById(cid);
    const chats = st.getState().chats || [];
    return chats.find((c) => String(c.id) === cid) || null;
  }

  function getToken() {
    const keys = [
      "teleclone_live_jwt",
      "teleclone_jwt",
      "teleclone_token",
      "tc_token",
      "token",
      "auth_token",
      "jwt"
    ];
    for (let i = 0; i < keys.length; i++) {
      const v = localStorage.getItem(keys[i]);
      if (v && v.trim()) return v.trim();
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const v = localStorage.getItem(k) || "";
        if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(v.trim())) {
          return v.trim();
        }
      }
    } catch (_) {}
    return "";
  }

  function getPref(chatId) {
    const cid = String(chatId || "");
    const p = prefsMap[cid];
    if (!p || !p.enabled) return null;
    return {
      enabled: true,
      myLang: p.myLang || "ur-Latn",
      theirLang: p.theirLang || "en",
      translateIncoming: p.translateIncoming !== false
    };
  }

  function setPref(chatId, pref) {
    const cid = String(chatId || "");
    if (!cid) return;
    if (!pref || !pref.enabled) {
      delete prefsMap[cid];
    } else {
      prefsMap[cid] = {
        enabled: true,
        myLang: pref.myLang || "ur-Latn",
        theirLang: pref.theirLang || "en",
        translateIncoming: pref.translateIncoming !== false
      };
    }
    saveJsonTrimmed(PREFS_KEY, prefsMap, 200);
    syncComposerUI();
    scheduleProcessMessages();
  }

  function shouldSkipText(text) {
    const t = String(text || "").trim();
    if (!t || t.length < 2) return true;
    if (t.startsWith("/")) return true;
    if (CALL_MSG_RE.test(t)) return true;
    if (URL_ONLY_RE.test(t)) return true;
    if (!HAS_LETTER_RE.test(t)) return true;
    return false;
  }

  async function requestTranslation(text, sourceLang, targetLang) {
    const token = getToken();
    if (!token) return text;
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          text: String(text || ""),
          sourceLang: sourceLang || "auto",
          targetLang: targetLang || "en"
        })
      });
      if (!res.ok) return text;
      const data = await res.json().catch(() => ({}));
      if (data.engine) lastEngine = data.engine;
      return data.translatedText || text;
    } catch (_) {
      return text;
    }
  }

  // ===== 1. OUTGOING AUTO-TRANSLATE (Called by liveBridge.js Store.addMessage) =====
  async function translateOutgoing(chatId, rawText, tempId) {
    const cid = String(chatId || "");
    const pref = getPref(cid);
    if (!pref) return rawText;
    if (shouldSkipText(rawText)) return rawText;
    if (pref.myLang === pref.theirLang) return rawText;

    const translated = await requestTranslation(rawText, pref.myLang, pref.theirLang);
    if (!translated || translated.trim() === rawText.trim()) return rawText;

    const sigKey = cid + "::" + translated.trim();
    sentOrigMap[sigKey] = rawText.trim();
    saveJsonTrimmed(SENT_ORIG_KEY, sentOrigMap, 250);

    // Update pending optimistic bubble immediately so no mismatch occurs
    try {
      const st = getStoreObj();
      const chat = st && typeof st.getChatById === "function" ? st.getChatById(cid) : null;
      if (chat && Array.isArray(chat.messages) && tempId) {
        const m = chat.messages.find((x) => x._tempId === tempId || String(x.id) === String(tempId));
        if (m) {
          m.text = translated;
          chat.lastMessage = translated.replace(/\n/g, " ").slice(0, 70);
          if (window.ChatUI && getActiveChatId() === cid) {
            window.ChatUI.renderActiveChat(false);
          }
        }
      }
    } catch (_) {}

    return translated;
  }

  // ===== 2. INCOMING AUTO-TRANSLATE + OUTGOING "YOU WROTE" NOTE =====
  function enqueueTranslation(task) {
    if (inFlightKeys.has(task.cacheKey)) return;
    inFlightKeys.add(task.cacheKey);
    trQueue.push(task);
    drainQueue();
  }

  function drainQueue() {
    while (activeReqs < 3 && trQueue.length > 0) {
      const task = trQueue.shift();
      activeReqs++;
      requestTranslation(task.text, task.sourceLang, task.targetLang)
        .then((translated) => {
          inCache[task.cacheKey] = translated;
          saveJsonTrimmed(IN_CACHE_KEY, inCache, 350);
          scheduleProcessMessages();
        })
        .catch(() => {})
        .finally(() => {
          inFlightKeys.delete(task.cacheKey);
          activeReqs--;
          drainQueue();
        });
    }
  }

  function formatMultilineHtml(txt) {
    return esc(txt).replace(/\n/g, "<br>");
  }

  function processVisibleMessages() {
    const cid = getActiveChatId();
    if (cid !== lastSyncedChatId) {
      lastSyncedChatId = cid;
      syncComposerUI();
    }

    const container =
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages");
    if (!container || !cid) return;

    const chat = getActiveChat();
    if (!chat || !Array.isArray(chat.messages)) return;

    const pref = getPref(cid);
    const msgById = new Map();
    for (let i = 0; i < chat.messages.length; i++) {
      const m = chat.messages[i];
      if (m && m.id !== undefined) msgById.set(String(m.id), m);
    }

    const rows = Array.from(container.querySelectorAll(".msg-row[data-msg-id]"));
    // Process latest 25 rows first for instant feel
    const startIdx = Math.max(0, rows.length - 25);

    for (let i = rows.length - 1; i >= startIdx; i--) {
      const row = rows[i];
      const mid = row.getAttribute("data-msg-id");
      const msg = msgById.get(String(mid));
      if (!msg || !msg.text) continue;
      if (shouldSkipText(msg.text)) continue;

      const textEl = row.querySelector(".msg-text");
      if (!textEl) continue;
      if (textEl.querySelector(".tc-chat-call-card")) continue;

      // Case A: Outgoing message -> if we translated it, show tiny "You wrote: ..." note
      if (msg.sender === "me") {
        const origKey = cid + "::" + msg.text.trim();
        const origTyped = sentOrigMap[origKey];
        if (origTyped && origTyped !== msg.text.trim()) {
          if (!textEl.querySelector(".tc-tr-sent-orig")) {
            const note = document.createElement("div");
            note.className = "tc-tr-sent-orig";
            note.textContent = "Original: " + origTyped;
            textEl.appendChild(note);
          }
        }
        continue;
      }

      // Case B: Incoming message -> restore raw if translation is OFF for this chat
      if (!pref || !pref.translateIncoming) {
        if (textEl.dataset.tcTrState) {
          delete textEl.dataset.tcTrState;
          textEl.innerHTML = formatMultilineHtml(msg.text);
        }
        continue;
      }

      const targetLang = pref.myLang;
      const cacheKey = cid + ":" + mid + ":" + targetLang + ":" + msg.text.slice(0, 40);
      const cached = inCache[cacheKey];
      const showingOrig = showOriginalSet.has(cacheKey);
      const desiredState = cached ? (showingOrig ? "orig:" + cacheKey : "tr:" + cacheKey) : "wait:" + cacheKey;

      if (textEl.dataset.tcTrState === desiredState) continue;

      if (cached) {
        if (cached.trim().toLowerCase() === msg.text.trim().toLowerCase()) {
          textEl.dataset.tcTrState = desiredState;
          continue;
        }
        textEl.dataset.tcTrState = desiredState;
        const shownText = showingOrig ? msg.text : cached;
        const tagLabel = showingOrig ? "Original" : "Translated (" + getLangLabel(targetLang) + ")";
        const btnLabel = showingOrig ? "Show translation" : "Show original";

        textEl.innerHTML =
          '<div class="tc-tr-body">' + formatMultilineHtml(shownText) + "</div>" +
          '<div class="tc-tr-meta">' +
            '<span class="tc-tr-tag">' + esc(tagLabel) + "</span>" +
            '<span class="tc-tr-dot">&#183;</span>' +
            '<button type="button" class="tc-tr-toggle">' + esc(btnLabel) + "</button>" +
          "</div>";

        const tBtn = textEl.querySelector(".tc-tr-toggle");
        if (tBtn) {
          tBtn.onclick = (ev) => {
            ev.stopPropagation();
            if (showOriginalSet.has(cacheKey)) showOriginalSet.delete(cacheKey);
            else showOriginalSet.add(cacheKey);
            delete textEl.dataset.tcTrState;
            processVisibleMessages();
          };
        }
      } else {
        textEl.dataset.tcTrState = desiredState;
        if (!textEl.querySelector(".tc-tr-loading")) {
          const ld = document.createElement("div");
          ld.className = "tc-tr-meta tc-tr-loading";
          ld.textContent = "Translating...";
          textEl.appendChild(ld);
        }
        enqueueTranslation({
          cacheKey,
          text: msg.text,
          sourceLang: pref.theirLang || "auto",
          targetLang
        });
      }
    }
  }

  let procRaf = 0;
  function scheduleProcessMessages() {
    if (procRaf || window._tcIsScrolling) return;
    procRaf = requestAnimationFrame(() => {
      procRaf = 0;
      processVisibleMessages();
    });
  }

  // ===== 3. COMPOSER GLOBE BUTTON + ACTIVE PILL BAR + SETTINGS MODAL =====
  function ensureComposerControls() {
    const wrap = document.getElementById("composer-input-wrap");
    if (!wrap) return;

    if (!document.getElementById("tc-translate-btn")) {
      const btn = document.createElement("button");
      btn.id = "tc-translate-btn";
      btn.type = "button";
      btn.className = "icon-btn tc-tr-btn";
      btn.title = "Chat Translator";
      btn.setAttribute("aria-label", "Chat Translator");
      btn.innerHTML = GLOBE_SVG;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openTranslateModal();
      });

      const emojiBtn = document.getElementById("emoji-btn");
      if (emojiBtn && emojiBtn.parentNode === wrap) {
        wrap.insertBefore(btn, emojiBtn.nextSibling);
      } else {
        wrap.insertBefore(btn, wrap.firstChild);
      }
    }

    if (!document.getElementById("tc-translate-pill")) {
      const composer =
        wrap.closest(".composer-bar, .chat-composer, .composer, footer") ||
        wrap.parentElement;
      if (composer && composer.parentNode) {
        const pill = document.createElement("div");
        pill.id = "tc-translate-pill";
        pill.className = "tc-tr-pill hidden";
        pill.innerHTML =
          '<div class="tc-tr-pill-left" id="tcTrPillText"></div>' +
          '<div class="tc-tr-pill-actions">' +
            '<button type="button" class="tc-tr-pill-btn" id="tcTrPillChange">Change</button>' +
            '<button type="button" class="tc-tr-pill-btn off" id="tcTrPillOff">Off</button>' +
          "</div>";
        composer.parentNode.insertBefore(pill, composer);

        pill.querySelector("#tcTrPillChange").onclick = (e) => {
          e.stopPropagation();
          openTranslateModal();
        };
        pill.querySelector("#tcTrPillOff").onclick = (e) => {
          e.stopPropagation();
          const cid = getActiveChatId();
          if (cid) setPref(cid, null);
        };
      }
    }
  }

  function syncComposerUI() {
    ensureComposerControls();
    const cid = getActiveChatId();
    const pref = getPref(cid);
    const btn = document.getElementById("tc-translate-btn");
    const pill = document.getElementById("tc-translate-pill");
    const pillText = document.getElementById("tcTrPillText");

    if (btn) btn.classList.toggle("active", Boolean(pref));
    if (pill && pillText) {
      if (pref) {
        const dirArrow = pref.translateIncoming ? " \u21C4 " : " \u2192 ";
        pillText.textContent =
          "Translate ON: " + getLangLabel(pref.myLang) + dirArrow + getLangLabel(pref.theirLang);
        pill.classList.remove("hidden");
      } else {
        pill.classList.add("hidden");
      }
    }
  }

  function closeTranslateModal() {
    const ov = document.getElementById("tcTranslateModal");
    if (ov) ov.remove();
  }

  async function fetchEngineBadge(el, modalEl) {
    if (!el) return;
    const token = getToken();
    if (!token) {
      el.textContent = "Not logged in (token missing)";
      el.className = "tc-trm-engine basic";
      return;
    }
    try {
      const res = await fetch("/api/translate/status", {
        headers: { Authorization: "Bearer " + token }
      });
      if (!res.ok) {
        el.textContent = "Translator auth/server error (HTTP " + res.status + ")";
        el.className = "tc-trm-engine basic";
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (data.engine === "groq") {
        el.textContent = "AI Engine: Groq (Fast)";
        el.className = "tc-trm-engine ai";
      } else {
        el.textContent = "Standard Mode (Add GROQ_API_KEY in Railway for AI)";
        el.className = "tc-trm-engine basic";
      }
    } catch (_) {
      el.textContent = "Network error checking translator";
      el.className = "tc-trm-engine basic";
    }
  }

  function openTranslateModal() {
    const cid = getActiveChatId();
    if (!cid) return;
    closeTranslateModal();

    const cur = getPref(cid);
    const chat = getActiveChat();
    const chatName = chat ? chat.name : "this chat";

    const myVal = cur ? cur.myLang : "ur-Latn";
    const theirVal = cur ? cur.theirLang : "en";
    const incomingVal = cur ? cur.translateIncoming : true;

    const optionsHtml = (selected) =>
      LANGUAGES.map(
        (l) =>
          '<option value="' + esc(l.code) + '"' + (l.code === selected ? " selected" : "") + ">" +
          esc(l.label) +
          "</option>"
      ).join("");

    const ov = document.createElement("div");
    ov.id = "tcTranslateModal";
    ov.className = "tc-trm-overlay";
    ov.innerHTML =
      '<div class="tc-trm-sheet">' +
        '<div class="tc-trm-head">' +
          '<div class="tc-trm-title">Chat Translator</div>' +
          '<button type="button" class="tc-trm-close" id="tcTrmClose" aria-label="Close">&times;</button>' +
        "</div>" +
        '<div class="tc-trm-sub">For ' + esc(chatName) + " only. Other chats stay normal.</div>" +
        '<div id="tcTrmEngine" class="tc-trm-engine">Checking translator engine...</div>' +
        '<div class="tc-trm-field">' +
          "<label>My Language (what I type &amp; read)</label>" +
          '<select id="tcTrmMyLang">' + optionsHtml(myVal) + "</select>" +
        "</div>" +
        '<div class="tc-trm-swap-wrap">' +
          '<button type="button" id="tcTrmSwap" class="tc-trm-swap">Swap Languages</button>' +
        "</div>" +
        '<div class="tc-trm-field">' +
          "<label>Their Language (what they receive)</label>" +
          '<select id="tcTrmTheirLang">' + optionsHtml(theirVal) + "</select>" +
        "</div>" +
        '<label class="tc-trm-check">' +
          '<input type="checkbox" id="tcTrmIncoming"' + (incomingVal ? " checked" : "") + " />" +
          "<span>Also auto-translate incoming messages into my language</span>" +
        "</label>" +
        '<div class="tc-trm-actions">' +
          (cur ? '<button type="button" class="tc-trm-btn danger" id="tcTrmDisable">Turn Off</button>' : "") +
          '<button type="button" class="tc-trm-btn primary" id="tcTrmSave">' +
            (cur ? "Save Changes" : "Enable Translation") +
          "</button>" +
        "</div>" +
      "</div>";

    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeTranslateModal();
    });
    ov.querySelector("#tcTrmClose").onclick = closeTranslateModal;

    const mySel = ov.querySelector("#tcTrmMyLang");
    const theirSel = ov.querySelector("#tcTrmTheirLang");
    ov.querySelector("#tcTrmSwap").onclick = () => {
      const tmp = mySel.value;
      mySel.value = theirSel.value;
      theirSel.value = tmp;
    };

    const disableBtn = ov.querySelector("#tcTrmDisable");
    if (disableBtn) {
      disableBtn.onclick = () => {
        setPref(cid, null);
        closeTranslateModal();
        if (window.App && window.App.showToast) window.App.showToast("Translation turned off for this chat");
      };
    }

    ov.querySelector("#tcTrmSave").onclick = () => {
      const mLang = mySel.value;
      const tLang = theirSel.value;
      const inc = ov.querySelector("#tcTrmIncoming").checked;
      if (mLang === tLang) {
        if (window.App && window.App.showToast) window.App.showToast("Please pick two different languages");
        return;
      }
      setPref(cid, {
        enabled: true,
        myLang: mLang,
        theirLang: tLang,
        translateIncoming: inc
      });
      closeTranslateModal();
      if (window.App && window.App.showToast) {
        window.App.showToast("Translator ON: " + getLangLabel(mLang) + " -> " + getLangLabel(tLang));
      }
    };

    document.body.appendChild(ov);
    fetchEngineBadge(ov.querySelector("#tcTrmEngine"), ov);
  }

  function boot() {
    ensureComposerControls();
    syncComposerUI();
    scheduleProcessMessages();

    const mc =
      document.getElementById("messages-container") ||
      document.getElementById("chat-messages");
    if (mc && !mc._tcTrObs) {
      const obs = new MutationObserver(scheduleProcessMessages);
      obs.observe(mc, { childList: true, subtree: true });
      mc._tcTrObs = obs;
    }

    // Hook ChatUI.renderActiveChat to sync composer bar whenever user switches chats
    const wrapRender = () => {
      if (window.ChatUI && typeof window.ChatUI.renderActiveChat === "function" && !window.ChatUI._tcTrWrapped) {
        const orig = window.ChatUI.renderActiveChat.bind(window.ChatUI);
        window.ChatUI.renderActiveChat = function (keepScroll) {
          const r = orig(keepScroll);
          syncComposerUI();
          scheduleProcessMessages();
          return r;
        };
        window.ChatUI._tcTrWrapped = true;
      }
    };
    wrapRender();
    setTimeout(() => {
      ensureComposerControls();
      wrapRender();
      syncComposerUI();
      scheduleProcessMessages();
    }, 600);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCTranslator = {
    translateOutgoing,
    openModal: openTranslateModal,
    getPref,
    setPref
  };
})();

;
/* === js/accountSwitchSmooth.js === */
(() => {
  "use strict";

  const ACCOUNTS_KEY = "tc_saved_accounts_v1";
  const JWT_KEY = "teleclone_live_jwt";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function closeSideDrawer() {
    const navDrawer = document.getElementById("nav-drawer");
    const drawerOv = document.getElementById("drawer-overlay");
    if (navDrawer) {
      navDrawer.classList.remove("open", "active", "show");
    }
    if (drawerOv) {
      drawerOv.classList.add("hidden");
      drawerOv.classList.remove("open", "active", "show");
    }
    document.body.classList.remove("drawer-open", "side-drawer-open");
  }

  function goToSettingsTab() {
    closeSideDrawer();

    // Hide legacy full-screen settings overlay
    const legacyOverlay = document.getElementById("settings-overlay");
    if (legacyOverlay) legacyOverlay.classList.add("hidden");

    // Exit active mobile chat view so sidebar + bottom nav Settings tab is visible
    document.body.classList.remove("chat-open");
    document
      .querySelectorAll(".app-container.chat-open, .app-shell.chat-open, #app.chat-open")
      .forEach((el) => el.classList.remove("chat-open"));

    const settingsBtn = document.querySelector('.bottom-nav-item[data-btab="settings"]');
    if (settingsBtn) {
      settingsBtn.click();
      return true;
    }

    if (window.ProSettings && typeof window.ProSettings.openSettings === "function") {
      window.ProSettings.openSettings();
      return true;
    }
    return false;
  }

  function bindDrawerSettingsRedirect() {
    if (window._tcNavDrawerSetBound) return;
    window._tcNavDrawerSetBound = true;

    document.addEventListener(
      "click",
      (e) => {
        const btn =
          e.target && e.target.closest
            ? e.target.closest('#nav-drawer .drawer-item[data-action="settings"], #prof-settings-btn')
            : null;
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        goToSettingsTab();
      },
      true
    );
  }

  // Sync real saved accounts into the side drawer #account-list dropdown for instant switching
  function renderDrawerSavedAccounts() {
    const listEl = document.getElementById("account-list");
    if (!listEl) return;

    let accounts = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
      if (Array.isArray(parsed)) accounts = parsed;
    } catch (_) {}

    if (accounts.length === 0) return;

    const activeTok = localStorage.getItem(JWT_KEY) || "";
    const rowsHtml = accounts
      .map((acc) => {
        const isCur = acc.token === activeTok;
        const initials = String(acc.name || "U").trim().slice(0, 2).toUpperCase();
        const avatarInner = acc.avatarUrl
          ? '<img src="' + esc(acc.avatarUrl) + '" alt="" class="tc-dacc-img" />'
          : '<span>' + esc(initials) + "</span>";
        return (
          '<button type="button" class="account-item tc-dacc-row' +
          (isCur ? " active" : "") +
          '" data-tc-acc-token="' +
          esc(acc.token) +
          '">' +
            '<span class="tc-dacc-av">' + avatarInner + "</span>" +
            '<span class="tc-dacc-info">' +
              '<span class="tc-dacc-name">' + esc(acc.name || "Account") + "</span>" +
              '<span class="tc-dacc-sub">' + esc(acc.phone || acc.username || (isCur ? "Active" : "")) + "</span>" +
            "</span>" +
            (isCur ? '<span class="tc-dacc-check">&#10003;</span>' : "") +
          "</button>"
        );
      })
      .join("");

    const addRow =
      accounts.length < 3
        ? '<button type="button" class="account-item tc-dacc-row tc-dacc-add" data-tc-acc-add="1">' +
            '<span class="tc-dacc-av">+</span>' +
            '<span class="tc-dacc-info"><span class="tc-dacc-name">Add Account</span></span>' +
          "</button>"
        : "";

    listEl.innerHTML = rowsHtml + addRow;
  }

  function bindDrawerAccountSwitcher() {
    if (window._tcDrawerAccBound) return;
    window._tcDrawerAccBound = true;

    const trigger = document.getElementById("account-switcher-trigger");
    if (trigger) {
      trigger.addEventListener("click", () => {
        setTimeout(renderDrawerSavedAccounts, 10);
      });
    }

    document.addEventListener(
      "click",
      (e) => {
        const addBtn = e.target && e.target.closest ? e.target.closest("#account-list [data-tc-acc-add]") : null;
        if (addBtn) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          closeSideDrawer();
          if (window.ProSettings && typeof window.ProSettings.openAddAccount === "function") {
            window.ProSettings.openAddAccount();
          } else {
            goToSettingsTab();
          }
          return;
        }

        const accBtn = e.target && e.target.closest ? e.target.closest("#account-list [data-tc-acc-token]") : null;
        if (!accBtn) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const tok = accBtn.getAttribute("data-tc-acc-token") || "";
        const activeTok = localStorage.getItem(JWT_KEY) || "";
        if (!tok || tok === activeTok) {
          closeSideDrawer();
          return;
        }

        let accounts = [];
        try {
          accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
        } catch (_) {}
        const targetAcc = accounts.find((a) => a.token === tok);
        if (!targetAcc) return;

        if (window.ProSettings && typeof window.ProSettings.switchToAccount === "function") {
          window.ProSettings.switchToAccount(targetAcc);
        } else if (typeof window.LiveBridgeHotSwitch === "function") {
          document.body.classList.add("tc-acc-switching");
          window.LiveBridgeHotSwitch(tok).then((ok) => {
            closeSideDrawer();
            document.body.classList.remove("tc-acc-switching");
            if (!ok) window.location.reload();
          });
        }
      },
      true
    );

    window.addEventListener("tc-account-switched", () => {
      setTimeout(renderDrawerSavedAccounts, 120);
    });
  }

  function boot() {
    bindDrawerSettingsRedirect();
    bindDrawerAccountSwitcher();
    setTimeout(renderDrawerSavedAccounts, 700);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCAccountUX = {
    goToSettingsTab,
    closeDrawer: closeSideDrawer,
    refreshDrawerAccounts: renderDrawerSavedAccounts
  };
})();

;
/* === js/voiceChanger.js === */
(() => {
  "use strict";

  const PRESETS = [
    { id: "normal",  label: "Normal",  sub: "Original",     icon: "\uD83C\uDF99\uFE0F" },
    { id: "deep",    label: "Deep",    sub: "Heavy bass",   icon: "\uD83E\uDD81" },
    { id: "child",   label: "Child",   sub: "High pitch",   icon: "\uD83E\uDDD2" },
    { id: "privacy", label: "Privacy", sub: "Anonymous",    icon: "\uD83D\uDD75\uFE0F" },
    { id: "robot",   label: "Robot",   sub: "Sci-fi synth", icon: "\uD83E\uDD16" },
    { id: "radio",   label: "Radio",   sub: "Walkie",       icon: "\uD83D\uDCFB" },
    { id: "echo",    label: "Echo",    sub: "Hall reverb",  icon: "\uD83C\uDFDF\uFE0F" }
  ];

  // ===== DSP Helpers (16kHz Mono Float32Array) =====
  function sampleLinear(buf, idx) {
    const len = buf.length;
    if (idx < 0 || idx >= len) return 0;
    const i0 = idx | 0;
    if (i0 >= len - 1) return buf[len - 1];
    const frac = idx - i0;
    return buf[i0] + frac * (buf[i0 + 1] - buf[i0]);
  }

  // Dual-phasor Hann-windowed OLA pitch shifter (preserves exact speaking speed)
  function pitchShiftOLA(input, sr, pitch) {
    const len = input.length;
    const out = new Float32Array(len);
    const W = Math.max(256, Math.round(sr * 0.048)); // 48ms window
    const step = (1 - pitch) / W;
    let phasor = 0;

    for (let i = 0; i < len; i++) {
      phasor += step;
      phasor -= Math.floor(phasor);
      const p1 = phasor;
      const p2 = p1 >= 0.5 ? p1 - 0.5 : p1 + 0.5;

      const s1 = Math.sin(Math.PI * p1);
      const w1 = s1 * s1;
      const s2 = Math.sin(Math.PI * p2);
      const w2 = s2 * s2;

      const v1 = sampleLinear(input, i - p1 * W);
      const v2 = sampleLinear(input, i - p2 * W);
      out[i] = v1 * w1 + v2 * w2;
    }
    return out;
  }

  function lowPass1(input, sr, cutoffHz) {
    const out = new Float32Array(input.length);
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const dt = 1 / sr;
    const alpha = dt / (rc + dt);
    let y = 0;
    for (let i = 0; i < input.length; i++) {
      y += alpha * (input[i] - y);
      out[i] = y;
    }
    return out;
  }

  function highPass1(input, sr, cutoffHz) {
    const out = new Float32Array(input.length);
    const rc = 1 / (2 * Math.PI * cutoffHz);
    const dt = 1 / sr;
    const alpha = rc / (rc + dt);
    let y = 0;
    let prevX = 0;
    for (let i = 0; i < input.length; i++) {
      const x = input[i];
      y = alpha * (y + x - prevX);
      prevX = x;
      out[i] = y;
    }
    return out;
  }

  function normalizeSoft(samples) {
    const out = new Float32Array(samples.length);
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    if (peak < 1e-5) return out;
    const gain = peak > 0.92 ? 0.88 / peak : peak < 0.45 ? Math.min(3.5, 0.85 / peak) : 1.0;
    for (let i = 0; i < samples.length; i++) {
      const v = samples[i] * gain;
      out[i] = Math.abs(v) > 0.95 ? Math.tanh(v) : v;
    }
    return out;
  }

  function applyVoicePreset(rawSamples, sr, presetId) {
    if (!rawSamples || !rawSamples.length || presetId === "normal") {
      return rawSamples.slice();
    }

    if (presetId === "deep") {
      const shifted = pitchShiftOLA(rawSamples, sr, 0.74);
      const warmBass = lowPass1(shifted, sr, 340);
      const out = new Float32Array(shifted.length);
      for (let i = 0; i < shifted.length; i++) {
        out[i] = shifted[i] * 0.84 + warmBass[i] * 0.48;
      }
      return normalizeSoft(out);
    }

    if (presetId === "child") {
      const shifted = pitchShiftOLA(rawSamples, sr, 1.38);
      const clean = highPass1(shifted, sr, 210);
      const out = new Float32Array(clean.length);
      for (let i = 0; i < clean.length; i++) {
        out[i] = clean[i] * 1.1;
      }
      return normalizeSoft(out);
    }

    if (presetId === "privacy") {
      const shifted = pitchShiftOLA(rawSamples, sr, 0.85);
      const hp = highPass1(shifted, sr, 190);
      const bp = lowPass1(hp, sr, 3300);
      const out = new Float32Array(bp.length);
      for (let i = 0; i < bp.length; i++) {
        out[i] = Math.tanh(bp[i] * 1.45);
      }
      return normalizeSoft(out);
    }

    if (presetId === "robot") {
      const len = rawSamples.length;
      const combDelay = Math.max(1, Math.round(sr * 0.016));
      const out = new Float32Array(len);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const mod = 0.6 * Math.sin(2 * Math.PI * 56 * t) + 0.4 * Math.sin(2 * Math.PI * 112 * t);
        const wet = rawSamples[i] * mod;
        const comb = i >= combDelay ? out[i - combDelay] * 0.42 : 0;
        out[i] = wet * 0.78 + rawSamples[i] * 0.22 + comb;
      }
      return normalizeSoft(out);
    }

    if (presetId === "radio") {
      const hp = highPass1(rawSamples, sr, 420);
      const bp = lowPass1(hp, sr, 2400);
      const out = new Float32Array(bp.length);
      for (let i = 0; i < bp.length; i++) {
        const noise = (Math.random() * 2 - 1) * 0.004;
        out[i] = Math.tanh(bp[i] * 2.8) + noise;
      }
      return normalizeSoft(out);
    }

    if (presetId === "echo") {
      const tail = Math.round(sr * 0.48);
      const out = new Float32Array(rawSamples.length + tail);
      const d1 = Math.round(sr * 0.135);
      const d2 = Math.round(sr * 0.275);
      const d3 = Math.round(sr * 0.42);
      const softened = lowPass1(rawSamples, sr, 2800);
      for (let i = 0; i < out.length; i++) {
        let v = i < rawSamples.length ? rawSamples[i] : 0;
        if (i >= d1 && i - d1 < softened.length) v += softened[i - d1] * 0.44;
        if (i >= d2 && i - d2 < softened.length) v += softened[i - d2] * 0.28;
        if (i >= d3 && i - d3 < softened.length) v += softened[i - d3] * 0.16;
        out[i] = v;
      }
      return normalizeSoft(out);
    }

    return rawSamples.slice();
  }

  function encodeWavPreview(samples, rate) {
    let peak = 0;
    for (let i = 0; i < samples.length; i++) {
      const a = Math.abs(samples[i]);
      if (a > peak) peak = a;
    }
    const gain = peak > 0.005 && peak < 0.45 ? Math.min(4.0, 0.85 / peak) : 1.0;

    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeStr = (off, s) => {
      for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, samples.length * 2, true);

    let idx = 44;
    for (let i = 0; i < samples.length; i++, idx += 2) {
      const s = Math.max(-1, Math.min(1, samples[i] * gain));
      view.setInt16(idx, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
    return new Blob([view], { type: "audio/wav" });
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  // ===== Preview & Voice Effect Modal =====
  const VC_ENABLED_KEY = "tc_voice_changer_enabled";

  function isEnabled() {
    try {
      return localStorage.getItem(VC_ENABLED_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function updateToggleBtnUI() {
    const btn = document.getElementById("tc-vc-toggle-btn");
    if (!btn) return;
    const on = isEnabled();
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on ? "Voice Changer: ON (tap to disable)" : "Voice Changer: OFF (tap to enable)";
  }

  function setEnabled(val) {
    try {
      localStorage.setItem(VC_ENABLED_KEY, val ? "1" : "0");
    } catch (_) {}
    updateToggleBtnUI();
  }

  function toggleEnabled() {
    const next = !isEnabled();
    setEnabled(next);
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(
        next ? "Voice Changer ON (preview before send)" : "Voice Changer OFF (direct voice send)"
      );
    }
    return next;
  }

  function mountToggleBtn() {
    const wrap =
      document.getElementById("composer-input-wrap") ||
      document.querySelector(".composer-input-wrap");
    if (!wrap) return;

    let btn = document.getElementById("tc-vc-toggle-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "tc-vc-toggle-btn";
      btn.className = "icon-btn tc-vc-toggle-btn";
      btn.setAttribute("aria-label", "Toggle Voice Changer");
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>' +
          '<path d="M19 10v1a7 7 0 0 1-14 0v-1"/>' +
          '<path d="M4 6l1.5 1.5M20 6l-1.5 1.5M12 18v4"/>' +
        "</svg>" +
        '<span class="tc-vc-dot" aria-hidden="true"></span>';

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleEnabled();
      });

      const plusBtn =
        document.getElementById("plus-attach-btn") ||
        document.getElementById("attach-btn");
      if (plusBtn && plusBtn.parentElement === wrap) {
        wrap.insertBefore(btn, plusBtn);
      } else {
        wrap.appendChild(btn);
      }
    }
    updateToggleBtnUI();
  }

  function bootToggleBtn() {
    mountToggleBtn();
    setTimeout(mountToggleBtn, 500);
    setTimeout(mountToggleBtn, 1500);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bootToggleBtn);
  } else {
    bootToggleBtn();
  }

  function openPreview(rawSamples, sampleRate, durationStr, forceOpen) {
    if (!forceOpen && !isEnabled()) {
      const sr0 = sampleRate || 16000;
      return Promise.resolve({
        preset: "normal",
        samples: rawSamples,
        durationStr: durationStr || formatSec(rawSamples.length / sr0)
      });
    }

    return new Promise((resolve) => {
      const existing = document.getElementById("tc-voice-changer-overlay");
      if (existing) existing.remove();

      const sr = sampleRate || 16000;
      const cache = new Map();
      cache.set("normal", rawSamples.slice());

      let selectedId = "normal";
      let previewAudio = null;
      let previewUrl = null;
      let isPlaying = false;
      let webCtx = null;
      let webSrc = null;
      let progressTimer = null;

      const overlay = document.createElement("div");
      overlay.id = "tc-voice-changer-overlay";
      overlay.className = "tc-vc-overlay";

      const durText = durationStr || formatSec(rawSamples.length / sr);
      const chipsHtml = PRESETS.map(
        (p) =>
          '<button type="button" class="tc-vc-chip' +
          (p.id === "normal" ? " active" : "") +
          '" data-vc-preset="' +
          p.id +
          '">' +
            '<span class="tc-vc-chip-ico">' + p.icon + "</span>" +
            '<span class="tc-vc-chip-name">' + p.label + "</span>" +
            '<span class="tc-vc-chip-sub">' + p.sub + "</span>" +
          "</button>"
      ).join("");

      overlay.innerHTML =
        '<div class="tc-vc-card" role="dialog" aria-modal="true" aria-label="Voice Changer">' +
          '<div class="tc-vc-head">' +
            '<div>' +
              '<div class="tc-vc-title">Voice Note Preview</div>' +
              '<div class="tc-vc-sub" id="tc-vc-status">Original voice &bull; ' + durText + "</div>" +
            "</div>" +
            '<button type="button" class="tc-vc-close" id="tc-vc-close" aria-label="Discard">&times;</button>' +
          "</div>" +
          '<div class="tc-vc-player">' +
            '<button type="button" class="tc-vc-play-btn" id="tc-vc-play-btn" aria-label="Play preview">&#9654;</button>' +
            '<div class="tc-vc-bar-wrap">' +
              '<div class="tc-vc-bar-track"><div class="tc-vc-bar-fill" id="tc-vc-bar-fill"></div></div>' +
              '<div class="tc-vc-meta"><span id="tc-vc-mode-badge">Normal</span><span id="tc-vc-time">' + durText + "</span></div>" +
            "</div>" +
          "</div>" +
          '<div class="tc-vc-grid" id="tc-vc-grid">' + chipsHtml + "</div>" +
          '<div class="tc-vc-actions">' +
            '<button type="button" class="tc-vc-btn tc-vc-discard" id="tc-vc-discard">Discard</button>' +
            '<button type="button" class="tc-vc-btn tc-vc-send" id="tc-vc-send">Send Voice &#10148;</button>' +
          "</div>" +
        "</div>";

      document.body.appendChild(overlay);

      const playBtn = overlay.querySelector("#tc-vc-play-btn");
      const barFill = overlay.querySelector("#tc-vc-bar-fill");
      const statusEl = overlay.querySelector("#tc-vc-status");
      const badgeEl = overlay.querySelector("#tc-vc-mode-badge");
      const timeEl = overlay.querySelector("#tc-vc-time");
      const gridEl = overlay.querySelector("#tc-vc-grid");

      function stopPlayback() {
        isPlaying = false;
        if (progressTimer) {
          clearInterval(progressTimer);
          progressTimer = null;
        }
        if (previewAudio) {
          try {
            previewAudio.pause();
            previewAudio.currentTime = 0;
          } catch (_) {}
          previewAudio = null;
        }
        if (webSrc) {
          try { webSrc.stop(); } catch (_) {}
          webSrc = null;
        }
        if (webCtx) {
          try { webCtx.close(); } catch (_) {}
          webCtx = null;
        }
        if (previewUrl) {
          try { URL.revokeObjectURL(previewUrl); } catch (_) {}
          previewUrl = null;
        }
        if (playBtn) playBtn.innerHTML = "&#9654;";
        if (barFill) barFill.style.width = "0%";
      }

      function getProcessed(id) {
        if (!cache.has(id)) {
          cache.set(id, applyVoicePreset(rawSamples, sr, id));
        }
        return cache.get(id);
      }

      async function startPlayback() {
        stopPlayback();
        const samples = getProcessed(selectedId);
        const wavBlob = encodeWavPreview(samples, sr);
        previewUrl = URL.createObjectURL(wavBlob);
        const totalSec = samples.length / sr;

        isPlaying = true;
        playBtn.innerHTML = "&#9632;";

        const audio = new Audio(previewUrl);
        previewAudio = audio;

        audio.ontimeupdate = () => {
          if (!isPlaying) return;
          const d = audio.duration && isFinite(audio.duration) ? audio.duration : totalSec;
          const pct = d > 0 ? Math.min(100, (audio.currentTime / d) * 100) : 0;
          barFill.style.width = pct + "%";
          timeEl.textContent = formatSec(audio.currentTime) + " / " + formatSec(d);
        };

        audio.onended = () => {
          stopPlayback();
          timeEl.textContent = formatSec(totalSec);
        };

        try {
          await audio.play();
        } catch (_) {
          // Fallback to WebAudio playback for strict WebViews
          try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            webCtx = new Ctx();
            if (webCtx.state === "suspended") await webCtx.resume();
            const buf = webCtx.createBuffer(1, samples.length, sr);
            buf.getChannelData(0).set(samples);
            webSrc = webCtx.createBufferSource();
            webSrc.buffer = buf;
            webSrc.connect(webCtx.destination);
            const startedAt = Date.now();
            webSrc.onended = () => {
              stopPlayback();
              timeEl.textContent = formatSec(totalSec);
            };
            webSrc.start(0);
            progressTimer = setInterval(() => {
              if (!isPlaying) return;
              const elapsed = (Date.now() - startedAt) / 1000;
              const pct = totalSec > 0 ? Math.min(100, (elapsed / totalSec) * 100) : 0;
              barFill.style.width = pct + "%";
              timeEl.textContent = formatSec(elapsed) + " / " + formatSec(totalSec);
            }, 120);
          } catch (err) {
            stopPlayback();
          }
        }
      }

      playBtn.addEventListener("click", () => {
        if (isPlaying) {
          stopPlayback();
        } else {
          startPlayback();
        }
      });

      gridEl.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-vc-preset]");
        if (!chip) return;
        const nextId = chip.getAttribute("data-vc-preset") || "normal";
        selectedId = nextId;

        gridEl.querySelectorAll(".tc-vc-chip").forEach((c) => {
          c.classList.toggle("active", c.getAttribute("data-vc-preset") === nextId);
        });

        const preset = PRESETS.find((p) => p.id === nextId) || PRESETS[0];
        badgeEl.textContent = preset.label;
        statusEl.textContent =
          nextId === "normal"
            ? "Original voice \u2022 " + durText
            : preset.label + " voice ready \u2022 Tap play to preview";

        // Auto-preview immediately on tap so user hears the selected voice
        startPlayback();
      });

      function finish(result) {
        stopPlayback();
        overlay.remove();
        resolve(result);
      }

      overlay.querySelector("#tc-vc-close").addEventListener("click", () => finish(null));
      overlay.querySelector("#tc-vc-discard").addEventListener("click", () => finish(null));
      overlay.querySelector("#tc-vc-send").addEventListener("click", () => {
        const finalSamples = getProcessed(selectedId);
        finish({
          preset: selectedId,
          samples: finalSamples,
          durationStr: formatSec(finalSamples.length / sr)
        });
      });
    });
  }

  window.TCVoiceChanger = {
    PRESETS,
    applyVoicePreset,
    openPreview,
    isEnabled,
    setEnabled,
    toggle: toggleEnabled
  };
})();

;
/* === js/chatActions.js === */
(() => {
  "use strict";
  const JWT_KEY = "teleclone_live_jwt";

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  async function apiReq(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Action failed");
    return data;
  }

  function getChat(chatId) {
    if (!window.Store) return null;
    const id = chatId || Store.getState().activeChatId;
    return id ? Store.getChatById(String(id)) : null;
  }

  function isPersonalBlockable(chat) {
    return Boolean(chat && (chat.type === "personal" || chat.type === "secret") && !chat.isBot && chat.peerUserId);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function showConfirmModal({ title, body, checkLabel, confirmText, onConfirm }) {
    const old = document.getElementById("tc-ca-modal-overlay");
    if (old) old.remove();

    const ov = document.createElement("div");
    ov.id = "tc-ca-modal-overlay";
    ov.className = "tc-ca-overlay";
    ov.innerHTML = `
      <div class="tc-ca-dialog" role="dialog" aria-modal="true">
        <div class="tc-ca-title">${esc(title)}</div>
        <div class="tc-ca-body">${esc(body)}</div>
        ${checkLabel ? `
          <label class="tc-ca-check">
            <input type="checkbox" id="tc-ca-for-both" />
            <span>${esc(checkLabel)}</span>
          </label>
        ` : ""}
        <div class="tc-ca-actions">
          <button type="button" class="tc-ca-btn cancel" id="tc-ca-cancel">Cancel</button>
          <button type="button" class="tc-ca-btn danger" id="tc-ca-ok">${esc(confirmText)}</button>
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-ca-cancel").onclick = close;
    ov.querySelector("#tc-ca-ok").onclick = async () => {
      const cb = ov.querySelector("#tc-ca-for-both");
      const forBoth = Boolean(cb && cb.checked);
      const okBtn = ov.querySelector("#tc-ca-ok");
      okBtn.disabled = true;
      try {
        await onConfirm(forBoth);
        close();
      } catch (err) {
        okBtn.disabled = false;
        toast(err.message || "Action failed");
      }
    };
    document.body.appendChild(ov);
  }

  function closeActiveChatUI() {
    const state = Store.getState();
    state.activeChatId = null;
    const app = document.querySelector(".app-container") || document.getElementById("app");
    if (app) app.classList.remove("mobile-chat-open");
    const activeView = document.getElementById("active-chat-view");
    const emptyState = document.getElementById("empty-chat-state");
    if (activeView) activeView.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    syncBlockBanner();
  }

  function clearChat(chatId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const canBoth = chat.type === "personal" || chat.type === "secret";
    showConfirmModal({
      title: "Clear History",
      body: `Clear all messages in "${chat.name}"?`,
      checkLabel: canBoth ? `Also clear for ${chat.name}` : "",
      confirmText: "Clear History",
      onConfirm: async (forBoth) => {
        await apiReq(`/api/chats/${chat.id}/clear`, { method: "POST", body: { forBoth } });
        chat.messages = [];
        chat.unreadCount = 0;
        chat.lastMessage = "No messages yet";
        chat.lastSender = "";
        chat.pinnedMessageId = null;
        if (window.App) window.App.renderAll();
        if (String(Store.getState().activeChatId) === String(chat.id) && window.ChatUI) {
          window.ChatUI.renderActiveChat(false);
        }
        toast(forBoth ? "Chat cleared for both" : "Chat history cleared");
      }
    });
  }

  function deleteChat(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type === "saved") return;
    const isChOwner = chat.type === "channel" && chat.myRole === "owner";
    const canBoth = chat.type === "personal" || chat.type === "secret" || isChOwner;
    const isGroup = chat.type === "group" || chat.type === "channel";
    showConfirmModal({
      title: isChOwner ? "Delete Channel" : (isGroup ? "Leave & Delete Chat" : "Delete Chat"),
      body: isChOwner
        ? `Delete channel "${chat.name}"?`
        : (isGroup ? `Leave and remove "${chat.name}" from your chat list?` : `Delete chat with "${chat.name}"?`),
      checkLabel: isChOwner ? "Delete channel for all subscribers" : (canBoth ? `Also delete for ${chat.name}` : ""),
      confirmText: isChOwner ? "Delete Channel" : (isGroup ? "Leave Chat" : "Delete Chat"),
      onConfirm: async (forBoth) => {
        const q = forBoth ? "?forBoth=true" : "";
        await apiReq(`/api/chats/${chat.id}${q}`, { method: "DELETE" });
        const state = Store.getState();
        state.chats = (state.chats || []).filter((c) => String(c.id) !== String(chat.id));
        if (String(state.activeChatId) === String(chat.id)) {
          closeActiveChatUI();
        }
        if (window.App) window.App.renderAll();
        toast(forBoth ? "Chat deleted for both" : "Chat deleted");
      }
    });
  }

  async function toggleBlock(chatId, skipConfirm = false) {
    const chat = getChat(chatId);
    if (!isPersonalBlockable(chat)) return false;

    const doToggle = async () => {
      const method = chat.blockedByMe ? "DELETE" : "POST";
      await apiReq(`/api/users/${chat.peerUserId}/block`, { method });
      chat.blockedByMe = !chat.blockedByMe;
      if (chat.blockedByMe) {
        chat.online = false;
        chat.statusText = "blocked";
      } else {
        chat.statusText = "last seen recently";
      }
      if (String(Store.getState().activeChatId) === String(chat.id)) {
        const stEl = document.getElementById("preview-chat-status");
        if (stEl) stEl.textContent = chat.statusText;
      }
      syncBlockBanner();
      toast(chat.blockedByMe ? `${chat.name} blocked` : `${chat.name} unblocked`);
      return chat.blockedByMe;
    };

    if (!chat.blockedByMe && !skipConfirm) {
      return new Promise((resolve) => {
        showConfirmModal({
          title: "Block User",
          body: `Block ${chat.name}? They will not be able to send you messages.`,
          confirmText: "Block User",
          onConfirm: async () => resolve(await doToggle())
        });
      });
    }
    return doToggle();
  }

  function syncBlockBanner() {
    const composer = document.getElementById("chat-composer");
    if (!composer || !composer.parentNode) return;

    const chat = getChat();
    const blockedByMe = Boolean(chat && chat.blockedByMe);
    const blockedMe = Boolean(chat && !blockedByMe && chat.blockedMe);
    const shouldShow = blockedByMe || blockedMe;

    document.body.classList.toggle("tc-chat-blocked", shouldShow);
    let bar = document.getElementById("tc-block-banner");
    if (!shouldShow) {
      if (bar) bar.classList.add("hidden");
      if (composer.dataset.tcBlockHidden === "1") {
        const ro = window.TCChannelPro && window.TCChannelPro.isChannelReadOnly(chat);
        if (!ro) {
          composer.classList.remove("hidden");
          composer.style.removeProperty("display");
        }
        delete composer.dataset.tcBlockHidden;
      }
      return;
    }

    if (!bar) {
      bar = document.createElement("div");
      bar.id = "tc-block-banner";
      bar.className = "tc-block-banner";
      composer.parentNode.insertBefore(bar, composer);
    }

    bar.classList.remove("hidden");
    composer.classList.add("hidden");
    composer.style.setProperty("display", "none", "important");
    composer.dataset.tcBlockHidden = "1";

    if (blockedByMe) {
      bar.innerHTML = `
        <span class="tc-block-text">&#128683; You blocked ${esc(chat.name)}</span>
        <button type="button" class="tc-unblock-btn" id="tc-unblock-now-btn">Unblock</button>
      `;
      bar.querySelector("#tc-unblock-now-btn").onclick = () => toggleBlock(chat.id, true);
    } else {
      bar.innerHTML = `<span class="tc-block-text">&#128683; You cannot send messages to this user</span>`;
    }
  }

  function hookOpenChat() {
    if (window.App && typeof window.App.openChat === "function" && !window.App._tcCaOpenWrapped) {
      window.App._tcCaOpenWrapped = true;
      const orig = window.App.openChat.bind(window.App);
      window.App.openChat = function (...args) {
        const res = orig(...args);
        setTimeout(syncBlockBanner, 0);
        return res;
      };
    }
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => { hookOpenChat(); syncBlockBanner(); });
  } else {
    hookOpenChat();
    syncBlockBanner();
  }
  setTimeout(hookOpenChat, 500);

  window.TCChatActions = {
    clearChat,
    deleteChat,
    toggleBlock,
    syncBlockBanner,
    closeActiveChatUI,
    isPersonalBlockable
  };
})();

;
/* === js/channelPro.js === */
(() => {
  "use strict";
  const JWT_KEY = "teleclone_live_jwt";
  const silentMap = new Map();

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  async function apiReq(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    const isFD = options.body instanceof FormData;
    if (!isFD && options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: isFD ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

  function getChat(chatId) {
    if (!window.Store) return null;
    const id = chatId || Store.getState().activeChatId;
    return id ? Store.getChatById(String(id)) : null;
  }

  function isChannelAdmin(chat) {
    return Boolean(chat && chat.type === "channel" && (chat.myRole === "owner" || chat.myRole === "admin"));
  }

  function isChannelReadOnly(chat) {
    return Boolean(chat && chat.type === "channel" && !isChannelAdmin(chat));
  }

  function isSilentMode(chatId) {
    return Boolean(silentMap.get(String(chatId || "")));
  }

  // ===== 1. Sync Subscriber Mute Bar + Admin Silent Broadcast Button + Header Avatar =====
  function syncChannelUI(chat) {
    const c = chat || getChat();
    const composer = document.getElementById("chat-composer");
    const msgInput = document.getElementById("msg-input");
    const activeView = document.getElementById("active-chat-view");

    if (activeView) {
      activeView.classList.toggle("is-channel-view", Boolean(c && c.type === "channel"));
    }

    // Channel DP in active chat header if avatarUrl is set
    if (c && c.type === "channel" && c.avatarUrl) {
      const hdrAv = document.getElementById("preview-chat-avatar") || document.querySelector(".chat-header .avatar");
      if (hdrAv) {
        let img = hdrAv.querySelector("img.tc-ch-av-img");
        if (!img) {
          hdrAv.innerHTML = "";
          img = document.createElement("img");
          img.className = "tc-ch-av-img";
          img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;";
          hdrAv.appendChild(img);
        }
        if (img.getAttribute("src") !== c.avatarUrl) img.src = c.avatarUrl;
      }
    }

    // Admin Silent Broadcast toggle inside composer
    let silentBtn = document.getElementById("tc-ch-silent-btn");
    if (c && isChannelAdmin(c) && composer) {
      if (!silentBtn) {
        silentBtn = document.createElement("button");
        silentBtn.type = "button";
        silentBtn.id = "tc-ch-silent-btn";
        silentBtn.className = "icon-btn tc-ch-silent-btn";
        const actionBtn = document.getElementById("composer-action-btn");
        if (actionBtn && actionBtn.parentNode) actionBtn.parentNode.insertBefore(silentBtn, actionBtn);
        else composer.appendChild(silentBtn);
        silentBtn.onclick = () => {
          const cur = getChat();
          if (!cur) return;
          const next = !isSilentMode(cur.id);
          silentMap.set(String(cur.id), next);
          syncChannelUI(cur);
          toast(next ? "Silent broadcast ON (subscribers won't get sound)" : "Broadcast with sound ON");
        };
      }
      const isSil = isSilentMode(c.id);
      silentBtn.classList.remove("hidden");
      silentBtn.classList.toggle("is-silent", isSil);
      silentBtn.title = isSil ? "Broadcast silently" : "Broadcast with sound";
      silentBtn.innerHTML = isSil ? "&#128277;" : "&#128276;";
      if (msgInput) msgInput.placeholder = isSil ? "Silent broadcast..." : "Broadcast a message...";
    } else {
      if (silentBtn) silentBtn.classList.add("hidden");
      if (msgInput && (!c || c.type !== "channel")) {
        if (msgInput.placeholder.includes("broadcast") || msgInput.placeholder.includes("Broadcast")) {
          msgInput.placeholder = "Message";
        }
      }
    }

    // Subscriber Bottom Bar (MUTE / UNMUTE)
    let subBar = document.getElementById("tc-channel-sub-bar");
    if (c && isChannelReadOnly(c) && composer && composer.parentNode) {
      if (!subBar) {
        subBar = document.createElement("div");
        subBar.id = "tc-channel-sub-bar";
        subBar.className = "tc-channel-sub-bar";
        composer.parentNode.insertBefore(subBar, composer);
      }
      subBar.classList.remove("hidden");
      const muted = Boolean(c.muted);
      subBar.innerHTML = `
        <button type="button" class="tc-ch-sub-btn" id="tc-ch-mute-toggle">
          <span>${muted ? "&#128276; UNMUTE" : "&#128277; MUTE"}</span>
        </button>
      `;
      subBar.querySelector("#tc-ch-mute-toggle").onclick = async () => {
        const nextMuted = !Boolean(c.muted);
        try {
          await apiReq(`/api/chats/${c.id}/state`, { method: "PUT", body: { muted: nextMuted } });
          c.muted = nextMuted;
          syncChannelUI(c);
          if (window.App) window.App.renderAll();
          toast(nextMuted ? "Channel muted" : "Channel unmuted");
        } catch (err) {
          toast(err.message || "Failed to update mute");
        }
      };
    } else if (subBar) {
      subBar.classList.add("hidden");
    }
  }

  // ===== 2. Channel Post Comments Drawer =====
  async function openCommentsSheet(chatId, msgId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const msg = (chat.messages || []).find((m) => String(m.id) === String(msgId));

    const old = document.getElementById("tc-ch-comments-overlay");
    if (old) old.remove();

    const ov = document.createElement("div");
    ov.id = "tc-ch-comments-overlay";
    ov.className = "tc-ch-overlay";
    ov.innerHTML = `
      <div class="tc-ch-sheet">
        <div class="tc-ch-sheet-hdr">
          <div>
            <div class="tc-ch-sheet-title">Comments</div>
            <div class="tc-ch-sheet-sub">${esc(chat.name)}</div>
          </div>
          <button type="button" class="tc-ch-close" id="tc-cm-close">&times;</button>
        </div>
        ${msg && msg.text ? `<div class="tc-cm-post-preview">${esc(msg.text.slice(0, 140))}</div>` : ""}
        <div class="tc-cm-list" id="tc-cm-list">
          <div class="tc-cm-empty">Loading comments...</div>
        </div>
        <form class="tc-cm-form" id="tc-cm-form">
          <input type="text" id="tc-cm-input" placeholder="Write a comment..." autocomplete="off" maxlength="1000" />
          <button type="submit" class="tc-cm-send">Send</button>
        </form>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-cm-close").onclick = close;
    document.body.appendChild(ov);

    const listEl = ov.querySelector("#tc-cm-list");
    const inp = ov.querySelector("#tc-cm-input");

    function updatePostCount(cnt) {
      if (msg) msg.commentsCount = cnt;
      const btn = document.querySelector(`.ch-comments-bar[data-ch-comments="${CSS.escape(String(msgId))}"] span:first-child`);
      if (btn) {
        btn.innerHTML = cnt > 0
          ? `&#128172; ${cnt} ${cnt === 1 ? "Comment" : "Comments"}`
          : "&#128172; Leave a comment";
      }
    }

    function renderComments(items) {
      if (!items || !items.length) {
        listEl.innerHTML = '<div class="tc-cm-empty">No comments yet. Be the first to reply!</div>';
        return;
      }
      listEl.innerHTML = items.map((cm) => `
        <div class="tc-cm-item" data-cm-id="${cm.id}">
          <div class="tc-cm-av" style="background:${esc(cm.avatarColor || "#3390ec")}">
            ${cm.avatarUrl ? `<img src="${esc(cm.avatarUrl)}" alt="" />` : esc(cm.initials || "U")}
          </div>
          <div class="tc-cm-body">
            <div class="tc-cm-top">
              <span class="tc-cm-name">${esc(cm.name)}</span>
              <span class="tc-cm-time">${esc(cm.time)}</span>
              ${cm.canDelete ? `<button type="button" class="tc-cm-del" data-del-cm="${cm.id}" title="Delete">&times;</button>` : ""}
            </div>
            <div class="tc-cm-text">${esc(cm.text)}</div>
          </div>
        </div>
      `).join("");
      listEl.scrollTop = listEl.scrollHeight;
    }

    let currentItems = [];
    try {
      const data = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments`);
      currentItems = data.comments || [];
      renderComments(currentItems);
      updatePostCount(currentItems.length);
    } catch (err) {
      listEl.innerHTML = `<div class="tc-cm-empty">${esc(err.message || "Failed to load comments")}</div>`;
    }

    listEl.addEventListener("click", async (e) => {
      const del = e.target.closest("[data-del-cm]");
      if (!del) return;
      const cmId = del.getAttribute("data-del-cm");
      try {
        const res = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments/${cmId}`, { method: "DELETE" });
        currentItems = currentItems.filter((x) => String(x.id) !== String(cmId));
        renderComments(currentItems);
        updatePostCount(res.commentsCount ?? currentItems.length);
      } catch (err) {
        toast(err.message || "Failed to delete comment");
      }
    });

    ov.querySelector("#tc-cm-form").onsubmit = async (e) => {
      e.preventDefault();
      const text = inp.value.trim();
      if (!text) return;
      inp.value = "";
      try {
        const res = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments`, {
          method: "POST",
          body: { text }
        });
        if (res.comment) currentItems.push(res.comment);
        renderComments(currentItems);
        updatePostCount(res.commentsCount ?? currentItems.length);
      } catch (err) {
        toast(err.message || "Failed to post comment");
      }
    };
  }

  // ===== 3. Manage Channel Modal (Edit Info, Avatar, Comments/Sign, Admins & Subscribers) =====
  function openManageModal(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type !== "channel") return;
    if (!isChannelAdmin(chat)) {
      toast("Only channel admins can manage this channel");
      return;
    }

    const old = document.getElementById("tc-ch-manage-overlay");
    if (old) old.remove();

    const isOwner = chat.myRole === "owner";
    let pendingAvatarUrl = chat.avatarUrl || "";
    const unameClean = String(chat.username || "").replace(/^@/, "");

    const ov = document.createElement("div");
    ov.id = "tc-ch-manage-overlay";
    ov.className = "tc-ch-overlay";

    const renderMembersHtml = (members) => {
      const list = members || [];
      if (!list.length) return '<div class="tc-cm-empty">No subscribers yet</div>';
      return list.map((m) => {
        const roleLow = String(m.role || "Member").toLowerCase();
        const isOwnRow = roleLow === "owner";
        const isAdmRow = roleLow === "admin";
        return `
          <div class="tc-mg-member" data-uid="${m.id}">
            <div class="tc-cm-av" style="background:${esc(m.color || "#3390ec")}">
              ${m.avatarUrl ? `<img src="${esc(m.avatarUrl)}" alt="" />` : esc(m.initials || "U")}
            </div>
            <div class="tc-mg-m-info">
              <div class="tc-mg-m-name">${esc(m.name)} <span class="tc-mg-badge ${roleLow}">${esc(isOwnRow ? "Owner" : isAdmRow ? "Admin" : "Subscriber")}</span></div>
              <div class="tc-mg-m-sub">${esc(m.username || "")}</div>
            </div>
            ${!isOwnRow ? `
              <div class="tc-mg-m-acts">
                ${isOwner ? `<button type="button" class="tc-mg-mini" data-role-uid="${m.id}" data-next-role="${isAdmRow ? "member" : "admin"}">${isAdmRow ? "Dismiss" : "Admin"}</button>` : ""}
                ${(isOwner || !isAdmRow) ? `<button type="button" class="tc-mg-mini danger" data-kick-uid="${m.id}">Remove</button>` : ""}
              </div>
            ` : ""}
          </div>
        `;
      }).join("");
    };

    ov.innerHTML = `
      <div class="tc-ch-sheet tc-mg-sheet">
        <div class="tc-ch-sheet-hdr">
          <div class="tc-ch-sheet-title">Manage Channel</div>
          <button type="button" class="tc-ch-close" id="tc-mg-close">&times;</button>
        </div>
        <div class="tc-mg-scroll">
          <div class="tc-mg-av-row">
            <div class="tc-mg-av" id="tc-mg-av-preview" style="background:${esc(chat.avatarColor || "#3390ec")}">
              ${pendingAvatarUrl ? `<img src="${esc(pendingAvatarUrl)}" alt="" />` : esc(chat.initials || "CH")}
            </div>
            <div>
              <input type="file" id="tc-mg-av-file" accept="image/*" style="display:none" />
              <button type="button" class="tc-mg-btn-sec" id="tc-mg-av-btn">Upload Channel Photo</button>
              ${unameClean ? `<button type="button" class="tc-mg-btn-sec" id="tc-mg-copy-link">Copy @${esc(unameClean)}</button>` : ""}
            </div>
          </div>

          <label class="tc-mg-lbl">Channel Name</label>
          <input type="text" class="tc-mg-inp" id="tc-mg-title" value="${esc(chat.name)}" maxlength="80" />

          <label class="tc-mg-lbl">Public Link (@username)</label>
          <input type="text" class="tc-mg-inp" id="tc-mg-uname" value="${esc(unameClean)}" placeholder="my_channel" maxlength="40" />

          <label class="tc-mg-lbl">Description</label>
          <textarea class="tc-mg-inp" id="tc-mg-desc" rows="2" maxlength="250">${esc(chat.description || "")}</textarea>

          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-mg-comments" ${chat.commentsEnabled !== false ? "checked" : ""} />
            <span>Enable comments under channel posts</span>
          </label>
          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-mg-sign" ${chat.signMessages ? "checked" : ""} />
            <span>Sign messages (show admin name on posts)</span>
          </label>

          <button type="button" class="tc-mg-save" id="tc-mg-save">Save Changes</button>

          <div class="tc-mg-sec-title">Subscribers (${(chat.members || []).length})</div>
          <div id="tc-mg-members">${renderMembersHtml(chat.members)}</div>

          ${isOwner ? '<button type="button" class="tc-mg-del-ch" id="tc-mg-del-ch">Delete Channel</button>' : ""}
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-mg-close").onclick = close;
    document.body.appendChild(ov);

    const avFile = ov.querySelector("#tc-mg-av-file");
    ov.querySelector("#tc-mg-av-btn").onclick = () => avFile.click();
    avFile.onchange = async () => {
      const f = avFile.files && avFile.files[0];
      if (!f) return;
      try {
        const fd = new FormData();
        fd.append("file", f, f.name || "channel.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const url = (up.attachment && up.attachment.src) || up.url || "";
        if (!url) throw new Error("Upload failed");
        pendingAvatarUrl = url;
        ov.querySelector("#tc-mg-av-preview").innerHTML = `<img src="${esc(url)}" alt="" />`;
        toast("Photo uploaded! Tap Save Changes.");
      } catch (err) {
        toast(err.message || "Photo upload failed");
      }
    };

    const copyBtn = ov.querySelector("#tc-mg-copy-link");
    if (copyBtn) {
      copyBtn.onclick = () => {
        const link = "@" + unameClean;
        if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
        toast("Copied " + link);
      };
    }

    function applyUpdatedChat(updated) {
      if (!updated) return;
      Object.assign(chat, {
        name: updated.name,
        username: updated.username,
        description: updated.description,
        avatarUrl: updated.avatarUrl || "",
        statusText: updated.statusText,
        members: updated.members || chat.members,
        commentsEnabled: updated.commentsEnabled !== false,
        signMessages: Boolean(updated.signMessages),
        myRole: updated.myRole || chat.myRole
      });
      if (window.App) window.App.renderAll();
      if (String(Store.getState().activeChatId) === String(chat.id) && window.ChatUI) {
        window.ChatUI.renderActiveChat(true);
      }
      syncChannelUI(chat);
    }

    ov.querySelector("#tc-mg-save").onclick = async () => {
      const btn = ov.querySelector("#tc-mg-save");
      btn.disabled = true;
      try {
        const res = await apiReq(`/api/chats/${chat.id}/profile`, {
          method: "PUT",
          body: {
            title: ov.querySelector("#tc-mg-title").value.trim(),
            username: ov.querySelector("#tc-mg-uname").value.trim(),
            description: ov.querySelector("#tc-mg-desc").value.trim(),
            avatarUrl: pendingAvatarUrl,
            commentsEnabled: ov.querySelector("#tc-mg-comments").checked,
            signMessages: ov.querySelector("#tc-mg-sign").checked
          }
        });
        applyUpdatedChat(res.chat);
        toast("Channel updated!");
        close();
      } catch (err) {
        btn.disabled = false;
        toast(err.message || "Failed to update channel");
      }
    };

    const memBox = ov.querySelector("#tc-mg-members");
    memBox.addEventListener("click", async (e) => {
      const roleBtn = e.target.closest("[data-role-uid]");
      if (roleBtn) {
        const uid = roleBtn.getAttribute("data-role-uid");
        const nextRole = roleBtn.getAttribute("data-next-role");
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${uid}/role`, {
            method: "PUT",
            body: { role: nextRole }
          });
          applyUpdatedChat(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          toast(nextRole === "admin" ? "Promoted to Admin" : "Admin dismissed");
        } catch (err) {
          toast(err.message || "Failed to update role");
        }
        return;
      }

      const kickBtn = e.target.closest("[data-kick-uid]");
      if (kickBtn) {
        const uid = kickBtn.getAttribute("data-kick-uid");
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${uid}`, { method: "DELETE" });
          applyUpdatedChat(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          ov.querySelector(".tc-mg-sec-title").textContent = `Subscribers (${(chat.members || []).length})`;
          toast("Subscriber removed");
        } catch (err) {
          toast(err.message || "Failed to remove subscriber");
        }
      }
    });

    const delChBtn = ov.querySelector("#tc-mg-del-ch");
    if (delChBtn) {
      delChBtn.onclick = () => {
        close();
        if (window.TCChatActions) window.TCChatActions.deleteChat(chat.id);
      };
    }
  }

  // ===== 4. Delegated Click Handler for Comments & Share Buttons (Zero Observers) =====
  function bindDelegates() {
    document.addEventListener("click", (e) => {
      const cmBtn = e.target && e.target.closest ? e.target.closest("[data-ch-comments]") : null;
      if (cmBtn) {
        e.preventDefault();
        e.stopPropagation();
        const cid = Store && Store.getState().activeChatId;
        const mid = cmBtn.getAttribute("data-ch-comments");
        if (cid && mid) openCommentsSheet(cid, mid);
        return;
      }

      const shareBtn = e.target && e.target.closest ? e.target.closest("[data-ch-share]") : null;
      if (shareBtn) {
        e.preventDefault();
        e.stopPropagation();
        const cid = Store && Store.getState().activeChatId;
        const mid = shareBtn.getAttribute("data-ch-share");
        if (cid && mid) {
          if (window.TCChatEnhancements && typeof window.TCChatEnhancements.openForwardModal === "function") {
            window.TCChatEnhancements.openForwardModal(cid, mid);
          } else {
            const c = getChat(cid);
            const m = c && (c.messages || []).find((x) => String(x.id) === String(mid));
            if (m && m.text && navigator.clipboard) {
              navigator.clipboard.writeText(m.text).catch(() => {});
              toast("Post text copied!");
            }
          }
        }
      }
    });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bindDelegates);
  } else {
    bindDelegates();
  }

  window.TCChannelPro = {
    syncChannelUI,
    openCommentsSheet,
    openManageModal,
    isChannelAdmin,
    isChannelReadOnly,
    isSilentMode
  };
})();

;
/* === js/photoCropper.js === */
/* TeleClone In-App Photo Cropper (Touch + Mouse, Aspect Ratios, Rotate 90deg) */
(function () {
  "use strict";

  const MIN_CROP_PX = 48;
  const MAX_EXPORT_DIM = 2048;

  function isCroppableImage(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "").toLowerCase();
    if (type === "image/gif" || /\.gif$/i.test(name)) return false;
    return type.startsWith("image/") || /\.(jpg|jpeg|png|webp|jfif|bmp)$/i.test(name);
  }

  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      let objUrl = "";
      try {
        objUrl = URL.createObjectURL(file);
      } catch (_) {}

      const finishWithDataUrl = () => {
        const reader = new FileReader();
        reader.onload = () => {
          const img2 = new Image();
          img2.onload = () => resolve({ img: img2, cleanup: () => {} });
          img2.onerror = () => reject(new Error("Image load failed"));
          img2.src = reader.result;
        };
        reader.onerror = () => reject(new Error("File read failed"));
        reader.readAsDataURL(file);
      };

      if (!objUrl) return finishWithDataUrl();

      const img = new Image();
      img.onload = () =>
        resolve({
          img,
          cleanup: () => {
            try { URL.revokeObjectURL(objUrl); } catch (_) {}
          }
        });
      img.onerror = () => {
        try { URL.revokeObjectURL(objUrl); } catch (_) {}
        finishWithDataUrl();
      };
      img.src = objUrl;
    });
  }

  function open(file, opts) {
    opts = opts || {};
    if (!isCroppableImage(file)) {
      return Promise.resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
    }

    return new Promise(async (resolve) => {
      let loaded;
      try {
        loaded = await loadImageFromFile(file);
      } catch (_) {
        resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
        return;
      }

      const { img, cleanup: cleanupImg } = loaded;
      let rotation = 0; // 0, 90, 180, 270
      let aspectRatio = null; // null = Free
      let dispW = 0;
      let dispH = 0;
      let crop = { x: 0, y: 0, w: 100, h: 100 };
      let dragState = null;
      let busy = false;

      const existing = document.getElementById("tcCropOverlay");
      if (existing) existing.remove();

      const overlay = document.createElement("div");
      overlay.id = "tcCropOverlay";
      overlay.className = "tc-crop-overlay";

      const showStageBtn = Boolean(opts.allowStage);
      const primaryLabel = opts.onlyApply ? "Apply Crop" : "Send ➤";

      overlay.innerHTML = `
        <div class="tc-crop-topbar">
          <button type="button" class="tc-crop-topbtn" id="tcCropCancel">Cancel</button>
          <div class="tc-crop-title">Crop Photo</div>
          <button type="button" class="tc-crop-topbtn" id="tcCropReset">Reset</button>
        </div>

        <div class="tc-crop-stage" id="tcCropStage">
          <div class="tc-crop-board" id="tcCropBoard">
            <canvas id="tcCropCanvas" class="tc-crop-canvas"></canvas>
            <div class="tc-crop-box" id="tcCropBox">
              <div class="tc-crop-grid">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
              </div>
              <div class="tc-crop-handle h-nw" data-handle="nw"></div>
              <div class="tc-crop-handle h-ne" data-handle="ne"></div>
              <div class="tc-crop-handle h-sw" data-handle="sw"></div>
              <div class="tc-crop-handle h-se" data-handle="se"></div>
              <div class="tc-crop-handle h-n" data-handle="n"></div>
              <div class="tc-crop-handle h-s" data-handle="s"></div>
              <div class="tc-crop-handle h-w" data-handle="w"></div>
              <div class="tc-crop-handle h-e" data-handle="e"></div>
            </div>
          </div>
        </div>

        <div class="tc-crop-tools">
          <button type="button" class="tc-crop-pill active" data-ratio="free">Free</button>
          <button type="button" class="tc-crop-pill" data-ratio="1">1:1</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.333333">4:3</button>
          <button type="button" class="tc-crop-pill" data-ratio="1.777778">16:9</button>
          <button type="button" class="tc-crop-pill" data-ratio="0.75">3:4</button>
          <button type="button" class="tc-crop-pill tc-crop-rot" id="tcCropRotate">↻ 90°</button>
        </div>

        <div class="tc-crop-bottom">
          <input type="text" id="tcCropCaption" class="tc-crop-caption" placeholder="Add a caption..." autocomplete="off" />
          <div class="tc-crop-actions">
            ${showStageBtn ? '<button type="button" class="tc-crop-btn-sec" id="tcCropStageBtn">Apply</button>' : ""}
            <button type="button" class="tc-crop-btn-pri" id="tcCropConfirmBtn">${primaryLabel}</button>
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcCropStage");
      const board = overlay.querySelector("#tcCropBoard");
      const canvas = overlay.querySelector("#tcCropCanvas");
      const box = overlay.querySelector("#tcCropBox");
      const captionInp = overlay.querySelector("#tcCropCaption");
      captionInp.value = opts.initialCaption || "";

      function getNaturalDims() {
        const swap = rotation % 180 !== 0;
        return {
          natW: swap ? img.naturalHeight : img.naturalWidth,
          natH: swap ? img.naturalWidth : img.naturalHeight
        };
      }

      function renderCropBox() {
        box.style.left = `${crop.x}px`;
        box.style.top = `${crop.y}px`;
        box.style.width = `${crop.w}px`;
        box.style.height = `${crop.h}px`;
      }

      function fitBoxToRatio(ratio) {
        if (!dispW || !dispH) return;
        if (!ratio) {
          crop = { x: 0, y: 0, w: dispW, h: dispH };
          renderCropBox();
          return;
        }
        let w = dispW;
        let h = w / ratio;
        if (h > dispH) {
          h = dispH;
          w = h * ratio;
        }
        crop = {
          x: Math.round((dispW - w) / 2),
          y: Math.round((dispH - h) / 2),
          w: Math.round(w),
          h: Math.round(h)
        };
        renderCropBox();
      }

      function layoutCanvas(resetSelection) {
        const rect = stage.getBoundingClientRect();
        const maxW = Math.max(160, rect.width - 28);
        const maxH = Math.max(160, rect.height - 28);
        const { natW, natH } = getNaturalDims();
        if (!natW || !natH) return;

        const scale = Math.min(maxW / natW, maxH / natH, 1);
        const nextW = Math.max(80, Math.round(natW * scale));
        const nextH = Math.max(80, Math.round(natH * scale));

        const prevW = dispW || nextW;
        const prevH = dispH || nextH;
        dispW = nextW;
        dispH = nextH;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(dispW * dpr);
        canvas.height = Math.round(dispH * dpr);
        canvas.style.width = `${dispW}px`;
        canvas.style.height = `${dispH}px`;
        board.style.width = `${dispW}px`;
        board.style.height = `${dispH}px`;

        const ctx = canvas.getContext("2d");
        ctx.save();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        if (rotation % 180 !== 0) {
          ctx.drawImage(img, -canvas.height / 2, -canvas.width / 2, canvas.height, canvas.width);
        } else {
          ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
        }
        ctx.restore();

        if (resetSelection) {
          fitBoxToRatio(aspectRatio);
        } else {
          const sx = dispW / prevW;
          const sy = dispH / prevH;
          crop.x = Math.max(0, Math.min(dispW - MIN_CROP_PX, crop.x * sx));
          crop.y = Math.max(0, Math.min(dispH - MIN_CROP_PX, crop.y * sy));
          crop.w = Math.max(MIN_CROP_PX, Math.min(dispW - crop.x, crop.w * sx));
          crop.h = Math.max(MIN_CROP_PX, Math.min(dispH - crop.y, crop.h * sy));
          renderCropBox();
        }
      }

      function onPointerDown(e) {
        const handleEl = e.target.closest("[data-handle]");
        const mode = handleEl ? handleEl.dataset.handle : "move";
        e.preventDefault();
        e.stopPropagation();
        try { box.setPointerCapture(e.pointerId); } catch (_) {}
        dragState = {
          pointerId: e.pointerId,
          mode,
          startX: e.clientX,
          startY: e.clientY,
          orig: { ...crop }
        };
      }

      function onPointerMove(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        e.preventDefault();
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;
        const o = dragState.orig;
        const mode = dragState.mode;

        if (mode === "move") {
          crop.x = Math.max(0, Math.min(dispW - o.w, o.x + dx));
          crop.y = Math.max(0, Math.min(dispH - o.h, o.y + dy));
          renderCropBox();
          return;
        }

        let left = o.x;
        let top = o.y;
        let right = o.x + o.w;
        let bottom = o.y + o.h;

        if (mode.includes("w")) left = Math.max(0, Math.min(right - MIN_CROP_PX, o.x + dx));
        if (mode.includes("e")) right = Math.min(dispW, Math.max(left + MIN_CROP_PX, o.x + o.w + dx));
        if (mode.includes("n")) top = Math.max(0, Math.min(bottom - MIN_CROP_PX, o.y + dy));
        if (mode.includes("s")) bottom = Math.min(dispH, Math.max(top + MIN_CROP_PX, o.y + o.h + dy));

        let nw = right - left;
        let nh = bottom - top;

        if (aspectRatio) {
          if (mode === "n" || mode === "s") {
            nw = nh * aspectRatio;
            const cx = o.x + o.w / 2;
            left = Math.max(0, Math.min(dispW - nw, cx - nw / 2));
            if (nw > dispW) {
              nw = dispW;
              nh = nw / aspectRatio;
              left = 0;
            }
            right = left + nw;
            if (mode === "n") top = Math.max(0, bottom - nh);
            else bottom = Math.min(dispH, top + nh);
          } else {
            nh = nw / aspectRatio;
            if (mode.includes("n")) {
              top = bottom - nh;
              if (top < 0) {
                top = 0;
                nh = bottom;
                nw = nh * aspectRatio;
                if (mode.includes("w")) left = right - nw;
                else right = left + nw;
              }
            } else {
              bottom = top + nh;
              if (bottom > dispH) {
                bottom = dispH;
                nh = bottom - top;
                nw = nh * aspectRatio;
                if (mode.includes("w")) left = right - nw;
                else right = left + nw;
              }
            }
          }
          if (left < 0) {
            left = 0;
            nw = right;
            nh = nw / aspectRatio;
            if (mode.includes("n")) top = bottom - nh;
            else bottom = top + nh;
          }
          if (right > dispW) {
            right = dispW;
            nw = right - left;
            nh = nw / aspectRatio;
            if (mode.includes("n")) top = bottom - nh;
            else bottom = top + nh;
          }
          if (nw < MIN_CROP_PX || nh < MIN_CROP_PX) return;
        }

        crop = { x: left, y: top, w: right - left, h: bottom - top };
        renderCropBox();
      }

      function onPointerUp(e) {
        if (!dragState || e.pointerId !== dragState.pointerId) return;
        try { box.releasePointerCapture(e.pointerId); } catch (_) {}
        dragState = null;
      }

      box.addEventListener("pointerdown", onPointerDown);
      box.addEventListener("pointermove", onPointerMove);
      box.addEventListener("pointerup", onPointerUp);
      box.addEventListener("pointercancel", onPointerUp);

      async function exportCroppedFile() {
        const { natW, natH } = getNaturalDims();
        const rx = Math.max(0, Math.min(1, crop.x / dispW));
        const ry = Math.max(0, Math.min(1, crop.y / dispH));
        const rw = Math.max(0.01, Math.min(1 - rx, crop.w / dispW));
        const rh = Math.max(0.01, Math.min(1 - ry, crop.h / dispH));

        const isUncropped = rx <= 0.015 && ry <= 0.015 && rw >= 0.97 && rh >= 0.97;
        const fastMaxDim = Math.min(typeof MAX_EXPORT_DIM === "number" ? MAX_EXPORT_DIM : 1600, 1600);

        // 0ms fast-path: if user didn't crop/rotate and image is already compact, send original directly
        if (rotation === 0 && isUncropped && Math.max(natW, natH) <= fastMaxDim && (file.size || 0) <= 2200000) {
          return file;
        }

        const scaleDown = Math.min(1, fastMaxDim / Math.max(natW, natH));
        const fullW = Math.max(1, Math.round(natW * scaleDown));
        const fullH = Math.max(1, Math.round(natH * scaleDown));
        const sw = Math.max(1, Math.round(rw * fullW));
        const sh = Math.max(1, Math.round(rh * fullH));

        const outCanvas = document.createElement("canvas");
        outCanvas.width = sw;
        outCanvas.height = sh;
        const octx = outCanvas.getContext("2d", { alpha: false });
        octx.imageSmoothingEnabled = true;
        octx.imageSmoothingQuality = "high";

        if (rotation === 0) {
          // Single-pass direct crop/resize (no double full-res canvas allocation)
          const srcX = Math.round(rx * natW);
          const srcY = Math.round(ry * natH);
          const srcW = Math.max(1, Math.round(rw * natW));
          const srcH = Math.max(1, Math.round(rh * natH));
          octx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, sw, sh);
        } else {
          const fullCanvas = document.createElement("canvas");
          fullCanvas.width = fullW;
          fullCanvas.height = fullH;
          const fctx = fullCanvas.getContext("2d", { alpha: false });
          fctx.translate(fullW / 2, fullH / 2);
          fctx.rotate((rotation * Math.PI) / 180);
          if (rotation % 180 !== 0) {
            fctx.drawImage(img, -fullH / 2, -fullW / 2, fullH, fullW);
          } else {
            fctx.drawImage(img, -fullW / 2, -fullH / 2, fullW, fullH);
          }
          octx.drawImage(fullCanvas, Math.round(rx * fullW), Math.round(ry * fullH), sw, sh, 0, 0, sw, sh);
          fullCanvas.width = 0;
          fullCanvas.height = 0;
        }

        // Always export fast Telegram-style JPEG (10x faster & smaller than PNG on mobile)
        const baseName = String(file.name || "photo").replace(/\.[^.]+$/, "");
        const outName = `${baseName}.jpg`;
        const blob = await new Promise((res) => outCanvas.toBlob((b) => res(b), "image/jpeg", 0.85));
        outCanvas.width = 0;
        outCanvas.height = 0;
        if (!blob) return file;
        return new File([blob], outName, { type: "image/jpeg", lastModified: Date.now() });
      }

      function onResize() {
        layoutCanvas(false);
      }
      function onKeyDown(e) {
        if (e.key === "Escape") closeModal(null);
      }

      function closeModal(result) {
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKeyDown);
        overlay.remove();
        cleanupImg();
        resolve(result);
      }

      async function confirmCrop(sendNow) {
        if (busy) return;
        busy = true;
        const confirmBtn = overlay.querySelector("#tcCropConfirmBtn");
        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.textContent = sendNow ? "Sending..." : "Applying...";
        }
        // Yield one frame so the button feedback paints immediately before canvas work
        await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
        try {
          const croppedFile = await exportCroppedFile();
          closeModal({
            file: croppedFile,
            sendNow: Boolean(sendNow),
            caption: captionInp.value.trim()
          });
        } catch (_) {
          closeModal({
            file,
            sendNow: Boolean(sendNow),
            caption: captionInp.value.trim()
          });
        }
      }

      overlay.querySelector("#tcCropCancel").onclick = () => closeModal(null);
      overlay.querySelector("#tcCropReset").onclick = () => {
        rotation = 0;
        aspectRatio = null;
        overlay.querySelectorAll("[data-ratio]").forEach((b) => {
          b.classList.toggle("active", b.dataset.ratio === "free");
        });
        layoutCanvas(true);
      };
      overlay.querySelector("#tcCropRotate").onclick = () => {
        rotation = (rotation + 90) % 360;
        layoutCanvas(true);
      };

      overlay.querySelectorAll("[data-ratio]").forEach((btn) => {
        btn.onclick = () => {
          overlay.querySelectorAll("[data-ratio]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          aspectRatio = btn.dataset.ratio === "free" ? null : parseFloat(btn.dataset.ratio);
          fitBoxToRatio(aspectRatio);
        };
      });

      const stageBtn = overlay.querySelector("#tcCropStageBtn");
      if (stageBtn) stageBtn.onclick = () => confirmCrop(false);
      overlay.querySelector("#tcCropConfirmBtn").onclick = () => confirmCrop(!opts.onlyApply);
      captionInp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          confirmCrop(!opts.onlyApply);
        }
      });

      window.addEventListener("resize", onResize);
      document.addEventListener("keydown", onKeyDown);
      requestAnimationFrame(() => layoutCanvas(true));
    });
  }

  // Capture-phase hook for #chat-file-input (quick photo icon & attach menu)
  document.addEventListener(
    "change",
    async (e) => {
      const inp = e.target;
      if (!inp || inp.id !== "chat-file-input") return;
      if (inp.__tcCropBypass) {
        inp.__tcCropBypass = false;
        return;
      }
      const file = inp.files && inp.files[0];
      if (!isCroppableImage(file)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const msgInp = document.getElementById("msg-input");
      const res = await open(file, {
        allowStage: false,
        initialCaption: msgInp ? msgInp.value : ""
      });

      if (!res || !res.file) {
        inp.value = "";
        return;
      }
      if (msgInp && typeof res.caption === "string") {
        msgInp.value = res.caption;
      }

      try {
        const dt = new DataTransfer();
        dt.items.add(res.file);
        inp.files = dt.files;
        inp.__tcCropBypass = true;
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {
        inp.value = "";
      }
    },
    true
  );

  window.TCPhotoCropper = { open, isCroppableImage };
})();

;
/* === js/videoEditor.js === */
/* TeleClone Telegram-Style Video Editor (Filmstrip Trim, Crop, Mute, Rotate, Quality) */
(function () {
  "use strict";

  const MIN_CROP_PX = 48;
  const MIN_TRIM_SEC = 0.5;
  const QUALITY_STEPS = [
    { val: 0, badge: "HD", sub: "ORG" },
    { val: 720, badge: "HD", sub: "720" },
    { val: 480, badge: "SD", sub: "480" },
    { val: 360, badge: "SD", sub: "360" }
  ];

  function isEditableVideo(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    const name = String(file.name || "").toLowerCase();
    return type.startsWith("video/") || /\.(mp4|mov|m4v|webm|mkv|3gp|avi|ogv)$/i.test(name);
  }

  function fmtSecShort(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + String(r).padStart(2, "0");
  }

  function hasActiveEdit(edit) {
    if (!edit || typeof edit !== "object") return false;
    if (edit.mute) return true;
    if (Number(edit.rotate || 0) % 360 !== 0) return true;
    if (Number(edit.quality || 0) > 0) return true;
    if (edit.crop) return true;
    if (edit.trim) return true;
    return false;
  }

  function getActiveChatName() {
    try {
      const st = window.Store && window.Store.getState && window.Store.getState();
      if (st && st.activeChatId && window.Store.getChatById) {
        const ch = window.Store.getChatById(st.activeChatId);
        if (ch && ch.name) return ch.name;
      }
    } catch (_) {}
    const h = document.getElementById("preview-chat-name") || document.querySelector(".chat-header-name");
    return (h && h.textContent && h.textContent.trim()) || "Video";
  }

  function open(file, opts) {
    opts = opts || {};
    if (!isEditableVideo(file)) {
      return Promise.resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
    }

    return new Promise((resolve) => {
      const existing = document.getElementById("tcVidEditOverlay");
      if (existing) existing.remove();

      let objUrl = "";
      try {
        objUrl = URL.createObjectURL(file);
      } catch (_) {
        resolve({ file, sendNow: false, caption: opts.initialCaption || "" });
        return;
      }

      const prevEdit = file._tcVideoEdit || null;
      let isMuted = Boolean(prevEdit && prevEdit.mute);
      let chosenTtlSec = Number(opts.initialTtlSec || 0) || 0;
      let rotation = Number(prevEdit && prevEdit.rotate) || 0;
      let qualityIdx = Math.max(
        0,
        QUALITY_STEPS.findIndex((q) => q.val === Number((prevEdit && prevEdit.quality) || 0))
      );
      let cropMode = false;
      let aspectRatio = null;
      let vidW = 720;
      let vidH = 1280;
      let duration = 0;
      let trimStart = 0;
      let trimEnd = 0;
      let dispW = 0;
      let dispH = 0;
      let crop = { x: 0, y: 0, w: 0, h: 0 };
      let dragState = null;
      let trimDrag = null;
      let rafPlay = 0;
      let closed = false;

      const chatTitle = getActiveChatName();

      const overlay = document.createElement("div");
      overlay.id = "tcVidEditOverlay";
      overlay.className = "tc-tgve-overlay";
      overlay.innerHTML = `
        <div class="tc-tgve-topbar">
          <button type="button" class="tc-tgve-icon-btn" id="tcVeCancel" aria-label="Back">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <div class="tc-tgve-head-info">
            <div class="tc-tgve-chat-name" id="tcVeChatName"></div>
            <div class="tc-tgve-meta-line" id="tcVeMetaLine">Loading...</div>
          </div>
          <button type="button" class="tc-tgve-circle-check" id="tcVeReset" title="Reset edits" aria-label="Reset edits"></button>
        </div>

        <div class="tc-tgve-stage" id="tcVeStage">
          <div class="tc-tgve-board" id="tcVeBoard">
            <video id="tcVeVideo" class="tc-tgve-video" playsinline webkit-playsinline preload="auto" loop></video>
            <button type="button" class="tc-tgve-center-play" id="tcVePlayBadge" aria-label="Play / Pause">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>
            </button>
            <div class="tc-crop-box tc-tgve-crop-box hidden" id="tcVeCropBox">
              <div class="tc-crop-grid">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
              </div>
              <div class="tc-crop-handle h-nw" data-handle="nw"></div>
              <div class="tc-crop-handle h-ne" data-handle="ne"></div>
              <div class="tc-crop-handle h-sw" data-handle="sw"></div>
              <div class="tc-crop-handle h-se" data-handle="se"></div>
              <div class="tc-crop-handle h-n" data-handle="n"></div>
              <div class="tc-crop-handle h-s" data-handle="s"></div>
              <div class="tc-crop-handle h-w" data-handle="w"></div>
              <div class="tc-crop-handle h-e" data-handle="e"></div>
            </div>
          </div>
        </div>

        <div class="tc-tgve-bottom-stack">
          <div class="tc-tgve-crop-bar hidden" id="tcVeCropBar">
            <button type="button" class="tc-crop-pill active" data-ratio="free">Free</button>
            <button type="button" class="tc-crop-pill" data-ratio="1">1:1</button>
            <button type="button" class="tc-crop-pill" data-ratio="1.333333">4:3</button>
            <button type="button" class="tc-crop-pill" data-ratio="1.777778">16:9</button>
            <button type="button" class="tc-crop-pill" data-ratio="0.5625">9:16</button>
            <button type="button" class="tc-crop-pill tc-tgve-crop-done" id="tcVeCropDone">Done</button>
          </div>

          <div class="tc-tgve-float-row">
            <button type="button" class="tc-tgve-mute-fab" id="tcVeMuteBtn" aria-label="Toggle Mute"></button>
          </div>

          <div class="tc-tgve-strip-wrap">
            <div class="tc-tgve-strip-track" id="tcVeTrimTrack">
              <canvas id="tcVeFilmstrip" class="tc-tgve-filmstrip"></canvas>
              <div class="tc-tgve-dim-left" id="tcVeDimLeft"></div>
              <div class="tc-tgve-dim-right" id="tcVeDimRight"></div>
              <div class="tc-tgve-trim-frame" id="tcVeTrimRange">
                <div class="tc-tgve-trim-grip start" id="tcVeTrimStart"><span></span></div>
                <div class="tc-tgve-trim-grip end" id="tcVeTrimEnd"><span></span></div>
              </div>
              <div class="tc-tgve-playhead" id="tcVeTrimPlayhead"></div>
            </div>
          </div>

          <div class="tc-tgve-caption-bar" style="position:relative;">
            <input type="text" id="tcVeCaption" class="tc-tgve-caption-input" placeholder="Add a caption..." autocomplete="off" />
            <button type="button" class="tc-tgve-once-btn" id="tcVeAttachBtn" title="Self-destruct timer">
              <span id="tcVeTimerBadge" class="tc-tgve-timer-badge">1</span>
            </button>
            <div class="tc-tgve-timer-pop hidden" id="tcVeTimerMenu"></div>
          </div>

          <div class="tc-tgve-toolbar-row">
            <div class="tc-tgve-tool-pill">
              <button type="button" class="tc-tgve-tool-btn" id="tcVeCropToggle" title="Crop">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.13 1 6 16a2 2 0 0 0 2 2h15"/><path d="M1 6.13 16 6a2 2 0 0 1 2 2v15"/></svg>
              </button>
              <button type="button" class="tc-tgve-tool-btn" id="tcVeRotateBtn" title="Rotate 90\u00B0">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><polyline points="21 3 21 8 16 8"/></svg>
              </button>
              <button type="button" class="tc-tgve-tool-btn tc-tgve-q-btn" id="tcVeQualityBtn" title="Video Quality">
                <span class="tc-tgve-q-top" id="tcVeQTop">ORG</span>
                <span class="tc-tgve-q-box" id="tcVeQBox">HD</span>
              </button>
              <button type="button" class="tc-tgve-tool-btn" id="tcVeSlidersBtn" title="Reset All Edits">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
              </button>
            </div>
            <button type="button" class="tc-tgve-send-fab" id="tcVeSendBtn" aria-label="Send Video">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      const stage = overlay.querySelector("#tcVeStage");
      const board = overlay.querySelector("#tcVeBoard");
      const video = overlay.querySelector("#tcVeVideo");
      const cropBox = overlay.querySelector("#tcVeCropBox");
      const cropBar = overlay.querySelector("#tcVeCropBar");
      const playBadge = overlay.querySelector("#tcVePlayBadge");
      const muteBtn = overlay.querySelector("#tcVeMuteBtn");
      const metaLine = overlay.querySelector("#tcVeMetaLine");
      const capInput = overlay.querySelector("#tcVeCaption");
      const timerBtn = overlay.querySelector("#tcVeAttachBtn");
      const timerBadge = overlay.querySelector("#tcVeTimerBadge");
      const timerMenu = overlay.querySelector("#tcVeTimerMenu");

      const timerOpts =
        typeof window.__tcGetTimerOptions === "function"
          ? window.__tcGetTimerOptions()
          : [
              { label: "Off", short: "1", sec: 0 },
              { label: "5 seconds", short: "5s", sec: 5 },
              { label: "10 seconds", short: "10s", sec: 10 },
              { label: "30 seconds", short: "30s", sec: 30 },
              { label: "1 minute", short: "1m", sec: 60 },
              { label: "5 minutes", short: "5m", sec: 300 },
              { label: "1 hour", short: "1h", sec: 3600 }
            ];

      function syncTimerUI() {
        const active = chosenTtlSec > 0;
        timerBtn.classList.toggle("active-timer", active);
        const found = timerOpts.find((o) => Number(o.sec) === Number(chosenTtlSec));
        timerBadge.textContent = active ? (found ? found.short : chosenTtlSec + "s") : "1";
        if (typeof window.__tcSetStagedTtl === "function") {
          window.__tcSetStagedTtl(chosenTtlSec);
        }
        timerMenu.innerHTML = timerOpts
          .map((o) => {
            const sel = Number(o.sec) === Number(chosenTtlSec) ? " selected" : "";
            return '<button type="button" class="tc-tgve-timer-opt' + sel + '" data-sec="' + Number(o.sec) + '"><span>' + o.label + '</span><span>' + (Number(o.sec) === 0 ? "Off" : o.short) + '</span></button>';
          })
          .join("");
      }
      const trimTrack = overlay.querySelector("#tcVeTrimTrack");
      const trimRange = overlay.querySelector("#tcVeTrimRange");
      const dimLeft = overlay.querySelector("#tcVeDimLeft");
      const dimRight = overlay.querySelector("#tcVeDimRight");
      const trimPlayhead = overlay.querySelector("#tcVeTrimPlayhead");
      const trimStartEl = overlay.querySelector("#tcVeTrimStart");
      const trimEndEl = overlay.querySelector("#tcVeTrimEnd");
      const filmCanvas = overlay.querySelector("#tcVeFilmstrip");
      const cropToggleBtn = overlay.querySelector("#tcVeCropToggle");
      const qTopEl = overlay.querySelector("#tcVeQTop");
      const qBoxEl = overlay.querySelector("#tcVeQBox");

      overlay.querySelector("#tcVeChatName").textContent = chatTitle;
      if (capInput && opts.initialCaption) capInput.value = opts.initialCaption;

      const ICON_VOL_ON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
      const ICON_VOL_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>';

      function syncMuteUI() {
        video.muted = isMuted;
        muteBtn.innerHTML = isMuted ? ICON_VOL_OFF : ICON_VOL_ON;
        muteBtn.classList.toggle("muted", isMuted);
      }

      function syncQualityUI() {
        const q = QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0];
        qTopEl.textContent = q.sub;
        qBoxEl.textContent = q.badge;
        updateMetaLine();
      }

      function syncPlayUI() {
        playBadge.classList.toggle("hidden", !video.paused);
      }

      function updateMetaLine() {
        const swapped = rotation % 180 !== 0;
        let effW = swapped ? vidH : vidW;
        let effH = swapped ? vidW : vidH;
        if (dispW > 0 && dispH > 0 && crop.w > 0) {
          effW = Math.max(2, Math.round(effW * (crop.w / dispW)));
          effH = Math.max(2, Math.round(effH * (crop.h / dispH)));
        }
        const qVal = (QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0]).val;
        const maxD = qVal > 0 ? qVal : 1280;
        if (Math.max(effW, effH) > maxD) {
          const s = maxD / Math.max(effW, effH);
          effW = Math.max(2, Math.round((effW * s) / 2) * 2);
          effH = Math.max(2, Math.round((effH * s) / 2) * 2);
        }
        const selDur = duration > 0 ? Math.max(0.5, trimEnd - trimStart) : 0;
        const ratioDur = duration > 0 ? selDur / duration : 1;
        const qFactor = qVal === 360 ? 0.35 : qVal === 480 ? 0.55 : qVal === 720 ? 0.78 : 1;
        const estBytes = Math.max(1024, file.size * ratioDur * qFactor * (isMuted ? 0.9 : 1));
        const sizeStr =
          estBytes >= 1024 * 1024
            ? "~" + (estBytes / (1024 * 1024)).toFixed(1) + " MB"
            : "~" + Math.round(estBytes / 1024) + " KB";
        const parts = [effW + "x" + effH, fmtSecShort(selDur), sizeStr];
        if (isMuted) parts.push("Muted");
        metaLine.textContent = parts.join(", ");
      }

      function renderCropBox() {
        cropBox.style.left = crop.x + "px";
        cropBox.style.top = crop.y + "px";
        cropBox.style.width = crop.w + "px";
        cropBox.style.height = crop.h + "px";
        updateMetaLine();
      }

      function fitBoxToRatio(ratio) {
        if (!dispW || !dispH) return;
        if (!ratio) {
          crop = { x: 0, y: 0, w: dispW, h: dispH };
          renderCropBox();
          return;
        }
        let w = dispW;
        let h = w / ratio;
        if (h > dispH) {
          h = dispH;
          w = h * ratio;
        }
        crop = {
          x: Math.round((dispW - w) / 2),
          y: Math.round((dispH - h) / 2),
          w: Math.round(w),
          h: Math.round(h)
        };
        renderCropBox();
      }

      function layoutVideo(resetCrop, restoreNormCrop) {
        const rect = stage.getBoundingClientRect();
        const maxW = Math.max(200, rect.width);
        const maxH = Math.max(200, rect.height);
        const swapped = rotation % 180 !== 0;
        const effW = swapped ? vidH : vidW;
        const effH = swapped ? vidW : vidH;
        const scale = Math.min(maxW / effW, maxH / effH);

        dispW = Math.max(120, Math.round(effW * scale));
        dispH = Math.max(120, Math.round(effH * scale));

        board.style.width = dispW + "px";
        board.style.height = dispH + "px";

        if (swapped) {
          video.style.width = dispH + "px";
          video.style.height = dispW + "px";
          video.style.position = "absolute";
          video.style.left = "50%";
          video.style.top = "50%";
          video.style.transform = "translate(-50%, -50%) rotate(" + rotation + "deg)";
        } else {
          video.style.width = dispW + "px";
          video.style.height = dispH + "px";
          video.style.position = "absolute";
          video.style.left = "0";
          video.style.top = "0";
          video.style.transform = rotation ? "rotate(" + rotation + "deg)" : "none";
        }

        if (restoreNormCrop) {
          crop = {
            x: Math.round(restoreNormCrop.x * dispW),
            y: Math.round(restoreNormCrop.y * dispH),
            w: Math.max(MIN_CROP_PX, Math.round(restoreNormCrop.w * dispW)),
            h: Math.max(MIN_CROP_PX, Math.round(restoreNormCrop.h * dispH))
          };
          crop.w = Math.min(crop.w, dispW - crop.x);
          crop.h = Math.min(crop.h, dispH - crop.y);
          renderCropBox();
        } else if (resetCrop || !crop.w) {
          fitBoxToRatio(aspectRatio);
        } else {
          crop.x = Math.min(crop.x, Math.max(0, dispW - MIN_CROP_PX));
          crop.y = Math.min(crop.y, Math.max(0, dispH - MIN_CROP_PX));
          crop.w = Math.max(MIN_CROP_PX, Math.min(crop.w, dispW - crop.x));
          crop.h = Math.max(MIN_CROP_PX, Math.min(crop.h, dispH - crop.y));
          renderCropBox();
        }
      }

      function renderTrimUI() {
        if (!duration || !Number.isFinite(duration)) return;
        const pStart = (trimStart / duration) * 100;
        const pEnd = (trimEnd / duration) * 100;
        trimRange.style.left = pStart + "%";
        trimRange.style.width = Math.max(2, pEnd - pStart) + "%";
        dimLeft.style.width = pStart + "%";
        dimRight.style.width = Math.max(0, 100 - pEnd) + "%";
        updateMetaLine();
      }

      // Generate real video frame thumbnails on the filmstrip canvas
      async function generateFilmstrip() {
        if (!duration || closed) return;
        const count = 10;
        const cw = Math.max(300, Math.round(trimTrack.clientWidth || 340));
        const ch = 44;
        filmCanvas.width = cw;
        filmCanvas.height = ch;
        const ctx = filmCanvas.getContext("2d");
        if (!ctx) return;

        const thumbVid = document.createElement("video");
        thumbVid.muted = true;
        thumbVid.playsInline = true;
        thumbVid.preload = "auto";
        thumbVid.src = objUrl;

        const waitEvent = (el, ev) =>
          new Promise((res) => {
            const fn = () => { el.removeEventListener(ev, fn); res(); };
            el.addEventListener(ev, fn, { once: true });
            setTimeout(res, 700);
          });

        await waitEvent(thumbVid, "loadeddata");
        const tileW = cw / count;

        for (let i = 0; i < count; i++) {
          if (closed) break;
          const t = Math.min(Math.max(0.05, (duration * (i + 0.5)) / count), Math.max(0.05, duration - 0.05));
          try {
            thumbVid.currentTime = t;
            await waitEvent(thumbVid, "seeked");
            ctx.drawImage(thumbVid, i * tileW, 0, tileW + 1, ch);
          } catch (_) {}
        }
        try {
          thumbVid.removeAttribute("src");
          thumbVid.load();
        } catch (_) {}
      }

      function tickPlayhead() {
        if (closed) return;
        if (duration > 0) {
          const ct = video.currentTime || 0;
          if (!trimDrag && !video.paused) {
            if (ct < trimStart - 0.05 || ct >= trimEnd - 0.04) {
              try { video.currentTime = trimStart; } catch (_) {}
            }
          }
          const pct = Math.max(0, Math.min(100, ((video.currentTime || 0) / duration) * 100));
          trimPlayhead.style.left = pct + "%";
        }
        rafPlay = requestAnimationFrame(tickPlayhead);
      }

      function onCropPointerDown(e) {
        const handleEl = e.target.closest(".tc-crop-handle");
        const mode = handleEl ? handleEl.dataset.handle : "move";
        e.preventDefault();
        e.stopPropagation();
        dragState = { mode, startX: e.clientX, startY: e.clientY, orig: { ...crop } };
      }

      function onWindowPointerMove(e) {
        if (dragState) {
          e.preventDefault();
          const dx = e.clientX - dragState.startX;
          const dy = e.clientY - dragState.startY;
          const o = dragState.orig;
          let { x, y, w, h } = o;
          const m = dragState.mode;

          if (m === "move") {
            x = Math.max(0, Math.min(dispW - w, o.x + dx));
            y = Math.max(0, Math.min(dispH - h, o.y + dy));
          } else {
            if (m.includes("e")) w = Math.max(MIN_CROP_PX, Math.min(dispW - o.x, o.w + dx));
            if (m.includes("s")) h = Math.max(MIN_CROP_PX, Math.min(dispH - o.y, o.h + dy));
            if (m.includes("w")) {
              const nx = Math.max(0, Math.min(o.x + o.w - MIN_CROP_PX, o.x + dx));
              w = o.x + o.w - nx;
              x = nx;
            }
            if (m.includes("n")) {
              const ny = Math.max(0, Math.min(o.y + o.h - MIN_CROP_PX, o.y + dy));
              h = o.y + o.h - ny;
              y = ny;
            }
            if (aspectRatio) {
              if (m === "n" || m === "s") {
                w = Math.min(dispW - x, Math.max(MIN_CROP_PX, h * aspectRatio));
                h = w / aspectRatio;
              } else {
                h = Math.min(dispH - y, Math.max(MIN_CROP_PX, w / aspectRatio));
                w = h * aspectRatio;
              }
              if (x + w > dispW) { w = dispW - x; h = w / aspectRatio; }
              if (y + h > dispH) { h = dispH - y; w = h * aspectRatio; }
            }
          }
          crop = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
          renderCropBox();
          return;
        }

        if (trimDrag && duration > 0) {
          e.preventDefault();
          const tr = trimTrack.getBoundingClientRect();
          const frac = Math.max(0, Math.min(1, (e.clientX - tr.left) / Math.max(1, tr.width)));
          const sec = frac * duration;
          const minGap = Math.min(MIN_TRIM_SEC, duration * 0.5);
          if (trimDrag === "start") {
            trimStart = Math.max(0, Math.min(sec, trimEnd - minGap));
            try { video.currentTime = trimStart; } catch (_) {}
          } else {
            trimEnd = Math.min(duration, Math.max(sec, trimStart + minGap));
            try { video.currentTime = trimEnd; } catch (_) {}
          }
          renderTrimUI();
        }
      }

      function onWindowPointerUp() {
        dragState = null;
        if (trimDrag) {
          trimDrag = null;
          try { video.currentTime = trimStart; } catch (_) {}
        }
      }

      function onResize() { layoutVideo(false); }
      function onKeyDown(e) { if (e.key === "Escape") { cleanup(); resolve(null); } }

      function cleanup() {
        if (closed) return;
        closed = true;
        if (rafPlay) cancelAnimationFrame(rafPlay);
        window.removeEventListener("pointermove", onWindowPointerMove);
        window.removeEventListener("pointerup", onWindowPointerUp);
        window.removeEventListener("pointercancel", onWindowPointerUp);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("keydown", onKeyDown);
        try { video.pause(); video.removeAttribute("src"); video.load(); } catch (_) {}
        try { URL.revokeObjectURL(objUrl); } catch (_) {}
        overlay.remove();
      }

      function buildEditSpec() {
        const nx = dispW > 0 ? Math.max(0, Math.min(1, crop.x / dispW)) : 0;
        const ny = dispH > 0 ? Math.max(0, Math.min(1, crop.y / dispH)) : 0;
        const nw = dispW > 0 ? Math.max(0.05, Math.min(1 - nx, crop.w / dispW)) : 1;
        const nh = dispH > 0 ? Math.max(0.05, Math.min(1 - ny, crop.h / dispH)) : 1;
        const isCropped = nx > 0.01 || ny > 0.01 || nw < 0.99 || nh < 0.99;
        const isTrimmed = duration > 0 && (trimStart > 0.1 || trimEnd < duration - 0.1);
        const qVal = (QUALITY_STEPS[qualityIdx] || QUALITY_STEPS[0]).val;

        const edit = {
          mute: Boolean(isMuted),
          rotate: rotation % 360,
          quality: qVal,
          crop: isCropped
            ? { x: Number(nx.toFixed(4)), y: Number(ny.toFixed(4)), w: Number(nw.toFixed(4)), h: Number(nh.toFixed(4)) }
            : null,
          trim: isTrimmed
            ? { start: Number(trimStart.toFixed(2)), end: Number(trimEnd.toFixed(2)) }
            : null
        };
        return hasActiveEdit(edit) ? edit : null;
      }

      function finish(sendNow) {
        const editSpec = buildEditSpec();
        try { file._tcVideoEdit = editSpec; } catch (_) {}
        const caption = capInput ? capInput.value : "";
        cleanup();
        resolve({ file, videoEdit: editSpec, sendNow: Boolean(sendNow), caption, ttlSec: chosenTtlSec });
      }

      function togglePlay() {
        if (video.paused) {
          if (duration > 0 && (video.currentTime < trimStart || video.currentTime >= trimEnd - 0.05)) {
            try { video.currentTime = trimStart; } catch (_) {}
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }

      function setCropMode(on) {
        cropMode = Boolean(on);
        cropBox.classList.toggle("hidden", !cropMode);
        cropBar.classList.toggle("hidden", !cropMode);
        cropToggleBtn.classList.toggle("active", cropMode);
      }

      function resetAll() {
        isMuted = false;
        rotation = 0;
        qualityIdx = 0;
        aspectRatio = null;
        trimStart = 0;
        trimEnd = duration;
        setCropMode(false);
        overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((b) => {
          b.classList.toggle("active", b.dataset.ratio === "free");
        });
        syncMuteUI();
        syncQualityUI();
        layoutVideo(true);
        renderTrimUI();
        try { video.currentTime = 0; } catch (_) {}
      }

      // Wire controls
      cropBox.addEventListener("pointerdown", onCropPointerDown);
      trimStartEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "start"; });
      trimEndEl.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); trimDrag = "end"; });
      window.addEventListener("pointermove", onWindowPointerMove, { passive: false });
      window.addEventListener("pointerup", onWindowPointerUp);
      window.addEventListener("pointercancel", onWindowPointerUp);
      window.addEventListener("resize", onResize);
      document.addEventListener("keydown", onKeyDown);

      stage.addEventListener("click", (e) => {
        if (cropMode || e.target.closest(".tc-crop-box")) return;
        togglePlay();
      });
      playBadge.addEventListener("click", (e) => { e.stopPropagation(); togglePlay(); });
      video.addEventListener("play", syncPlayUI);
      video.addEventListener("pause", syncPlayUI);

      muteBtn.addEventListener("click", () => { isMuted = !isMuted; syncMuteUI(); updateMetaLine(); });
      cropToggleBtn.addEventListener("click", () => setCropMode(!cropMode));
      overlay.querySelector("#tcVeCropDone").addEventListener("click", () => setCropMode(false));

      overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          overlay.querySelectorAll("#tcVeCropBar [data-ratio]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const val = btn.dataset.ratio;
          aspectRatio = val === "free" ? null : Number(val);
          fitBoxToRatio(aspectRatio);
        });
      });

      overlay.querySelector("#tcVeRotateBtn").addEventListener("click", () => {
        rotation = (rotation + 90) % 360;
        layoutVideo(true);
      });

      overlay.querySelector("#tcVeQualityBtn").addEventListener("click", () => {
        qualityIdx = (qualityIdx + 1) % QUALITY_STEPS.length;
        syncQualityUI();
      });

      overlay.querySelector("#tcVeSlidersBtn").addEventListener("click", resetAll);
      overlay.querySelector("#tcVeReset").addEventListener("click", resetAll);
      overlay.querySelector("#tcVeCancel").addEventListener("click", () => { cleanup(); resolve(null); });
      timerBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        timerMenu.classList.toggle("hidden");
      });

      timerMenu.addEventListener("click", (e) => {
        const item = e.target.closest("[data-sec]");
        if (!item) return;
        e.stopPropagation();
        chosenTtlSec = Number(item.dataset.sec) || 0;
        timerMenu.classList.add("hidden");
        syncTimerUI();
      });

      overlay.addEventListener("click", (e) => {
        if (!e.target.closest("#tcVeTimerMenu") && !e.target.closest("#tcVeAttachBtn")) {
          timerMenu.classList.add("hidden");
        }
      });

      syncTimerUI();
      overlay.querySelector("#tcVeSendBtn").addEventListener("click", () => finish(!opts.onlyApply));

      video.addEventListener("loadedmetadata", () => {
        if (closed) return;
        vidW = video.videoWidth || 720;
        vidH = video.videoHeight || 1280;
        duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        trimStart = prevEdit && prevEdit.trim ? Math.max(0, Math.min(prevEdit.trim.start, duration)) : 0;
        trimEnd = prevEdit && prevEdit.trim ? Math.max(trimStart + 0.2, Math.min(prevEdit.trim.end, duration)) : duration;

        syncMuteUI();
        syncQualityUI();
        layoutVideo(true, prevEdit && prevEdit.crop ? prevEdit.crop : null);
        renderTrimUI();
        if (trimStart > 0) { try { video.currentTime = trimStart; } catch (_) {} }
        syncPlayUI();
        tickPlayhead();
        generateFilmstrip();
      });

      syncMuteUI();
      syncQualityUI();
      video.src = objUrl;
      video.load();
    });
  }

  // Capture-phase hook for #chat-file-input
  document.addEventListener(
    "change",
    async (e) => {
      const inp = e.target;
      if (!inp || inp.id !== "chat-file-input") return;
      if (inp.__tcVidBypass) { inp.__tcVidBypass = false; return; }
      const file = inp.files && inp.files[0];
      if (!isEditableVideo(file)) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      inp.value = "";

      const msgInp = document.getElementById("msg-input");
      const res = await open(file, { allowStage: true, initialCaption: msgInp ? msgInp.value : "" });
      if (!res || !res.file) return;

      if (typeof window.__tcHandleEditedVideo === "function") {
        window.__tcHandleEditedVideo(res.file, res.caption, res.sendNow, res.ttlSec);
        return;
      }
      try {
        const dt = new DataTransfer();
        dt.items.add(res.file);
        inp.files = dt.files;
        inp.__tcVidBypass = true;
        inp.dispatchEvent(new Event("change", { bubbles: true }));
      } catch (_) {}
    },
    true
  );

  window.TCVideoEditor = { open, isEditableVideo, hasActiveEdit };
})();

;
/* === js/protectedMedia.js === */
/* TeleClone Smooth Self-Destructing Protected Media Viewer (v52) */
(function () {
  "use strict";

  let activeViewerState = null;
  const RING_CIRC = 2 * Math.PI * 11; // r=11 -> ~69.115

  function getToken() {
    const keys = ["teleclone_live_jwt", "teleclone_jwt", "teleclone_token", "token", "jwt"];
    for (let i = 0; i < keys.length; i++) {
      const v = localStorage.getItem(keys[i]);
      if (v && v.trim()) return v.trim();
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const v = localStorage.getItem(k) || "";
        if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(v.trim())) {
          return v.trim();
        }
      }
    } catch (_) {}
    return "";
  }

  function showToast(msg) {
    if (window.App && typeof window.App.showToast === "function") {
      window.App.showToast(msg);
    }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.ceil(sec));
    if (s < 60) return s + "s";
    if (s < 3600) return Math.floor(s / 60) + "m " + (s % 60) + "s";
    return Math.floor(s / 3600) + "h " + Math.floor((s % 3600) / 60) + "m";
  }

  function formatVideoTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" + s : s);
  }

  function findChatAndMsg(chatId, msgId) {
    if (!window.Store || typeof window.Store.getChatById !== "function") return { chat: null, msg: null };
    const chat = window.Store.getChatById(String(chatId));
    if (!chat || !Array.isArray(chat.messages)) return { chat, msg: null };
    const msg = chat.messages.find((m) => String(m.id) === String(msgId)) || null;
    return { chat, msg };
  }

  function updateBubbleExpiryInPlace(msgId, expiresAt) {
    const wrap = document.querySelector(`.msg-media-wrap[data-msg-id="${String(msgId).replace(/"/g, '\\"')}"]`);
    if (wrap && expiresAt) {
      wrap.setAttribute("data-expires-at", String(expiresAt));
    }
  }

  function removeExpiredFromStore(chatId, msgId) {
    const row = document.querySelector(`.msg-row[data-msg-id="${String(msgId).replace(/"/g, '\\"')}"]`);
    const doRemove = () => {
      const { chat } = findChatAndMsg(chatId, msgId);
      if (chat && Array.isArray(chat.messages)) {
        chat.messages = chat.messages.filter((m) => String(m.id) !== String(msgId));
        if (window.ChatUI && window.Store && String(window.Store.getState().activeChatId) === String(chatId)) {
          window.ChatUI.renderActiveChat(true);
        }
        if (window.App && typeof window.App.renderAll === "function") {
          window.App.renderAll();
        }
      }
    };

    if (row && !row.classList.contains("tc-msg-vanishing")) {
      row.classList.add("tc-msg-vanishing");
      setTimeout(doRemove, 260);
    } else {
      doRemove();
    }
  }

  function closeProtectedViewer(reasonToast, vanish) {
    if (!activeViewerState) return;
    const st = activeViewerState;
    activeViewerState = null;

    if (st.rafId) cancelAnimationFrame(st.rafId);
    if (st.onKeyDown) document.removeEventListener("keydown", st.onKeyDown, true);
    if (st.onResize) window.removeEventListener("resize", st.onResize);

    if (st.videoEl) {
      try {
        st.videoEl.pause();
        st.videoEl.removeAttribute("src");
        st.videoEl.load();
      } catch (_) {}
    }

    const overlay = st.overlay;
    if (overlay && overlay.parentNode) {
      overlay.classList.remove("is-open");
      overlay.classList.add(vanish ? "is-vanishing" : "is-closing");
      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
      }, vanish ? 280 : 190);
    }

    if (reasonToast) showToast(reasonToast);
  }

  async function triggerServerViewTimer(chatId, msgId) {
    const token = getToken();
    if (!token) return { ok: false, expired: false };
    try {
      const res = await fetch(
        `/api/chats/${encodeURIComponent(chatId)}/messages/${encodeURIComponent(msgId)}/view-timed`,
        {
          method: "POST",
          headers: { Authorization: "Bearer " + token }
        }
      );
      if (res.status === 404) return { ok: false, expired: true };
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok && Boolean(data.ok), expired: false, data };
    } catch (_) {
      return { ok: false, expired: false };
    }
  }

  function renderImageToCanvas(canvas, img) {
    const parent = canvas.closest(".tc-pm-stage");
    if (!parent || !img.naturalWidth || !img.naturalHeight) return false;
    const rect = parent.getBoundingClientRect();
    const maxW = Math.max(160, rect.width - 20);
    const maxH = Math.max(160, rect.height - 20);
    const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
    const dispW = Math.max(80, Math.round(img.naturalWidth * scale));
    const dispH = Math.max(80, Math.round(img.naturalHeight * scale));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(dispW * dpr);
    canvas.height = Math.round(dispH * dpr);
    canvas.style.width = dispW + "px";
    canvas.style.height = dispH + "px";

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return true;
  }

  function openProtectedViewer(opts) {
    if (activeViewerState) closeProtectedViewer(null, false);

    const { chatId, msgId, mediaType, src, sender } = opts;
    let ttlSeconds = Number(opts.ttlSeconds || 0);
    let expiresAt = Number(opts.expiresAt || 0);

    const { chat, msg } = findChatAndMsg(chatId, msgId);
    const isSavedChat = Boolean(chat && chat.type === "saved");
    if (msg) {
      if (msg.ttlSeconds) ttlSeconds = Number(msg.ttlSeconds);
      if (msg.expiresAt) expiresAt = Number(msg.expiresAt);
    }

    if (expiresAt && Date.now() >= expiresAt) {
      removeExpiredFromStore(chatId, msgId);
      showToast("This self-destruct media has expired");
      return;
    }

    // Grab already-loaded bubble image BEFORE opening so photo renders in 0ms
    const safeMid = String(msgId || "").replace(/"/g, '\\"');
    const cachedBubbleImg = safeMid
      ? document.querySelector(`.msg-media-wrap[data-msg-id="${safeMid}"] .msg-media-img`)
      : null;

    // Optimistic local start ONLY for recipient or Saved Messages; server syncs exact timestamp in parallel
    const shouldStartNow = !expiresAt && ttlSeconds > 0 && (sender !== "me" || isSavedChat);
    if (shouldStartNow) {
      expiresAt = Date.now() + ttlSeconds * 1000;
      if (msg) msg.expiresAt = expiresAt;
      updateBubbleExpiryInPlace(msgId, expiresAt);
    }

    // Pause any playing audio/video in chat
    document.querySelectorAll("audio, video").forEach((m) => {
      try { if (!m.paused) m.pause(); } catch (_) {}
    });

    const isVideo =
      mediaType === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi|ogv)(\?.*)?$/i.test(String(src || ""));

    const overlay = document.createElement("div");
    overlay.id = "tcProtectedMediaViewer";
    overlay.className = "tc-pm-overlay";

    overlay.innerHTML = `
      <div class="tc-pm-topbar">
        <div class="tc-pm-left">
          <span class="tc-pm-lock-svg" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          </span>
          <span class="tc-pm-label">Protected ${isVideo ? "Video" : "Photo"}</span>
        </div>
        <div class="tc-pm-timer-pill" id="tcPmTimerPill">
          <svg class="tc-pm-ring" viewBox="0 0 26 26" width="20" height="20">
            <circle class="tc-pm-ring-bg" cx="13" cy="13" r="11"></circle>
            <circle class="tc-pm-ring-fg" id="tcPmRingFg" cx="13" cy="13" r="11" stroke-dasharray="${RING_CIRC.toFixed(2)}" stroke-dashoffset="0"></circle>
          </svg>
          <span id="tcPmTimer">...</span>
        </div>
        <button type="button" class="tc-pm-close close-btn" id="tcPmClose" aria-label="Close">&times;</button>
      </div>
      <div class="tc-pm-stage" id="tcPmStage">
        <div class="tc-pm-loader" id="tcPmLoader"><div class="tc-pm-spin"></div></div>
        ${
          isVideo
            ? `
              <div class="tc-pm-vid-wrap hidden" id="tcPmVidWrap">
                <video id="tcPmVideo" class="tc-pm-video" playsinline webkit-playsinline preload="auto" controlsList="nodownload noplaybackrate" disablePictureInPicture></video>
                <div class="tc-pm-vid-shield" id="tcPmVidShield">
                  <div class="tc-pm-vid-pulse" id="tcPmVidPulse">&#9654;</div>
                </div>
                <div class="tc-pm-vid-controls">
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmPlayBtn">&#9646;&#9646;</button>
                  <span class="tc-pm-time" id="tcPmCurTime">0:00</span>
                  <input type="range" class="tc-pm-seek" id="tcPmSeek" min="0" max="100" value="0" step="0.1" />
                  <span class="tc-pm-time" id="tcPmDurTime">0:00</span>
                  <button type="button" class="tc-pm-ctrl-btn" id="tcPmMuteBtn">&#128266;</button>
                </div>
              </div>
            `
            : `
              <div class="tc-pm-canvas-wrap hidden" id="tcPmCanvasWrap">
                <canvas id="tcPmCanvas" class="tc-pm-canvas"></canvas>
                <div class="tc-pm-shield" id="tcPmImgShield"></div>
              </div>
            `
        }
      </div>
      <div class="tc-pm-footer">Self-destructing media &bull; Saving &amp; downloading disabled</div>
    `;

    const blockEvent = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      return false;
    };
    overlay.addEventListener("contextmenu", blockEvent, true);
    overlay.addEventListener("dragstart", blockEvent, true);

    const onKeyDown = (ev) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeProtectedViewer(null, false);
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ["s", "p", "u", "c"].includes(String(ev.key || "").toLowerCase())) {
        ev.preventDefault();
        ev.stopPropagation();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);

    const stage = overlay.querySelector("#tcPmStage");
    overlay.querySelector("#tcPmClose").addEventListener("click", () => closeProtectedViewer(null, false));
    stage.addEventListener("click", (e) => {
      if (e.target.id === "tcPmStage") closeProtectedViewer(null, false);
    });

    document.body.appendChild(overlay);
    // Trigger smooth spring-in on next frame
    requestAnimationFrame(() => overlay.classList.add("is-open"));

    const timerEl = overlay.querySelector("#tcPmTimer");
    const timerPill = overlay.querySelector("#tcPmTimerPill");
    const ringFg = overlay.querySelector("#tcPmRingFg");
    const loaderEl = overlay.querySelector("#tcPmLoader");

    let isZoomed = false;
    let totalMs = ttlSeconds > 0 ? ttlSeconds * 1000 : 0;

    const state = {
      chatId: String(chatId),
      msgId: String(msgId),
      overlay,
      onKeyDown,
      onResize: null,
      rafId: 0,
      videoEl: null
    };
    activeViewerState = state;

    // Smooth Swipe-Down-to-Close gesture
    let swipeStartY = 0;
    let swipeDy = 0;
    let swiping = false;
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (isZoomed || e.touches.length !== 1) return;
        if (e.target.closest(".tc-pm-vid-controls")) return;
        swipeStartY = e.touches[0].clientY;
        swipeDy = 0;
        swiping = true;
        stage.style.transition = "none";
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchmove",
      (e) => {
        if (!swiping || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - swipeStartY;
        if (dy > 6) {
          swipeDy = dy;
          const progress = Math.min(1, dy / 280);
          stage.style.transform = `translate3d(0, ${dy}px, 0) scale(${1 - progress * 0.08})`;
          overlay.style.backgroundColor = `rgba(7, 10, 16, ${Math.max(0.15, 0.98 - progress * 0.78)})`;
        }
      },
      { passive: true }
    );
    const finishSwipe = () => {
      if (!swiping) return;
      swiping = false;
      if (swipeDy > 95) {
        closeProtectedViewer(null, false);
      } else {
        stage.style.transition = "transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)";
        stage.style.transform = "";
        overlay.style.backgroundColor = "";
      }
      swipeDy = 0;
    };
    stage.addEventListener("touchend", finishSwipe, { passive: true });
    stage.addEventListener("touchcancel", finishSwipe, { passive: true });

    // Fire /view-timed in parallel so tap feels 0ms instant
    if (ttlSeconds > 0 && (!opts.expiresAt || shouldStartNow)) {
      triggerServerViewTimer(chatId, msgId).then((viewRes) => {
        if (activeViewerState !== state) return;
        if (viewRes.expired) {
          removeExpiredFromStore(chatId, msgId);
          closeProtectedViewer("Self-destruct media expired", true);
          return;
        }
        if (viewRes.ok && viewRes.data && viewRes.data.expiresAt) {
          const srvExp = Number(viewRes.data.expiresAt);
          if (srvExp > 0) {
            expiresAt = srvExp;
            if (msg) msg.expiresAt = srvExp;
            updateBubbleExpiryInPlace(msgId, srvExp);
          }
        }
      });
    }

    // Silky 60fps SVG ring + countdown loop
    let lastSecText = "";
    function tickCountdown() {
      if (activeViewerState !== state) return;
      if (!expiresAt) {
        const latest = findChatAndMsg(chatId, msgId).msg;
        if (latest && latest.expiresAt) expiresAt = Number(latest.expiresAt);
      }

      if (expiresAt > 0) {
        const msLeft = expiresAt - Date.now();
        if (msLeft <= 0) {
          removeExpiredFromStore(chatId, msgId);
          closeProtectedViewer("Self-destruct media expired", true);
          return;
        }
        if (!totalMs || msLeft > totalMs) totalMs = msLeft;
        const ratio = Math.max(0, Math.min(1, msLeft / totalMs));
        if (ringFg) {
          ringFg.style.strokeDashoffset = (RING_CIRC * (1 - ratio)).toFixed(2);
        }
        const secLeft = Math.ceil(msLeft / 1000);
        const label = formatSec(secLeft);
        if (label !== lastSecText) {
          lastSecText = label;
          timerEl.textContent = label;
          timerPill.classList.toggle("urgent", secLeft <= 5);
        }
      } else if (ttlSeconds > 0) {
        const label = formatSec(ttlSeconds) + " · Unopened";
        if (label !== lastSecText) {
          lastSecText = label;
          timerEl.textContent = label;
          timerPill.classList.remove("urgent");
        }
        if (ringFg) ringFg.style.strokeDashoffset = "0";
      } else {
        timerEl.textContent = "Protected";
      }

      state.rafId = requestAnimationFrame(tickCountdown);
    }
    state.rafId = requestAnimationFrame(tickCountdown);

    if (!isVideo) {
      const wrap = overlay.querySelector("#tcPmCanvasWrap");
      const canvas = overlay.querySelector("#tcPmCanvas");
      const imgShield = overlay.querySelector("#tcPmImgShield");

      const bindZoom = () => {
        if (!imgShield || !wrap) return;
        let lastTap = 0;
        imgShield.addEventListener("click", (e) => {
          e.stopPropagation();
          const now = Date.now();
          if (now - lastTap < 300) {
            isZoomed = !isZoomed;
            wrap.classList.toggle("is-zoomed", isZoomed);
            lastTap = 0;
          } else {
            lastTap = now;
          }
        });
      };
      bindZoom();

      const mountPhoto = (img) => {
        if (activeViewerState !== state) return;
        if (loaderEl) loaderEl.classList.add("hidden");
        if (wrap) {
          wrap.classList.remove("hidden");
          requestAnimationFrame(() => wrap.classList.add("is-ready"));
        }
        renderImageToCanvas(canvas, img);
        state.onResize = () => renderImageToCanvas(canvas, img);
        window.addEventListener("resize", state.onResize);
      };

      // Instant path: draw directly from already-loaded chat bubble image (0ms, zero extra download)
      let drewFast = false;
      if (cachedBubbleImg && cachedBubbleImg.complete && cachedBubbleImg.naturalWidth > 0) {
        try {
          if (wrap) wrap.classList.remove("hidden");
          if (renderImageToCanvas(canvas, cachedBubbleImg)) {
            if (loaderEl) loaderEl.classList.add("hidden");
            if (wrap) requestAnimationFrame(() => wrap.classList.add("is-ready"));
            state.onResize = () => renderImageToCanvas(canvas, cachedBubbleImg);
            window.addEventListener("resize", state.onResize);
            drewFast = true;
          }
        } catch (_) {
          drewFast = false;
        }
      }

      if (!drewFast) {
        fetch(src)
          .then((resp) => {
            if (!resp.ok) throw new Error("Load failed");
            return resp.blob();
          })
          .then((blob) => {
            const tmpUrl = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => {
              try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
              mountPhoto(img);
            };
            img.onerror = () => {
              try { URL.revokeObjectURL(tmpUrl); } catch (_) {}
              closeProtectedViewer("Could not load photo", false);
            };
            img.src = tmpUrl;
          })
          .catch(() => {
            closeProtectedViewer("Media unavailable or expired", false);
          });
      }
    } else {
      const vidWrap = overlay.querySelector("#tcPmVidWrap");
      const vid = overlay.querySelector("#tcPmVideo");
      const shield = overlay.querySelector("#tcPmVidShield");
      const pulse = overlay.querySelector("#tcPmVidPulse");
      const playBtn = overlay.querySelector("#tcPmPlayBtn");
      const seekInp = overlay.querySelector("#tcPmSeek");
      const curTimeEl = overlay.querySelector("#tcPmCurTime");
      const durTimeEl = overlay.querySelector("#tcPmDurTime");
      const muteBtn = overlay.querySelector("#tcPmMuteBtn");
      state.videoEl = vid;

      let pulseTimer = null;
      const flashPulse = (symbol) => {
        if (!pulse) return;
        pulse.innerHTML = symbol;
        pulse.classList.add("show");
        clearTimeout(pulseTimer);
        pulseTimer = setTimeout(() => pulse.classList.remove("show"), 420);
      };

      const togglePlay = () => {
        if (vid.paused) {
          const p = vid.play();
          if (p && p.catch) p.catch(() => {});
          flashPulse("&#9654;");
        } else {
          vid.pause();
          flashPulse("&#9646;&#9646;");
        }
      };

      shield.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
      playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        vid.muted = !vid.muted;
        muteBtn.innerHTML = vid.muted ? "&#128263;" : "&#128266;";
      });
      seekInp.addEventListener("input", () => {
        if (isFinite(vid.duration) && vid.duration > 0) {
          vid.currentTime = (Number(seekInp.value) / 100) * vid.duration;
        }
      });

      vid.addEventListener("play", () => { playBtn.innerHTML = "&#9646;&#9646;"; });
      vid.addEventListener("pause", () => { playBtn.innerHTML = "&#9654;"; });
      vid.addEventListener("loadedmetadata", () => {
        if (durTimeEl) durTimeEl.textContent = formatVideoTime(vid.duration);
      });
      vid.addEventListener("timeupdate", () => {
        if (curTimeEl) curTimeEl.textContent = formatVideoTime(vid.currentTime);
        if (isFinite(vid.duration) && vid.duration > 0) {
          seekInp.value = String((vid.currentTime / vid.duration) * 100);
        }
      });
      const revealVideo = () => {
        if (loaderEl) loaderEl.classList.add("hidden");
        if (vidWrap) {
          vidWrap.classList.remove("hidden");
          requestAnimationFrame(() => vidWrap.classList.add("is-ready"));
        }
      };
      vid.addEventListener("loadeddata", revealVideo);
      vid.addEventListener("canplay", revealVideo);
      vid.addEventListener("error", () => {
        closeProtectedViewer("Video unavailable or expired", false);
      });

      vid.src = src;
      vid.load();
      const p = vid.play();
      if (p && p.catch) {
        p.catch(() => {
          revealVideo();
          playBtn.innerHTML = "&#9654;";
        });
      }
    }
  }

  document.addEventListener(
    "click",
    (e) => {
      const wrap = e.target.closest('.msg-media-wrap[data-protected="1"]');
      if (!wrap) return;
      if (document.body.classList.contains("tc-select-mode")) return;
      if (wrap.classList.contains("is-uploading")) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const msgRow = wrap.closest("[data-msg-id]");
      const msgId = wrap.dataset.msgId || (msgRow ? msgRow.dataset.msgId : "");
      const chatId =
        wrap.dataset.chatId ||
        (window.Store && window.Store.getState ? window.Store.getState().activeChatId : "");

      openProtectedViewer({
        chatId,
        msgId,
        mediaType: wrap.dataset.mediaType || "photo",
        src: wrap.dataset.mediaSrc || "",
        ttlSeconds: Number(wrap.dataset.ttlSec || 0),
        expiresAt: Number(wrap.dataset.expiresAt || 0),
        sender: wrap.dataset.sender || "them"
      });
    },
    true
  );

  document.addEventListener(
    "contextmenu",
    (e) => {
      if (e.target.closest('.msg-media-wrap[data-protected="1"]')) {
        e.preventDefault();
      }
    },
    true
  );

  window.addEventListener("tc:msg_deleted", (ev) => {
    const d = ev && ev.detail ? ev.detail : null;
    if (!d || !activeViewerState) return;
    if (String(d.msgId) === activeViewerState.msgId) {
      closeProtectedViewer("Self-destruct media expired", true);
    }
  });

  window.TCProtectedMedia = { open: openProtectedViewer, close: closeProtectedViewer };
})();

;