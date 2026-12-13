RAHAT-FCA

<div align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D001A,50:7000FF,100:00D9FF&height=260&section=header&text=RAHAT-FCA&fontSize=74&fontColor=FFFFFF&animation=fadeIn&fontAlignY=40&desc=Not%20Coded%20to%20Impress%20Coded%20to%20Express&descSize=20&descAlignY=62&descColor=FFD700" width="100%"/>RAHAT-FCA v10.8.0 ── Facebook Messenger API Engine for Node.js
🛠️ Forked & maintained by RAHAT
🟢 status: online   ⚡ engine: Signal + Noise WebSocket   🔒 E2EE: active

A fast, secure, and feature-rich unofficial Facebook Messenger API client.

«"Not coded to impress, coded to express."»

<br><a href="https://github.com/cc4144995-ui/RAHAT-FCA-"><img src="https://img.shields.io/github/stars/cc4144995-ui/RAHAT-FCA-?style=for-the-badge&logo=github&label=STARS&color=7000FF" alt="Stars"></a>
<a href="https://github.com/cc4144995-ui/RAHAT-FCA-"><img src="https://img.shields.io/github/last-commit/cc4144995-ui/RAHAT-FCA-?style=for-the-badge&logo=github&label=LAST%20UPDATE&color=FFD700" alt="Last Commit"></a>
<a href="https://github.com/cc4144995-ui/RAHAT-FCA-/blob/main/LICENSE"><img src="https://img.shields.io/badge/LICENSE-MIT-7000FF?style=for-the-badge" alt="License"></a>
<img src="https://img.shields.io/badge/NODE-18%2B-00D9FF?style=for-the-badge&logo=node.js&logoColor=white" alt="Node 18+">
<img src="https://img.shields.io/badge/ENGINE-RAHAT--FCA-7000FF?style=for-the-badge" alt="RAHAT-FCA">

📦 "Repository" (https://github.com/cc4144995-ui/RAHAT-FCA-)

</div>---

📑 Contents

- 🧭 "About" (#-about)
- ⭐ "Highlights" (#-highlights)
- ✨ "Features" (#-features)
- 🔐 "E2EE" (#-e2ee)
- 🚀 "Quick Start" (#-quick-start)
- 💬 "Messaging" (#-messaging)
- 👥 "Thread Management" (#-thread-management)
- 👤 "User Operations" (#-user-operations)
- 🖼️ "Profile Management" (#-profile-management)
- 😍 "Reactions & Interactions" (#-reactions--interactions)
- 🔧 "Message Actions" (#-message-actions)
- 📡 "Mass Broadcasting" (#-mass-broadcasting)
- 🌐 "HTTP Utilities" (#-http-utilities)
- 🔑 "Login Methods" (#-login-methods)
- ⚙️ "Configuration" (#-configuration)
- 🏗️ "Architecture" (#-architecture)
- 🛡️ "Best Practices" (#-best-practices)
- 📋 "Requirements" (#-requirements)
- 🤝 "Contributing" (#-contributing)
- 🌟 "Connect" (#-connect)
- 🎨 "Identity" (#-identity)

---

🧭 About

root@rahat:~$ ./rahat-fca --describe
[ OK ] engine       : rahat-fca
[ OK ] protocol     : mqtt + noise websocket
[ OK ] encryption   : signal protocol (E2EE)
[ OK ] api methods  : 90+ mounted
[ OK ] boot complete: ready to serve

RAHAT-FCA is a Facebook Messenger API client for Node.js, built for bots, automation systems, integrations, and advanced Messenger applications.

Four ideas guide the build.

Goal| Meaning
⚡ Speed| Optimized MQTT communication and event handling for real-time messaging.
🔒 Security| Signal Protocol E2EE, session protection, and automatic appState backups.
🛡️ Stability| Auto-healing architecture with automatic reconnection and recovery.
🧩 Flexibility| 90+ API methods covering messages, threads, users, and profiles.

---

⭐ Highlights

root@rahat:~$ ./rahat-fca --highlights
[1/8] 🎨 identity and banner rebuilt
[2/8] 🔒 signal protocol E2EE armed
[3/8] 📡 noise websocket online
[4/8] 🚀 90+ api methods loaded
[5/8] 💾 auto session backup armed
[6/8] 🛡️ auto-healing reconnect armed
[7/8] 🌐 http utilities attached
[8/8] 🟢 node 18+ runtime locked
[ OK ] all systems nominal

- 🎨 RAHAT-FCA identity and documentation
- 🔒 Signal Protocol E2EE
- 📡 Noise WebSocket handshake
- 🚀 90+ API methods and utilities
- 💾 Automatic appState protection
- 🛡️ Automatic connection recovery
- 🌐 Built-in HTTP GET/POST/form-data helpers
- 🟢 Node.js 18+ support

---

✨ Features

Feature| Description
⚡ Lightning Fast| Optimized MQTT communication engine
🔒 Security First| Session protection with automatic backups
🛡️ Auto-Healing| Automatic recovery from connection problems
🔄 Auto Reconnect| Automatically reconnect after disconnects
🌐 90+ Methods| Messages, users, threads, reactions and more
📡 Real-Time Events| MQTT event listener
💾 Auto Save| Automatic appState protection
📢 Broadcasting| Controlled multi-thread broadcasting
👥 Thread Tools| Group management utilities
👤 User Tools| User information and relationship APIs

---

🔐 E2EE

root@rahat:~$ ./rahat-fca --e2ee
[ OK ] device store  : .rahat-fca/e2ee_device.json
[ OK ] registration  : ICDC device registered
[ OK ] prekeys       : 50 uploaded to server
[ OK ] handshake     : Noise_XX_25519_AESGCM_SHA256
[ OK ] ratchet       : Signal Double Ratchet active
[ OK ] listener      : mqtt + e2ee merged

RAHAT-FCA includes an E2EE engine.

Layer| Technology
🔄 Ratchet| "@signalapp/libsignal-client"
🤝 Handshake| "Noise_XX_25519_AESGCM_SHA256"
🧬 Encoding| WA-binary + Protobuf
📱 Device| ICDC device registration
🔑 Keys| X25519 DH, HKDF-SHA256, AES-256-GCM, HMAC-SHA256

---

🚀 Quick Start

npm install rahat-fca

const { login } = require("rahat-fca");
const appState = require("./account.json");

login(
  { appState },
  { listenEvents: true },
  (err, api) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log("╭─────────────────────────────╮");
    console.log("│  🚀 RAHAT-FCA CONNECTED    │");
    console.log("╰─────────────────────────────╯");

    api.autoSaveSession("./account.json", {
      interval: 3 * 60 * 1000,
      backup: true
    });

    api.listenMqtt((err, event) => {
      if (err) {
        console.error("Listen error:", err);
        return;
      }

      if (event.type === "message") {
        api.sendMessage(
          "🤖 I received: " + event.body,
          event.threadID
        );
      }
    });
  }
);

🔐 Session Protection

api.autoSaveSession("./account.json");

api.autoSaveSession("./account.json", {
  interval: 5 * 60 * 1000,
  debounce: 30 * 1000,
  backup: true,
  maxBackups: 5
});

api.restoreFromBackup();
api.stopAutoSave();

---

💬 Messaging

Send Message

api.sendMessage("Hello world!", threadID);

Send Attachment

const fs = require("fs");

api.sendMessage(
  {
    body: "Check this out!",
    attachment: fs.createReadStream("./photo.jpg")
  },
  threadID
);

Mentions

api.sendMessage(
  {
    body: "Hey @John, how are you?",
    mentions: [
      {
        id: "123456789",
        tag: "@John",
        fromIndex: 4
      }
    ]
  },
  threadID
);

Sticker

api.sendMessage(
  {
    sticker: "369239263222822"
  },
  threadID
);

Location

api.sendMessage(
  {
    location: {
      latitude: 23.8103,
      longitude: 90.4125,
      current: true
    }
  },
  threadID
);

---

👥 Thread Management

const info = await api.getThreadInfo(threadID);
const threads = await api.getThreadList(20);
const history = await api.getThreadHistory(threadID, 50);

const groupID = await api.createGroup("New Group", ["user1", "user2"]);

await api.addUserToGroup(userID, threadID);
await api.removeUserFromGroup(userID, threadID);

await api.setTitle("New Group Name", threadID);
await api.changeThreadColor("#0084FF", threadID);
await api.changeThreadEmoji("🔥", threadID);
await api.changeNickname("Captain", threadID, userID);
await api.changeGroupImage(fs.createReadStream("./group.png"), threadID);

await api.changeAdminStatus(threadID, userID, true);

---

👤 User Operations

const user = await api.getUserInfo(userID);
const userV2 = await api.getUserInfoV2(userID);
const users = await api.getUserID("John Doe");
const uid = await api.getUID("https://facebook.com/username");
const friends = await api.getFriendsList();
const avatar = await api.getAvatarUser(userID);

await api.sendFriendRequest(userID);
await api.handleFriendRequest(userID, true);
await api.changeBlockedStatus(userID, true);
await api.unfriend(userID);

---

🖼️ Profile Management

await api.changeAvatar(fs.createReadStream("./avatar.jpg"));
await api.changeCover(fs.createReadStream("./cover.jpg"));
await api.changeBio("Powered by RAHAT-FCA");

---

😍 Reactions & Interactions

await api.setMessageReaction("❤️", messageID, threadID);
await api.setMessageReaction("", messageID);
await api.reactToPost(postID, "😂");

await api.sendMessage("Nice message!", threadID, null, messageID);

---

🔧 Message Actions

await api.editMessage("Updated text", messageID);
await api.unsendMessage(messageID);
await api.deleteMessage([messageID1, messageID2]);
await api.forwardAttachment(attachmentID, [userID]);

const attachments = await api.uploadAttachment([
  fs.createReadStream("./file.pdf")
]);

await api.markAsRead(threadID);
await api.markAsReadAll();
await api.sendTypingIndicator(threadID, true);

---

📡 Mass Broadcasting

Use broadcasting responsibly and avoid sending unwanted messages.

const result = await api.sendBroadcast(
  "📢 Important announcement!",
  [
    "thread_id_1",
    "thread_id_2",
    "thread_id_3"
  ],
  {
    parallel: 3,
    delay: 2000,
    onProgress: (sent, total) => {
      console.log(`📊 Progress: ${sent}/${total}`);
    }
  }
);

console.log(`✅ Sent: ${result.success}`);
console.log(`❌ Failed: ${result.failed}`);

---

🌐 HTTP Utilities

api.httpGet("https://api.example.com", { param: "value" }, (err, data) => {
  console.log(data);
});

api.httpPost("https://api.example.com", { key: "value" }, (err, data) => {
  console.log(data);
});

api.httpPostFormData("https://api.example.com", { file: fs.createReadStream("./file.jpg") }, (err, data) => {
  console.log(data);
});

---

🔑 Login Methods

AppState

const { login } = require("rahat-fca");
const appState = require("./account.json");

login({ appState }, options, callback);

Email & Password

login(
  {
    email: "your_email@example.com",
    password: "your_password"
  },
  options,
  callback
);

«Authentication may require additional verification.»

---

⚙️ Configuration

Option| Type| Default| Description
selfListen| boolean| false| Receive own messages
listenEvents| boolean| true| Receive thread events
listenTyping| boolean| false| Receive typing events
updatePresence| boolean| false| Receive online status
autoMarkDelivery| boolean| false| Auto mark delivered
autoMarkRead| boolean| false| Auto mark read
autoReconnect| boolean| true| Auto reconnect
online| boolean| false| Appear online
proxy| string| null| HTTP proxy
userAgent| string| null| Custom User-Agent
emitReady| boolean| false| Emit ready event

---

🏗️ Architecture

graph TD
    A["Your Bot / App"] --> B["RAHAT-FCA Engine"]
    B --> C["API Layer"]
    B --> D["MQTT Engine"]
    B --> E["Session Manager"]
    B --> F["E2EE Signal + Noise"]
    C --> G["Facebook Services"]
    D --> G
    E --> G
    F --> G

🧩 API Surface

api
│
├── messages
│   ├── send
│   ├── edit
│   ├── delete
│   ├── unsend
│   ├── react
│   └── uploadAttachment
│
├── threads
│   ├── createGroup
│   ├── getInfo
│   ├── getList
│   ├── addUsers
│   ├── removeUser
│   ├── setTitle
│   └── setNickname
│
├── users
│   ├── getID
│   ├── getInfo
│   ├── getInfoV2
│   └── getFriends
│
├── account
│   ├── changeAvatar
│   ├── changeCover
│   ├── changeBio
│   ├── handleFriendRequest
│   ├── changeBlockedStatus
│   └── logout
│
└── realtime
    ├── listen
    ├── stop
    └── middleware

---

🛡️ Best Practices

1. Always protect your AppState.
2. Enable automatic session backups.
3. Handle connection errors properly.
4. Use controlled broadcasting.
5. Keep session files private.
6. Never publish account credentials.
7. Keep RAHAT-FCA updated.

---

📋 Requirements

Item| Version
Node.js| 18+
npm| 8+
Git| Latest
Messenger account| Required

apt-get update
apt-get install -y python3 make g++

---

🤝 Contributing

git clone https://github.com/cc4144995-ui/RAHAT-FCA-.git
cd RAHAT-FCA-
git checkout -b feature/amazing
git add .
git commit -m "Add amazing feature"
git push origin feature/amazing

Then open a Pull Request.

---

🌟 Connect

root@rahat:~$ ./rahat-fca --connect
[ OK ] connecting to repository...
[ OK ] all connections established

📦 GitHub: https://github.com/cc4144995-ui/RAHAT-FCA-

---

🎨 Identity

root@rahat:~$ ./rahat-fca --version

  ⚡ RAHAT-FCA
  🛠️ Forked & maintained by RAHAT
  🟢 runtime  Node.js 18+
  🔒 e2ee     Signal Protocol
  📡 engine   MQTT + Noise WebSocket
  📜 license  MIT

Credits

- RAHAT — Fork and maintenance.
- Mueid Mursalin Rifat — SHADOWX-FCA upstream fork and development.
- DongDev — Original project.

Original project credits and MIT License are retained.

<div align="center">Not coded to impress, coded to express.

RAHAT-FCA

<a href="https://github.com/cc4144995-ui/RAHAT-FCA-"><img src="https://img.shields.io/badge/GITHUB-7000FF?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00D9FF,50:7000FF,100:0D001A&height=140&section=footer" width="100%"></div>
