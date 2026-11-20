// 星球数据统一存放文件，index / detail / warehouse 三个页面共用
const planetData = [
    {"id":"p01","title":"熔岩原星｜卡伦","no":"PL-001","price":"¥572,149,362","img":"https://picsum.photos/seed/planet01/600/400","desc":"地表布满巨型熔岩裂隙，火山持续喷发，富含稀有重元素，适合建立高端资源冶炼基地。"},
    {"id":"p02","title":"冰晶世界｜诺娃","no":"PL-002","price":"¥618,274,951","img":"https://picsum.photos/seed/planet02/600/400","desc":"整颗星球被千米厚冰壳包裹，冰层之下存在超大地下海洋，蕴藏纯净水源与冰封古生物遗迹。"},
    {"id":"p03","title":"沙尘荒漠｜瑞克斯","no":"PL-003","price":"¥539,174,028","img":"https://picsum.photos/seed/planet03/600/400","desc":"永恒沙尘暴笼罩大地，地下岩层埋藏大量金属矿脉，适合自动化无人开采作业。"},
    {"id":"p04","title":"气态风暴星｜奥鲁斯","no":"PL-004","price":"¥742,891,635","img":"https://picsum.photos/seed/planet04/600/400","desc":"巨型气态行星，上层大气拥有稳定氦-3富集带，是星际聚变能源的优质供给源。"},
    {"id":"p05","title":"环带岩石星｜菲拉","no":"PL-005","price":"¥663,482,719","img":"https://picsum.photos/seed/planet05/600/400","desc":"拥有细碎岩石星环，地表多裸露结晶岩层，星光照射下全域散发淡紫色辉光。"},
    {"id":"p06","title":"丛林水世界｜莉恩","no":"PL-006","price":"¥817,392,046","img":"https://picsum.photos/seed/planet06/600/400","desc":"全域温暖湿润，巨型外星植被覆盖陆地，水系交错，生态体系完整，适合科研观测。"},
    {"id":"p07","title":"死寂遗迹星｜莫格","no":"PL-007","price":"¥702,481,935","img":"https://picsum.photos/seed/planet07/600/400","desc":"远古文明消亡后的废墟星球，遍布未知遗迹，留存大量失落科技碎片，考古价值极高。"},
    {"id":"p08","title":"磁旋星｜泽恩","no":"PL-008","price":"¥551,837,294","img":"https://picsum.photos/seed/planet08/600/400","desc":"磁场强度远超常规行星，极光常年铺满天空，可利用天然磁场搭建星际信号中转塔。"},
    {"id":"p09","title":"硫黄热星｜沃拉","no":"PL-009","price":"¥683,927,415","img":"https://picsum.photos/seed/planet09/600/400","desc":"大气充满硫化物，地表热泉不断喷涌，地热资源充沛，适合高温工业项目落地。"},
    {"id":"p10","title":"浮空岩星｜希尔","no":"PL-010","price":"¥774,182,639","img":"https://picsum.photos/seed/planet10/600/400","desc":"低重力环境，大量巨型岩石山体悬浮半空，地貌奇幻，适合建造悬空观景空间站。"},
    {"id":"p11","title":"暗影寒星｜库洛","no":"PL-011","price":"¥513,729,486","img":"https://picsum.photos/seed/planet11/600/400","desc":"长期处于恒星背光轨道，温度极低，地表覆盖深色碳冰，几乎没有可见光辐射。"},
    {"id":"p12","title":"荧光菌星｜米娅","no":"PL-012","price":"¥846,291,735","img":"https://picsum.photos/seed/planet12/600/400","desc":"全域发光菌类铺满地表，夜晚自带柔和荧光，生态独特，是生物学者重点考察目标。"},
    {"id":"p13","title":"硅晶星球｜塔利斯","no":"PL-013","price":"¥635,829,174","img":"https://picsum.photos/seed/planet13/600/400","desc":"地壳以单晶硅为主，遍地巨大晶体矿，是芯片与星际光学元件的优质原料产地。"},
    {"id":"p14","title":"潮汐双星A｜艾尔","no":"PL-014","price":"¥729,481,063","img":"https://picsum.photos/seed/planet14/600/400","desc":"和另一颗行星互相潮汐锁定，永远面对面，海面巨型潮汐浪持续循环，动力资源丰厚。"},
    {"id":"p15","title":"潮汐双星B｜贝拉","no":"PL-015","price":"¥731,928,465","img":"https://picsum.photos/seed/planet15/600/400","desc":"双星伴生的另一颗星球，地表平缓，适合建设两颗星球之间的太空索道中转站。"},
    {"id":"p16","title":"碎壳矮星｜科恩","no":"PL-016","price":"¥508,274,619","img":"https://picsum.photos/seed/planet16/600/400","desc":"原始行星碎裂后残存核心，重力微弱，外壳破碎，采集难度高，稀有矿物密集。"},
    {"id":"p17","title":"星云浸润星｜纱拉","no":"PL-017","price":"¥882,746,193","img":"https://picsum.photos/seed/planet17/600/400","desc":"包裹在彩色星云内部，天空常年弥散霞光，辐射温和，适合高端疗养基地建设。"},
    {"id":"p18","title":"盐海星球｜纳克","no":"PL-018","price":"¥604,827,391","img":"https://picsum.photos/seed/planet18/600/400","desc":"整片大陆被高浓度盐海覆盖，析出巨型盐晶岛屿，拥有大量盐湖化学资源。"},
    {"id":"p19","title":"风暴海洋星｜凯拉","no":"PL-019","price":"¥792,846,153","img":"https://picsum.photos/seed/planet19/600/400","desc":"几乎没有陆地，全域深海，海面永不停歇超级风暴，水下存在独特深海生物。"},
    {"id":"p20","title":"高地台原星｜霍顿","no":"PL-020","price":"¥563,829,471","img":"https://picsum.photos/seed/planet20/600/400","desc":"整片星球是连片巨型高台平原，地势平整稳定，地基条件优秀，适合大规模城市开发。"},
    {"id":"p21","title":"蛛网裂隙星｜瑟拉","no":"PL-021","price":"¥648,291,735","img":"https://picsum.photos/seed/planet21/600/400","desc":"地表如同蛛网遍布深邃峡谷裂隙，岩层富含贵金属，适合地下立体采矿工程。"},
    {"id":"p22","title":"紫晶巨岩星｜维恩","no":"PL-022","price":"¥759,182,463","img":"https://picsum.photos/seed/planet22/600/400","desc":"整颗星球由巨型紫晶岩体构成，晶体折射星光形成梦幻紫光，收藏价值极高。"},
    {"id":"p23","title":"永昼恒星伴星｜奥菲","no":"PL-023","price":"¥831,746,295","img":"https://picsum.photos/seed/planet23/600/400","desc":"永远被恒星照亮，没有黑夜，光照稳定充沛，适合大规模太阳能电站部署。"},
    {"id":"p24","title":"陨坑密集星｜格鲁","no":"PL-024","price":"¥527,481,936","img":"https://picsum.photos/seed/planet24/600/400","desc":"亿万年间持续遭受陨石撞击，地表遍布巨型撞击坑，保留完整太阳系早期演化证据。"},
    {"id":"p25","title":"气态环带星｜莉奥","no":"PL-025","price":"¥694,817,253","img":"https://picsum.photos/seed/planet25/600/400","desc":"多层彩色大气环带，气流平稳，无固态地表，适合悬浮浮空科研平台。"},
    {"id":"p26","title":"琥珀化石星｜亚德","no":"PL-026","price":"¥761,938,425","img":"https://picsum.photos/seed/planet26/600/400","desc":"远古生物被琥珀状树脂永久封存，地层大量古生物标本，古生物科研圣地。"},
    {"id":"p27","title":"冰火山星｜诺德","no":"PL-027","price":"¥584,729,163","img":"https://picsum.photos/seed/planet27/600/400","desc":"冰壳上不断喷发冰火山，喷出液氮与水冰，地质活动活跃，研究低温地质首选。"},
    {"id":"p28","title":"金砂荒漠星｜瑟恩","no":"PL-028","price":"¥803,746,192","img":"https://picsum.photos/seed/planet28/600/400","desc":"沙漠由金色金属砂组成，地表反光强烈，贵金属砂矿储量巨大。"},
    {"id":"p29","title":"双层大气星｜艾拉","no":"PL-029","price":"¥627,481,593","img":"https://picsum.photos/seed/planet29/600/400","desc":"拥有两层独立大气圈层，大气成分差异巨大，大气物理研究绝佳样本。"},
    {"id":"p30","title":"深渊海沟星｜凯伦","no":"PL-030","price":"¥718,294,653","img":"https://picsum.photos/seed/planet30/600/400","desc":"海洋深处存在万米级巨型海沟，海底热泉群落丰富，未知深海物种众多。"},
    {"id":"p31","title":"黑晶岩星｜泽洛","no":"PL-031","price":"¥546,827,913","img":"https://picsum.photos/seed/planet31/600/400","desc":"地表全部为黑色黑曜晶岩，坚硬致密，是星际装甲板材的顶级原材料。"},
    {"id":"p32","title":"暖温室卫星｜米洛","no":"PL-032","price":"¥857,193,624","img":"https://picsum.photos/seed/planet32/600/400","desc":"温室效应温和可控，温度适宜，氧气含量接近地球，改造移民潜力优秀。"},
    {"id":"p33","title":"脉冲伴星｜塔诺","no":"PL-033","price":"¥672,948,135","img":"https://picsum.photos/seed/planet33/600/400","desc":"伴随脉冲星运行，周期性接收脉冲辐射，适合高能物理观测实验。"},
    {"id":"p34","title":"苔原寒带星｜维洛","no":"PL-034","price":"¥593,746,281","img":"https://picsum.photos/seed/planet34/600/400","desc":"全域永久苔原，地表覆盖耐寒外星苔藓，生态安静，适合科研保护区。"},
    {"id":"p35","title":"熔岩湖星｜鲁恩","no":"PL-035","price":"¥782,914,635","img":"https://picsum.photos/seed/planet35/600/400","desc":"大陆之间是广阔熔岩湖，持续高温，能量密度极高，聚变配套工业基地优选。"},
    {"id":"p36","title":"云顶浮空星｜菲诺","no":"PL-036","price":"¥826,194,753","img":"https://picsum.photos/seed/planet36/600/400","desc":"厚重云层覆盖星球，云顶高度稳定，适合建设悬浮都市。"},
    {"id":"p37","title":"古环残迹星｜卡诺","no":"PL-037","price":"¥519,482,736","img":"https://picsum.photos/seed/planet37/600/400","desc":"曾经拥有完整行星环，现在只剩残碎环带，可研究行星环解体演化历史。"},
    {"id":"p38","title":"蓝藻海洋星｜艾诺","no":"PL-038","price":"¥657,291,843","img":"https://picsum.photos/seed/planet38/600/400","desc":"海洋遍布蓝色藻群，可以自主生成氧气，大气改造实验理想星球。"},
    {"id":"p39","title":"尖峰石林星｜瑟诺","no":"PL-039","price":"¥748,192,635","img":"https://picsum.photos/seed/planet39/600/400","desc":"千万座岩石尖峰如同石林耸立，地貌奇特，观光价值突出。"},
    {"id":"p40","title":"暗物质富集星｜诺伦","no":"PL-040","price":"¥874,291,635","img":"https://picsum.photos/seed/planet40/600/400","desc":"星球内部暗物质富集，引力场特殊，高能物理实验室重点选址。"},
    {"id":"p41","title":"晶洞星球｜维伦","no":"PL-041","price":"¥568,294,173","img":"https://picsum.photos/seed/planet41/600/400","desc":"地表遍布巨型天然晶洞，内部晶体成群，光学晶体原料储量惊人。"},
    {"id":"p42","title":"永夜森林星｜米伦","no":"PL-042","price":"¥708,193,642","img":"https://picsum.photos/seed/planet42/600/400","desc":"永久黑夜，森林依靠生物发光生存，独特黑暗生态系统，生物研究价值极高。"},
    {"id":"p43","title":"红雾气态星｜泽伦","no":"PL-043","price":"¥639,281,754","img":"https://picsum.photos/seed/planet43/600/400","desc":"红色浓雾笼罩整个星球，大气成分复杂，气态矿物提取前景广阔。"},
    {"id":"p44","title":"冰环岩石星｜艾登","no":"PL-044","price":"¥764,829,153","img":"https://picsum.photos/seed/planet44/600/400","desc":"拥有明亮冰质环带，地表多冰盖与裂谷，冰下液态水储量巨大。"},
    {"id":"p45","title":"机械遗迹星｜雷诺","no":"PL-045","price":"¥891,746,235","img":"https://picsum.photos/seed/planet45/600/400","desc":"远古机械文明遗迹遍布星球，巨型自动设施仍在运转，逆向工程潜力巨大。"},
    {"id":"p46","title":"浅海珊瑚星｜菲拉","no":"PL-046","price":"¥528,471,936","img":"https://picsum.photos/seed/planet46/600/400","desc":"浅海覆盖大片大陆，海底珊瑚礁生态繁盛，生物资源丰富。"},
    {"id":"p47","title":"烈焰环带星｜索恩","no":"PL-047","price":"¥681,937,425","img":"https://picsum.photos/seed/planet47/600/400","desc":"星球周围有燃烧状环带，地表火山活动剧烈，能量工业开发价值极高。"},
    {"id":"p48","title":"霜雾寒星｜莱拉","no":"PL-048","price":"¥736,284,915","img":"https://picsum.photos/seed/planet48/600/400","desc":"低温雾境星球，空气常年飘着冰晶雾，能见度低但风景梦幻。"},
    {"id":"p49","title":"金属氢巨星｜奥伦","no":"PL-049","price":"¥862,917,435","img":"https://picsum.photos/seed/planet49/600/400","desc":"高压大气内部存在大量金属氢，是未来超级能源候选材料。"},
    {"id":"p50","title":"绿洲岩岛星｜米娜","no":"PL-050","price":"¥574,829,163","img":"https://picsum.photos/seed/planet50/600/400","desc":"荒漠中散落巨型绿洲岩岛，淡水资源集中，适合建设小型生态据点。"},
    {"id":"p51","title":"星云碎片星｜希拉","no":"PL-051","price":"¥614,728,953","img":"https://picsum.photos/seed/planet51/600/400","desc":"仍在吸积星云碎片，表面不断增长新岩层，研究行星形成过程最佳对象。"},
    {"id":"p52","title":"双恒星行星｜凡恩","no":"PL-052","price":"¥728,491,635","img":"https://picsum.photos/seed/planet52/600/400","desc":"围绕两颗恒星运行，天空有两个太阳，光照变化复杂，生态适应能力极强。"},
    {"id":"p53","title":"辐射贫瘠星｜科拉","no":"PL-053","price":"¥509,172,846","img":"https://picsum.photos/seed/planet53/600/400","desc":"表面辐射极强，几乎没有生命，金属矿物不受生物扰动，开采条件特殊。"},
    {"id":"p54","title":"云海温室星｜泰拉","no":"PL-054","price":"¥817,462,935","img":"https://picsum.photos/seed/planet54/600/400","desc":"厚云层形成天然温室，温度稳定，降水充沛，农业开发条件优秀。"},
    {"id":"p55","title":"晶石草原星｜诺拉","no":"PL-055","price":"¥648,271,935","img":"https://picsum.photos/seed/planet55/600/400","desc":"草原中生长发光晶石草，白天吸收星光，夜晚释放柔和冷光。"},
    {"id":"p56","title":"深渊黑洞伴星｜泽拉","no":"PL-056","price":"¥918,274,635","img":"https://picsum.photos/seed/planet56/600/400","desc":"近距离环绕黑洞运行，时空扭曲明显，适合极端物理观测。"},
    {"id":"p57","title":"熔岩裂纹星｜盖恩","no":"PL-057","price":"¥537,481,926","img":"https://picsum.photos/seed/planet57/600/400","desc":"表面被熔岩裂纹切割成无数板块，地热持续释放，能源开采效率极高。"},
    {"id":"p58","title":"白霜冰晶星｜温娜","no":"PL-058","price":"¥702,948,153","img":"https://picsum.photos/seed/planet58/600/400","desc":"整个星球覆盖白霜冰晶，反射率极高，在恒星前形成明亮光斑。"},
    {"id":"p59","title":"气态甲烷星｜伊拉","no":"PL-059","price":"¥774,829,163","img":"https://picsum.photos/seed/planet59/600/400","desc":"大气富含甲烷，呈深蓝色，云层中存在复杂有机分子，生命起源研究重点。"},
    {"id":"p60","title":"古海洋遗迹星｜巴伦","no":"PL-060","price":"¥561,928,473","img":"https://picsum.photos/seed/planet60/600/400","desc":"远古海洋已经干涸，留下大片盐滩与海痕地貌，行星气候演化证据完整。"},
    {"id":"p61","title":"风暴雷暴星｜塞拉","no":"PL-061","price":"¥829,174,635","img":"https://picsum.photos/seed/planet61/600/400","desc":"常年超级雷暴，闪电能量巨大，可开发雷电能源站。"},
    {"id":"p62","title":"钻石冰晶星｜埃拉","no":"PL-062","price":"¥674,829,135","img":"https://picsum.photos/seed/planet62/600/400","desc":"高压条件下形成大量钻石冰晶，地表晶莹剔透，收藏与工业价值双高。"},
    {"id":"p63","title":"红矮星伴星｜奥纳","no":"PL-063","price":"¥739,281,645","img":"https://picsum.photos/seed/planet63/600/400","desc":"围绕红矮星运行，恒星活动频繁，耀斑辐射强，适合恒星物理研究。"},
    {"id":"p64","title":"冰裂水世界｜莱昂","no":"PL-064","price":"¥548,172,936","img":"https://picsum.photos/seed/planet64/600/400","desc":"冰壳遍布巨型裂隙，冰下海洋直接暴露，深海采样极为方便。"},
    {"id":"p65","title":"黄金陆海星｜西拉","no":"PL-065","price":"¥881,746,293","img":"https://picsum.photos/seed/planet65/600/400","desc":"大陆与海洋比例完美，地表资源均衡，被誉为星际地产黄金星球。"},
    {"id":"p66","title":"紫电雷暴星｜凡拉","no":"PL-066","price":"¥603,827,491","img":"https://picsum.photos/seed/planet66/600/400","desc":"紫色闪电贯穿云层，大气离子浓度高，离子工业材料丰富。"},
    {"id":"p67","title":"岩石喷泉星｜泰恩","no":"PL-067","price":"¥712,948,635","img":"https://picsum.photos/seed/planet67/600/400","desc":"地下压力将岩石喷泉喷向高空，形成独特地质景观，矿物分选条件优秀。"},
    {"id":"p68","title":"暗岩卫星｜克伦","no":"PL-068","price":"¥529,481,736","img":"https://picsum.photos/seed/planet68/600/400","desc":"反照率极低的暗色岩石卫星，表面富含碳质矿物，隐身观测条件好。"},
    {"id":"p69","title":"水晶光环星｜米拉","no":"PL-069","price":"¥847,291,635","img":"https://picsum.photos/seed/planet69/600/400","desc":"拥有水晶折射光环，天空会出现多重光晕，观光与科研价值并重。"},
    {"id":"p70","title":"火山链星球｜佐恩","no":"PL-070","price":"¥662,849,173","img":"https://picsum.photos/seed/planet70/600/400","desc":"赤道附近延绵万里火山链，熔岩矿脉连续分布，开采效率极高。"},
    {"id":"p71","title":"雪原苔巨星｜艾拉","no":"PL-071","price":"¥758,192,463","img":"https://picsum.photos/seed/planet71/600/400","desc":"冰雪与苔原交错，生态系统稳定，低温生物资源独特。"},
    {"id":"p72","title":"离子风暴星｜伦娜","no":"PL-072","price":"¥583,746,192","img":"https://picsum.photos/seed/planet72/600/400","desc":"离子风暴常年席卷全球，磁场强度惊人，可建造巨型磁能发电站。"},
    {"id":"p73","title":"绿洲沙漠星｜维娜","no":"PL-073","price":"¥701,829,463","img":"https://picsum.photos/seed/planet73/600/400","desc":"沙漠中存在稳定地下绿洲带，地下水资源丰富，适合殖民开发。"},
    {"id":"p74","title":"星云光明星｜霍拉","no":"PL-074","price":"¥836,291,745","img":"https://picsum.photos/seed/planet74/600/400","desc":"位于星云明亮区域，表面常年被彩色星光照亮，天文观测环境极佳。"},
    {"id":"p75","title":"玄武岩平原星｜格兰","no":"PL-075","price":"¥517,284,936","img":"https://picsum.photos/seed/planet75/600/400","desc":"大片玄武岩平原，地质稳定，地表平整，适合建设大型星际港口。"},
    {"id":"p76","title":"赤铁矿红巨星｜索拉","no":"PL-076","price":"¥649,172,835","img":"https://picsum.photos/seed/planet76/600/400","desc":"赤铁矿覆盖地表，呈浓郁红色，铁氧化物储量巨大。"},
    {"id":"p77","title":"冰雾气态星｜温伦","no":"PL-077","price":"¥784,921,635","img":"https://picsum.photos/seed/planet77/600/400","desc":"低温气态星，云层由冰晶构成，外观梦幻，大气成分适合氦氖提取。"},
    {"id":"p78","title":"古战场遗迹星｜马伦","no":"PL-078","price":"¥902,746,183","img":"https://picsum.photos/seed/planet78/600/400","desc":"远古星际战争遗迹遍布星球，残骸中仍有完整武器与舰船残骸。"},
    {"id":"p79","title":"浅滩群岛星｜艾拉","no":"PL-079","price":"¥558,172,943","img":"https://picsum.photos/seed/planet79/600/400","desc":"浅海中散落数千岛屿，珊瑚礁与浅滩交错，海洋生态旅游价值高。"},
    {"id":"p80","title":"强磁风暴星｜泽恩","no":"PL-080","price":"¥691,827,453","img":"https://picsum.photos/seed/planet80/600/400","desc":"强磁场引发全球性磁暴，高能粒子流丰富，适合粒子物理实验。"},
    {"id":"p81","title":"液态金属星｜奥伦","no":"PL-081","price":"¥814,729,635","img":"https://picsum.photos/seed/planet81/600/400","desc":"地表存在液态金属海洋，重金属元素富集，冶金工业原料充足。"},
    {"id":"p82","title":"星尘环带星｜菲恩","no":"PL-082","price":"¥572,948,163","img":"https://picsum.photos/seed/planet82/600/400","desc":"周围被星尘环带包裹，表面不断接收宇宙尘埃，稀有宇宙元素含量高。"},
    {"id":"p83","title":"翠绿森海星｜希拉","no":"PL-083","price":"¥726,194,835","img":"https://picsum.photos/seed/planet83/600/400","desc":"大片翠绿森林覆盖星球，氧气含量高，是生态度假星球候选。"},
    {"id":"p84","title":"黑矮伴星｜科伦","no":"PL-084","price":"¥507,419,286","img":"https://picsum.photos/seed/planet84/600/400","desc":"接近熄灭的古老伴星，内部余热仍可利用，适合低能科研站。"},
    {"id":"p85","title":"霜冠冰巨星｜泰拉","no":"PL-085","price":"¥864,192,735","img":"https://picsum.photos/seed/planet85/600/400","desc":"极区拥有巨大霜冠，冰盖体积惊人，冰下海洋深度极高。"},
    {"id":"p86","title":"等离子云星｜凡伦","no":"PL-086","price":"¥638,274,915","img":"https://picsum.photos/seed/planet86/600/400","desc":"外层存在等离子云，极光覆盖半球，等离子能源提取潜力大。"},
    {"id":"p87","title":"巨型蘑菇星｜米娜","no":"PL-087","price":"¥749,281,635","img":"https://picsum.photos/seed/planet87/600/400","desc":"地表生长巨型外星蘑菇群，菌类资源丰富，生物制药价值高。"},
    {"id":"p88","title":"熔岩卫星｜卡伦","no":"PL-088","price":"¥541,728,936","img":"https://picsum.photos/seed/planet88/600/400","desc":"母星潮汐加热导致火山活跃，熔岩地貌年轻，矿物更新速度快。"},
    {"id":"p89","title":"钻石环巨星｜艾琳","no":"PL-089","price":"¥892,746,135","img":"https://picsum.photos/seed/planet89/600/400","desc":"环带由冰晶与钻石颗粒组成，外观极其华丽，高端星球交易热门。"},
    {"id":"p90","title":"硅基生命星｜佐拉","no":"PL-090","price":"¥706,291,843","img":"https://picsum.photos/seed/planet90/600/400","desc":"疑似存在硅基生命痕迹，生物结构与碳基完全不同，科研震撼级目标。"},
    {"id":"p91","title":"冰冻彗星核星｜布伦","no":"PL-091","price":"¥526,184,793","img":"https://picsum.photos/seed/planet91/600/400","desc":"由巨型彗星核演化而来，水冰、干冰与有机分子丰富。"},
    {"id":"p92","title":"红雾云海星｜蕾娜","no":"PL-092","price":"¥689,174,253","img":"https://picsum.photos/seed/planet92/600/400","desc":"红色云海常年翻涌，大气中有机气溶胶含量高，生命起源前分子研究重点。"},
    {"id":"p93","title":"水晶裂谷星｜格兰","no":"PL-093","price":"¥761,928,435","img":"https://picsum.photos/seed/planet93/600/400","desc":"巨型裂谷两侧布满水晶岩壁，光线折射形成七彩峡谷。"},
    {"id":"p94","title":"永恒风暴星｜奥娜","no":"PL-094","price":"¥827,491,635","img":"https://picsum.photos/seed/planet94/600/400","desc":"大气中存在持续数百万年的巨型风暴，气态能源结构稳定。"},
    {"id":"p95","title":"古冰原星｜塞恩","no":"PL-095","price":"¥552,941,783","img":"https://picsum.photos/seed/planet95/600/400","desc":"古老冰原保存着完整气候记录，冰层如同行星年轮。"},
    {"id":"p96","title":"等离子海星｜维娜","no":"PL-096","price":"¥674,182,935","img":"https://picsum.photos/seed/planet96/600/400","desc":"低纬度存在等离子海，电磁活动极强，适合特殊材料冶炼。"},
    {"id":"p97","title":"双环岩石星｜米恩","no":"PL-097","price":"¥738,294,165","img":"https://picsum.photos/seed/planet97/600/400","desc":"拥有内外两道清晰环带，岩石环与冰环并存，视觉辨识度极高。"},
    {"id":"p98","title":"暗紫星云星｜艾琳","no":"PL-098","price":"¥881,472,635","img":"https://picsum.photos/seed/planet98/600/400","desc":"深藏暗紫色星云内部，能见度低但引力环境稳定，适合隐秘科研基地。"},
    {"id":"p99","title":"铁核岩石星｜泰恩","no":"PL-099","price":"¥592,741,836","img":"https://picsum.photos/seed/planet99/600/400","desc":"铁核占比极高，磁场稳定，金属矿物开采价值突出。"},
    {"id":"p100","title":"创世星云伴星｜泽娜","no":"PL-100","price":"¥938,274,615","img":"https://picsum.photos/seed/planet100/600/400","desc":"位于恒星诞生区附近，周围有大量原行星物质，见证行星形成与演化过程。"}
];

/* ========== 公共工具函数 ========== */

// cookie 读取，作为 localStorage 失效时的备份存储
function getCookie(name) {
    try {
        const m = document.cookie.match(new RegExp("(^|;\\s*)" + name + "=([^;]*)"));
        return m ? decodeURIComponent(m[2]) : null;
    } catch (e) {
        return null;
    }
}

// cookie 写入，365 天有效
function setCookie(name, value) {
    try {
        const expires = new Date(Date.now() + 365 * 24 * 3600 * 1000).toUTCString();
        document.cookie = name + "=" + encodeURIComponent(value) + "; expires=" + expires + "; path=/";
    } catch (e) {}
}

// 安全读取登录用户，任何环境都不会抛错
function getLoginUser() {
    try {
        const v = localStorage.getItem("loginUser");
        if (v) return v;
    } catch (e) {}
    return getCookie("loginUser") || "";
}

// 保存登录用户，双存储
function saveLoginUser(user) {
    try {
        localStorage.setItem("loginUser", user);
    } catch (e) {}
    setCookie("loginUser", user);
}

// 清除登录用户
function removeLoginUser() {
    try {
        localStorage.removeItem("loginUser");
    } catch (e) {}
    setCookie("loginUser", "");
}

// 安全读取已购星球列表，双存储
function getSoldList() {
    try {
        const v = localStorage.getItem("soldPlanets");
        if (v) return JSON.parse(v);
    } catch (e) {}
    const c = getCookie("soldPlanets");
    if (c !== null) {
        try {
            return JSON.parse(c);
        } catch (e) {
            return [];
        }
    }
    return [];
}

// 安全写入已购星球列表
function saveSoldList(list) {
    const s = JSON.stringify(list);
    try {
        localStorage.setItem("soldPlanets", s);
    } catch (e) {}
    setCookie("soldPlanets", s);
}

// 退出登录
function logout() {
    removeLoginUser();
    location.href = "index.html";
}

// 渲染导航栏登录状态
function renderNav() {
    renderWallet();
    const userBox = document.getElementById("userBox");
    if (!userBox) return;
    const user = getLoginUser();
    if (user) {
        userBox.innerHTML = '<span style="color:#8fffc4;">👤 ' + user + '</span><a href="javascript:logout()" style="color:#ff8fa3;margin-left:14px;">退出</a>';
    } else {
        userBox.innerHTML = '<a href="login.html">登录</a>';
    }
}

// 钱包余额，只存在内存里，每次进入网页从 0 开始
let walletBalance = 0;

// 读取钱包余额
function getWallet() {
    return walletBalance;
}

// 保存钱包余额
function saveWallet(v) {
    walletBalance = v;
}

// 金额格式化为 ¥1,000,000
function formatMoney(n) {
    return "¥" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 赚钱按钮：每次加 10000
function earnMoney() {
    saveWallet(getWallet() + 10000);
    renderWallet();
}

// 渲染导航栏钱包数字
function renderWallet() {
    const box = document.getElementById("walletNum");
    if (box) box.innerText = formatMoney(getWallet());
}

// 出售已购星球，返还价格的 90%
function sellPlanet(id) {
    const planet = planetData.find(p => p.id === id);
    if (!planet) return;

    const price = parseInt(planet.price.replace(/[^\d]/g, ""), 10);
    const refund = Math.floor(price * 0.9);

    saveWallet(getWallet() + refund);
    saveSoldList(getSoldList().filter(x => x !== id));

    renderWallet();
    if (typeof renderWarehouse === "function") renderWarehouse();

    alert("已出售 " + planet.title + "，返还 " + formatMoney(refund));
}
