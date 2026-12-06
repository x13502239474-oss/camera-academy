import type { BrandAcademy } from '../types';

export const BRAND_ACADEMIES: BrandAcademy[] = [
  {
    id: 'sony',
    name: 'Sony 索尼相机学院',
    englishName: 'Sony Alpha Academy',
    tagline: '吃透实时眼部追踪、Fn 快捷宫格、创意外观与 S-Log3 / S-Cinetone 实操逻辑',
    accentHex: '#FF5A1F',
    quickMenuName: 'Fn 快捷菜单（Function Menu）',
    quickMenuDesc: '按机背右侧 Fn 键呼出 12 宫格快捷参数面板，无需钻进深层总菜单即可秒切对焦、创意外观与防抖。',
    dialLogicSummary: '典型双拨轮+曝光补偿独立转盘（部分新机型如 A7C II / A7M4 也可设为自定拨轮），菜单按机型世代分为“老款横向分页菜单”与“2020年后新款竖向触控菜单”。',
    seriesList: [
      'Alpha 7 系列 (A7 III / A7 IV / A7R V / A7S III)',
      'Alpha 7C 系列 (A7C / A7C II / A7CR)',
      'Alpha 9 系列 (A9 II / A9 III)',
      'Alpha 1 系列 (A1 / A1 II)',
      'Alpha 6xxx 系列 (A6400 / A6700)',
      'ZV 系列 (ZV-E10 / ZV-E10 II / ZV-E1 / ZV-1)',
    ],
    models: [
      {
        id: 'sony-a7m4',
        brandId: 'sony',
        name: 'Alpha 7 IV (A7M4)',
        series: 'Alpha 7 系列',
        sensor: '3300万全画幅',
        targetUser: '拍照与视频全能主力机型',
        menuStyle: '新款竖向彩色菜单（支持触屏）',
        highlights: ['独立拍照/视频/S&Q拨杆', '实时眼部追踪（人/动物/鸟）', '支持 4K 10bit 4:2:2 与 S-Cinetone / S-Log3'],
        cautionNote: '拍照/视频独立切换拨杆在模式转盘下方，切换后部分参数独立保存（具体同步范围可在菜单自定义）。',
      },
      {
        id: 'sony-a7c2',
        brandId: 'sony',
        name: 'Alpha 7C II / A7C',
        series: 'Alpha 7C 系列',
        sensor: '3300万(II代) / 2420万(I代) 全画幅',
        targetUser: '追求轻便旅行的全画幅用户',
        menuStyle: 'A7C II 为新款竖向菜单；初代 A7C 为老款横向菜单',
        highlights: ['机身紧凑无中央凸起取景器', 'A7C II 搭载 AI 智能识别芯片，支持创意外观 FL/VV/IN'],
        cautionNote: '初代 A7C 仅有一颗后拨轮（无前拨轮）且使用旧款横向菜单；二代 A7C II 补齐了前拨轮与新菜单。',
      },
      {
        id: 'sony-a6700',
        brandId: 'sony',
        name: 'Alpha 6700 / A6400',
        series: 'Alpha 6xxx 系列',
        sensor: '2600万(A6700) / 2420万(A6400) APS-C',
        targetUser: '轻便扫街、人文与高性价比进阶用户',
        menuStyle: 'A6700 为新竖向菜单；A6400 为老款横向菜单',
        highlights: ['A6700 具备机身五轴防抖与 AI 主体识别、4K60P/120P', '体积小巧配适马/腾龙/索尼APS-C镜头极轻便'],
        cautionNote: 'A6400 无机身防抖（需依赖带 OSS 镜头防抖）且无 AI 芯片，具体功能支持请核对各代机身规格表。',
      },
      {
        id: 'sony-zve10',
        brandId: 'sony',
        name: 'ZV-E10 / ZV-E10 II / ZV-E1',
        series: 'ZV 系列',
        sensor: 'APS-C (ZV-E10系) / 全画幅 (ZV-E1)',
        targetUser: 'Vlog 博主、口播与产品展示创作者',
        menuStyle: 'ZV-E10 初代为旧菜单；ZV-E10 II / ZV-E1 为新竖向菜单',
        highlights: ['一键背景虚化开关', '产品展示优先对焦（拿起商品立刻切焦）', '机顶内置三胶囊指向麦克风配防风毛套'],
        cautionNote: 'ZV-E10 系列无电子取景器（EVF）且初代无机械快门前帘外纯机身防抖，主要依赖屏幕取景与电子防抖增稳。',
      },
      {
        id: 'sony-a9-a1',
        brandId: 'sony',
        name: 'Alpha 9 系列 / Alpha 1 系列',
        series: 'Alpha 9 / Alpha 1 旗舰系列',
        sensor: '高速堆栈式 / 全局快门全画幅',
        targetUser: '体育、生态飞鸟与商业高速摄影师',
        menuStyle: 'A9 III / A1(后期固件) / A1 II 为新竖向菜单；A9 II 为横向菜单',
        highlights: ['肩部独立对焦模式/驱动模式实体双层转盘', '无黑屏超高速连拍与专业防频闪快门'],
        cautionNote: '旗舰系列机顶左肩多了独立转盘，驱动与对焦操作方式与 A7 系列有所区别，建议对照对应说明书。',
      },
    ],
    lessons: [
      {
        id: 'sony-1',
        brandId: 'sony',
        category: '机身与菜单',
        title: '索尼机身按键逻辑与两代 MENU 菜单全解析',
        subtitle: '搞懂新竖向菜单 vs 老横向菜单差异，以及 Fn 12 宫格的高效用法',
        applicableSeries: '全系 Alpha / ZV 微单（重点区分新旧两代菜单）',
        menuPath: ['Fn 键 → 12 宫格快捷面板', 'MENU → 我的菜单（星标收藏常用项）', 'MENU → 设置 → 操作自定义 → Fn 菜单设置'],
        inlineVisual: 'sony-fn',
        content: {
          whatIsIt:
            '索尼相机有两套截然不同的菜单界面：2020 年底（A7S III）之后的新款机型（如 A7M4、A7C II、A6700、ZV-E10 II）使用彩色“竖向分级”菜单并支持手指触控；之前的经典机型（如 A7M3、A7C、A6400、ZV-E10 初代）使用黑底橙顶的“横向翻页”菜单。',
          whatDoesItDo:
            '理解菜单分布后，再搭配机背右侧的【Fn 快捷菜单按钮】，平时 90% 的改参数操作只需要按一下 Fn 在 12 个方格里点选，根本不用进深不见底的 MENU 找来找去。',
          whyLearnIt:
            '很多人吐槽“索尼菜单像迷宫”，往往是因为直接进了 MENU 总表一页页翻。学会用 Fn 面板和“我的菜单（星标收藏）”后，索尼反而是操作效率极高的相机之一。',
          howToOperate: [
            '按机背右侧的【Fn】按钮调出 12 宫格面板（可在上方模拟器试点击每个格子）。',
            '新竖向菜单：进入【MENU → 最底栏黄色行李箱图标（设置） → 操作自定义 → Fn 菜单设置】，把不常用的格子换成你最常用的“文件格式、主体识别、防抖、创意外观”。',
            '老横向菜单：进入【MENU → 相机设置 2 → 功能菜单设置】，同样可以自定义那 12 个格子；另外善用最右侧“星标（我的菜单）”，把“格式化存储卡”、“电子快门”加进去方便一键找到。',
          ],
          realWorldUse:
            '出门拍摄前按 Fn 检查一圈：左上角驱动连拍、AF-C、对焦区域、主体识别、白平衡、创意外观都在一屏之内，3 秒钟就能确认无误开拍。',
          commonMistakes: [
            '拍照模式下找不到某些设置（如 S&Q 慢动作或静音录音），其实是因为新款机型（如 A7M4）在视频档和拍照档各有独立的菜单，需要先把拍照/视频拨杆切到对应模式。',
            '把存储卡格式化功能藏在很深处每次找半天——把它加入“我的菜单”第一行就彻底解决了。',
          ],
        },
        modelDifferences:
          'A7M4 / A7R5 / A7C II / A6700 / ZV-E10 II 支持触屏点击菜单与独立拍照/视频切换开关；A7M3 / 初代 A7C / A6400 / 初代 ZV-E10 菜单不支持触控翻页，部分新功能名称叫法不同。',
        manualCheckNote: '部分较早机型可通过固件升级获取新对焦选项，具体菜单项编号请以对应型号官方《帮助指南》为准。',
        relatedGlossaryIds: ['glossary-af-modes', 'glossary-raw'],
      },
      {
        id: 'sony-2',
        brandId: 'sony',
        category: '对焦与追踪',
        title: '索尼看家本领：实时眼部对焦、动物识别与“实时追踪”怎么开？',
        subtitle: '正确组合 AF-C + 追踪区域 + 主体识别，抓拍人物动物百发百中',
        applicableSeries: 'A7M3 / A7M4 / A7C 系列 / A6400 / A6700 / ZV 系列 / A9 / A1',
        menuPath: ['MENU → 对焦（紫色图标） → AF/MF → 对焦模式 (AF-C)', 'MENU → 对焦 → 被摄体识别 → 识别目标（人/动物/鸟）', 'Fn / MENU → 对焦区域 → 跟踪: 扩展点 / 广域'],
        content: {
          whatIsIt:
            '索尼微单最受好评的核心技术是“实时追踪（Real-time Tracking）”与“眼部 AF”。前者像导弹锁定目标一样粘住整个移动物体，后者则会在靠近人物或宠物时自动把对焦小方框吸附到最近的眼瞳上。',
          whatDoesItDo:
            '哪怕模特转头背对相机一秒再转回来，或者狗狗快速跑过草丛，相机都能自动重新识别眼睛，不需要你一直挪动摇杆追着跑。',
          whyLearnIt:
            '许多索尼新用户只知道把对焦放在“广域”，却不知道在【对焦区域】列表往下拉还有带“跟踪”字样的选项（或老机型里需绑定自定义键），白白浪费了索尼最强的追踪引擎。',
          howToOperate: [
            '第一步：按 Fn 将对焦模式设为【AF-C】（连续自动对焦）。',
            '第二步：进 MENU 紫色对焦菜单（老菜单在相机图标1第5-6页）找到【人脸/眼部对焦设置】或【被摄体识别】，打开识别并选定目标（人 / 动物 / 鸟；A7R5/A7C II/A6700 等 AI 机型还支持昆虫/汽车/飞机）。',
            '第三步：在【对焦区域】里选择【跟踪: 扩展点】或【跟踪: 广域】（老款机型若没有“跟踪:”前缀，请更新固件或将自定义键设为“眼部 AF”）。',
            '第四步：把对焦框对准目标半按快门（或点一下屏幕），你会看到框框变绿并多出一条双线框咬住主体移动！',
          ],
          realWorldUse:
            '在咖啡馆人多杂乱的环境下拍朋友：选【跟踪: 扩展点】，先把中间那个小点对在朋友身上半按快门锁定，然后哪怕你想把朋友构图移到画面最左边三分线处，对焦框都会死死跟着她走不跑偏。',
          commonMistakes: [
            '老机型（如 A7M3 / A6400）必须在 MENU 里手动把识别对象从“人”切到“动物”，才能识别猫狗眼睛；否则拍宠物眼睛不起作用。',
            '使用 AF-S 单次对焦时，“实时追踪”功能是灰色不可选的——必须先切到 AF-C 才会激活！',
          ],
        },
        modelDifferences:
          'A7R V、A7C II、A7CR、A6700、ZV-E1 等搭载独立 AI 处理芯片的机型支持“自动判断目标”与更精准的躯干姿态预判；A7M3/A6400 需手动切换人/动物。',
        manualCheckNote: '动物眼部与鸟类眼部支持情况因型号与固件版本而异，若发现列表无“鸟/昆虫”属正常机型年代差异。',
        relatedGlossaryIds: ['glossary-eye-af', 'glossary-af-area'],
      },
      {
        id: 'sony-3',
        brandId: 'sony',
        category: '曝光与色彩',
        title: '曝光补偿、ISO、白平衡与索尼直出“创意外观”调节',
        subtitle: '告别“索尼直出黄/灰”刻板印象，用好 FL / VV / NT 与白平衡偏移',
        applicableSeries: '新菜单机型全系支持“创意外观”；老菜单机型对应“创意风格”',
        menuPath: ['Fn → 创意外观 (Creative Look)', 'Fn → 白平衡 (AWB / 5200K) → 右键微调 A-B/G-M 坐标', 'MENU → 曝光/颜色 → ISO / 文件格式'],
        content: {
          whatIsIt:
            '索尼新款微单内置了强大的“创意外观（Creative Look）”胶片级直出色彩预设（如 VV 鲜艳、FL 胶片感、IN 即影即有、SH 清新明亮），再配合白平衡微调就能直出非常讨喜的肤色与氛围。',
          whatDoesItDo:
            '让不擅长电脑修图的新手直接在相机机身里就能把 JPEG 照片色彩调好看，不用每次拍完灰蒙蒙再去后期大修。',
          whyLearnIt:
            '老一辈常说索尼皮肤容易偏黄偏暗，很大原因是在默认“ST 标准”下拍，或者没注意白平衡优先设置。调对预设后直出效果会脱胎换骨。',
          howToOperate: [
            '按 Fn 键找到【创意外观】（老款菜单叫“创意风格”）：拍清新日系人像可试【SH】或【PT】；拍街头复古胶片质感试【FL】；拍风景试【VV】；打算自己后期则选【ST】或【NT】。',
            '在选定的预设上按方向键“右”，还能单独微调对比度、饱和度与锐度。',
            '想让人像白里透红：在白平衡 AWB 上按右键打开色彩坐标，稍微往偏红/品红方向移 1–2 格（如 M1 A1），或在菜单将【AWB 下的优先设置】选为“白色”。',
          ],
          realWorldUse:
            '旅行拍 JPEG+RAW 时，给机身挂上【FL】或【VV】创意外观，导进手机的 JPEG 自带电影色可以直接发朋友圈，同时留着 RAW 以后备用（创意外观不会破坏 RAW 原片数据）。',
          commonMistakes: [
            '误开了“图片配置文件（Picture Profile，如 PP8 S-Log3）”去拍普通 JPEG 照片！这会让照片变得像蒙了一层灰雾且色彩极其怪异——拍照务必把“图片配置文件”设为【关】！',
          ],
        },
        modelDifferences:
          'A7S3 / A7M4 / A7C II / A6700 / ZV-E10 II 等搭载新“创意外观（含 FL/IN/SH）”；老机型 A7M3 / A6400 等为旧“创意风格（无 FL 预设）”。',
        manualCheckNote: '各预设具体名称（如 FL2/FL3 扩展风格）可能仅在最新机型或特定固件中提供。',
        relatedGlossaryIds: ['glossary-white-balance', 'glossary-raw'],
      },
      {
        id: 'sony-4',
        brandId: 'sony',
        category: '曝光与色彩',
        title: '文件格式 RAW vs JPEG、连拍设置与 SteadyShot 防抖开关',
        subtitle: '省卡又不丢画质的无损压缩 RAW，以及正确使用机身与镜头防抖',
        applicableSeries: 'Alpha / ZV 全系列',
        menuPath: ['MENU → 拍摄(红) → 影像质量 → 文件格式', 'Fn → 驱动模式（单张 / Hi+ / 自拍）', 'Fn / MENU → SteadyShot 防抖'],
        content: {
          whatIsIt:
            '控制索尼照片的存储规格（JPEG / 未压缩 RAW / 无损压缩 RAW）、连拍速度档位（Lo/Mid/Hi/Hi+），以及索尼特有的 SteadyShot 五轴防抖系统。',
          whatDoesItDo:
            '选对 RAW 压缩格式能省下几乎一半存储卡空间而不损画质；正确使用连拍与防抖能大幅提高手持抓拍成功率。',
          whyLearnIt:
            '很多新手一上来选了“未压缩 RAW”一张照片 70MB 把卡塞爆；或者上了三脚架拍夜景忘了关 SteadyShot 导致画面微糊。',
          howToOperate: [
            '文件格式建议设为【RAW + JPEG】，其中 RAW 类型如果机型支持，优先选【无损压缩（Lossless Comp.）】或【压缩 RAW】，兼顾画质与体积。',
            '连拍设置：点击驱动模式图标，日常静物用单张，抓拍人物运动选【Hi】或【Hi+】（注意部分机型在 Hi+ 速度下取景器可能播放已拍画面而非完全实时流）。',
            '防抖设置：手持拍摄保持 SteadyShot【开】；固定在三脚架上拍慢门时务必设为【关】。',
          ],
          realWorldUse:
            '如果用老款不带机身防抖的机型（如 A6400、ZV-E10 初代），插上带“OSS”字样的索尼防抖镜头时，菜单里的 SteadyShot 同样记得保持开启，镜头就会帮你稳住画面。',
          commonMistakes: [
            '把“JPEG 影像质量”选成了 Standard（标准）甚至 Light，压缩出锯齿感；应始终保持在【Fine】或【Extra Fine】。',
            '视频模式下未开“增强防抖（Active）”却期待边走边拍像稳定器一样稳（增强防抖会有轻微画面裁切，但手持走动稳很多）。',
          ],
        },
        modelDifferences:
          '“无损压缩 RAW（M/S 可变尺寸）”仅在 A7M4、A7R5、A7C II、A1 等新世代机型提供；老款如 A7M3 提供未压缩 RAW 与压缩 RAW。',
        manualCheckNote: '全画幅超高连拍（Hi+）的最高每秒张数受限于所用存储卡速度与镜头型号，详见官方兼容表。',
        relatedGlossaryIds: ['glossary-raw', 'glossary-sd-card', 'glossary-drive-mode'],
      },
      {
        id: 'sony-5',
        brandId: 'sony',
        category: '视频与自定义',
        title: '索尼视频录制设置、S-Cinetone 与 S-Log3 基础认识',
        subtitle: '不用复杂调色也能直出电影色调的 S-Cinetone，以及后期空间拉满的 S-Log3',
        applicableSeries: 'A7M4 / A7C II / A7S3 / A6700 / ZV 系列（部分基础款不含 S-Cinetone）',
        menuPath: ['切换视频档 → MENU → 拍摄 → 影像质量 → 文件格式 (XAVC S / HS)', 'MENU → 曝光/颜色 → 色彩/色调 → 图片配置文件 (PP)', 'Log 拍摄设置 → 灵活 ISO / Cine EI（新款机型）'],
        content: {
          whatIsIt:
            '索尼视频有两个最出名的色彩选项：一个是直接内置的“电影感直出模式 S-Cinetone（PP11）”，拍出来不用调色肤色就很高级；另一个是专业灰片“S-Log3”，拍出来画面看起来灰灰淡粉，但它把极亮天空和极暗阴影全部吞进了文件里留给电脑调色。',
          whatDoesItDo:
            '帮你按自己的后期能力选对格式：不会剪辑调色就直接直出（创意外观或 S-Cinetone）；懂剪辑软件套 LUT 调色就用 10bit S-Log3。',
          whyLearnIt:
            '最大的新手惨案就是听别人说“S-Log3 很专业”，结果自己用只支持 8bit 的老相机拍了一整趟旅行的 S-Log3 灰片，不会调色还原，发出来全灰蒙蒙还满屏色带断层！',
          howToOperate: [
            '第一步把相机拧到视频档，视频格式日常推荐【XAVC S 4K】，帧率【25p】（中国大陆防频闪）或【50p】（需慢动作），采样如果机型支持优先选【4:2:2 10bit】（老机型仅支持 8bit）。',
            '不会后期调色的初学者：把“图片配置文件（PP）”设为【关】或使用创意外观（如 FL/ST）；如果你的机身支持【S-Cinetone（PP11）】，强烈建议打开它拍人像视频，直出肤色极其自然！',
            '进阶拍 S-Log3 的正确打开方式：仅推荐在支持 10bit 录制的机型（如 A7M4/A7C II/A6700/ZV-E10 II/A7S3）使用，并在菜单开启【伽马显示辅助（Gamma Display Assist）】让屏幕看着不发灰，曝光注意比平时稍微亮一点（看斑马线或测光 +1.0~+1.7EV）。',
          ],
          realWorldUse:
            '日常旅行 Vlog 或探店，开 4K 25p + S-Cinetone（或创意外观），快门设 1/50s，打开增强防抖，导进剪映稍微裁切配乐就能直接发布。',
          commonMistakes: [
            '在只支持 8bit 编码的老款机型（如 A7M3、A6400、初代 ZV-E10）上硬拍 S-Log3，后期一拉颜色立刻崩溃。8bit 机型建议直接用创意外观或 HLG / PP 关直出。',
            '录视频忘了切回拍照档前先把 PP11/S-Log3 关掉，导致后面拍的照片全是灰片。好在 A7M4 等新机支持“拍照/视频独立设置参数”避开此坑。',
          ],
        },
        modelDifferences:
          '8bit 机型（A7M3 / A6400 / 初代 A7C / 初代 ZV-E10）与 10bit 机型（A7M4 / A7C II / A6700 / ZV-E10 II / A7S3 / ZV-E1）在 Log 宽容度与 S-Cinetone 支持上差异显著。',
        manualCheckNote: '双原生 ISO / 基准 ISO 数值因具体传感器型号不同而异（如 A7M4 为 800/3200，A7S3 为 640/12800），请查阅对应机型规格。',
        relatedGlossaryIds: ['glossary-log', 'glossary-video-fps', 'glossary-bit-depth'],
      },
      {
        id: 'sony-6',
        brandId: 'sony',
        category: '视频与自定义',
        title: '自定义按键 (C1-C4) 与存储卡管理实用设置',
        subtitle: '把最顺手的快捷键设到食指和拇指下，以及安全格式化存储卡',
        applicableSeries: 'Alpha / ZV 全系列',
        menuPath: ['MENU → 设置 → 操作自定义 → 自定义键设置（静态/动态独立设置）', 'MENU → 拍摄 → 介质 → 格式化', 'MENU → 设置 → 设置选项 → 关机时快门（部分机型）'],
        content: {
          whatIsIt:
            '索尼机身上标着 C1、C2、C3、C4 以及 AF-ON、中央按钮、方向键的按键全部都能重新指派功能；同时存储卡管理页面可以让你给两张卡分配备份与按文件夹归档。',
          whatDoesItDo:
            '用上自己习惯的自定义键后，你不再需要每次低头找菜单：按一下 C1 切换识别人还是猫，按一下 C2 开关增强防抖，单手完成全部切换。',
          whyLearnIt:
            '出厂默认按键未必适合你的手指长度和拍摄题材；另外，直接在电脑上删除存储卡里的文件容易导致相机数据库报错，学会在机身内格式化才是安全习惯。',
          howToOperate: [
            '自定义按键推荐设置（供参考）：C1（快门旁）设为【识别目标切换】或【对焦区域】；C2 设为【APS-C S35 裁切开关】（一键让 50mm 镜头变 75mm 拉近偷拍）；AF-ON 设为【跟踪开启】；垃圾桶（拍摄时）设为【静音拍摄/电子快门】。',
            '存储卡每次把照片安全拷贝到电脑和网盘双重备份完毕后，放回相机通过【MENU → 格式化】彻底清理一遍（不要直接电脑右键删除 DCIM 文件夹）。',
            '双卡槽机型（如 A7M4/A7R5）：在【录制介质设置】里如果拍重要商业或婚礼，把录制模式设为【同时录制（静态影像）】，卡1坏了卡2还有完整备份。',
          ],
          realWorldUse:
            '我个人最爱的自定义快捷键是把镜头侧面的“对焦保持按钮”或 C1 设成【APS-C/Super 35mm 切换】：带一支 35mm 定焦出门，按一下直接变 52mm 构图特写，瞬间变成两支镜头用！',
          commonMistakes: [
            '在电脑上插读卡器直接删了存储卡里几张照片，下次插回相机提示“影像数据库文件出错，需要恢复”。',
            '格式化存储卡前忘了确认昨天拍的照片已经完整备份到硬盘里，一点确认瞬间清零。',
          ],
        },
        modelDifferences:
          '不同机型实体 C 键数量不同（例如 ZV 系列只有 C1/C2，而 A7M4/A7R5 有 C1-C4 加上镜头自定义键）。',
        manualCheckNote: '“关机时闭合机械快门帘”防尘功能仅部分具备机械快门的新机型（如 A7M4、A7R5、A7C II）支持，且需注意不要触碰脆弱快门帘。',
        relatedGlossaryIds: ['glossary-sd-card', 'glossary-cleaning'],
      },
    ],
  },

  // ==================== 2. CANON ====================
  {
    id: 'canon',
    name: 'Canon 佳能相机学院',
    englishName: 'Canon EOS R Academy',
    tagline: '掌握佳能标志性 Q 速控菜单、色阶分区总菜单、人像肤色风格与 Servo 全像素双核对焦',
    accentHex: '#EF4444',
    quickMenuName: 'Q 速控菜单（Quick Control）',
    quickMenuDesc: '按下机背“Q”按钮或轻点屏幕左上角 Q 图标，即可用全触屏点击或摇杆修改画质、照片风格、驱动、测光与白平衡。',
    dialLogicSummary: '经典主拨盘（食指）+ 速控转盘（拇指）+ 镜头前控制环三协同；菜单采用极清晰的大色块分类（红拍照、紫对焦、蓝回放、黄设置、绿自定义）。',
    seriesList: [
      'EOS R5 系列 (R5 / R5 Mark II)',
      'EOS R6 系列 (R6 / R6 Mark II)',
      'EOS R8 / R',
      'EOS R7 / R10 / R50 (APS-C)',
      'PowerShot V10 / G 系列',
    ],
    models: [
      {
        id: 'canon-r62',
        brandId: 'canon',
        name: 'EOS R6 Mark II / R6',
        series: 'EOS R6 系列',
        sensor: '2420万(II代) / 2010万(I代) 全画幅',
        targetUser: '全能人像、婚礼活动与高速抓拍主力',
        menuStyle: '经典红紫蓝黄绿彩色分页触控菜单',
        highlights: ['最高每秒 40 张电子连拍(II代)', '机顶独立照片/视频拨杆(II代)', '人/动物/车辆/飞机高精度识别'],
        cautionNote: '一代 R6 机顶左侧为电源开关，二代 R6 II 改为左侧拍照/视频拨杆、电源移到右侧多向拨盘上。',
      },
      {
        id: 'canon-r5',
        brandId: 'canon',
        name: 'EOS R5 / R5 Mark II',
        series: 'EOS R5 系列',
        sensor: '4500万高像素全画幅',
        targetUser: '商业人像、风光与 8K 视频专业用户',
        menuStyle: '标准 EOS 彩色触控菜单',
        highlights: ['机顶肩屏随时查看模式与电量', '极高分辨率与强悍机身八级协同防抖', 'R5 II 支持眼控对焦'],
        cautionNote: '一代 R5 与 R5 II 机身模式切换依靠按下 MODE 键配合拨轮（不同于普通转盘），习惯后会很快。',
      },
      {
        id: 'canon-r8',
        brandId: 'canon',
        name: 'EOS R8',
        series: 'EOS R 全画幅入门系列',
        sensor: '2420万全画幅（与 R6 II 同核心）',
        targetUser: '轻量化高画质旅行与人像用户',
        menuStyle: '标准 EOS 彩色触控菜单',
        highlights: ['最轻的全画幅 RF 机身之一', '完整继承 R6 II 的对焦系统与无裁切 4K60P'],
        cautionNote: 'EOS R8 未配备机身五轴机械防抖（依赖带 IS 光学防抖的镜头）且为单卡槽小电池设计，外拍建议多备电池。',
      },
      {
        id: 'canon-r50-r7',
        brandId: 'canon',
        name: 'EOS R50 / R10 / R7',
        series: 'EOS R APS-C 半画幅系列',
        sensor: '2420万 (R50/R10) / 3250万 (R7) APS-C',
        targetUser: '零基础入门(R50)、轻便记录(R10)、打鸟/运动(R7)',
        menuStyle: '支持“引导模式”新手图文界面（R50/R10默认或可选）',
        highlights: ['R50 极轻巧且触屏如手机般易懂', 'R7 具备机身防抖与独特后拨轮围绕摇杆设计'],
        cautionNote: '佳能 APS-C 裁切系数为 1.6x（索尼/尼康为 1.5x），且 R50 为单拨轮与简化的多功能热靴，部分老款闪光灯需热靴适配器。',
      },
    ],
    lessons: [
      {
        id: 'canon-1',
        brandId: 'canon',
        category: '机身与菜单',
        title: '佳能机身操控逻辑、Q 速控面板与彩色 MENU 菜单结构',
        subtitle: '像用手机一样顺滑的佳能全触屏逻辑，三分钟学会全部常用设置',
        applicableSeries: 'EOS R5 / R6 / R8 / R7 / R50 / R10 / PowerShot',
        menuPath: ['机背 Q 按钮 → 速控面板', 'MENU → 红色(拍摄) / 紫色(AF对焦) / 蓝色(回放) / 黄色(设置)', '黄色扳手 → 显示模式：引导 vs 标准'],
        inlineVisual: 'canon-q',
        content: {
          whatIsIt:
            '佳能菜单是三大厂里公认对零基础最友好的体系：顶部大标签按颜色严格分工（红=拍照片、紫=管对焦、蓝=回放修剪、黄=机器设置、绿=自定义按键与我的菜单），并且全屏每一项都能直接用手指点触修改。',
          whatDoesItDo:
            '结合佳能核心的【Q 速控按键】，拍摄界面按一下 Q 立刻弹出所有核心参数方块，手指点哪一项就直接转拨轮或滑动改变，零学习成本。',
          whyLearnIt:
            '如果你买的是佳能 R50 或 R10，出厂可能默认开启了“引导界面”，把很多进阶参数藏起来了；学会切回“标准菜单”并熟练操作 Q 菜单，你才真正解锁全功能佳能相机。',
          howToOperate: [
            '在拍摄取景画面按一下机背的【Q】物理按键（或直接用手指点屏幕左上角 Q 图标），对照上方“Canon 佳能 Q 速控菜单模拟器”试着点击画质、测光与照片风格。',
            '按【MENU】键进入总菜单，可以通过顶部彩色大图标直接触屏点击切换分类。',
            '如果你的是 R50/R10 等入门机型想看详细参数：进入黄色扳手菜单把【菜单显示 / 拍摄模式引导】改为“标准”，界面就会变得一目了然。',
          ],
          realWorldUse:
            '给镜头最前面那个带有菱格纹路的“RF 镜头控制环”在自定义菜单里绑定成“曝光补偿”或“ISO”——左手托镜头顺手拧一格就能直接调整画面亮度，手感极佳！',
          commonMistakes: [
            '在标准视频模式与普通拍照模式下，红色菜单里的内容是不一样的，调视频分辨率要先拧到视频档再按 MENU。',
            '找不到某个灰色不能点的选项：佳能把当前模式不支持的选项直接变灰或干脆隐藏（例如在绿色 A+ 全自动档下，紫色 AF 菜单几乎完全隐藏，切到 Av/Tv/M 就会全部出现）。',
          ],
        },
        modelDifferences:
          'R5 / R5 II 无实体模式转盘，需要按 MODE 键配拨轮；R6 II 与 R8 带有左肩拍照/视频切换拨杆；R50 只有一个主拨轮，M 档需按特定键切换控制光圈与快门。',
        manualCheckNote: '部分入门机型引导界面选项名称略有差异，具体请核对对应型号《高级用户指南》。',
        relatedGlossaryIds: ['glossary-mode-dial', 'glossary-ev-comp'],
      },
      {
        id: 'canon-2',
        brandId: 'canon',
        category: '对焦与追踪',
        title: '佳能全像素双核对焦：Servo AF、眼睛检测与主体追踪实战',
        subtitle: '看懂 ONE SHOT 与 SERVO 区别，以及佳能特有的“整个区域+局部扩展”逻辑',
        applicableSeries: 'EOS R 全系列微单',
        menuPath: ['Q / 紫色 AF1 → 自动对焦操作 (ONE SHOT / SERVO)', '紫色 AF1 → 自动对焦区域 (定点/单点/扩展/整个区域)', '紫色 AF1 → 检测的被摄体 (人物/动物/车辆/自动) + 眼睛检测'],
        content: {
          whatIsIt:
            '佳能在对焦里把其他家叫 AF-S 的模式称为【ONE SHOT（单次自动对焦）】，把 AF-C 称为【SERVO（伺服连续自动对焦）】。依托全像素双核 CMOS AF II 技术，EOS R 机身几乎全屏幕都布满密密麻麻的对焦点。',
          whatDoesItDo:
            '开启 SERVO 伺服对焦和“人物/动物检测 + 眼睛检测”后，只要人或宠物入画，屏幕上会跳出高精度的白色或蓝色眼部锁定框实时咬住移动焦点。',
          whyLearnIt:
            '很多从其他品牌转佳能或新手朋友进菜单找半天找不到“AF-C”在哪——原来在佳能家它叫 SERVO；另外佳能“单点”和“整个区域追踪”的配合有一套非常顺手的触摸拖拽技巧。',
          howToOperate: [
            '按 Q 菜单，将第一项对焦操作从 ONE SHOT 切换为【SERVO】（拍静物风光切回 ONE SHOT）。',
            '按 Q 菜单或进紫色【AF1】，打开【检测的被摄体】选为“人物”（或动物/自动），并确认【眼睛检测】为“启用”。',
            '实用神技——【触摸和拖拽自动对焦】：进紫色 AF 菜单开启此功能并将有效区域设为“右侧”，当你把眼睛贴在电子取景器（EVF）里拍照时，用右手大拇指直接在黑屏的 LCD 右半边滑动，就能像笔记本触摸板一样在取景器里指哪打哪！',
          ],
          realWorldUse:
            '日常拍人像建议开“整个区域自动对焦 + 人物检测 + SERVO”；如果背景有很多路人或者前面有花草，点选“单点自动对焦”配合屏幕“追踪”开关，对中谁再开启追踪锁死他！',
          commonMistakes: [
            '没注意看镜头上（部分 RF 镜头）有没有 AF/MF 切换开关，或没把机身紫色菜单里的对焦区域切换到可追踪模式，以为眼睛识别失灵。',
            '使用 ONE SHOT 单次对焦配大光圈抓拍走动孩子，导致焦点留在孩子两步前的位置。',
          ],
        },
        modelDifferences:
          'R6 II / R8 / R5 II / R7 / R50 搭载更先进的“自动”主体识别（可自动识别马匹、火车、飞机并增加左右眼优先切换）；初代 EOS R 追踪能力相对基础。',
        manualCheckNote: '如使用旧款单反 EF 镜头转接，高速连拍速度与部分追踪响应可能受旧马达速度影响。',
        relatedGlossaryIds: ['glossary-af-modes', 'glossary-eye-af'],
      },
      {
        id: 'canon-3',
        brandId: 'canon',
        category: '曝光与色彩',
        title: '佳能照片风格 (Picture Style)、自动亮度优化与 RAW/C-RAW',
        subtitle: '充分发挥佳能享誉业界的直出人像肤色优势，同时用 C-RAW 省下一半空间',
        applicableSeries: 'EOS R 全系列',
        menuPath: ['Q → 照片风格 (自动 / 标准 / 人像 / 风光 / 中性)', 'Q → 图像画质 (RAW / C-RAW / L JPEG)', '红色拍摄菜单 → 自动亮度优化 (ALO) & 高光色调优先'],
        content: {
          whatIsIt:
            '“照片风格（Picture Style）”是佳能控制直出照片色彩与肤色红润度的核心；而【C-RAW】是佳能特有的轻量化压缩 RAW 格式，文件体积比标准 RAW 小大约 40%–50%，但保留几乎相同的后期调整空间。',
          whatDoesItDo:
            '选对“人像”风格配合“自动亮度优化”，佳能直出的人像肤色自然红润不蜡黄；选 C-RAW 则让你一张存储卡能拍将近两倍数量的底片，高速连拍缓存也更持久。',
          whyLearnIt:
            '很多新手盲目开启“高光色调优先（D+）”却不知道它会把最低 ISO 锁在 200；或者用标准大 RAW 把卡很快就拍满。了解这些佳能专属设置能立刻优化体验。',
          howToOperate: [
            '按 Q 菜单，点开【图像画质】：建议设置为【C-RAW + L（精细锯齿圆弧 JPEG）】。既省空间又兼顾直出和后期。',
            '点开【照片风格】：日常扫街用“标准(S)”或“自动(A)”；专拍小姐姐人像切换到【人像(P)】，佳能会自动柔和皮肤质感并让肤色更透亮；拍风景换【风光(L)】蓝天绿草更浓郁。',
            '【白平衡】里建议尝试佳能特有的两种自动白平衡：在室内黄灯下想保留暖意氛围选【AWB 氛围优先】，想把皮肤拍白净冷清选【AWB 白色优先】。',
          ],
          realWorldUse:
            '户外拍人像直出秘籍：照片风格选【人像】，自动亮度优化选【弱】或【标准】，白平衡选【AWB 白色优先】并在偏移里稍微向洋红/琥珀微调 1 格，绝大多数场景直出原图就能直接发圈。',
          commonMistakes: [
            '打开了红色菜单里的“高光色调优先 (D+)”后奇怪为什么 ISO 最小只能调到 200 降不到 100（D+ 工作原理就是强制留一档高光余量，正常日常拍摄可保持关闭）。',
            '在高速连拍时因为选了普通大体积 RAW 导致按几下就卡壳写卡（换用 C-RAW 连拍张数会暴增）。',
          ],
        },
        modelDifferences:
          'R5 / R6 / R8 / R7 / R50 均支持 C-RAW 格式；部分早期机身（如部分 PowerShot 或老入门单反）仅支持标准 RAW。',
        manualCheckNote: '照片风格内按 INFO 键可微调锐度、反差、饱和度与色调，切记调整后记录自己的数值。',
        relatedGlossaryIds: ['glossary-raw', 'glossary-white-balance', 'glossary-metering'],
      },
      {
        id: 'canon-4',
        brandId: 'canon',
        category: '视频与自定义',
        title: '佳能视频设置、C-Log 3 基础与镜头防抖 / 自定义按键',
        subtitle: '用好佳能视频过采样 4K、防抖协同与 M-Fn / AF-ON 快捷键',
        applicableSeries: 'EOS R5 / R6 系列 / R8 / R7 / R50',
        menuPath: ['视频模式 → 红色菜单 → 短片记录画质 (4K / FHD)', '红色菜单 → Canon Log 设置 (关 / C-Log 3)', '黄色扳手 / 绿色自定义 → 自定义按钮'],
        content: {
          whatIsIt:
            'EOS R 系列中高端机型（如 R6 II、R8、R7、R5）支持 6K/7K 超采样无裁切 4K 视频与 10bit 4:2:2 的【Canon Log 3】专业灰片；同时佳能还提供了机身防抖（部分机型）、镜头光学防抖 IS 与数码短片防抖三合一协同。',
          whatDoesItDo:
            '超采样 4K 让视频画质极度锐利细节丰富；Canon Log 3 比早期的老 C-Log 更好调色且宽容度更高；而自定义按钮能让你顺手一键切换拍照参数与视频设置。',
          whyLearnIt:
            '入门款（如 R50）并没有 Canon Log，但有极好用的 HDR PQ 或直接直出模式；而有 C-Log 3 的机型如果不注意最低基准 ISO（C-Log 3 下通常提高到 ISO 800）和开启“视景辅助”，拍出来很容易曝光判断失误。',
          howToOperate: [
            '拍摄日常直出视频：先切到视频模式，推荐设【4K-U 25.00P（国内防频闪）或 50.00P】，音频确认开启【手动录音电平】防止风大爆音，Canon Log 保持【关】。',
            '进阶启用 Canon Log 3（R6 II / R8 / R7 / R5 等支持机型）：在红色菜单打开【Canon Log 设置 → Canon Log 3】，色彩空间选 Cinema Gamut 或 BT.709，并务必把【视景辅助（View Assist）】设为“开”，这样屏幕会显示正常色彩供你判断曝光。',
            '防抖配合：拍照片手持打开镜头 IS 开关；上三脚架拍长曝时记得拨动镜头侧边的【IS 开关 → OFF】（这会自动同步关闭机身防抖）。',
            '自定义按键推荐：将快门旁小巧的【M-Fn】设为一键切换“ISO / 驱动 / 对焦方式”，或将录制按钮在拍照模式下设为自定义对焦模式切换。',
          ],
          realWorldUse:
            '用 R8 / R6 II 拍日常高画质直出旅行片，根本不用开 C-Log 3，直接用 4K 25p + 照片风格“人像/标准”配合镜头控制环调曝光，剪映导入秒出片。',
          commonMistakes: [
            '打开 Canon Log 3 后却没打开“视景辅助”，看着屏幕灰淡一片一直减曝光导致素材欠曝严重噪点炸裂。',
            '使用无机身防抖机型（如 R8 / R50）搭配无 IS 定焦头（如 RF 50mm f/1.8）边走边拍视频，仅靠数码防抖强行稳画面会有裁剪和果冻感——这种组合更适合站定拍或上稳定器。',
          ],
        },
        modelDifferences:
          'EOS R50 不支持 Canon Log 3；EOS R8、R6 II、R7、R5 均支持 10bit 4:2:2 Canon Log 3。机身内置机械防抖(IBIS)仅 R5/R6/R7 系列具备，R8/R50/R10 无机身防抖。',
        manualCheckNote: '各机型 4K 高帧率模式下的裁切系数与连续录制散热时长，请参考官方手册规格表。',
        relatedGlossaryIds: ['glossary-log', 'glossary-video-fps'],
      },
    ],
  },

  // ==================== 3. NIKON ====================
  {
    id: 'nikon',
    name: 'Nikon 尼康相机学院',
    englishName: 'Nikon Z Academy',
    tagline: '深入尼康 i 菜单 12 宫格、经典 3D 跟踪、优化校准滤镜与 N-Log 实操体系',
    accentHex: '#FACC15',
    quickMenuName: 'i 菜单（i-Menu）',
    quickMenuDesc: '按下机背“i”按钮直接浮现半透明 12 宫格快捷设置栏，全触控点击或转前后拨轮一秒改好图像品质、AF区域与优化校准。',
    dialLogicSummary: '极度符合直觉的双拨轮+正面 Fn1 / Fn2 无名指中指自定义快捷键（中高端 Z 机身）；Z f 等复古机型另配有经典机械 ISO/快门/曝光补偿转盘。',
    seriesList: [
      'Z5 系列 (Z5)',
      'Z6 系列 (Z6 / Z6 II / Z6 III)',
      'Z7 系列 (Z7 / Z7 II)',
      'Z8 / Z9 旗舰系列',
      'Zf / Zfc 复古系列',
      'Z50 系列 (Z50 / Z50 II / Z30)',
    ],
    models: [
      {
        id: 'nikon-z63',
        brandId: 'nikon',
        name: 'Nikon Z6 III / Z6 II',
        series: 'Z6 系列',
        sensor: '2450万部分堆栈式(III代) / 背照式(II代) 全画幅',
        targetUser: '拍照视频全能高画质均衡用户',
        menuStyle: '尼康经典垂直大类菜单（拍照/视频/自定义/设定/润饰）',
        highlights: ['Z6 III 支持 6K N-RAW 与高亮度全向翻转屏', 'EXPEED 7 芯片赋予极强 3D 跟踪与人物/动物/车辆自动识别'],
        cautionNote: '一代 Z6 / Z6 II 使用 EXPEED 6 处理器，没有 Z6 III / Z8 / Zf 上的“3D 跟踪”和 9 种主体自动侦测模式。',
      },
      {
        id: 'nikon-z8-z9',
        brandId: 'nikon',
        name: 'Nikon Z8 / Z9',
        series: 'Z8 / Z9 旗舰系列',
        sensor: '4571万高速堆栈式全画幅',
        targetUser: '专业商业、生态打鸟与顶级视频创作',
        menuStyle: '全尺寸专业垂直菜单 + 发光按键（暗夜好用）',
        highlights: ['无机械快门全电子高速同步与无黑屏取景', '内置机械传感器防尘保护罩(Z8/Z9支持)', '内录 8K N-RAW 与 ProRes'],
        cautionNote: '左肩拥有四叶草独立模式/释放/测光快捷按钮组合，按键数量多，上手需熟悉组合键操作。',
      },
      {
        id: 'nikon-zf',
        brandId: 'nikon',
        name: 'Nikon Zf',
        series: 'Zf 复古系列',
        sensor: '2450万全画幅 (EXPEED 7)',
        targetUser: '热爱机械手感、街拍与黑白直出摄影师',
        menuStyle: '现代 Z 菜单 + 实体物理拨盘协同',
        highlights: ['实体快门、ISO、曝光补偿拨盘与黑白拨杆(B&W)', '8档防抖+像素位移高分辨率', '支持 3D 跟踪与丰富云创色彩配方'],
        cautionNote: '如果顶部机械转盘拨到了具体数值（如快门 1/250），机身后拨轮就不再改快门，需先拧到 1/3STEP 才交还给拨轮控制。',
      },
      {
        id: 'nikon-z5-z50',
        brandId: 'nikon',
        name: 'Nikon Z5 / Z50 / Z50 II / Z30',
        series: 'Z5 / Z50 系列',
        sensor: '2430万全画幅(Z5) / 2090万 APS-C(Z50系)',
        targetUser: '高性价比全画幅(Z5)与轻便入门/Vlog(Z50 II/Z30)',
        menuStyle: '标准尼康垂直菜单',
        highlights: ['Z5 双 SD 卡槽全画幅门槛极亲民', 'Z50 II 升级 EXPEED 7 与产品展示模式及独立“优化校准”按钮'],
        cautionNote: 'Z50 / Z50 II / Z30 机身无内置五轴机械防抖（依赖带 VR 标识的尼康镜头提供防抖）；Z30 无电子取景器。',
      },
    ],
    lessons: [
      {
        id: 'nikon-1',
        brandId: 'nikon',
        category: '机身与菜单',
        title: '尼康机身按键特色、i 菜单与五大分类 MENU 系统',
        subtitle: '认识手柄内侧的 Fn1/Fn2 神键与半透明 i 菜单 12 格高效逻辑',
        applicableSeries: 'Z5 / Z6 / Z7 / Z8 / Z9 / Zf / Z50 系列',
        menuPath: ['机背右下 i 按钮 → 12 宫格快捷面板', 'MENU → 自定义设定 f1/f2 (自定义 i 菜单与按钮)', 'MENU → 我的菜单（绿色星标）'],
        inlineVisual: 'nikon-i',
        content: {
          whatIsIt:
            '尼康 Z 系列把最常用的 12 项功能统一塞进了按【i】键弹出的“i 菜单”里；更妙的是，尼康在机身正面卡口旁边设计了两颗大按钮——【Fn1】和【Fn2】，正好落在你握住手柄时右手中指和无名指的自然指尖下！',
          whatDoesItDo:
            '通过 i 菜单，你在不遮挡取景画面中心的前提下直接触控或拨轮调参数；而正面的 Fn1/Fn2 让你只靠右手就能一秒完成“切换对焦模式”或“开闭白平衡”。',
          whyLearnIt:
            '尼康的 MENU 总菜单里“铅笔自定义设定菜单（a/b/c/d/e/f/g 分组）”非常详尽专业，新手很容易被几十个子编号吓到。学会先掌握 i 菜单和绿色“我的菜单”，就能绕开 90% 的复杂细节。',
          howToOperate: [
            '按机背右侧的【i】键呼出 12 宫格，试着点击上方“Nikon 尼康 i 菜单模拟器”里的每一格查看含义。',
            '记住尼康独有的“按住键+转拨轮”哲学：很多机身正面的 Fn 键或机背 AF/ISO 键，操作方式是“按住它不放，同时转前后拨轮”（也可以在菜单 f 里改成按一下锁定不用一直按）。',
            '进入【MENU → 铅笔图标(自定义设定) → f1 自定义 i 菜单】，把你最常用的功能（如图像品质、优化校准、AF 区域、主体侦测）放进去，另外把照片和视频两套 i 菜单分别排好。',
          ],
          realWorldUse:
            '把正面的【Fn1】保持或设为“对焦模式/AF 区域模式”：按住 Fn1，右手食指转前拨轮切 AF-S/AF-C，拇指转后拨轮切单点/3D跟踪，全程眼睛不用离开取景器一秒！',
          commonMistakes: [
            '在 Zf 复古机身上把 ISO 拨盘拧到 400 却忘了还开了自动 ISO，或者把快门拨盘设成 1/250 却奇怪后拨轮怎么调不动快门。',
            '遇到视频功能灰掉不能点：先确认镜头卡口旁或屏幕开关已切到“摄像机小图标”视频模式。',
          ],
        },
        modelDifferences:
          'Z50 / Z30 的部分常用设定集中在侧面或屏幕触摸图标上；Z8 / Z9 取消模式转盘改用 MODE 按键配拨轮；Z50 II 在机顶新增了一颗独立的“优化校准（色彩滤镜）”物理按键。',
        manualCheckNote: 'Z6 / Z7 一代与 Z6 III / Z8 / Zf 在自定义菜单编号顺序上有微小调整，以具体机型《参考指南》为准。',
        relatedGlossaryIds: ['glossary-dials', 'glossary-af-area'],
      },
      {
        id: 'nikon-2',
        brandId: 'nikon',
        category: '对焦与追踪',
        title: '尼康对焦铁律：AF-S/AF-C、主体侦测与经典 3D 跟踪',
        subtitle: '用好单点、宽区域、对象跟踪与新一代 EXPEED 7 机型的 3D 跟踪',
        applicableSeries: 'Z5 / Z6 / Z7 / Z8 / Z9 / Zf / Z50 系列',
        menuPath: ['i 菜单 → 对焦模式 (AF-S / AF-C)', 'i 菜单 → AF 区域模式 (微点/单点/动态/宽区域/3D跟踪/自动)', 'i 菜单 → AF 主体侦测选项 (自动/人物/动物/交通工具)'],
        content: {
          whatIsIt:
            '尼康把传统单反时代声名赫赫的“3D 跟踪（3D-Tracking）”引入了新一代 Z 机身（Z9、Z8、Zf、Z6 III、Z50 II），搭配 9 种对象自动侦测（人物、猫狗、鸟类、汽车、摩托车、自行车、火车、飞机）。',
          whatDoesItDo:
            '开启 AF-C + 3D 跟踪（或老一代 Z5/Z6 II 的“对象跟踪”框），你可以把小框摆在目标头上半按快门锁住，随后即使目标上下左右跑动或你自己重新构图，焦点框都会像黏在上面一样紧咬眼睛。',
          whyLearnIt:
            '尼康给足了极其精细的方框层级：从极小的“微点 AF”到大小可自定义的“宽区域 C1/C2”。理解何时用 3D 跟踪、何时用窄区域，能让废片率断崖式下降。',
          howToOperate: [
            '按下【i】菜单，把对焦模式选为【AF-C】。',
            '点开【AF 主体侦测选项】：EXPEED 7 新机建议直接选【自动】或指定【人物/动物】；较早的 Z5/Z6 II/Z50 一代机型在宽区域(L)或自动区域里选择“人物/动物眼部检测”。',
            '如果使用 Z8 / Z9 / Zf / Z6 III / Z50 II：把【AF 区域模式】设为【3D 跟踪】，把小灰框对准主体眼睛半按快门即可追踪；如果是 Z5 / Z6 II 一代：在“自动区域 AF”下按【OK】键可调出白色“对象跟踪”框来锁定任意目标！',
          ],
          realWorldUse:
            '拍公园奔跑的小朋友：设定 AF-C + 3D 跟踪（或宽区域 L）+ 人物识别 + 高速连拍，同时在菜单 a3 把“锁定的跟踪对焦响应”稍微调稳一点，防止有人突然从镜头前走过把焦点抢走。',
          commonMistakes: [
            '在 Z5 / Z6 II 等上一代机型上到处找“3D 跟踪”找不到——该功能从 EXPEED 7 世代（Z9/Z8/Zf/Z6 III/Z50 II）才重新回归无反，上一代可用“自动区域+按OK开启跟踪框”代替。',
            '拍风景微距时用了“微点 AF”结果忘记换回来，拍人像时一直只能慢速单次对焦（微点 AF 仅支持 AF-S）。',
          ],
        },
        modelDifferences:
          'Z9 / Z8 / Zf / Z6 III / Z50 II 搭载 EXPEED 7 处理器支持 3D 跟踪与自定义宽区域(C1/C2)；Z5 / Z6 / Z6 II / Z7 II / Z50 一代采用宽区域(S/L)及 OK 键对象跟踪。',
        manualCheckNote: '部分二代机型（Z6 II / Z7 II）需升级后期固件才获得更优人眼/宠物低光照识别表现，建议保持官方最新固件。',
        relatedGlossaryIds: ['glossary-af-modes', 'glossary-eye-af', 'glossary-af-area'],
      },
      {
        id: 'nikon-3',
        brandId: 'nikon',
        category: '曝光与色彩',
        title: '测光（含亮部重点）、优化校准 (Picture Control) 与 NEF(RAW)',
        subtitle: '用“亮部重点测光”保住高光不过曝，以及尼康通透锐利色彩直出技巧',
        applicableSeries: 'Nikon Z 全系列',
        menuPath: ['i 菜单 → 测光 (矩阵 / 中央重点 / 点 / 亮部重点)', 'i 菜单 → 优化校准 (SD/NL/VI/MC/PT/创意)', 'i 菜单 → 图像品质 (NEF+FINE*)'],
        content: {
          whatIsIt:
            '尼康有三样非常实用的专属法宝：① 独有的【亮部重点测光】专门防止舞台和逆光死白；② 【优化校准（Picture Control）】直出色彩预设（支持机身滤镜与云端滤镜配方导入）；③ 被称为【NEF】的尼康专属 RAW 格式（后期拉暗部极其强悍）。',
          whatDoesItDo:
            '哪怕直接 JPEG 直出，选对优化校准人像预设皮肤也通透立体；而如果开启 NEF(RAW)，尼康极佳的传感器宽容度几乎能从全黑照片里救回所有建筑细节。',
          whyLearnIt:
            '尼康白平衡有三个细分的自动模式（AUTO0/1/2），优化校准里还藏着各种“创意优化校准”胶片色——不翻出来用实在太可惜了。',
          howToOperate: [
            '按【i】键进【图像品质】，建议选【RAW + JPEG fine*】（注意带星号 * 的“画质优先”比普通 FINE 更清晰）。进入菜单图像区域确认 NEF 记录为无损压缩或高效率星号(新机)。',
            '点开【优化校准】：日常用 SD 标准；拍风光换 VI 鲜艳；拍人像换【PT 人像】（新一代 Zf / Z6 III / Z50 II 还专门增加了【平调人像（Rich Tone Portrait）】肤质细节极其丝滑，另有超好玩的“创意优化校准”如炭黑、早晨、牛仔蓝等直出滤镜）。',
            '白平衡推荐：想拍得白皙冷清用【AUTO0 保留白色】；通用选【AUTO1 标准】；日落或室内咖啡馆保留温暖气氛选【AUTO2 保留暖色】。',
          ],
          realWorldUse:
            '拍夜间演唱会、舞台演出或逆光剪影时，把【测光模式】切成尼康特有的【亮部重点测光】！相机会瞬间压低高光让歌手脸部和婚纱蕾丝绝对不过曝炸白，暗部留给 NEF 后期轻拉即可。',
          commonMistakes: [
            '开了亮部重点测光忘记换回“矩阵测光”，结果白天日常拍人物逆光时画面整体压得特别暗。',
            '找照片修图软件时发现文件后缀是 .NEF 打不开——.NEF 就是尼康的标准 RAW 文件，用 Lightroom / 尼康免费官方尼康工坊（NX Studio）就能直接打开。',
          ],
        },
        modelDifferences:
          '“平调人像（Rich Tone Portrait）”及“高效率 RAW★”目前主要在 Z9 / Z8 / Zf / Z6 III / Z50 II 等新机型提供；Z5 / Z50 一代提供 14bit/12bit 无损压缩 NEF。',
        manualCheckNote: '“尼康云创（Nikon Imaging Cloud）”直出色彩配方下载功能仅适配 Z6 III、Z50 II 等特定新机型，详见尼康官网说明。',
        relatedGlossaryIds: ['glossary-raw', 'glossary-metering', 'glossary-white-balance'],
      },
      {
        id: 'nikon-4',
        brandId: 'nikon',
        category: '视频与自定义',
        title: '尼康视频设置、N-Log 基础与减震 VR / 自定义控制',
        subtitle: '理清 N-Log、SDR、HLG 色调模式差异，掌握 Z 系列高效率视频录制',
        applicableSeries: 'Z5 / Z6 / Z7 / Z8 / Z9 / Zf / Z50 系列',
        menuPath: ['切换视频模式 → MENU → 视频拍摄菜单 → 视频文件类型 & 画面尺寸/帧频', '视频拍摄菜单 → 色调模式 (SDR / HLG / N-Log)', '自定义设定 → g 视频自定义控制'],
        content: {
          whatIsIt:
            '在尼康新一代机型（Z9、Z8、Zf、Z6 III、Z50 II）里，尼康大幅强化了视频能力，甚至把 10bit H.265、N-Log 与高码率内录直接下放给更多机型。',
          whatDoesItDo:
            '让你在拍普通 SDR 直出视频和专业 10bit N-Log 调色视频之间按需切换，并通过独立的【g 视频自定义设定】把照片和视频按键逻辑完全隔离开。',
          whyLearnIt:
            '早期尼康 Z5 / 初代 Z50 / Z6 II（机内）仅支持 8bit SDR 视频，而新机型支持 10bit N-Log。分清你手中机型支持的色调模式，才能不踩“伪 Log”或格式兼容性坑。',
          howToOperate: [
            '先拨动开关切到【视频录制模式】：新手直出选色调模式【SDR】，文件类型选 H.264/H.265 8bit MP4 或 MOV，分辨率 4K 25p/30p，完全不用后期即可在手机播放。',
            '如果你的机身支持机内 10bit N-Log（如 Z8、Z9、Zf、Z6 III、Z50 II）：把视频文件类型设为【H.265 10bit (MOV)】，色调模式选【N-Log】，然后务必进自定义设定【g13/查看辅助】开启【查看辅助（View Assist）】让屏幕还原出正常反差色彩（方便监看）。',
            '防抖设置（VR 减震）：拍静态访谈手持选【正常(Normal)】；大幅度跟着汽车、运动奔跑摇拍选【运动(Sport)】画面更顺畅无拉扯；架上三脚架请切到【关】。',
          ],
          realWorldUse:
            '用尼康 Z6 III / Zf 拍日常 Vlog：色调选 SDR + 优化校准“平面(FL)”或“人像(PT)”，打开电子减震 + 正常 VR，4K 50p 丝滑流畅又省去后期还原灰片的漫长等待。',
          commonMistakes: [
            '在电脑剪辑软件里直接导入 Z8/Z6 III 的 N-RAW 找不到缩略图或极其卡顿——新手拍调色视频用 H.265 10bit N-Log 就已经足够绰绰有余，N-RAW 体积巨大需要高配电脑。',
            '打开“电子减震”配合超广角视频拍得太靠近边缘，注意电子防抖会有约 1.25x 轻微裁切，自拍留出足够臂长。',
          ],
        },
        modelDifferences:
          'Z5 拍摄 4K 视频存在约 1.7x 画面裁切且无 10bit N-Log；Z6 II 机内仅 8bit（外录可出 10bit）；Z8 / Z9 / Zf / Z6 III / Z50 II 均支持机内 10bit N-Log。',
        manualCheckNote: '各机型 N-Log 下对应的起始最低原生 ISO 与斑马纹阈值建议查阅对应机型《参考指南》。',
        relatedGlossaryIds: ['glossary-log', 'glossary-bit-depth', 'glossary-video-fps'],
      },
    ],
  },
];

export interface CrossBrandComparisonRow {
  feature: string;
  sony: string;
  canon: string;
  nikon: string;
}

export const CROSS_BRAND_COMPARISONS: CrossBrandComparisonRow[] = [
  { feature: '光圈优先档位名', sony: 'A', canon: 'Av', nikon: 'A' },
  { feature: '快门优先档位名', sony: 'S', canon: 'Tv', nikon: 'S' },
  { feature: '单次自动对焦', sony: 'AF-S', canon: 'ONE SHOT', nikon: 'AF-S' },
  { feature: '连续自动对焦', sony: 'AF-C', canon: 'SERVO', nikon: 'AF-C' },
  { feature: '常用全屏多区测光', sony: '多重测光', canon: '评价测光', nikon: '矩阵测光' },
  { feature: '快捷参数菜单键', sony: 'Fn 菜单', canon: 'Q 速控菜单', nikon: 'i 菜单' },
  { feature: '直出色彩预设体系', sony: '创意外观 / 创意风格', canon: '照片风格 Picture Style', nikon: '优化校准 Picture Control' },
  { feature: 'RAW 原始文件后缀', sony: '.ARW', canon: '.CR3 (含C-RAW)', nikon: '.NEF' },
  { feature: '防抖功能名称', sony: 'SteadyShot (OSS镜头)', canon: 'IBIS / IS', nikon: 'VR 减震' },
  { feature: '专业灰片视频曲线', sony: 'S-Log3 / S-Cinetone', canon: 'Canon Log 3', nikon: 'N-Log' },
];
