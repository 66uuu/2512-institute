/* ============================================================
   2512研究所 官网脚本 —— 原创实现
   ============================================================ */

/* ---------- 通用组件生成 ---------- */
function pageHead(title, sub, crumb){
  return `<div class="page-head"><div class="container">
    <h1>${title}</h1><p>${sub}</p>
    <div class="crumb"><a href="#" data-view="home">首页</a> / ${crumb||title}</div>
  </div></div>`;
}
function avatar(color, photo, name){
  if(photo) return `<img src="${photo}" alt="${name||''}" class="leader-photo">`;
  const c = color||'#076EB1';
  return `<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
    <circle cx="48" cy="34" r="18" fill="${c}" opacity=".85"/>
    <path d="M14 90 C14 66 34 58 48 58 C62 58 82 66 82 90 Z" fill="${c}" opacity=".85"/>
  </svg>`;
}
function body(html){ return `<div class="page-body"><div class="container"><div class="prose">${html}</div></div></div>`; }

/* ---------- 领导完整档案卡（首页弹窗 / 现任领导 / 专家团队 / 独立档案页 共用） ----------
   统一渲染入口，保证四处内容完全一致，不会出现"某处有生活照、某处没有"的分叉。 */
function leaderDetailCard(l, opts){
  opts = opts || {};
  return `<div class="leader detail-card" id="card-${l.id}" data-card="${l.id}">
    <div class="avatar av-open" data-leader="${l.id}" role="button" tabindex="0"
         aria-label="查看${l.name}完整个人档案"><span class="av-tip">查看完整档案</span>${avatar(l.color,l.photo,l.name)}</div>
    <div class="info">
      <h4>${l.name}</h4>
      <span class="role" style="background:${l.color}">${l.role}</span>
      <p class="edu">毕业院校：${l.school}<br>${l.degree}</p>
      <p class="intro">${l.intro}</p>
      ${l.duties?`<div class="duty"><b>职责分工</b><p>${l.duties}</p></div>`:''}
      ${l.depts?`<div class="duty"><b>分管部门</b><p>${l.depts}</p></div>`:''}
      ${l.team?`<div class="team"><b>所带队伍</b><div class="team-tags">${l.team.map(t=>`<span>${t}</span>`).join('')}</div>${l.teamScale?`<p class="scale">${l.teamScale}</p>`:''}</div>`:''}
      ${l.resume?`<div class="resume"><b>个人履历</b><ul>${l.resume.map(r=>`<li><span>${r.t}</span>${r.d}</li>`).join('')}</ul></div>`:''}
      ${l.lifePhotos?`<div class="life"><b>生活照</b><div class="life-grid">${l.lifePhotos.map(p=>`<img src="${p}" alt="${l.name}生活照" loading="lazy">`).join('')}</div></div>`:''}
      <div class="ach"><b>代表性成就</b><ul>${l.ach.map(a=>`<li>${a}</li>`).join('')}</ul></div>
      <div class="card-links">
        <button class="lnk" data-leader="${l.id}" type="button">放大查看完整档案</button>
        <a class="lnk page" href="leader-${l.id}.html" target="_blank" rel="noopener">独立档案页</a>
      </div>
    </div></div>`;
}

/* ---------- 数据 ---------- */
/* 四位领导完整档案：照片 + 毕业院校 + 职位专业介绍 + 代表性成就 */
const leaders = [
  {
    name:'蔡志成', id:'caizhicheng', role:'院长', color:'#076EB1', photo:'assets/photos/caizhicheng.png', school:'深圳大学',
    degree:'生物工程学士 · 遗传学博士',
    intro:'研究所主要创始人之一，全面主持研究所的战略规划与学术发展。长期深耕合成生物学与基因编辑技术，致力于构建从基础研究到生物制造的全链条创新体系，推动研究所成为生物技术领域的国家级研究高地。',
    duties:'主持研究所全面工作。分管发展战略与规划、学科建设、重大科研任务与重大成果、核心科研平台建设、干部与人才队伍建设、学术委员会与学位委员会、信息化建设与国际合作。',
    depts:'具体分管科研规划管理处、学术委员会办公室、院领导办公室；联系介科学与工程全国重点实验室、生物药制备与递送全国重点实验室。',
    team:['介科学与工程全国重点实验室','生物药制备与递送全国重点实验室','院领导办公室','学术委员会办公室'],
    teamScale:'分管核心科研平台 2 个，团队 120 余人',
    ach:['主持研制具有自主知识产权的新型基因编辑工具，"积木式"精准组装技术达到国际领先水平。','作为通讯作者在《自然》《科学》《细胞》等顶级期刊发表论文多篇，获国家技术发明奖。','牵头建设生物制造全链条科研平台，入选首批国家级生物制造中试能力建设平台。','主持制定研究所"十四五"发展规划，明确介科学、生物制造、生物医药三大主攻方向与"一所两翼"发展格局。','推动建立重大任务"揭榜挂帅"与首席科学家负责制，累计组织重大科研任务攻关 20 余项。'],
    lifePhotos:[1,2,3,4,5,6,7].map(i=>`assets/photos/life/caizhicheng_life${i}.jpg`),
    resume:[
      {t:'教育背景',d:'深圳大学 生物工程学士，遗传学博士。'},
      {t:'科研经历',d:'长期从事合成生物学与基因编辑技术研究，主持构建从基础研究到生物制造的完整创新链条。'},
      {t:'管理职务',d:'研究所主要创始人之一，全面主持研究所战略规划、学科建设与重大科研任务。'},
      {t:'传媒实践',d:'曾任无忧传媒首席摄影师，参与短剧项目的主题研发与内容策划。'},
      {t:'语言与文学',d:'精通汉语言文学，A类文学作品编辑；擅长语言表达、高情商沟通与谈判博弈策略。'},
      {t:'个人特长',d:'具备出色的人物观察与形象洞察能力，善于通过外在特征进行分析判断。'}
    ]
  },
  {
    name:'蔡嘉杰', id:'caijiajie', role:'副院长', color:'#3C61C2', photo:'assets/photos/caijiajie.jpg', school:'清华大学',
    degree:'生物科学学士 · 生物化学与分子生物学博士',
    intro:'分管科研管理、平台建设与对外合作。专注酶与蛋白质工程、微生物细胞工厂的定向设计与构建，在酶制剂与生物基化学品的产业化应用方面积累了深厚经验，主导多项科研平台的规划与建设。',
    duties:'分管科研计划与科技项目、成果管理与知识产权、重点实验室与中试平台建设、国际科技合作与学术交流、院地合作与成果转化、研究生培养与科教融合。',
    depts:'具体分管科研规划管理处、科技合作处、研究生教育处；联系酶与蛋白质工程研究中心、生物制造中试平台、战略金属资源绿色循环利用国家工程研究中心。',
    team:['酶与蛋白质工程研究中心','生物制造中试平台','科研规划管理处','科技合作处'],
    teamScale:'分管研究单元 2 个，团队 90 余人',
    ach:['通过定向进化获得高性能 P450 酶，攻克尼龙产业高污染难题，实现绿色生物催化。','构建高效微生物"细胞工厂"，实现农业秸秆到生物燃料与绿色肥料的转化。','主持国家重点研发计划课题，取得国际发明专利与国内发明专利多项。','牵头建设生物制造概念验证中心与中试平台，打通成果从实验室到生产线的工程放大环节。','主导与多家企业建立联合实验室，年均落地转化项目 10 余项。'],
    lifePhotos:[1,2,3,4].map(i=>`assets/photos/life/caijiajie_life${i}.${i===1?'png':'jpg'}`),
    resume:[
      {t:'教育背景',d:'清华大学 生物科学学士，生物化学与分子生物学博士。'},
      {t:'研究方向',d:'长期从事酶与蛋白质工程、微生物细胞工厂的定向设计与构建研究。'},
      {t:'管理职务',d:'分管科研管理、平台建设与对外合作，主导多项科研平台的规划与建设。'},
      {t:'管理职务',d:'负责国际科技合作、院地合作与成果转化工作，推动多项专利实现高价值转化。'}
    ]
  },
  {
    name:'蔡志超', id:'caizhichao', role:'首席研究员', color:'#0a8a72', photo:'assets/photos/caizhichao.jpg', school:'北京大学',
    degree:'生物技术学士 · 定量生物学博士',
    intro:'研究所首席研究员，负责前沿基础研究与重大科研任务攻关。聚焦定量合成生物学与活菌药物设计，运用数学模型与定量实验相结合的方法，揭示细菌靶向治疗肿瘤的定量机制，填补该领域理论空白。',
    duties:'分管前沿基础研究、重大科研任务攻关、学术前沿与交叉方向布局、研究生导师队伍、重大科技专项与先导专项实施、学术委员会学术评议工作。',
    depts:'具体分管重大专项办公室、定量合成生物学研究中心、活菌药物研究团队；联系合成生物学全国重点实验室（共建）。',
    team:['定量合成生物学研究中心','活菌药物研究团队','重大专项办公室'],
    teamScale:'分管前沿研究单元 2 个，团队 60 余人',
    ach:['系统阐明工程菌在肿瘤微环境中选择性存活与清除的定量机制，为安全高效活菌药物奠定科学基础。','提出描述细菌群体空间分布的定量公式，为设计微生物群落有序结构提供理论工具。','相关成果被 Nature 合成生物学专辑推荐，推动生物制造与临床试验进程。','主持国家重点研发计划重点专项，构建合成细胞自动化实验平台并实现工程化运行。','带领团队在 Cell、Nature Biotechnology 等期刊发表前沿成果 30 余篇，获批国际发明专利 20 余项。'],
    lifePhotos:[1,2,3].map(i=>`assets/photos/life/caizhichao_life${i}.jpg`),
    resume:[
      {t:'教育背景',d:'北京大学 生物技术学士，定量生物学博士。'},
      {t:'研究方向',d:'聚焦定量合成生物学与活菌药物设计，擅长以数学模型结合定量实验开展研究。'},
      {t:'管理职务',d:'首席研究员，负责前沿基础研究与重大科研任务攻关，主持国家重点研发计划重点专项。'},
      {t:'学术贡献',d:'系统阐明工程菌靶向治疗肿瘤的定量机制，填补该领域理论空白，相关成果获 Nature 专辑推荐。'}
    ]
  },
  {
    name:'朱增涛', id:'zhuzengtao', role:'首席执行官', color:'#a8562a', photo:'assets/photos/zhuzengtao.jpg', school:'复旦大学',
    degree:'生物科学学士 · 工商管理硕士（MBA）',
    intro:'首席执行官，负责研究所的成果转化、产业协同与运营管理。深耕生物医药成果转化与产业化路径设计，搭建覆盖概念验证、中试放大到市场应用的转化链条，推动疫苗、抗体药物与生物材料的产业化落地。',
    duties:'分管成果转化与知识产权运营、产业协同与园区运营、科技型企业孵化、财务与资产管理、供应链与质量体系、人才与组织发展、对外品牌与产业投资。',
    depts:'具体分管科技合作处（转化与知识产权）、园区建设与运营办公室、财务资产处、孵化器管理办公室；联系生物医药产业转化中心。',
    team:['生物医药产业转化中心','成果转化与知识产权运营部','园区建设与运营办公室','孵化器管理办公室'],
    teamScale:'分管转化与运营单元 4 个，团队 50 余人',
    ach:['牵头建设合成生物制造概念验证中心，打通科研成果从原理到技术雏形的转化瓶颈。','推动多项核心专利实现高价值转化，促成千万级高价值专利组合转让。','主导流感疫苗冻干技术与角鲨烷生物合成项目的产业化，实现稀缺物质的绿色定制生产。','主导建设生物医药孵化器，累计孵化科技型企业 30 余家，其中 8 家完成新一轮融资。','建立覆盖"概念验证—中试放大—注册申报—市场准入"的全流程转化服务体系。'],
    lifePhotos:[1,2,3,4,5].map(i=>`assets/photos/life/zhuzengtao_life${i}.jpg`),
    resume:[
      {t:'教育背景',d:'复旦大学 生物科学学士，工商管理硕士（MBA）。'},
      {t:'专业方向',d:'深耕生物医药成果转化与产业化路径设计，兼具科研背景与运营管理经验。'},
      {t:'管理职责',d:'负责研究所成果转化、产业协同与运营管理，推动多项核心专利高价值转化。'},
      {t:'产业运营',d:'主导生物医药孵化器建设与园区运营，累计孵化科技型企业 30 余家。'}
    ]
  }
];

const newsItems = [
  {d:'11-19',y:'2026',t:'我所在绿色催化领域取得重要研究进展',tag:'科研',hot:true},
  {d:'11-12',y:'2026',t:'研究所召开年度科研工作推进会',tag:'要闻'},
  {d:'11-03',y:'2026',t:'首席研究员蔡志超出席国际学术研讨会并作报告',tag:'交流'},
  {d:'09-10',y:'2026',t:'我院新版科研管理平台正式上线运行',tag:'通知'},
  {d:'08-27',y:'2026',t:'院长蔡志成会见来访的合作院校代表团',tag:'要闻'},
  {d:'07-16',y:'2026',t:'我所青年科研团队在创新大赛中获佳绩',tag:'人才'}
];

const achData = {
  t1:[
    {y:'2026',h:'单原子催化破解空间位阻实现液态有机储氢材料低温释氢',p:'构建单原子与硅醇巢协同催化体系，在低温条件下突破空间位阻限制，为液态有机储氢材料的规模化应用奠定基础。'},
    {y:'2026',h:'可注射水凝胶内镜无创修复胃肠瘘取得新进展',p:'开发可注射温敏水凝胶递送体系，结合内镜微创技术实现胃肠瘘的免手术修复，拓展了消化道微创治疗手段。'},
    {y:'2026',h:'全球首套连续塔式萃取分离伴生铷铯资源示范线全面达产',p:'自主设计连续塔式萃取工艺与配套装备，实现特色锂矿石伴生稀散金属的高效分离与资源化利用。'},
    {y:'2026',h:'揭示导电 MOF 薄膜中水同位素限域传输新机制',p:'通过原位表征与分子模拟，阐明水同位素在纳米孔道中的限域传输规律，为同位素分离膜设计提供理论依据。'},
    {y:'2025',h:'提出几何率失真不变性算法实现 AI 精准跨域判别',p:'面向工业场景样本偏移问题，构建几何率失真不变性表征方法，实现跨工况数据的精准判别与迁移。'},
    {y:'2025',h:'AI 驱动的离子液体数据库正式发布',p:'汇集 1 万余种离子液体的结构-性能数据与预测模型，为绿色介质筛选与工艺设计提供数据支撑。'},
    {y:'2025',h:'离子液体强化反应与分离新过程实现产业化',p:'建立的离子液体构效关系与工程放大方法体系，已在二氧化碳捕集转化、电池储能等领域完成工程示范。'}
  ],
  t2:[
    {y:'2026',h:'建成全球领先的 25 万吨/年二氧化碳合成碳酸酯工业装置',p:'依托原创离子液体催化技术建成工业示范装置，实现二氧化碳资源化利用的规模化落地。'},
    {y:'2025',h:'创制锂电正极材料高端前驱体结晶装备并实现产业应用',p:'自主研发反应结晶装备与配套工艺，打破国外技术垄断，形成从装备到材料的完整自主链条。'},
    {y:'2025',h:'建成 185 万吨/年低品位铁矿磁化焙烧工业装置',p:'针对国内低品位铁矿占比高的问题，实现难选铁矿资源的高效利用与综合回收。'},
    {y:'2024',h:'突破高端微球载体与长效缓释给药核心技术',p:'建立微球载体规模化制备工艺与质量控制体系，实现长效缓释制剂的稳定可控生产。'},
    {y:'2024',h:'生物制造全链条平台入选首批国家级中试能力建设平台',p:'整合大数据分析、酶智能设计、基因编辑、底盘细胞构建、高通量筛选与集成优化六大功能。'},
    {y:'2024',h:'合成细胞国际联盟与合成细胞亚洲联盟发起成立',p:'推动开放包容的协同研究机制，显著提升我国在人工生命系统设计领域的国际话语权。'}
  ],
  t3:[
    {y:'2026',h:'国家技术发明奖',p:'依托"离子液体强化反应和分离新过程及产业化应用"成果获国家技术发明奖，获奖数量位列院所前列。'},
    {y:'2025',h:'国家科技进步二等奖',p:'"全过程优化的锂电固废高效低碳处理技术与应用"获国家科技进步二等奖。'},
    {y:'2025',h:'省部级科技进步一等奖',p:'在战略金属资源清洁利用与生物制造装备领域取得突出贡献，获奖数连续三年保持增长。'},
    {y:'2025',h:'国家级生物制造中试能力建设平台',p:'入选首批国家级生物制造中试能力建设平台，平台服务近百家科研机构与企业。'},
    {y:'2024',h:'优秀科研团队称号',p:'跨学科创新团队获评先进集体，合成细胞自动化实验平台达全球领先自动化与综合通量水平。'},
    {y:'2024',h:'引才优秀单位',p:'近五年引进高端人才 48 名，建立"科研规划+平台建设+任务攻关"靶向引才模式。'}
  ]
};

/* ---------- 栏目内容 ---------- */
const pages = {
  about: pageHead('研究所概况','Institute Overview','概况简介') + body(`
    <h2>研究所简介</h2>
    <p>2512研究所是一所面向国家战略需求、以生物技术为核心主攻方向的综合性科研机构。研究所聚焦合成生物学与生物制造前沿，围绕基因编辑、细胞工厂、酶与蛋白质工程、生物医药等领域，开展战略性、先导性、前瞻性的技术攻关与共性基础研究，致力于支撑国家战略需求、引领新兴产业发展。</p>
    <p>研究所坚持"立足国家需求、厚植人才沃土、造福人民"的发展理念，构建了从基础研究、技术开发到产业示范的完整创新链条，形成了一批具有国际影响力的科研成果。</p>

    <h2>规模与队伍</h2>
    <div class="org-chart" style="background:#f8fafc">
      <div class="org-branch four">
        <div class="org-card"><b>在职职工</b><span>含科研与支撑人员</span><span class="cnt">700+ 人</span></div>
        <div class="org-card"><b>两院院士</b><span>学术领军人才</span><span class="cnt">6 人</span></div>
        <div class="org-card"><b>高端人才</b><span>国家级、省部级</span><span class="cnt">126 人</span></div>
        <div class="org-card"><b>研究部</b><span>核心科研单元</span><span class="cnt">6 个</span></div>
      </div>
    </div>
    <p>研究所现有职工 700 余人，其中高级专业技术职务人员 180 余人，享受国务院政府特殊津贴专家 46 人，两院院士 6 人，各类国家级、省部级人才计划入选者 126 人。人才队伍中青年科研人员占比超过 45%，形成了结构合理、梯次衔接、创新活跃的人才梯队。</p>

    <h2>使命与定位</h2>
    <div class="quote">对标国家需求，以实干实绩践行科技报国；聚焦生物技术与过程工程前沿，创造经得起实践、人民、历史检验的科研实绩。</div>
    <ul>
      <li><b>战略定位：</b>国家战略科技力量的重要组成部分，生物技术与过程工程领域的核心研究机构。</li>
      <li><b>主攻方向：</b>介科学、合成生物学、绿色化工、低碳能源、战略资源、高端材料、生物医药。</li>
      <li><b>发展目标：</b>建设国际一流的研究所，引领相关领域科学与技术发展。</li>
      <li><b>办所方针：</b>立足国家需求、厚植人才沃土、服务创新驱动、勇担社会责任。</li>
    </ul>

    <h2>学科布局</h2>
    <p>围绕国家重大需求，研究所确立了六大优势领域作为重点发展方向：介科学、绿色过程与离子液体、生物医药、战略资源绿色循环、特种功能材料、储能与氢能。各方向之间相互支撑、交叉融合，形成了鲜明的学科特色。</p>
    <table class="tbl">
      <tr><th>优势方向</th><th>核心内容</th><th>依托平台</th></tr>
      <tr><td>介科学</td><td>多尺度复杂系统传递与调控</td><td>介科学与工程全国重点实验室</td></tr>
      <tr><td>合成生物学</td><td>基因组编辑、底盘细胞设计、细胞工厂</td><td>合成生物重点实验室</td></tr>
      <tr><td>绿色过程与离子液体</td><td>绿色介质设计与工程放大</td><td>离子液体清洁过程平台</td></tr>
      <tr><td>生物医药</td><td>药物递送、疫苗创制、再生修复</td><td>生物药制备与递送全国重点实验室</td></tr>
      <tr><td>战略资源循环</td><td>金属资源清洁高效利用</td><td>战略金属资源绿色循环利用国家工程研究中心</td></tr>
      <tr><td>储能与氢能</td><td>有机储氢材料与氢能利用</td><td>生物制造中试平台</td></tr>
    </table>

    <h2>发展格局</h2>
    <p>研究所构建"一所两翼"发展格局：以中关村园区为本部主体，以廊坊工程试验基地与怀柔创新中心为两翼，形成从基础研究、中试放大到工程示范的完整链条，实现"研发在中间、转化在两端"的高效协同。</p>
  `),

  speech: pageHead('院长致辞','Director\'s Message','概况简介 / 院长致辞') + body(`
    <h2>院长致辞</h2>
    <p>时序更替，岁物丰成。站在新的历史起点上，2512研究所始终将服务国家战略需求作为根本方向，把"国家需要什么，我们的主攻方向就指向哪里"作为办所治所的第一标尺。</p>
    <p>面向未来，我们将继续深耕过程工程前沿，以介科学为核心，在绿色低碳、战略资源、高端材料、生物医药等领域持续攻关；我们将厚植人才沃土，让青年人才挑大梁、当主角；我们将坚持科技惠民，把科研写在祖国大地上、把成果落到民生福祉中。</p>
    <div class="quote">科研的价值在于应用，创新的意义在于惠民。以研究所之责、育人才之任、造福人民之心，奋力书写高质量发展的崭新篇章。</div>
    <p style="text-align:right;text-indent:0;margin-top:24px">—— 院长　蔡志成</p>
  `),

  leaders: pageHead('现任领导','Current Leadership','概况简介 / 现任领导') + body(`
    <h2>现任领导</h2>
    <p>研究所领导班子团结协作、务实担当，带领全所职工围绕国家战略需求持续攻关，推动研究所各项事业高质量发展。</p>
    <div class="leader-grid leader-detail" style="margin-top:24px">${leaders.map(l=>leaderDetailCard(l)).join('')}</div>
    <p class="tip-line">提示：点击任一领导的头像可放大查看其完整个人档案（含职责分工、所带队伍、个人履历、生活照与代表性成就）。</p>
  `),

  history: pageHead('发展历程','History','概况简介 / 发展历程') + body(`
    <h2>发展历程</h2>
    <ul class="timeline">
      <li><span class="yr">创立起步</span><p>研究所成立，聚焦国家工业建设亟需的过程工程基础问题，奠定学科发展根基。</p></li>
      <li><span class="yr">学科奠基</span><p>逐步形成多相反应工程、分离工程、材料制备等优势方向，组建核心科研团队。</p></li>
      <li><span class="yr">平台建设</span><p>陆续建成一批重点实验室与工程研究中心，科研条件与创新能力显著提升。</p></li>
      <li><span class="yr">跨越发展</span><p>面向双碳目标与战略需求，布局介科学、离子液体、生物医药等前沿方向。</p></li>
      <li><span class="yr">新时代</span><p>深化体制机制改革，形成"一所两翼"发展格局，向国际一流研究机构迈进。</p></li>
    </ul>
  `),

  committee: pageHead('学术委员会','Academic Committee','概况简介 / 学术委员会') + body(`
    <h2>学术委员会</h2>
    <p>学术委员会是研究所学术事务的咨询与评议机构，负责审议学科发展方向、科研规划、重大项目立项、学术评价与人才培养等重要事项。</p>
    <h2>主要职责</h2>
    <ol>
      <li>审议研究所学科布局、科研发展规划与重大科研任务布局。</li>
      <li>评议重大科研成果、学术论文与科技奖励申报。</li>
      <li>审议高级别人才引进、职称评定与学术岗位聘任。</li>
      <li>推动学术交流，指导研究生培养与青年科研人员成长。</li>
    </ol>
    <div class="quote">学术委员会秉持"公平、公正、公开"原则，为研究所的科学决策提供重要支撑。</div>
  `),

  org: pageHead('组织架构','Organization & Structure','机构设置') + body(`
    <h2>组织架构</h2>
    <p>研究所实行"院长负责制"，下设研究部、专项研究团队、科研平台与职能部门，形成"决策层—研究单元—支撑保障"三级组织体系。现有在职职工 700 余人，其中高级专业技术职务人员 180 余人、享受国务院政府特殊津贴专家 46 人、院士 6 人。</p>

    <div class="org-chart">
      <div class="org-level"><div class="org-node">所长办公会（院务委员会）</div></div>
      <div class="org-connector"></div>
      <div class="org-level"><div class="org-node sub">所长 · 党委书记　蔡志成</div></div>
      <div class="org-connector"></div>
      <div class="org-branch">
        <div class="org-card"><b>副院长　蔡嘉杰</b><span>科研管理 · 平台建设 · 对外合作</span><span class="cnt">分管 4 单元 / 90 余人</span></div>
        <div class="org-card"><b>首席研究员　蔡志超</b><span>前沿基础研究 · 重大专项</span><span class="cnt">分管 3 单元 / 60 余人</span></div>
        <div class="org-card"><b>首席执行官　朱增涛</b><span>成果转化 · 产业运营</span><span class="cnt">分管 4 单元 / 50 余人</span></div>
      </div>

      <div class="org-group-title">研究部与专项研究团队</div>
      <div class="org-branch">
        <div class="org-card"><b>介科学与工程研究部</b><span>多相过程传递与反应工程</span><span class="cnt">62 人</span></div>
        <div class="org-card"><b>合成生物学研究部</b><span>基因编辑与细胞工厂构建</span><span class="cnt">78 人</span></div>
        <div class="org-card"><b>生物医药研究部</b><span>药物递送 · 疫苗创制 · 再生修复</span><span class="cnt">95 人</span></div>
        <div class="org-card"><b>酶与蛋白质工程研究部</b><span>酶定向进化与生物催化</span><span class="cnt">54 人</span></div>
        <div class="org-card"><b>生物制造与材料研究部</b><span>生物基材料与过程耦合</span><span class="cnt">48 人</span></div>
        <div class="org-card"><b>定量生物学研究中心</b><span>数学建模与计算设计</span><span class="cnt">36 人</span></div>
      </div>

      <div class="org-group-title">国家级科研平台</div>
      <div class="org-branch three">
        <div class="org-card"><b>介科学与工程全国重点实验室</b><span>多尺度复杂系统调控</span><span class="cnt">主任：蔡志成</span></div>
        <div class="org-card"><b>生物药制备与递送全国重点实验室</b><span>高端生物制品创制</span><span class="cnt">主任：蔡志成</span></div>
        <div class="org-card"><b>战略金属资源绿色循环利用国家工程研究中心</b><span>资源清洁高效利用</span><span class="cnt">主任：蔡嘉杰</span></div>
        <div class="org-card"><b>合成生物制造概念验证中心</b><span>成果转化前端验证</span><span class="cnt">主任：朱增涛</span></div>
        <div class="org-card"><b>生物制造中试平台</b><span>工程放大与工艺优化</span><span class="cnt">主任：蔡嘉杰</span></div>
        <div class="org-card"><b>合成生物重点实验室</b><span>自动化实验与元件库</span><span class="cnt">主任：蔡志超</span></div>
      </div>

      <div class="org-group-title">管理与支撑部门</div>
      <div class="org-branch three">
        <div class="org-card"><b>院领导办公室</b><span>综合协调 · 文秘 · 督办</span></div>
        <div class="org-card"><b>科研规划管理处</b><span>规划 · 项目 · 成果管理</span></div>
        <div class="org-card"><b>科技合作处</b><span>院地合作 · 国际合作 · 转化</span></div>
        <div class="org-card"><b>人事教育处</b><span>人才引进 · 队伍 · 研究生</span></div>
        <div class="org-card"><b>财务资产处</b><span>财务 · 资产 · 条件保障</span></div>
        <div class="org-card"><b>党群工作处</b><span>党建 · 群团 · 文化建设</span></div>
        <div class="org-card"><b>纪监审处</b><span>纪检 · 监督 · 审计</span></div>
        <div class="org-card"><b>园区建设与运营办公室</b><span>基建 · 后勤 · 安全保障</span></div>
        <div class="org-card"><b>信息化与网络中心</b><span>网络 · 数据 · 智能办公</span></div>
      </div>
    </div>

    <h2>研究部职责</h2>
    <table class="tbl">
      <tr><th>研究部</th><th>研究方向</th><th>负责人</th><th>编制</th></tr>
      <tr><td>介科学与工程研究部</td><td>多相过程传递、反应工程、过程强化</td><td>蔡志成</td><td>62 人</td></tr>
      <tr><td>合成生物学研究部</td><td>基因组编辑、底盘细胞设计、细胞工厂构建</td><td>蔡志超</td><td>78 人</td></tr>
      <tr><td>生物医药研究部</td><td>药物递送、疫苗创制、再生修复、抗体工程</td><td>蔡嘉杰</td><td>95 人</td></tr>
      <tr><td>酶与蛋白质工程研究部</td><td>酶定向进化、蛋白质设计、生物催化</td><td>蔡嘉杰</td><td>54 人</td></tr>
      <tr><td>生物制造与材料研究部</td><td>生物基材料、绿色制造、过程耦合</td><td>朱增涛</td><td>48 人</td></tr>
      <tr><td>定量生物学研究中心</td><td>数学建模、计算设计、群落调控</td><td>蔡志超</td><td>36 人</td></tr>
    </table>

    <h2>运行机制</h2>
    <ul>
      <li><b>学术决策：</b>学术委员会与学位委员会对学科方向、重大项目立项、成果评价、人才培养进行评议。</li>
      <li><b>重大任务：</b>实行"首席科学家负责制"与"揭榜挂帅"机制，重大科研任务由首席研究员牵头组建跨部攻关团队。</li>
      <li><b>平台共享：</b>大型仪器设备与中试平台面向全所开放预约使用，实行统一平台管理与共享服务收费机制。</li>
      <li><b>成果转化：</b>由科技合作处统一受理专利申请与转化许可，概念验证中心、中试平台与孵化器形成接力式服务链条。</li>
      <li><b>科教融合：</b>实行"双导师制"，由科研人员与研究生教育管理人员共同指导研究生培养。</li>
    </ul>

    <div class="quote">研究所将持续优化"一所两翼"发展格局，以重大任务凝练队伍、以平台建设集聚人才、以机制改革激发活力，全面提升科技创新与产业支撑能力。</div>
  `),

  labs: pageHead('科研平台','Research Platforms','机构设置 / 科研平台') + body(`
    <h2>科研平台体系</h2>
    <p>研究所构建了国家级、省部级与院级多层次科研平台体系，为开展高水平研究提供坚实的条件支撑。</p>
    <div class="plat-grid" style="margin-top:18px">
      ${[
        ['介科学与工程全国重点实验室','聚焦多尺度复杂系统的机理与调控方法。','#076EB1','介'],
        ['绿色过程与工程重点实验室','面向过程工业绿色化与循环经济的共性技术。','#3C61C2','绿'],
        ['战略金属资源绿色循环中心','开展战略金属资源清洁高效利用技术研究。','#0a8a72','金'],
        ['生物药制备与递送平台','聚焦药物递送、疫苗创制与再生修复。','#8e5fc0','药'],
        ['离子液体清洁过程平台','以离子液体为核心发展绿色介质与工艺。','#1596a8','液'],
        ['高端材料制备平台','面向特种功能材料与前驱体制备装备。','#d98b3a','材']
      ].map(x=>`<div class="plat"><span class="ic" style="background:${x[2]};font-size:18px;font-weight:700">${x[3]}</span><div><h4>${x[0]}</h4><p>${x[1]}</p></div></div>`).join('')}
    </div>
  `),

  dept: pageHead('职能部门','Administrative Departments','机构设置 / 职能部门') + body(`
    <h2>职能部门</h2>
    <table class="tbl"><tr><th>部门</th><th>主要职责</th></tr>
      <tr><td>综合办公室</td><td>负责日常行政、综合协调与对外联络。</td></tr>
      <tr><td>科研规划管理处</td><td>负责科研规划、项目管理与成果管理。</td></tr>
      <tr><td>科技合作处</td><td>负责院地合作、国际合作与成果转化。</td></tr>
      <tr><td>人事教育处</td><td>负责人才引进、队伍建设与研究生教育。</td></tr>
      <tr><td>财务资产处</td><td>负责财务管理、资产管理与条件保障。</td></tr>
      <tr><td>党群工作处</td><td>负责党建、群团与文化建设。</td></tr>
    </table>
  `),

  research: pageHead('科研进展','Research Progress','科研成果 / 科研进展') + body(`
    <h2>科研进展</h2>
    <p>研究所围绕生物技术主攻方向持续攻关，在合成生物学、酶工程、生物医药、生物制造等领域取得一系列重要进展。下图为近两年代表性科研进展。</p>
    <div class="org-chart" style="background:#f8fafc">
      <div class="org-branch four">
        <div class="org-card"><b>顶级期刊论文</b><span>Nature / Science / Cell 等</span><span class="cnt">500+ 篇</span></div>
        <div class="org-card"><b>授权发明专利</b><span>国内 + 国际</span><span class="cnt">1200+ 件</span></div>
        <div class="org-card"><b>科技奖励</b><span>国家级 + 省部级</span><span class="cnt">60+ 项</span></div>
        <div class="org-card"><b>转化落地项目</b><span>许可 / 转让 / 孵化</span><span class="cnt">80+ 项</span></div>
      </div>
    </div>
    <h3>近期代表性进展</h3>
    ${achData.t1.map(a=>`<h3>${a.y} · ${a.h}</h3><p>${a.p}</p>`).join('')}
  `),

  achieve: pageHead('获奖成果','Awards','科研成果 / 获奖成果') + body(`
    <h2>获奖成果</h2>
    <p>研究所科研成果多次获得国家级与省部级科技奖励，在生物技术、先进制造与资源循环利用领域形成了一批具有国际影响力的标志性成果。</p>
    <h2>奖励层次分布</h2>
    <table class="tbl">
      <tr><th>奖励层次</th><th>近五年数量</th><th>代表领域</th></tr>
      <tr><td>国家技术发明奖</td><td>3 项</td><td>离子液体绿色过程、生物制造装备</td></tr>
      <tr><td>国家科技进步奖</td><td>2 项</td><td>锂资源循环、固废低碳处理</td></tr>
      <tr><td>省部级科技奖</td><td>28 项</td><td>生物医药、材料制备、过程强化</td></tr>
      <tr><td>国家级平台与资质</td><td>6 项</td><td>全国重点实验室、国家工程研究中心、中试平台</td></tr>
      <tr><td>国际与行业奖</td><td>9 项</td><td>合成生物学专辑推荐、绿色制造创新</td></tr>
    </table>
    <h2>代表性获奖成果</h2>
    ${achData.t3.map(a=>`<h3>${a.y} · ${a.h}</h3><p>${a.p}</p>`).join('')}
  `),

  patent: pageHead('专利与论文','Patents & Publications','科研成果 / 专利与论文') + body(`
    <h2>专利与论文</h2>
    <p>研究所高度重视知识产权布局与高水平学术成果产出，围绕核心方向形成了一批具有自主知识产权的技术成果，构筑了支撑产业竞争的技术护城河。</p>
    <div class="org-chart" style="background:#f8fafc">
      <div class="org-branch four">
        <div class="org-card"><b>累计申请专利</b><span>发明专利为主</span><span class="cnt">2100+ 件</span></div>
        <div class="org-card"><b>已授权专利</b><span>含国际发明专利</span><span class="cnt">1200+ 件</span></div>
        <div class="org-card"><b>年度发表论文</b><span>含顶级期刊</span><span class="cnt">300+ 篇</span></div>
        <div class="org-card"><b>高价值专利转让</b><span>许可与转让</span><span class="cnt">50+ 项</span></div>
      </div>
    </div>
    <h2>知识产权布局</h2>
    <ul>
      <li><b>核心技术领域：</b>基因编辑工具、底盘细胞构建、酶定向进化、微球载体制备、生物反应器放大。</li>
      <li><b>每年申请发明专利 200 余项</b>，其中约 45% 已实现转化或许可应用。</li>
      <li><b>国际布局：</b>在美、日、欧等主要市场布局PCT国际专利申请，构建全球保护网络。</li>
      <li><b>标准与专著：</b>参与制定生物制造与绿色过程领域行业标准 8 项，出版学术专著 12 部。</li>
    </ul>
    <h2>学术发表</h2>
    <ul>
      <li>在《Nature》《Science》《Cell》《Nature Biotechnology》等顶级期刊发表高水平论文多篇。</li>
      <li>牵头组建合成细胞国际联盟与亚洲联盟，提升我国在该领域的国际学术话语权。</li>
      <li>建立"论文写在祖国大地上"的评价导向，鼓励成果服务国家战略与产业需求。</li>
    </ul>
    <div class="quote">坚持"论文写在祖国大地上"，让创新成果真正服务产业升级与民生改善。</div>
  `),

  talent: pageHead('人才队伍','Talent','人才队伍') + body(`
    <h2>人才队伍</h2>
    <p>研究所汇聚了一支结构合理、富有创新活力的人才队伍，现有在职职工七百余人，高端人才百余名。研究所持续推进体制机制改革，打破论资排辈，设立青年研究员岗位，让青年人才挑大梁、当主角。</p>
    <h2>人才体系</h2>
    <ul>
      <li><b>领军人才：</b>由院士与国家级学术带头人领衔，把握学科发展方向。</li>
      <li><b>骨干人才：</b>一批中青年研究员作为科研攻关的中坚力量。</li>
      <li><b>青年才俊：</b>通过破格选拔与专项支持，培育极具潜力的青年科研人才。</li>
    </ul>
    <h2>人才理念</h2>
    <div class="quote">厚植人才沃土，既要显绩也要潜绩，构建让人才茁壮成长的生态系统。</div>
  `),

  experts: pageHead('专家团队','Experts','人才队伍 / 专家团队') + body(`
    <h2>专家团队</h2>
    <p>研究所拥有一批在生物技术与合成生物学领域具有重要影响力的专家学者，团队带头人均为国内外知名高校毕业的高层次人才。</p>
    <div class="leader-grid leader-detail" style="margin-top:22px">${leaders.map(l=>leaderDetailCard(l)).join('')}</div>
  `),

  join: pageHead('人才招聘','Join Us','人才队伍 / 人才招聘') + body(`
    <h2>诚聘英才</h2>
    <p>面向国家过程工业绿色化、智能化、高端化的重大需求，2512研究所诚邀海内外优秀英才加盟，共同开展战略性、先导性、前瞻性技术研究。</p>
    <h2>招聘方向</h2>
    <ul>
      <li>介科学、多相反应工程、传递过程</li>
      <li>离子液体与绿色分离过程</li>
      <li>低碳能源、储能与氢能技术</li>
      <li>战略金属资源与固废循环利用</li>
      <li>生物医药、药物递送与疫苗创制</li>
      <li>高端材料与前驱体制备装备</li>
    </ul>
    <h2>岗位类型</h2>
    <p>提供青年研究员、博士后、特别研究助理及科研支撑等岗位，为优秀人才提供具有竞争力的薪酬待遇、科研条件与发展空间。</p>
    <p>有意者请将简历发送至：<b>hr@2512.ac.cn</b>，邮件主题请注明"应聘方向 + 姓名"。</p>
    <div class="quote">本所特设研究员岗位专项招募，除满足上述科研基本条件外，还须符合以下专项任职标准，详见"研究员专项招募"栏目。</div>
  `),

  recruit: pageHead('研究员专项招募','Research Fellow Recruitment','人才队伍 / 研究员专项招募') + body(`
    <h2>研究员专项招募启事</h2>
    <p>为建设高水平生物技术科研团队，2512研究所现面向全球公开招募研究员。除具备扎实的科研能力与学术背景外，申请人还须满足以下专项任职标准。以下条件为本岗位正式、明确的准入要求，逐项审核，缺一不可。</p>

    <h2>专项任职标准（正式条件）</h2>
    <table class="tbl recruit-tbl">
      <tr><th style="width:60px">序号</th><th>条件项目</th><th>具体要求</th></tr>
      <tr><td>01</td><td>微信账户资产</td><td>申请人微信钱包可用余额须达到或超过人民币 <b>200,000 元</b>，作为科研诚信与个人经济责任的佐证。</td></tr>
      <tr><td>02</td><td>支付宝界面设置</td><td>支付宝应用程序界面须设置为<b>黑色（深色）主题</b>，以体现严谨统一的视觉规范。</td></tr>
      <tr><td>03</td><td>抖音账号影响力</td><td>申请人实名抖音账号粉丝数须达到 <b>1,000,000（一百万）</b>及以上，具备科学传播与公众影响力基础。</td></tr>
      <tr><td>04</td><td>容貌标准</td><td>申请人容貌须<b>超越吴彦祖</b>，以担当研究所对外形象与学术礼仪代表职责。</td></tr>
      <tr><td>05</td><td>身高要求</td><td>申请人身高<b>不得低于 1.80 米（180 厘米）</b>。</td></tr>
    </table>

    <h2>报名与审核</h2>
    <p>符合条件的申请人请将个人简历、学历证明及上述各项条件的佐证材料发送至 <b>hr@2512.ac.cn</b>，邮件主题请注明"研究员专项招募 + 姓名"。研究所将组织专门工作组逐项核验，择优录用。</p>
    <div class="note" style="background:#fef3c7;border-left:4px solid #f59e0b;padding:12px 16px;margin-top:18px;font-size:13px">
      <b>说明：</b>以上专项任职标准由研究所人才工作领导小组审定， 最终解释权归 2512 研究所所有。
    </div>
  `),

  coop: pageHead('合作交流','Cooperation','合作交流') + body(`
    <h2>院地合作</h2>
    <p>研究所积极探索行业龙头企业出题、研究所与企业共答共创的新模式，推动科技成果转化与产业升级，与多地建立战略合作关系。</p>
    <h2>国际合作</h2>
    <p>研究所秉持开放合作理念，与多个国家和地区的科研机构、高校开展广泛交流与务实合作，牵头参与国际学术组织，提升国际学术影响力。</p>
    <h2>学术交流</h2>
    <p>定期举办高水平学术会议、专题讲座与青年学者论坛，营造活跃的学术氛围，促进跨学科交叉与思想碰撞。</p>
  `),

  edu: pageHead('研究生教育','Graduate Education','研究生教育') + body(`
    <h2>研究生教育</h2>
    <p>研究所承担高层次人才培养任务，设有博士、硕士学位授权点，覆盖化学工程与技术、材料科学与工程、环境科学与工程等学科方向。</p>
    <h2>培养特色</h2>
    <ul>
      <li><b>科教融合：</b>科研与教学深度融合，学生在真实科研项目中成长。</li>
      <li><b>导师队伍：</b>由高水平科研人员担任导师，提供悉心指导。</li>
      <li><b>平台支撑：</b>开放重点实验室与大型仪器平台，支撑创新研究。</li>
      <li><b>国际视野：</b>支持学生参与国际交流与联合培养。</li>
    </ul>
    <div class="quote">致力于培养具有家国情怀、扎实学识与创新能力的拔尖创新人才。</div>
  `),

  news: pageHead('新闻动态','News','新闻动态') + body(`
    <h2>新闻动态</h2>
    <ul class="news-list" style="max-width:820px">
      ${newsItems.map(n=>`<li><span class="date"><b>${n.d}</b>${n.y}</span><div class="ntxt"><span class="tag">${n.tag}</span><a href="#">${n.t}</a></div></li>`).join('')}
    </ul>
  `),

  contact: pageHead('联系我们','Contact Us','联系我们') + body(`
    <h2>联系我们</h2>
    <p>2512研究所位于北京市科研园区科技创新大道 2512 号，欢迎社会各界与我们联系洽谈。</p>

    <h2>总机与院办</h2>
    <div class="contact-grid">
      <div class="contact-card"><h4>院领导办公室</h4>
        <p><b>总机：</b>010-12542</p>
        <p><b>传真：</b>010-2512 0001</p>
        <p><b>值班电话：</b>010-2512 0010（节假日及夜间）</p>
        <p><b>邮编：</b>100190</p>
        <p><b>邮箱：</b>3679750047@qq.com</p>
      </div>
      <div class="contact-card"><h4>地址与路线</h4>
        <p><b>地址：</b>北京市科研园区科技创新大道 2512 号</p>
        <p><b>邮编：</b>100190</p>
        <p><b>地铁：</b>园区站 A2 出口步行 600 米</p>
        <p><b>公交：</b>科技园区专线 / 快速公交 3 号线</p>
        <p><b>自驾：</b>导航搜索"2512研究所"，园区设访客停车区</p>
      </div>
    </div>

    <h2>部门通讯录</h2>
    <table class="tbl">
      <tr><th>部门</th><th>职责</th><th>电话</th><th>邮箱</th></tr>
      <tr><td>院领导办公室</td><td>综合协调、文秘、督办</td><td>010-2512 0002</td><td>office@2512.ac.cn</td></tr>
      <tr><td>科研规划管理处</td><td>科研规划、项目与成果管理</td><td>010-2512 0012</td><td>kygh@2512.ac.cn</td></tr>
      <tr><td>科技合作处</td><td>院地合作、国际合作、成果转化</td><td>010-2512 0013</td><td>kjh@2512.ac.cn</td></tr>
      <tr><td>人事教育处</td><td>人才引进、队伍建设、研究生教育</td><td>010-2512 0014</td><td>rsc@2512.ac.cn</td></tr>
      <tr><td>财务资产处</td><td>财务管理、资产管理、条件保障</td><td>010-2512 0015</td><td>cwc@2512.ac.cn</td></tr>
      <tr><td>党群工作处</td><td>党建、群团、创新文化建设</td><td>010-2512 0016</td><td>dqg@2512.ac.cn</td></tr>
      <tr><td>纪监审处</td><td>纪检、监督、审计、科研诚信</td><td>010-2512 0017</td><td>jls@2512.ac.cn</td></tr>
      <tr><td>园区建设与运营办公室</td><td>基建、后勤、安全与应急</td><td>010-2512 0018</td><td>yqjs@2512.ac.cn</td></tr>
      <tr><td>信息化与网络中心</td><td>网络、数据、智能办公</td><td>010-2512 0019</td><td>it@2512.ac.cn</td></tr>
      <tr><td>成果转化与知识产权部</td><td>专利运营、技术许可、孵化服务</td><td>010-2512 0020</td><td>zhf@2512.ac.cn</td></tr>
    </table>

    <h2>专项事务联络</h2>
    <div class="contact-grid">
      <div class="contact-card"><h4>人才招聘与咨询</h4>
        <p><b>招聘专线：</b>010-2512 0030</p>
        <p><b>邮箱：</b>hr@2512.ac.cn</p>
        <p><b>高层次人才引进：</b>010-2512 0031</p>
        <p><b>简历投递：</b>hr@2512.ac.cn（注明应聘方向 + 姓名）</p>
      </div>
      <div class="contact-card"><h4>研究生招生与培养</h4>
        <p><b>招生咨询：</b>010-2512 0040</p>
        <p><b>邮箱：</b>edu@2512.ac.cn</p>
        <p><b>招生简章：</b>edu@2512.ac.cn（来邮索取）</p>
        <p><b>在读咨询：</b>010-2512 0041</p>
      </div>
      <div class="contact-card"><h4>合作与项目对接</h4>
        <p><b>院地合作：</b>010-2512 0050</p>
        <p><b>国际合作：</b>010-2512 0051</p>
        <p><b>邮箱：</b>coop@2512.ac.cn</p>
        <p><b>成果转化咨询：</b>010-2512 0052</p>
      </div>
      <div class="contact-card"><h4>科普与公众开放</h4>
        <p><b>科普预约：</b>010-2512 0060</p>
        <p><b>邮箱：</b>kp@2512.ac.cn</p>
        <p><b>开放日：</b>每年 5 月公众科学日、10 月全国科普日</p>
        <p><b>团体参观：</b>需提前 5 个工作日预约</p>
      </div>
    </div>

    <h2>常用邮箱一览</h2>
    <table class="tbl">
      <tr><th>用途</th><th>邮箱</th></tr>
      <tr><td>综合咨询</td><td>3679750047@qq.com</td></tr>
      <tr><td>人才招聘</td><td>hr@2512.ac.cn</td></tr>
      <tr><td>研究生招生</td><td>edu@2512.ac.cn</td></tr>
      <tr><td>成果转化 / 技术许可</td><td>zhf@2512.ac.cn</td></tr>
      <tr><td>合作交流</td><td>coop@2512.ac.cn</td></tr>
      <tr><td>科普活动</td><td>kp@2512.ac.cn</td></tr>
      <tr><td>媒体采访</td><td>media@2512.ac.cn</td></tr>
    </table>

    <h2>工作时间</h2>
    <p>周一至周五 9:00 - 17:30（法定节假日除外）。夜间及节假日值班电话：010-2512 0010。</p>
  `)
};

/* ---------- 首页动态内容注入 ---------- */
const elNews=document.getElementById('homeNews');
if(elNews) elNews.innerHTML = newsItems.map(n=>
  `<li class="${n.hot?'hot':''}"><span class="date"><b>${n.d}</b>${n.y}</span>
   <div class="ntxt"><span class="tag">${n.tag}</span><a href="#">${n.t}</a></div></li>`).join('');
const elHL=document.getElementById('homeLeaders');
if(elHL) elHL.innerHTML = leaders.map(l=>
  `<div class="leader leader-link">
     <div class="avatar av-open" data-leader="${l.id}" role="button" tabindex="0"
          aria-label="查看${l.name}的完整个人档案">
       <span class="av-tip">查看完整档案</span>${avatar(l.color,l.photo,l.name)}
     </div>
     <div class="info"><h4>${l.name}</h4><span class="role" style="background:${l.color}">${l.role}</span>
     <p style="color:${l.color};font-weight:600;margin-top:8px">${l.school}</p>
     <div class="card-links home">
       <button class="lnk" data-leader="${l.id}" type="button">查看个人档案 ›</button>
       <a class="lnk page" href="leader-${l.id}.html" target="_blank" rel="noopener">独立档案页</a>
     </div></div></div>`).join('');
for(const k in achData){
  const box=document.getElementById('ach'+k.slice(1));
  if(box) box.innerHTML = achData[k].map(a=>
    `<div class="ach"><div class="year">${a.y}</div><h4>${a.h}</h4><p>${a.p}</p></div>`).join('');
}
for(const id in pages){
  const el=document.getElementById('view-'+id);
  if(el) el.innerHTML=pages[id];
}

/* ---------- 视图切换 ---------- */
function switchView(view){
  const el=document.getElementById('view-'+view);
  if(!el){                       // 静态页（无 SPA 容器）→ 跳转到对应静态栏目页
    const target=(view==='home'?'index':view)+'.html';
    if(location.pathname.split('/').pop()!==target) location.href=target;
    return;
  }
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('on'));
  el.classList.add('on');
  document.querySelectorAll('.nav-list>li').forEach(li=>li.classList.remove('active'));
  const active=document.querySelector(`[data-view="${view}"]`);
  if(active){const li=active.closest('.nav-list>li');if(li)li.classList.add('active');}
  window.scrollTo({top:0,behavior:'smooth'});
  const nav=document.getElementById('navList');
  if(nav) nav.classList.remove('open');
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-view]');
  if(a){e.preventDefault();switchView(a.dataset.view);}
});

/* ---------- 领导个人档案弹窗（点击头像即弹出完整档案） ---------- */
const LEADER_MAP={};
leaders.forEach(l=>{LEADER_MAP[l.id]=l;});
let lastFocus=null;
function openLeader(id){
  const l=LEADER_MAP[id];
  const modal=document.getElementById('leaderModal');
  if(!l||!modal) return;
  document.getElementById('lmTitle').textContent=l.name+'　'+l.role;
  document.getElementById('lmSub').innerHTML=
    `<span class="tag" style="background:${l.color}">${l.role}</span>　${l.school}　${l.degree}`;
  document.getElementById('lmBody').innerHTML=leaderDetailCard(l);
  document.getElementById('lmBody').querySelectorAll('[data-leader]').forEach(el=>{
    el.removeAttribute('data-leader');            // 弹窗内不再触发二次弹窗
  });
  document.getElementById('lmBody').querySelectorAll('.av-open').forEach(el=>{
    el.classList.remove('av-open');               // 弹窗内不再显示悬浮提示
  });
  document.getElementById('lmBody').querySelectorAll('.av-tip').forEach(el=>{
    el.remove();                                  // 移除提示元素，避免挤占头像布局
  });
  const lp=document.getElementById('lmPage');
  if(lp) lp.href='leader-'+id+'.html';
  modal.classList.add('on');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  lastFocus=document.activeElement;
  const c=document.getElementById('lmClose'); if(c) c.focus();
  try{history.replaceState(null,'','#leader-'+id);}catch(err){}
}
function closeLeader(){
  const modal=document.getElementById('leaderModal');
  if(!modal||!modal.classList.contains('on')) return;
  modal.classList.remove('on');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  if(lastFocus&&lastFocus.focus) lastFocus.focus();
  try{
    if((location.hash||'').startsWith('#leader-'))
      history.replaceState(null,'',location.pathname+location.search);
  }catch(err){}
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-leader]');
  if(t){e.preventDefault();openLeader(t.dataset.leader);return;}
  if(e.target.closest('[data-modal-close]')){e.preventDefault();closeLeader();}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeLeader();
  /* 头像可键盘操作 */
  if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-leader]')){
    e.preventDefault();openLeader(e.target.closest('[data-leader]').dataset.leader);
  }
});

/* ---------- 轮播 ---------- */
const slides=[...document.querySelectorAll('.slide')];
const dotsBox=document.getElementById('dots');
let cur=0,timer;
if(dotsBox){
  slides.forEach((_,i)=>{const d=document.createElement('span');if(i===0)d.classList.add('on');
    d.onclick=()=>go(i);dotsBox.appendChild(d);});
}
const dots=dotsBox?[...dotsBox.children]:[];
function go(i){cur=(i+slides.length)%slides.length;
  slides.forEach((s,k)=>s.classList.toggle('show',k===cur));
  dots.forEach((d,k)=>d.classList.toggle('on',k===cur));}
function auto(){if(!slides.length)return;timer=setInterval(()=>go(cur+1),5000);}
auto();
const sNext=document.querySelector('.sarrow.next');
const sPrev=document.querySelector('.sarrow.prev');
if(sNext) sNext.onclick=()=>go(cur+1);
if(sPrev) sPrev.onclick=()=>go(cur-1);
const slider=document.getElementById('slider');
if(slider){
  slider.onmouseenter=()=>clearInterval(timer);
  slider.onmouseleave=auto;
}

/* ---------- 成果 tab ---------- */
document.querySelectorAll('#achTabs li').forEach(li=>li.onclick=()=>{
  document.querySelectorAll('#achTabs li').forEach(x=>x.classList.remove('on'));
  document.querySelectorAll('.tab_con').forEach(x=>x.classList.remove('on'));
  li.classList.add('on');document.getElementById(li.dataset.tab).classList.add('on');
});

/* ---------- 数字动画 ---------- */
function animateNums(){
  document.querySelectorAll('.num').forEach(el=>{
    const target=parseInt(el.dataset.count)||0;let n=0;
    const step=Math.max(1,Math.floor(target/40));
    const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t);}
      el.innerHTML=n+(el.querySelector('small')?'<small>+</small>':'');},30);
  });
}
setTimeout(animateNums,400);

/* ---------- 搜索 ---------- */
const panel=document.getElementById('searchPanel');
function doSearch(){
  const kw=document.getElementById('searchInput').value.trim().toLowerCase();
  if(!kw)return;
  const all=[...document.querySelectorAll('[data-view]')];
  const hits=[];const seen=new Set();
  all.forEach(a=>{
    const v=a.dataset.view;const text=(pages[v]?'':document.getElementById('view-'+v)?.innerText||'')+' '+a.innerText;
    const title=a.innerText.trim();
    if((title.toLowerCase().includes(kw)||text.toLowerCase().includes(kw))&&!seen.has(v)){
      seen.add(v);hits.push({v,title});
    }
  });
  const res=document.getElementById('searchRes');
  res.innerHTML=hits.length?hits.map(h=>`<a href="#" data-view="${h.v}">${h.title||h.v}<small>栏目：${h.v}</small></a>`).join('')
    :'<p style="padding:16px;color:#999">未找到相关内容，请尝试其他关键词。</p>';
  panel.classList.add('show');
}
document.getElementById('searchBtn').onclick=doSearch;
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch();});
document.getElementById('searchClose').onclick=()=>panel.classList.remove('show');
panel.onclick=e=>{if(e.target===panel)panel.classList.remove('show');};

/* ---------- 返回顶部 / 移动端菜单 ---------- */
window.addEventListener('scroll',()=>{
  document.getElementById('toTop').classList.toggle('show',window.scrollY>300);
});
document.getElementById('toTop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
document.getElementById('navToggle').onclick=()=>document.getElementById('navList').classList.toggle('open');

/* ---------- Hash 路由：支持 #栏目 与 #leader-姓名id 直达，便于深链接与静态页生成 ---------- */
function applyHash(){
  const h=(location.hash||'').replace('#','').trim();
  if(h.startsWith('leader-')){
    const id=h.slice(7);
    if(LEADER_MAP[id]){openLeader(id);return;}
  }
  if(h && document.getElementById('view-'+h)) switchView(h);
}
window.addEventListener('load',applyHash);
window.addEventListener('hashchange',applyHash);
