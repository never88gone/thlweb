<template>
  <div class="privacy-page">
    <div class="bg-glow"></div>
    
    <div class="privacy-container">
      <router-link :to="`/app/${appid}`" class="back-link reveal active">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        {{ pick('返回应用详情', 'Back to App Details') }}
      </router-link>

      <article v-if="appPrivacy" class="privacy-content glass-card reveal active">
        <div class="privacy-header">
          <div class="shield-icon">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 class="display-text gradient-text">{{ isEn ? `${appPrivacy.name} Privacy Policy` : `${appPrivacy.name} 隐私政策` }}</h1>
          <p class="privacy-kicker">PRIVACY POLICY</p>
          <p class="update-time">{{ pick('更新日期：', 'Last Updated: ') }}{{ appPrivacy.updatedAt || pick('2026年5月21日', 'May 21, 2026') }}</p>
          <div v-if="appPrivacy.badges" class="privacy-badges" :aria-label="pick('隐私政策摘要', 'Privacy Summary')">
            <span v-for="badge in appPrivacy.badges" :key="badge">{{ badge }}</span>
          </div>
        </div>

        <div class="privacy-body">
          <p class="lead-text">
            {{ appPrivacy.intro || pick(
              `“糖葫芦”系列产品（以下简称“我们”）深知个人信息对您的重要性，并致力于保护您的个人隐私。本隐私政策旨在向您说明在您使用 ${appPrivacy.name} 的过程中，我们如何处理您的数据、申请的系统权限以及我们对您隐私的承诺。请您在使用本应用前仔细阅读本政策。`,
              `THL Studio ("we") respects your privacy and is committed to safeguarding your personal data. This Privacy Policy explains how ${appPrivacy.name} handles data, system permissions, and our privacy commitments.`
            ) }}
          </p>

          <section v-for="(section, index) in appPrivacy.sections" :key="index" class="privacy-section">
            <h3 class="section-title">
              <span class="section-num">{{ index + 1 }}</span>
              {{ section.title }}
            </h3>
            <div class="section-content">
              <p v-for="(para, pIdx) in section.paragraphs" :key="pIdx" class="paragraph">{{ para }}</p>
              <ul v-if="section.list && section.list.length > 0" class="section-list">
                <li v-for="(item, iIdx) in section.list" :key="iIdx">
                  <strong>{{ item.label }}</strong>{{ pick('：', ': ') }}{{ item.detail }}
                </li>
              </ul>
            </div>
          </section>

          <div class="privacy-footer-contact">
            <h3>{{ pick('联系我们', 'Contact Us') }}</h3>
            <p>{{ pick('如果您对本隐私政策或个人信息保护有任何疑问、意见或建议，请通过以下官方邮箱与我们联系：', 'If you have any questions or feedback regarding this Privacy Policy, please reach us at:') }}</p>
            <p class="contact-email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a :href="`mailto:${appPrivacy.contactEmail || 'hsb@myit2017.cn'}`">{{ appPrivacy.contactEmail || 'hsb@myit2017.cn' }}</a>
            </p>
          </div>
        </div>
      </article>

      <div v-else class="error-panel glass-card reveal active">
        <h3>{{ pick('未找到对应的应用', 'Application Not Found') }}</h3>
        <p>{{ pick(`请求的隐私政策应用标识 (${appid}) 不存在或已下线。`, `Privacy policy for (${appid}) was not found.`) }}</p>
        <router-link to="/" class="btn-primary mt-4">{{ pick('返回主页', 'Back to Home') }}</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../i18n'
import { PRIVACY_DATA_EN } from '../i18n/privacyEn'

const { isEn, pick } = useI18n()

const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun'

const props = defineProps({
  appid: {
    type: String,
    required: true
  }
})

// 各个产品的隐私条款数据
const PRIVACY_DATA = {
  'thl-dance': {
    name: '糖葫芦Dance',
    updatedAt: '2026年10月18日',
    contactEmail: 'support@thltv.com',
    badges: ['适用于 iPhone、Apple TV 与 Apple Watch', '不含广告或跨 App 跟踪', '运动与健康数据不上传到我们的内容服务'],
    intro: '本政策说明武汉铭研信息技术有限公司在您使用 糖葫芦Dance V1.0.0 原视频免费跟跳功能时如何处理动作、运动与网络数据。糖葫芦Dance 不要求注册产品账号，也不集成广告或跨 App 跟踪 SDK。',
    sections: [
      {
        title: '适用范围与运营主体',
        paragraphs: [
          '本政策适用于 糖葫芦Dance 的 iPhone、Apple TV 与 Apple Watch 版本，以及与其配套的内容下载服务。产品运营主体为武汉铭研信息技术有限公司。',
          'macOS 舞蹈内容制作工具仅供内部授权人员制作和发布舞曲，不向普通用户收集或开放上传入口。'
        ]
      },
      {
        title: '动作与健康数据',
        paragraphs: [
          '在您开始舞蹈后，Apple Watch 会处理加速度计、陀螺仪等运动传感器数据，并在手表本地生成动作特征和 Perfect、Good、Miss 娱乐性判定，不代表专业动作评估。原始运动帧不会上传到我们的云端服务。',
          '在您授权 HealthKit 后，Watch 会使用临时运动会话，读取本局有效的实时心率与活动热量。会话结束时停止采集并丢弃临时 builder，不保存 HKWorkout 健身记录。没有有效样本时显示 --，不以得分估算补齐；若权限或系统状态导致会话无法就绪，本局可能保持等待并提示重试。'
        ],
        list: [
          { label: '用途', detail: '动作比对、得分、触觉反馈、心率与卡路里展示，以及单局结算。' },
          { label: '设备间传递', detail: '单局期间，Apple Watch 将判定结果、用于手腕动作示意的预览特征和本局健康指标发送给 iPhone，再由 iPhone 在局域网转发到 Apple TV。预览不参与评分，也不等同于完整人体动捕；这些数据不会写入我们的 D1/R2 云端内容库。' },
          { label: '控制权', detail: '您可在 Apple 健康或系统设置中撤销健康权限。本版本不生成可在健康 App 中查看或删除的 HKWorkout 健身记录。' }
        ]
      },
      {
        title: '局域网发现与设备通信',
        paragraphs: [
          'iPhone 使用 Bonjour 在同一 Wi-Fi 中发现 Apple TV，并在用户选择后建立局域网连接。通信内容可能包括设备显示名称、会话标识、播放控制、动作摘要、判定结果和运动状态。',
          '局域网通信不经过我们的云端中转服务器。由于 1.0 使用本地系统网络通道而不宣称端到端加密，请只在您信任的家庭或私人 Wi-Fi 环境中使用。'
        ]
      },
      {
        title: '舞曲目录、下载与本地存储',
        paragraphs: [
          'iPhone 与 Apple TV 会访问 dance.thltv.com 获取已发布舞曲目录及短期下载地址。Cloudflare Workers、D1 与 R2 仅用于保存舞曲元数据、视频和动作 JSON，不保存您的运动传感器或 HealthKit 数据。',
          '已下载的视频、动作 JSON、手别偏好、判定宽容度和缓存状态保存在设备本地。iPhone 应用设置中的清理缓存功能仅作用于该 iPhone；Apple TV 端没有独立设置页，其他设备的数据请通过该设备的系统应用管理功能处理。'
        ]
      },
      {
        title: '免费版本与课程访问',
        paragraphs: [
          'V1.0.0 已发布的原视频舞曲免费开放，无需订阅，不开放购买或恢复购买入口。本版本的舞曲目录与下载流程不要求提供 App Store 购买收据，不以购买状态限制免费舞曲访问。',
          'StoreKit 购买与收据验证代码仅作后续版本储备，不属于当前免费跟跳流程。若后续版本启用收费或改变数据处理方式，我们会另行说明并更新本政策。'
        ]
      },
      {
        title: '第三方基础服务与网络日志',
        paragraphs: [
          '糖葫芦Dance 使用 Apple 的 HealthKit、WatchConnectivity 和系统网络能力，并使用 Cloudflare Workers、D1 与 R2 分发产品内容。上述服务可能依据其自身政策处理履约所必需的设备或基础网络信息。',
          '网络服务提供商可能为安全、故障排查和防滥用处理请求时间、IP 地址、状态码等基础日志。我们不把这些日志用于广告投放、跨 App 跟踪或出售个人信息。'
        ]
      },
      {
        title: '儿童、数据保留与政策变更',
        paragraphs: [
          '糖葫芦Dance 是家庭娱乐与运动产品，不以收集儿童个人信息为目的。未成年人应在监护人同意和陪同下使用，并由监护人管理健康权限与使用。',
          '您可通过 iPhone 应用设置清理该手机的课程缓存，通过系统设置管理健康权限，通过设备的系统应用管理功能处理其他本地数据。若功能或数据处理方式发生实质变化，我们会更新本页面的日期和内容；重大变化将在应用或官网提供合理提示。'
        ]
      }
    ]
  },
  'thl-markdown': {
    name: '糖葫芦墨记',
    sections: [
      {
        title: '纯本地驱动与零数据收集',
        paragraphs: [
          '糖葫芦墨记是一款专为 macOS 设计的本地离线 Markdown 编辑器。我们郑重声明：本应用没有任何云端服务器，绝对不会收集、存储、处理或上传您的任何个人信息、文档正文内容、笔记数据或应用使用记录。',
          '本应用完全不包含任何第三方广告 SDK、用户画像追踪器（Trackers）或行为分析工具（Analytics）。'
        ]
      },
      {
        title: '数据与文件系统访问权限',
        paragraphs: [
          '本应用遵循“最少权限”与“主动触发”原则：'
        ],
        list: [
          { label: '文件读取与保存', detail: '仅在您主动使用“打开文件”、“保存文档”、“导出为 PDF/HTML”或“粘贴图片”等功能时，才会访问您明确指定的本地文件或目录。' },
          { label: '零后台扫描', detail: '应用绝不会在后台索引、扫描或读取您硬盘上未经授权的任何文件或文件夹。' },
          { label: '数据完全归您所有', detail: '您创建的所有 Markdown 文档、缓存文件及关联图片均仅保存在您本地指定的磁盘目录中。' }
        ]
      },
      {
        title: '网络请求场景说明',
        paragraphs: [
          '糖葫芦墨记在绝大多数场景下完全无需网络即可离线运行。仅在以下特定功能开启时可能产生必要的网络请求：'
        ],
        list: [
          { label: '外部图表渲染依赖', detail: '当文档包含复杂 Mermaid 图表时，内置预览引擎可能从公共安全 CDN 节点轻量加载基础渲染脚本，此过程不发送任何用户隐私数据。' },
          { label: '可选第三方图床服务', detail: '如果您主动在设置中开启并配置了 PicGo 等第三方图床，应用将根据您的个人配置将图片上传至您指定的图床服务器，全过程由您完全掌控。' }
        ]
      },
      {
        title: '无需注册与数据清除保障',
        paragraphs: [
          '本应用提供开箱即用的完整体验，无需注册任何账户，无需绑定邮箱或手机号。',
          '当您删除本地文档或卸载本应用时，存储于设备本地私有目录中的一切相关数据将被操作系统彻底清除，无任何残留。'
        ]
      }
    ]
  },
  'thl-browser': {
    name: '糖葫芦浏览器',
    sections: [
      {
        title: '个人信息收集与存储',
        paragraphs: [
          '作为一款极速、私密的电视大屏网络浏览器，糖葫芦浏览器绝对不会收集、上传或与第三方共享您的网页浏览历史记录、输入过的网址、搜索关键词、收藏夹（书签）等任何网络足迹信息。',
          '为保护您的个人隐私，您的所有个人浏览数据均仅以加密形式保存在您当前设备本地的私有存储空间中。这些数据完全归您所有，我们无法访问，也不会将其备份至任何云端服务器。'
        ]
      },
      {
        title: '系统权限的申请与使用',
        paragraphs: [
          '为了能够实现网页访问及基本的文件下载功能，我们可能会在您使用过程中申请以下关键权限：'
        ],
        list: [
          { label: '网络访问权限', detail: '用于连接互联网、加载网页内容以及解码播放网页视频流。' },
          { label: '读写外部存储权限', detail: '仅当您主动触发网页内的文件下载功能时，用于将文件保存至本地设备存储中。' }
        ]
      },
      {
        title: '第三方网页与组件说明',
        paragraphs: [
          '当您通过糖葫芦浏览器访问第三方网站或使用其内部的脚本组件时，这些网站或组件可能会收集您的 IP 地址、Cookie 或其他数据。此类收集行为由第三方直接实施并受其自身的隐私政策约束，我们建议您在访问相关网页时审慎阅读其条款。'
        ]
      },
      {
        title: '数据清除保障',
        paragraphs: [
          '您随时可以在应用设置中一键清除所有的历史记录、缓存文件和 Cookie。同时，当您卸载本应用时，存储于设备本地私有目录中的一切浏览轨迹和数据将被操作系统完全清除，绝无残留。'
        ]
      }
    ]
  },
  'thl-screen': {
    name: '糖葫芦投屏',
    sections: [
      {
        title: '投屏数据与媒体流隐私',
        paragraphs: [
          '糖葫芦投屏是纯粹的无线投屏桥接工具。我们绝对不会收集、捕获或记录您在使用过程中所传输的视频流、音频流、图片、媒体播放轨迹或任何其他投屏内容。',
          '我们亦不会对您的终端设备进行任何跨网络追踪，绝不收集设备识别码。'
        ]
      },
      {
        title: '局域网直连传输机制',
        paragraphs: [
          '本应用采用基于局域网（LAN）的 DLNA 协议或原生 HTTP 服务进行推流与投屏通信。所有的影音数据与控制指令仅在您的本地 Wi-Fi 路由器/本地局域网内直接分发与流转，完全属于点对点传输。数据不经过、且绝不上传到任何外部的云端中转服务器，从源头杜绝了数据泄露的风险。'
        ]
      },
      {
        title: '权限获取及用途',
        paragraphs: [
          '为确保能够正常检索和联通同网段设备，应用需要获取以下权限：'
        ],
        list: [
          { label: '本地网络/局域网访问权限', detail: '用于扫描、发现和建立与同一 Wi-Fi 网络下发送端设备（如手机）的无线连接通道。' },
          { label: '网络状态读取权限', detail: '用于检测当前 Wi-Fi 的连接状态，保障投屏链路的稳定运行。' }
        ]
      }
    ]
  },
  'thl-play': {
    name: '糖葫芦享屏',
    sections: [
      {
        title: '投音与镜像隐私保护',
        paragraphs: [
          '糖葫芦享屏是一款针对 Apple 生态设计的 AirPlay 与音频接收解决方案。本应用仅在本地执行音频解码和视频流渲染，绝不记录、抓取、存储或上传您的投屏画面、音轨内容以及任何相关的控制记录。'
        ]
      },
      {
        title: '零中转局域网通信',
        paragraphs: [
          '基于 AVSampleBufferDisplayLayer 硬件加速和 NWListenerBridge 技术，享屏直接在您的本地 iOS/macOS 物理设备与接收端设备之间建立点对点通信。投音与投屏的所有数据都在极安全的本地局域网内闭环传输，我们不设置任何云端中转服务器，更无法截取您的任何隐私多媒体数据。'
        ]
      },
      {
        title: '权限使用声明',
        paragraphs: [
          '为保证无线连接协议畅通，我们会向您申请以下必要权限：'
        ],
        list: [
          { label: '本地网络/局域网权限', detail: '用于广播和侦听 AirPlay 协议请求，允许手机或 iPad 快速发现该接收端。' },
          { label: '系统通知权限', detail: '用于在建立连接、断开连接或接收缓冲时，向您发送状态提示通知。' }
        ]
      }
    ]
  },
  'thl-tv': {
    name: '糖葫芦TV',
    sections: [
      {
        title: '播单与历史无云化',
        paragraphs: [
          '作为一款高画质 IPTV 播放软件，糖葫芦TV不会收集您的频道源订阅地址、播放历史、收藏列表、搜索关键字以及任何播放偏好数据。',
          '我们坚信您的娱乐隐私应完全属于您自己。因此，我们不提供任何云端同步或云端播单共享功能。'
        ]
      },
      {
        title: '本地化加密存储',
        paragraphs: [
          '您手动导入或通过扫码添加的第三方 M3U 直播播单地址、EPG 电子节目指南配置信息等，均仅以明文或加密形式存储在您电视或机顶盒设备的本地安全沙盒（本地数据库）中。我们无法访问此类信息，这些信息也会随着应用的卸载而被彻底擦除。'
        ]
      },
      {
        title: '网络访问与请求权限',
        paragraphs: [
          '本应用需要且仅需要以下权限：'
        ],
        list: [
          { label: '互联网/网络访问权限', detail: '用于向您自行配置的第三方流媒体服务器发送请求，加载并播放对应的 IPTV 视频流。' }
        ]
      }
    ]
  },
  'thl-pdf': {
    name: '糖葫芦PDF',
    sections: [
      {
        title: '文稿内容的绝对隐私',
        paragraphs: [
          '糖葫芦PDF用于在电视大屏和各类设备上阅读、展示 PDF 电子文档。我们绝对不会读取、分析、缓存或上传您的任何 PDF 内部文本、图表、合同协议以及其他敏感文档内容。所有的 PDF 渲染与解析引擎完全在您当前设备的 CPU 和 GPU 本地离线执行，安全可靠。'
        ]
      },
      {
        title: '局域网读取与无线直推隐私',
        paragraphs: [
          '当您使用 SMB 局域网协议读取企业或家庭网络文稿时，应用仅与您的局域网服务器直连，数据完全隔离。',
          '在您使用手机扫码“隔空直投”PDF 文件时，本应用仅在两端设备的本地局域网内临时建立局域网 HTTP 握手直连，文件流由手机直接写入接收端设备内存，不经过任何互联网服务器。'
        ]
      },
      {
        title: '权限说明',
        paragraphs: [
          '为实现文档跨设备读取与展示，我们需要以下权限：'
        ],
        list: [
          { label: '外部存储/媒体库读写权限', detail: '用于在您的允许下读取本地的 PDF 文稿，或将接收的 PDF 文件保存到设备中。' },
          { label: '局域网访问权限', detail: '用于建立本地 SMB 共享服务器连接，以及启用局域网临时无线投递服务。' }
        ]
      }
    ]
  },
  'thl-watch': {
    name: '糖葫芦修仙',
    sections: [
      {
        title: 'HealthKit 健康数据的授权与限制',
        paragraphs: [
          '糖葫芦修仙是一款将行走步数与玄幻修仙融合的 Apple Watch 运动激励应用。在首次启动或相关游戏功能被激活时，应用会请求访问 Apple HealthKit（健康数据）中的“运动步数”和“活跃能量（卡路里）”。',
          '我们仅在您主动授权的前提下读取这些健康指标。您可以随时在 Apple Watch 或 iPhone 系统的“设置-健康-数据访问与设备”中撤销此项授权。'
        ]
      },
      {
        title: '健康数据的用途与本地运算',
        paragraphs: [
          '我们读取的步数与卡路里仅用于在游戏逻辑中折算为您角色的“功力”、“真气”，以及决定炼丹、突破时火候等本地趣味玩法。所有的折算算法和数值累加完全在 Watch 端本地离线完成。'
        ]
      },
      {
        title: '零上传与零共享承诺',
        paragraphs: [
          '我们对您的健康隐私提供最严格的承诺：我们绝对不会将获取的任何 HealthKit 健康步数及活跃能量数据上传到我们或任何第三方的云端服务器，也绝对不会将这些数据提供或分享给任何广告商、市场调研机构或合作伙伴。您的身体健康数据将始终完整保留在 Apple 系统底层沙盒中。'
        ]
      },
      {
        title: '纯本地端侧 AI 与离线单机保障',
        paragraphs: [
          '糖葫芦修仙内置的“墨老”戒灵对话功能依托设备本地的轻量化量化推理内核。整个自然语言对话生成与心法推演 100% 在用户的 iPhone 本地沙盒环境完成。',
          '我们绝对不会将您的任何对话内容、提示词或健康修行数据上传至任何云端服务器或第三方大模型接口，完全离线单机运行，全方位捍卫您的个人隐私安全。'
        ]
      },
      {
        title: '系统通知权限',
        paragraphs: [
          '我们会申请获取系统通知权限，仅用于在您的步数达标、真气盈满、丹药出炉或境界面临突破时，向您的手腕发送震动和本地通知提醒。'
        ]
      }
    ]
  },
  'thl-send': {
    name: '糖葫芦投送',
    sections: [
      {
        title: '零云端文件隐私承诺',
        paragraphs: [
          '糖葫芦投送是专为 HarmonyOS NEXT 深度开发的局域网点对点传输利器。我们绝对不会收集、保留、查看或中转您发送与接收的任何文件（包括照片、视频、应用包、压缩档）或剪贴板文本内容。',
          '我们坚守不干涉原则，数据传输路径上不设置任何云服务器。'
        ]
      },
      {
        title: 'P2P 局域网自组网机制',
        paragraphs: [
          '基于 LocalSend 开源通信标准，糖葫芦投送通过局域网内的 P2P 点对点握手直接进行数据分发。所有文件的传输速度受限于您的本地 Wi-Fi 物理带宽上限，过程完全保密，杜绝因外部网络截听带来的任何信息泄漏风险。'
        ]
      },
      {
        title: '系统权限申请规范',
        paragraphs: [
          '为保证局域网无感快速传输的运行，我们会申请以下必要权限：'
        ],
        list: [
          { label: '本地网络/局域网访问权限', detail: '用于在同一 Wi-Fi 网络中扫描同段设备，并发现可互传的 LocalSend 终端。' },
          { label: '文件与媒体读取权限', detail: '用于从鸿蒙系统原生文件管理器或图库中选择您需要发送的文件。' },
          { label: '文件写入权限', detail: '用于将接收到的对端文件、照片、视频无损写入您设备指定的下载目录中。' }
        ]
      }
    ]
  },
  'thl-dytv': {
    name: '糖葫芦视界',
    sections: [
      {
        title: '个人信息与内容隐私',
        paragraphs: [
          '糖葫芦视界作为第三方流媒体客户端，我们绝不收集、上传或与任何人共享您的观看历史、搜索记录及个人偏好等隐私数据。',
          '所有的算法推荐数据获取与本地缓存记录均保存在您的 Apple TV 设备沙盒内，我们无法访问。'
        ]
      },
      {
        title: '扫码登录数据说明',
        paragraphs: [
          '当您使用手机扫码登录时，应用仅与源平台官方服务器直接交互获取授权令牌（Token），我们不设立任何中间服务器进行数据拦截或存储。您的账号安全完全受到官方认证体系的保护。'
        ]
      },
      {
        title: '系统权限申请与用途',
        paragraphs: [
          '为了保障核心视频流的加载与播放体验，我们需要您授权以下基础权限：'
        ],
        list: [
          { label: '网络访问权限', detail: '用于连接互联网、加载视频流以及进行相关授权认证。' }
        ]
      }
    ]
  },
  'thl-shot': {
    name: '糖葫芦截屏',
    updatedAt: '2026年11月3日',
    contactEmail: 'support@thltv.com',
    badges: ['适用于 macOS 操作系统', '纯端侧运行与离线推理', '无广告·无跟踪·零云端上传'],
    intro: '糖葫芦截屏（Thlshot）是一款本地运行的 macOS 屏幕截图与标注工具。我们尊重您屏幕上的所有内容，绝对不会为广告、分析或训练模型上传截图、OCR 文本或翻译文本。请您在使用本软件前仔细阅读本政策。',
    sections: [
      {
        title: '屏幕录制权限申请与使用',
        paragraphs: [
          '只有在您通过自定义全局快捷键、状态栏菜单或应用内界面操作主动发起截图时，应用才会读取当前屏幕画面。',
          'macOS 系统会对屏幕录制权限进行严格安全管控，您可在任意时间于“系统设置 → 隐私与安全性 → 屏幕录制”中主动查看或撤销授权。'
        ],
        list: [
          { label: '触发机制', detail: '严格仅限用户主动发起截图时读取画面，无任何静默或后台常驻录屏行为。' },
          { label: '权限撤销', detail: '您可以随时在 macOS 系统设置中关闭屏幕录制权限，关闭后应用将无法捕获画面。' }
        ]
      },
      {
        title: '截图图像、离线 OCR 与即时翻译',
        paragraphs: [
          '截取的图像仅在您的 Mac 本机内存中处理与渲染。',
          '文字识别 (OCR) 依托 Apple Vision 原生深度学习框架直接在设备端芯片运行；在受支持的系统版本上，多语言翻译依托 Apple Translation 与系统已下载的离线语言包完成。',
          '本应用绝不将您的截屏图像、提取文字或翻译结果发送到任何第三方或我们自有的云端服务器。'
        ],
        list: [
          { label: '端侧推理', detail: '基于 Apple Vision 框架完全离线运行，无需连网，无需配置外部 API 密钥。' },
          { label: '数据不上传', detail: '您的屏幕画面、个人文档及敏感情报 100% 留存在您的 Mac 本地。' }
        ]
      },
      {
        title: '本地文件存储与系统剪贴板',
        paragraphs: [
          '只有当您主动点击“保存”按钮时，应用才会将 PNG 或 JPEG 图像写入您选定的本地文件系统目录中。',
          '当您主动选择“复制”时，图片数据将写入 macOS 系统剪贴板；取消截图操作不会修改或覆盖您现有的剪贴板内容。截图会话过程中产生的临时图形缓存会在会话结束后清理。'
        ]
      },
      {
        title: '本地偏好设置管理',
        paragraphs: [
          '您所配置的全局快捷键、图像默认保存目录、鼠标指针显示、开机自启动及贴图悬浮窗状态等偏好项，仅以轻量配置文件保存在您的 Mac 本地沙盒目录中。',
          '可选的匿名功能使用数据默认关闭；您开启后，相关事件也只保存在本机，不会联网发送。应用没有用户账户系统。'
        ]
      },
      {
        title: '系统级分享服务说明',
        paragraphs: [
          '当您在标注栏中主动点击“分享”功能时，应用将调起 macOS 系统原生分享面板。',
          '您在系统面板中所选择的外部分享渠道（如邮件、隔空投送或第三方即时通讯软件）由 Apple 或相应第三方服务商提供，其后续数据处理均适用对应服务的隐私政策。'
        ]
      },
      {
        title: '崩溃日志与使用数据',
        paragraphs: [
          '匿名功能使用数据默认关闭。您可在“偏好设置 → 数据与隐私”中主动开启；开启后，应用仅在本机保存截图请求、就绪、选区、使用的标注工具、输出方式及固定错误类别等事件，时长只按区间记录。',
          '这些事件不会联网发送，也不包含截图、文件路径、窗口标题、OCR 文本、精确操作时间或账户标识。关闭开关会删除本机已记录的事件。当前版本未接入第三方崩溃上报或广告跟踪 SDK。'
        ]
      },
      {
        title: '政策更新与联系方式',
        paragraphs: [
          '若本应用的功能逻辑或数据处理方式发生实质调整，我们将在官网及应用发布说明中及时公布更新后的隐私政策。',
          '如果您对本隐私政策或个人信息保护有任何疑问、意见或反馈，欢迎随时与我们取得联系：support@thltv.com。'
        ]
      }
    ]
  },
  'thl-ntfs': {
    name: 'THLNTFS',
    updatedAt: '2026年12月13日',
    contactEmail: 'support@thltv.com',
    badges: ['适用于 macOS 15.4+', '纯本地沙盒 FSKit 架构', '无广告·无账号·零网络上报'],
    intro: 'THLNTFS 是一款严格运行在 macOS App Sandbox 内的本地 NTFS 磁盘读写与管理工具。应用不需要注册账号，不包含广告或跟踪 SDK，也不会读取上传您的磁盘数据或个人身份信息。',
    sections: [
      {
        title: '纯本地磁盘识别与 FSKit 扩展机制',
        paragraphs: [
          'THLNTFS 通过 Apple 原生 FSKit 扩展模块（THLNTFSFileSystem.appex）在本地用户态沙盒空间挂载和读写您的 NTFS 外置硬盘与 U 盘。',
          '通过 Apple IOKit 与 DiskArbitration 读取的设备名称、容量、分区表布局和实时块设备 I/O 统计信息仅用于主窗口可视化呈现，不会联网发送至任何服务器。'
        ]
      },
      {
        title: '用户选定目录授权（NSOpenPanel）',
        paragraphs: [
          '仅当您在应用内主动点击修改 NTFS 卷标名称或切换 `.metadata_never_index`（Spotlight 索引控制）时，系统才会调起标准 NSOpenPanel 文件夹授权面板由您亲自确认。',
          '由此生成的 Security-Scoped Bookmark 安全书签与界面语言、通知偏好仅本地保存于本机沙盒的 UserDefaults 中，随时可移除。'
        ],
        list: [
          { label: '系统磁盘工具联动', detail: '底层抹掉格式化与急救检查功能由系统自带「磁盘工具」接管，本应用不请求 Root 提权，也不安装内核扩展（KEXT）。' },
          { label: 'Apple 隐私清单合规', detail: '主程序与 FSKit 扩展均内置 PrivacyInfo.xcprivacy，明确声明仅在本地使用 UserDefaults（CA92.1）与磁盘可用空间接口（85F4.1 / E174.1）。' }
        ]
      },
      {
        title: '联系我们',
        paragraphs: [
          '如对本隐私政策、Mac App Store 审核合规或应用行为有任何疑问，请联系 support@thltv.com，或在开源仓库 github.com/never88gone/thlntfs 提交 Issue。'
        ]
      }
    ]
  },
  'thl-webplayer': {
    name: '糖葫芦 Reel (THL Web Player)',
    updatedAt: '2026年12月30日',
    contactEmail: 'support@thltv.com',
    badges: ['纯本地运行·无需自建后端', '无广告追踪 SDK', '凭据与播放历史仅存本机'],
    intro: '糖葫芦 Reel（THL Web Player / Ghosten Player）是一款面向私人媒体库与局域网影音播放的跨平台播放器。本应用不要求注册或登录公司账号，不托管或分发任何音视频内容资源，也不集成第三方广告追踪 SDK。',
    sections: [
      {
        title: '本地凭据与数据源直连',
        paragraphs: [
          '您配置的 SMB、WebDAV、Emby、Jellyfin、阿里云盘、夸克网盘及 OpenList 连接信息仅保存在当前设备的本地安全存储（如 Apple Keychain 或本地受限存储）中，不会上传至我们的服务器。',
          '所有媒体浏览、元数据刮削（TMDB / 豆瓣 / NFO / 自定义 JS 脚本）及音视频流播放请求均由您的设备直接发往您所配置的目标服务器或第三方官方服务。'
        ]
      },
      {
        title: '系统权限与本地存储说明',
        paragraphs: [
          '为完成局域网设备探测、手机扫码配网及本地视频文件读取，应用仅在相关功能被启用时申请必要权限。'
        ],
        list: [
          { label: '本地网络权限', detail: '用于 Bonjour 发现、局域网 SMB/WebDAV 端口探测、DLNA 投屏以及同 Wi-Fi 手机扫码配网服务。' },
          { label: '本地文件与外接存储', detail: '仅读取您主动选取的本地文件夹或外接 USB 目录，用于媒体索引与播放，支持权限持久化且不扫描无关目录。' },
          { label: '隐私空间锁与历史记录', detail: '播放历史、断点进度、弹幕与隐私空间锁配置均保存在设备本地；可选设备间同步仅按您自主配置的渠道进行。' }
        ]
      },
      {
        title: '联系我们',
        paragraphs: [
          '如对本隐私政策或数据安全有任何疑问，请联系 support@thltv.com，或在 GitHub 仓库 github.com/GhostenEditor/Ghosten-Player 提交 Issue。'
        ]
      }
    ]
  },
  'thl-player': {
    name: 'THLPlayer 音视频播放内核',
    updatedAt: '2026年12月30日',
    contactEmail: 'support@thltv.com',
    badges: ['嵌入式端侧播放内核 SDK', '无内置遥测上报', '零广告与用户追踪'],
    intro: 'THLPlayer 是面向 iOS、tvOS、macOS、Android 与 Flutter 开发者的本地音视频解码与渲染 SDK。内核自身不包含账号体系、广告模块或行为数据上报通道，所有解封装、音视频解码、字幕渲染与缓存处理均在宿主应用所在设备本地完成。',
    sections: [
      {
        title: '数据处理边界',
        paragraphs: [
          'THLPlayer 仅接收并处理宿主应用传入的媒体 URL、本地文件路径、外挂字幕与副音轨地址，不主动向糖葫芦工作室或武汉铭研信息技术有限公司的服务器发送任何媒体地址、设备标识符或观看记录。',
          '当宿主应用播放网络流媒体（HTTP/HTTPS/HLS/DASH/RTSP/RTMP/UDP）时，网络请求直接由宿主设备发往对应媒体源地址；如宿主应用额外集成了统计或登录能力，其隐私义务以宿主应用自身的隐私政策为准。'
        ]
      },
      {
        title: '系统硬件与本地临时资源',
        list: [
          { label: '硬件编解码与渲染', detail: '在本地调用 VideoToolbox、Metal、AudioQueue / AudioUnit、MediaCodec 或 Direct3D 11 执行音视频解码与画面呈现。' },
          { label: '内嵌字体与缩略图缓存', detail: '仅在宿主应用主动调用时于本地内存或沙盒临时目录提取 MKV 内嵌字体及生成缩略图，不外传任何文件。' }
        ]
      },
      {
        title: '联系我们',
        paragraphs: [
          '如对 THLPlayer SDK 的合规、开源依赖或商业支持有疑问，请联系 support@thltv.com。'
        ]
      }
    ]
  },
  ...(!isAliyun ? {
    'thl-haw': {
      name: '糖葫芦Haw',
      updatedAt: '2026年12月30日',
      contactEmail: 'support@thltv.com',
      badges: ['全平台端侧独立播放器', '无需注册账号·无第三方广告追踪', '数据与播放记录本地保存'],
      intro: '糖葫芦Haw（THLRedLook）是一款纯本地端侧播放工具，仅供编程技术交流与跨平台客户端架构研究。应用不要求注册或登录，不托管或分发任何音视频资源，也不集成第三方广告追踪 SDK。',
      sections: [
        {
          title: '端侧本地请求与数据解析',
          paragraphs: [
            '网络请求、规则解析与音视频解码均直接发生在您的设备本地，不经过我们自建的云端中转服务器。',
            '开源仓库源码不直接托管 JS 数据源源文件；若您自行配置数据源脚本，相关网络交互将按对应脚本逻辑直接发起。'
          ]
        },
        {
          title: '本地存储与可选同步',
          paragraphs: [
            '追剧收藏、观看历史、断点进度、下载文件与隐私锁配置默认保存在设备本地。',
            '在 Windows 绿色便携版中，上述数据默认保存在程序同级的 THLData/ 目录中，不写入系统注册表或 %APPDATA% / %LOCALAPPDATA%。'
          ],
          list: [
            { label: 'iCloud 进度同步', detail: '在 iOS / iPadOS / Apple tvOS 上，观看进度可通过 Apple iCloud 在您自己的设备间同步，不经由第三方服务器。' },
            { label: '隐私锁与私密库', detail: '九宫格手势锁屏配置及独立私密短剧库仅留存在当前设备本地。' }
          ]
        },
        {
          title: '联系我们',
          paragraphs: [
            '如对本隐私政策或应用行为有任何疑问，请联系 support@thltv.com，或前往 GitHub 仓库 github.com/never88gone/THLRedGuo 提交反馈。'
          ]
        }
      ]
    }
  } : {})
}

const appPrivacy = computed(() => {
  if (isAliyun && props.appid === 'thl-haw') {
    return null
  }
  if (isEn.value && PRIVACY_DATA_EN[props.appid]) {
    return PRIVACY_DATA_EN[props.appid]
  }
  return PRIVACY_DATA[props.appid] || null
})

let previousTitle = ''

const updatePrivacyTitle = () => {
  if (appPrivacy.value) {
    document.title = isEn.value
      ? `${appPrivacy.value.name} Privacy Policy | THL Studio`
      : `${appPrivacy.value.name} 隐私政策 | 糖葫芦`
  } else {
    document.title = pick('隐私政策 | 糖葫芦', 'Privacy Policy | THL Studio')
  }
}

watch(isEn, () => {
  updatePrivacyTitle()
})

onMounted(() => {
  previousTitle = document.title
  updatePrivacyTitle()
  window.scrollTo(0, 0)
})

onUnmounted(() => {
  document.title = previousTitle
})
</script>

<style scoped>
.privacy-page {
  width: 100%;
  padding-top: var(--nav-height);
  position: relative;
  min-height: 100vh;
}

.bg-glow {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 30%, rgba(249, 115, 22, 0.04) 0%, transparent 60%);
  pointer-events: none;
  z-index: 1;
}

.privacy-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 5%;
  position: relative;
  z-index: 2;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 3rem;
  transition: var(--transition-base);
}

.back-link:hover {
  color: white;
  transform: translateX(-5px);
}

.privacy-content {
  padding: 5rem;
}

.privacy-content:hover {
  transform: none;
  border-color: var(--card-border);
}

.privacy-header {
  text-align: center;
  margin-bottom: 4rem;
  border-bottom: 1px solid rgba(255, 230, 200, 0.05);
  padding-bottom: 3rem;
}

.shield-icon {
  width: 72px;
  height: 72px;
  border-radius: 20px;
  background: var(--accent-gradient);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  box-shadow: 0 10px 25px rgba(249, 115, 22, 0.15);
}

.shield-icon svg {
  width: 36px;
  height: 36px;
}

.privacy-header h1 {
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 800;
  margin-bottom: 1rem;
}

.privacy-kicker {
  margin: 0 0 0.75rem;
  color: var(--accent-blue);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.update-time {
  font-size: 0.95rem;
  color: var(--text-muted);
}

.privacy-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-top: 1.5rem;
}

.privacy-badges span {
  padding: 0.45rem 0.8rem;
  border: 1px solid rgba(249, 115, 22, 0.24);
  border-radius: 999px;
  color: var(--text-secondary);
  background: rgba(249, 115, 22, 0.07);
  font-size: 0.78rem;
}

.privacy-body {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text-secondary);
}

.lead-text {
  font-size: 1.15rem;
  line-height: 1.8;
  color: white;
  margin-bottom: 3.5rem;
  padding-left: 1.5rem;
  border-left: 3px solid var(--accent-blue);
}

.privacy-section {
  margin-bottom: 3.5rem;
}

.section-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.section-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(249, 115, 22, 0.1);
  color: var(--accent-blue);
  font-size: 0.95rem;
  font-weight: 800;
  border: 1px solid rgba(249, 115, 22, 0.2);
}

.paragraph {
  margin-bottom: 1rem;
}

.section-list {
  list-style: none;
  padding-left: 1rem;
  margin-top: 1.2rem;
}

.section-list li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 1rem;
}

.section-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-blue);
}

.privacy-footer-contact {
  margin-top: 5rem;
  padding-top: 3rem;
  border-top: 1px solid rgba(255, 230, 200, 0.05);
}

.privacy-footer-contact h3 {
  font-size: 1.3rem;
  color: white;
  margin-bottom: 1rem;
}

.contact-email {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.2rem;
  padding: 0.8rem 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  font-weight: 500;
}

.contact-email a {
  color: var(--accent-blue);
  text-decoration: none;
  transition: var(--transition-base);
}

.contact-email a:hover {
  color: white;
  text-decoration: underline;
}

.back-link:focus-visible,
.contact-email a:focus-visible {
  outline: 2px solid var(--accent-blue);
  outline-offset: 4px;
  border-radius: 6px;
}

.error-panel {
  text-align: center;
  padding: 5rem;
}

.error-panel h3 {
  font-size: 1.8rem;
  color: white;
  margin-bottom: 1rem;
}

.error-panel p {
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .privacy-container {
    padding: 2rem 1.5rem;
  }
  
  .back-link {
    margin-bottom: 2rem;
  }
  
  .privacy-content {
    padding: 2.5rem 1.5rem;
  }
  
  .privacy-header {
    margin-bottom: 2.5rem;
    padding-bottom: 2rem;
  }
  
  .lead-text {
    font-size: 1.05rem;
    margin-bottom: 2.5rem;
    padding-left: 1rem;
  }
  
  .privacy-section {
    margin-bottom: 2.5rem;
  }
  
  .section-title {
    font-size: 1.2rem;
    align-items: flex-start;
  }

  .section-list {
    padding-left: 0;
  }

  .privacy-footer-contact {
    margin-top: 3rem;
  }

  .contact-email {
    max-width: 100%;
    padding-inline: 1rem;
    overflow-wrap: anywhere;
  }
}

@media (prefers-reduced-motion: reduce) {
  .privacy-page *,
  .privacy-page *::before,
  .privacy-page *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
</style>
