export const PRIVACY_DATA_EN = {
  'thl-dance': {
    name: 'THLDance',
    updatedAt: 'October 18, 2026',
    contactEmail: 'support@thltv.com',
    badges: [
      'For iPhone, Apple TV & Apple Watch',
      'No ads or cross-app tracking',
      'Motion & Health data is not uploaded to our content service'
    ],
    intro:
      'This Privacy Policy explains how Wuhan Mingyan Information Technology Co., Ltd. processes motion, health, and network data when you use THLDance V1.0.0 free video-follow dance features. THLDance requires no product account registration and contains no advertising or cross-app tracking SDKs.',
    sections: [
      {
        title: 'Scope & Operator',
        paragraphs: [
          'This policy applies to the iPhone, Apple TV, and Apple Watch versions of THLDance as well as its companion content download service. The product is operated by Wuhan Mingyan Information Technology Co., Ltd.',
          'The macOS dance-authoring tool is strictly for authorized internal creators to publish dance tracks and provides no public collection or upload portals.'
        ]
      },
      {
        title: 'Motion & Health Data',
        paragraphs: [
          'Once a dance session starts, Apple Watch processes accelerometer and gyroscope sensor data locally to generate motion features and entertainment-only Perfect, Good, or Miss judgments. Raw motion frames are never uploaded to our cloud services.',
          'After you grant HealthKit permission, Apple Watch opens a temporary workout session to read active real-time heart rate and active energy burned for the current round. When the session ends, collection stops and the temporary builder is discarded without saving an HKWorkout record. Missing samples display as "--" rather than score-based estimates.'
        ],
        list: [
          { label: 'Purpose', detail: 'Motion matching, scoring, haptic feedback, displaying heart rate and calories, and end-of-round summaries.' },
          { label: 'Device-to-Device Transfer', detail: 'During a session, Apple Watch sends judgment results, wrist-preview motion cues, and session health metrics to your iPhone, which forwards them over LAN to Apple TV. Previews are not written to our D1/R2 cloud library.' },
          { label: 'Your Control', detail: 'You may revoke Health permissions at any time in Apple Health or iOS Settings. This version does not create HKWorkout records inside the Health app.' }
        ]
      },
      {
        title: 'Local Network Discovery & Communication',
        paragraphs: [
          'Your iPhone discovers Apple TV on the same Wi-Fi network via Bonjour and establishes a local network link upon selection. Exchanged payloads may include device display name, session ID, playback controls, motion summaries, and workout status.',
          'LAN communication does not pass through our cloud relay servers. Because V1.0 uses local system network channels without claiming end-to-end encryption, please use it only on trusted home or private Wi-Fi networks.'
        ]
      },
      {
        title: 'Catalog, Downloads & Local Storage',
        paragraphs: [
          'iPhone and Apple TV query dance.thltv.com for published song catalogs and short-lived download URLs. Cloudflare Workers, D1, and R2 store only song metadata, videos, and motion JSON—never your motion sensors or HealthKit data.',
          'Downloaded videos, motion JSON, wrist preferences, judgment tolerance, and cache state remain on-device. Clearing cache in iPhone settings affects only that iPhone; Apple TV has no standalone settings page and can be managed via tvOS system settings.'
        ]
      },
      {
        title: 'Free Access & Song Availability',
        paragraphs: [
          'All published video dance tracks in V1.0.0 are free to play with no subscription, in-app purchase, or restore purchase flow required, and no App Store receipt is requested.',
          'StoreKit purchase and receipt-validation code is reserved strictly for future updates. Should future releases introduce paid content or change data handling, we will update this policy accordingly.'
        ]
      },
      {
        title: 'Third-Party Infrastructure & Network Logs',
        paragraphs: [
          'THLDance relies on Apple HealthKit, WatchConnectivity, system networking, and Cloudflare Workers, D1, and R2 for content delivery. Basic operational logs (request time, IP address, status code) may be processed for security and anti-abuse and are never used for ads or sold.'
        ]
      },
      {
        title: 'Children, Retention & Policy Changes',
        paragraphs: [
          'THLDance is a family entertainment and fitness app not aimed at collecting personal data from children. Minors should use it under guardian supervision.',
          'If material changes occur to features or data handling, we will update the date and contents of this page and provide appropriate notice in the app or website.'
        ]
      }
    ]
  },
  'thl-markdown': {
    name: 'THLMoji (Tanghulu Notes)',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Built for macOS & iPadOS', '100% Local Offline Storage', 'Zero Cloud Servers or Trackers'],
    intro:
      'THLMoji is a local-first Markdown editor crafted for macOS and iPadOS. We operate no cloud servers and never collect, store, or upload your personal info, documents, notes, or usage logs. No third-party ad or analytics SDKs are included.',
    sections: [
      {
        title: 'Local-First & Zero Data Collection',
        paragraphs: [
          'All documents, outlines, mind boards, and exported assets live strictly on your device. We never collect or transmit your writing content or personal details.'
        ]
      },
      {
        title: 'File System Access Permissions',
        paragraphs: ['The app strictly follows least-privilege and user-triggered access:'],
        list: [
          { label: 'Read & Save Files', detail: 'Files and folders are accessed only when you explicitly open, save, paste images, or export to PDF/DOCX/HTML.' },
          { label: 'Zero Background Scanning', detail: 'The app never indexes or scans unauthorized folders in the background.' },
          { label: 'Full Data Ownership', detail: 'Every Markdown file, image, and cache item stays solely in your chosen local directory.' }
        ]
      },
      {
        title: 'Optional Network Scenarios',
        paragraphs: ['THLMoji works fully offline. Network requests occur only in specific optional cases:'],
        list: [
          { label: 'Diagram Rendering Assets', detail: 'Complex Mermaid diagrams may load lightweight rendering scripts locally or via trusted resources without transmitting user data.' },
          { label: 'Optional Image Hosts', detail: 'If you manually configure a third-party image uploader such as PicGo, images are uploaded strictly per your configuration.' }
        ]
      },
      {
        title: 'No Account & Clean Removal',
        paragraphs: [
          'No registration, email, or phone number is required. Removing local documents or uninstalling the app deletes all app-sandboxed data completely.'
        ]
      }
    ]
  },
  'thl-browser': {
    name: 'THLBrowser',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Built for Apple TV (tvOS)', 'Zero Browsing History Upload', 'Private Mode & App Lock'],
    intro:
      'As a fast, privacy-centric big-screen web browser, THLBrowser never collects, uploads, or shares your browsing history, typed URLs, search queries, or bookmarks.',
    sections: [
      {
        title: 'Personal Data & Local Sandbox Storage',
        paragraphs: [
          'All browsing history, bookmarks, domain settings, and custom local JS scripts are encrypted and stored solely inside your Apple TV’s private sandbox. We cannot access or back up this data to any cloud server.'
        ]
      },
      {
        title: 'System Permissions',
        paragraphs: ['To load webpages and save optional local downloads, the app requests:'],
        list: [
          { label: 'Network Access', detail: 'Required to connect to the internet, load webpages, and decode web video streams.' },
          { label: 'Local Storage Access', detail: 'Used only when you explicitly download files or upload local JS scripts over your LAN.' }
        ]
      },
      {
        title: 'Third-Party Websites & Scripts',
        paragraphs: [
          'Websites and third-party scripts you visit through THLBrowser may collect cookies or IP information under their own privacy policies.'
        ]
      },
      {
        title: 'One-Click Data Cleanup',
        paragraphs: [
          'You can clear history, caches, and cookies anytime in Settings. Uninstalling the app permanently erases all local browsing traces.'
        ]
      }
    ]
  },
  'thl-screen': {
    name: 'THLScreen',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Built for Apple TV', 'Direct LAN Casting', 'Zero Cloud Relay'],
    intro:
      'THLScreen is a pure wireless casting bridge. We never collect, capture, or log your streamed videos, audio tracks, photos, or playback activity.',
    sections: [
      {
        title: 'Media Stream Privacy',
        paragraphs: [
          'All video, audio, and photo streams pass strictly between your sender device and Apple TV without cloud recording or device tracking.'
        ]
      },
      {
        title: 'Direct LAN Transmission',
        paragraphs: [
          'Media and control commands flow directly over your local Wi-Fi router via DLNA and local HTTP endpoints—never routed through external relay servers.'
        ]
      },
      {
        title: 'Permissions',
        paragraphs: ['The app only requires essential local-network permissions:'],
        list: [
          { label: 'Local Network Access', detail: 'Used to advertise the receiver and accept DLNA/HTTP cast requests on the same Wi-Fi.' },
          { label: 'Network State', detail: 'Monitors Wi-Fi connectivity to keep casting streams stable.' }
        ]
      }
    ]
  },
  'thl-play': {
    name: 'THLPlay',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['AirPlay & DLNA Receiver', 'Zero Relay Architecture', 'Local Decoding Only'],
    intro:
      'THLPlay is a high-performance AirPlay and audio receiver. It performs all video rendering and audio decoding locally and never logs or uploads your mirrored content.',
    sections: [
      {
        title: 'Screen Mirroring & Audio Privacy',
        paragraphs: [
          'Mirrored frames and audio streams are rendered purely in memory and never recorded, stored, or transmitted outside your device.'
        ]
      },
      {
        title: 'Zero-Relay LAN Communication',
        paragraphs: [
          'Powered by AVSampleBufferDisplayLayer and NWListenerBridge, THLPlay establishes peer-to-peer LAN links directly between your iOS/macOS device and receiver with zero cloud relay servers.'
        ]
      },
      {
        title: 'Permissions',
        paragraphs: ['Necessary permissions for wireless discovery include:'],
        list: [
          { label: 'Local Network Access', detail: 'Advertises and listens for AirPlay/DLNA discovery on your local Wi-Fi.' },
          { label: 'Notifications', detail: 'Optional status alerts for incoming connections and buffering events.' }
        ]
      }
    ]
  },
  'thl-tv': {
    name: 'THLTV',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Built for Apple TV', 'Local Playlist Sandbox', 'Zero Cloud Sync'],
    intro:
      'THLTV is a pure IPTV player client. We never collect your playlist URLs, watch history, favorites, search keywords, or playback preferences.',
    sections: [
      {
        title: 'No Cloud Playlist Storage',
        paragraphs: [
          'We do not offer cloud playlist syncing or sharing—your playlists and channel preferences remain strictly yours.'
        ]
      },
      {
        title: 'Local Encrypted Sandbox',
        paragraphs: [
          'Any third-party M3U playlists or XMLTV EPG configurations you import reside solely inside your Apple TV’s local app sandbox and are wiped when uninstalled.'
        ]
      },
      {
        title: 'Network Permission',
        paragraphs: ['Required exclusively for user-configured streams:'],
        list: [
          { label: 'Network Access', detail: 'Connects directly to the third-party media stream URLs and EPG sources you configure.' }
        ]
      }
    ]
  },
  'thl-pdf': {
    name: 'THLPDF',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Apple TV & iOS', '100% On-Device PDF Rendering', 'Direct LAN SMB & Push'],
    intro:
      'THLPDF renders and displays PDF documents on TVs and mobile devices. We never read, analyze, cache remotely, or upload any text, charts, contracts, or private documents.',
    sections: [
      {
        title: 'Absolute Document Privacy',
        paragraphs: [
          'All PDF parsing and rendering executes completely offline on your device’s CPU and GPU.'
        ]
      },
      {
        title: 'LAN SMB & Wireless Push Privacy',
        paragraphs: [
          'SMB file connections communicate directly with your local network server. Phone-to-TV wireless pushes establish a temporary local HTTP handshake directly over Wi-Fi without touching internet servers.'
        ]
      },
      {
        title: 'Permissions',
        paragraphs: ['Permissions required for document loading:'],
        list: [
          { label: 'File / Media Read-Write', detail: 'Allows opening local PDF files and saving pushed documents with your consent.' },
          { label: 'Local Network Access', detail: 'Connects to LAN SMB shares and powers local wireless document transfers.' }
        ]
      }
    ]
  },
  'thl-watch': {
    name: 'THLCultivate',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Apple Watch & iPhone', 'HealthKit Local Only', '100% Offline LLM'],
    intro:
      'THLCultivate turns daily steps and exercise into a Xianxia cultivation journey on Apple Watch and iPhone, powered by local HealthKit conversion and an offline AI mentor.',
    sections: [
      {
        title: 'HealthKit Authorization & Scope',
        paragraphs: [
          'When enabled, the app requests read access to Apple HealthKit step counts and active energy burned strictly with your consent. You can revoke access anytime in Apple Health or iOS Settings.'
        ]
      },
      {
        title: 'Local-Only Calculation',
        paragraphs: [
          'Steps and calories are converted purely on-device into in-game Qi energy, alchemy progress, and realm breakthroughs.'
        ]
      },
      {
        title: 'Zero Upload & Zero Sharing',
        paragraphs: [
          'We never upload HealthKit metrics to our servers or share them with advertisers, brokers, or partners. Your health data remains inside Apple’s secure sandbox.'
        ]
      },
      {
        title: '100% Offline On-Device AI',
        paragraphs: [
          'Conversations with the ring spirit "Elder Mo" run 100% locally via quantized on-device LLM inference inside your iPhone sandbox—prompts and workouts are never sent to cloud AI APIs.'
        ]
      },
      {
        title: 'Notifications',
        paragraphs: [
          'Notification permissions are used solely to send wrist alerts when Qi is full, pills finish refining, or breakthroughs await.'
        ]
      }
    ]
  },
  'thl-send': {
    name: 'THLSend',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['HarmonyOS NEXT Native', 'LocalSend Protocol', 'Zero Cloud Servers'],
    intro:
      'THLSend is a native HarmonyOS NEXT peer-to-peer LAN transfer tool. We never collect, store, inspect, or relay any files, media, or clipboard text you send or receive.',
    sections: [
      {
        title: 'Zero-Cloud File Privacy',
        paragraphs: [
          'No cloud relay servers exist anywhere in the transfer path—every file stays exclusively within your local network.'
        ]
      },
      {
        title: 'P2P Local Mesh Transfers',
        paragraphs: [
          'Built on the open-source LocalSend protocol, devices perform direct LAN handshakes at full physical Wi-Fi bandwidth.'
        ]
      },
      {
        title: 'Permissions',
        paragraphs: ['Permissions used strictly for local transfers:'],
        list: [
          { label: 'Local Network Access', detail: 'Discovers compatible LocalSend clients on the same Wi-Fi subnet.' },
          { label: 'Read Files & Media', detail: 'Selects photos, videos, or files you choose to send.' },
          { label: 'Write Files', detail: 'Saves received files directly to your chosen download directory.' }
        ]
      }
    ]
  },
  'thl-dytv': {
    name: 'THLDYTV',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Apple TV & Android TV', 'Local Sandbox Cache', 'No Relay Servers'],
    intro:
      'THLDYTV is a third-party streaming client. We never collect, upload, or share your watch history, search history, or personal preferences.',
    sections: [
      {
        title: 'Personal & Content Privacy',
        paragraphs: [
          'All feed preferences and local video caches remain strictly inside your TV device’s sandbox.'
        ]
      },
      {
        title: 'QR Code Login',
        paragraphs: [
          'When signing in via QR code, the app communicates directly with the source platform’s official authentication endpoints without intermediary servers.'
        ]
      },
      {
        title: 'Permissions',
        paragraphs: ['Required exclusively for video playback:'],
        list: [
          { label: 'Network Access', detail: 'Loads video streams and processes authentication directly.' }
        ]
      }
    ]
  },
  'thl-remote': {
    name: 'THLRemote (Smart Remote)',
    updatedAt: 'May 21, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['iOS, Watch & macOS', 'Local LAN Encryption', 'On-Device MLX AI'],
    intro:
      'THLRemote is a dual-mode wireless remote and edge-AI hub. All device pairing, touch input, desktop telemetry, and MLX/Vision OCR inference run strictly over your local network with zero ads or cloud tracking.',
    sections: [
      {
        title: 'Local Network Encryption',
        paragraphs: [
          'Native Apple TV connections use SRP-6a, X25519, and ChaCha20-Poly1305 encryption; desktop host links use ECDSA P-256 TLS with SHA-256 fingerprint verification. High-risk desktop power actions require explicit authorization on the desktop host.'
        ]
      },
      {
        title: 'On-Device AI & OCR Privacy',
        paragraphs: [
          'MLX-Swift models and Apple Vision OCR process screen text and translations completely offline on your iPhone unless you explicitly configure your own LAN Ollama or external API endpoint.'
        ]
      }
    ]
  },
  'thl-shot': {
    name: 'THLShot',
    updatedAt: 'November 3, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Built for macOS', '100% On-Device Processing & Offline OCR', 'No Ads · No Trackers · Zero Cloud Upload'],
    intro:
      'THLShot is a local-first macOS screenshot and annotation tool. We respect everything on your screen and never upload screenshots, OCR text, or translations for ads, analytics, or AI training.',
    sections: [
      {
        title: 'Screen Recording Permission',
        paragraphs: [
          'The app reads screen contents only when you actively trigger a capture via global shortcut, menu bar, or UI control. No silent background recording ever occurs.',
          'You can inspect or revoke Screen Recording permission anytime in System Settings → Privacy & Security → Screen Recording.'
        ],
        list: [
          { label: 'On-Demand Capture', detail: 'Captures pixels strictly when initiated by you.' },
          { label: 'Full Revocability', detail: 'Revoking Screen Recording in macOS immediately blocks screen capture.' }
        ]
      },
      {
        title: 'Screenshots, Offline OCR & System Translation',
        paragraphs: [
          'Captured images are processed solely in your Mac’s memory.',
          'OCR runs locally on Apple Silicon / Mac via Apple Vision (supporting Simplified Chinese, Traditional Chinese, and English). On supported macOS versions, translation uses Apple Translation with on-device language packs—nothing is sent to THL servers.'
        ],
        list: [
          { label: 'On-Device Inference', detail: 'Runs offline via Apple Vision with zero API keys required.' },
          { label: 'Zero Upload', detail: 'Your captures, text, and translations stay 100% on your Mac.' }
        ]
      },
      {
        title: 'Local File Saving & System Clipboard',
        paragraphs: [
          'PNG or JPEG files are written to disk only when you click Save. Copying writes image data to the macOS clipboard; canceling a capture leaves your existing clipboard untouched.'
        ]
      },
      {
        title: 'Local Preferences',
        paragraphs: [
          'Shortcuts, default save paths, cursor toggles, launch-at-login, and pinned-window states are stored locally in your Mac sandbox. There is no user account system.'
        ]
      },
      {
        title: 'System Share Sheet',
        paragraphs: [
          'Clicking Share opens the native macOS Share Sheet. Any third-party share target you choose is governed by that provider’s privacy policy.'
        ]
      },
      {
        title: 'Optional Local Usage Metrics',
        paragraphs: [
          'Optional anonymous feature usage telemetry is off by default. Even when enabled in Preferences → Data & Privacy, events are stored strictly locally without network transmission and never contain screenshots, file paths, window titles, OCR text, or account identifiers. Turning the switch off deletes all locally stored events.'
        ]
      },
      {
        title: 'Updates & Contact',
        paragraphs: [
          'If our data handling practices change materially, we will update this page and release notes. Questions or feedback: support@thltv.com.'
        ]
      }
    ]
  },
  'thl-ntfs': {
    name: 'THLNTFS',
    updatedAt: 'December 13, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['For macOS 15.4+', 'Sandboxed FSKit Architecture', 'No Ads · No Account · Zero Network Telemetry'],
    intro:
      'THLNTFS is a local NTFS read/write and disk utility running strictly inside the macOS App Sandbox. It requires no account, includes no ads or tracking SDKs, and never uploads disk data or personal info.',
    sections: [
      {
        title: 'Local Disk Detection & FSKit Extension',
        paragraphs: [
          'THLNTFS mounts and writes external NTFS drives via an Apple native FSKit extension (THLNTFSFileSystem.appex) inside user space.',
          'Device names, capacities, MBR/GPT partition layouts, and live I/O statistics read via Apple IOKit and DiskArbitration are used solely for local UI display and never sent over the network.'
        ]
      },
      {
        title: 'User-Authorized Directory Access (NSOpenPanel)',
        paragraphs: [
          'Only when you explicitly rename an NTFS volume or toggle `.metadata_never_index` (Spotlight indexing control) does the app present a standard macOS NSOpenPanel for folder consent.',
          'Resulting Security-Scoped Bookmarks, UI language, and notification preferences stay locally in UserDefaults and can be removed anytime.'
        ],
        list: [
          { label: 'Disk Utility Integration', detail: 'Erasing and First Aid repair delegate to Apple Disk Utility—no root escalation or kernel extensions (KEXT) are requested.' },
          { label: 'Privacy Manifest Compliance', detail: 'Both the main app and FSKit extension ship PrivacyInfo.xcprivacy declaring local-only UserDefaults (CA92.1) and disk-space APIs (85F4.1 / E174.1).' }
        ]
      },
      {
        title: 'Contact Us',
        paragraphs: [
          'Questions regarding this policy, Mac App Store compliance, or app behavior can be sent to support@thltv.com or submitted on github.com/never88gone/thlntfs.'
        ]
      }
    ]
  },
  'thl-webplayer': {
    name: 'THL Reel (THL Web Player)',
    updatedAt: 'December 30, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Local-First · No Backend Server', 'Zero Ad Trackers', 'Credentials & History Stay On-Device'],
    intro:
      'THL Reel (THL Web Player / Ghosten Player) is a cross-platform private cinema player. It requires no company account, hosts or distributes zero media content, and includes no third-party ad tracking SDKs.',
    sections: [
      {
        title: 'Local Credentials & Direct Connections',
        paragraphs: [
          'Connection settings for SMB, WebDAV, Emby, Jellyfin, Aliyun Drive, Quark Drive, and OpenList are stored exclusively in local device storage (such as Apple Keychain) and are never uploaded to our servers.',
          'Media browsing, metadata scraping (TMDB, Douban, NFO, or custom .js scrapers), and streaming requests go straight from your device to the servers you configure.'
        ]
      },
      {
        title: 'Permissions & Local Storage',
        list: [
          { label: 'Local Network', detail: 'Used for Bonjour discovery, LAN SMB/WebDAV port probing, DLNA casting, and the same-Wi-Fi QR credential setup helper.' },
          { label: 'Local Folders & USB', detail: 'Reads only directories you explicitly select for media indexing and playback, without scanning unrelated files.' },
          { label: 'Privacy Space & History', detail: 'Playback history, resume points, danmaku settings, and the privacy space lock stay on-device.' }
        ]
      },
      {
        title: 'Contact Us',
        paragraphs: [
          'Questions about this policy can be emailed to support@thltv.com or submitted at github.com/GhostenEditor/Ghosten-Player.'
        ]
      }
    ]
  },
  'thl-player': {
    name: 'THLPlayer Media Engine',
    updatedAt: 'December 30, 2026',
    contactEmail: 'support@thltv.com',
    badges: ['Embedded Client-Side SDK', 'No Built-In Telemetry', 'Zero Ads or Tracking'],
    intro:
      'THLPlayer is a client-side media playback SDK for iOS, tvOS, macOS, Android, and Flutter developers. It contains no account system, ad SDK, or telemetry reporting channel; demuxing, decoding, subtitle rendering, and buffering run locally inside the host application.',
    sections: [
      {
        title: 'Data Processing Boundary',
        paragraphs: [
          'THLPlayer processes only the media URLs, local file paths, external subtitles, and secondary audio URLs supplied by the host app. It never transmits URLs, device identifiers, or viewing history to THL Studio or Wuhan Mingyan Information Technology Co., Ltd.',
          'When playing network streams, requests connect directly from the host device to the target stream origin. Any analytics or login features added by a host app remain governed by that host app’s own privacy policy.'
        ]
      },
      {
        title: 'Hardware & Temporary Resources',
        list: [
          { label: 'Hardware Acceleration', detail: 'Invokes VideoToolbox, Metal, AudioQueue/AudioUnit, MediaCodec, or Direct3D 11 locally for decoding and rendering.' },
          { label: 'Embedded Fonts & Thumbnails', detail: 'MKV embedded fonts and seek thumbnails are extracted only inside local memory or the host sandbox when requested.' }
        ]
      },
      {
        title: 'Contact Us',
        paragraphs: [
          'For SDK compliance, open-source notices, or commercial support inquiries, contact support@thltv.com.'
        ]
      }
    ]
  },
  ...(import.meta.env.VITE_APP_PLATFORM === 'aliyun' ? {} : {
    'thl-haw': {
      name: 'THLRedLook',
      updatedAt: 'December 30, 2026',
      contactEmail: 'support@thltv.com',
      badges: ['Local-First Cross-Platform Player', 'No Account · Zero Ad Trackers', 'Watchlists & History Stay On-Device'],
      intro:
        'THLRedLook is a local-first media player provided strictly for programming study and cross-platform client architecture research. It requires no account, hosts or distributes zero media files, and includes no third-party ad tracking SDKs.',
      sections: [
        {
          title: 'On-Device Requests & Parsing',
          paragraphs: [
            'Network requests, rule parsing, and hardware video decoding run directly on your device without any relay server operated by us.',
            'The public source repository does not host JS source files. Any custom source script you configure makes requests directly according to that script.'
          ]
        },
        {
          title: 'Local Storage & Optional Sync',
          paragraphs: [
            'Watchlists, playback history, resume positions, offline downloads, and privacy lock settings are stored on-device by default.',
            'On the portable Windows edition, data is saved inside the adjacent THLData/ folder without writing to the Windows Registry or %APPDATA% / %LOCALAPPDATA%.'
          ],
          list: [
            { label: 'iCloud Progress Sync', detail: 'On iOS, iPadOS, and Apple tvOS, watch progress can sync across your own Apple devices via iCloud without touching third-party servers.' },
            { label: 'Privacy Lock & Vault', detail: 'Pattern lock settings and the isolated private library remain solely on the current device.' }
          ]
        },
        {
          title: 'Contact Us',
          paragraphs: [
            'Questions about this policy or app behavior can be sent to support@thltv.com or submitted via github.com/never88gone/THLRedGuo.'
          ]
        }
      ]
    }
  })
}
