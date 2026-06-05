// 主应用文件
const appData = {
  "userInfo": {
    "name": "黄向博",
    "avatar": "images/avatar.jpg",
    "position": "软件测试工程师",
    "tags": ["自动化测试", "接口测试", "性能测试", "AI场景落地"],
    "intro": "5年软件测试经验，擅长接口测试、自动化测试，具备Linux环境操作能力，熟悉AI场景化测试落地。",
    "phone": "138****5678",
    "email": "huangxiangbo@email.com",
    "city": "北京",
    "workYears": 5,
    "education": "本科 | 北京理工大学 | 2019年毕业 | 计算机科学与技术",
    "careerOverview": "从业5年，专注于软件测试领域，具备丰富的功能测试、接口测试、自动化测试及性能测试经验。擅长制定测试策略、编写规范化测试用例，熟练运用Python进行自动化测试脚本开发。熟悉Linux环境操作，能够独立完成测试环境搭建与维护。积极探索AI在测试领域的应用，成功落地多个AI辅助测试场景，有效提升测试效率与质量。"
  },
  "projects": [
    {
      "id": 1,
      "name": "家电购物商城测试",
      "intro": "家电购物商城，实现家电浏览、加入购物车、下单、支付等核心功能，面向普通消费者。团队规模8人，开发周期6个月。",
      "duty": "负责整个商城的功能测试、接口测试，参与测试计划与测试策略编写，执行测试用例，查找并提交bug，进行回归测试，整理测试报告。",
      "technology": ["Postman", "Python", "MySQL", "JMeter"],
      "achievement": "发现并修复核心bug30+，优化测试用例20+，保证项目上线后无重大功能缺陷，提升用户体验。",
      "tags": ["功能测试", "接口测试", "数据库测试"]
    },
    {
      "id": 2,
      "name": "医疗器械管理网站测试",
      "intro": "医疗器械管理网站，实现医疗器械入库、出库、库存管理、数据统计等功能，面向医疗机构工作人员。团队规模6人，开发周期4个月。",
      "duty": "负责网站功能测试、性能测试，编写测试计划与测试用例，进行数据校验，执行回归测试，分析测试报告，优化测试流程。",
      "technology": ["Linux", "JMeter", "MySQL", "Postman"],
      "achievement": "完成性能测试优化，将页面加载时间缩短30%，发现并修复高优先级bug25+，确保网站符合医疗器械管理相关规范。",
      "tags": ["功能测试", "性能测试", "数据校验"]
    },
    {
      "id": 3,
      "name": "大学生勤工俭学管理系统测试",
      "intro": "大学生勤工俭学管理系统，实现岗位发布、学生报名、考勤管理、薪资结算等功能，面向高校及学生。团队规模5人，开发周期3个月。",
      "duty": "负责系统功能测试、接口测试、自动化测试，编写规范化测试用例，进行bug跟踪与回归测试，整理测试报告，优化测试策略。",
      "technology": ["Selenium", "Pytest", "Python", "Postman"],
      "achievement": "实现核心模块自动化测试，减少重复测试工作量40%，发现并修复bug20+，确保系统稳定运行，满足高校勤工俭学管理需求。",
      "tags": ["自动化测试", "接口测试", "功能测试"]
    }
  ],
  "technologies": [
    {
      "category": "数据库相关",
      "items": [
        {"name": "MySQL", "description": "熟练掌握数据库增删改查、数据校验、bug查找"},
        {"name": "SQLite", "description": "轻量化数据库操作与管理"}
      ]
    },
    {
      "category": "Linux相关",
      "items": [
        {"name": "基础操作", "description": "文件操作、目录管理、权限设置"},
        {"name": "常用命令", "description": "进程管理、日志查看、网络配置、系统监控"}
      ]
    },
    {
      "category": "Python相关",
      "items": [
        {"name": "Selenium", "description": "Web自动化测试框架，实现UI自动化测试"},
        {"name": "Pytest", "description": "Python测试框架，支持参数化、fixture等高级特性"},
        {"name": "Requests", "description": "HTTP接口测试库，实现接口自动化"}
      ]
    },
    {
      "category": "接口相关",
      "items": [
        {"name": "Postman", "description": "接口调试、接口测试用例设计、接口异常处理"},
        {"name": "JMeter", "description": "接口测试、性能测试工具"}
      ]
    },
    {
      "category": "性能相关",
      "items": [
        {"name": "JMeter", "description": "性能测试场景设计、性能瓶颈分析"},
        {"name": "性能优化", "description": "性能测试报告分析、优化建议制定"}
      ]
    },
    {
      "category": "AI相关",
      "items": [
        {"name": "AI辅助测试", "description": "AI在自动化测试中的应用、AI辅助bug查找"},
        {"name": "场景化落地", "description": "AI测试场景设计、智能化测试方案"}
      ]
    }
  ],
  "testProcess": [
    {"step": "需求分析", "description": "深入理解项目需求，明确测试范围与重点", "sort": 1},
    {"step": "测试计划", "description": "制定测试策略，确定测试优先级、资源分配与进度安排", "sort": 2},
    {"step": "用例设计", "description": "编写规范化测试用例，覆盖功能、接口、性能等维度", "sort": 3},
    {"step": "测试执行", "description": "执行测试用例，记录测试结果，发现并提交bug", "sort": 4},
    {"step": "bug跟踪", "description": "使用Bug管理工具跟踪bug状态，推动bug修复", "sort": 5},
    {"step": "回归测试", "description": "验证bug修复效果，确保无新缺陷引入", "sort": 6},
    {"step": "测试报告", "description": "整理测试报告，分析测试结果，提出优化建议", "sort": 7}
  ]
};

document.addEventListener('DOMContentLoaded', function() {
    // 直接使用嵌入的数据
    renderHero(appData.userInfo);
    renderAbout(appData.userInfo);
    renderProjects(appData.projects);
    renderTechnologies(appData.technologies);
    renderProcess(appData.testProcess);
    renderContact(appData.userInfo);
    
    // 初始化导航
    initNavigation();
    
    // 初始化滚动效果
    initScrollEffects();
    
    // 初始化回到顶部按钮
    initBackToTop();
});

// 渲染首页
function renderHero(userInfo) {
    document.getElementById('heroName').textContent = userInfo.name;
    document.getElementById('heroPosition').textContent = userInfo.position;
    document.getElementById('heroIntro').textContent = userInfo.intro;
    
    // 渲染头像
    const avatarContainer = document.querySelector('.avatar-placeholder');
    if (userInfo.avatar && userInfo.avatar !== '') {
        avatarContainer.innerHTML = `<img src="${userInfo.avatar}" alt="${userInfo.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
    }
    
    const tagsContainer = document.getElementById('heroTags');
    tagsContainer.innerHTML = userInfo.tags.map(tag => 
        `<span class="tag">${tag}</span>`
    ).join('');
}

// 渲染个人信息
function renderAbout(userInfo) {
    document.getElementById('aboutName').textContent = userInfo.name;
    document.getElementById('aboutCity').textContent = userInfo.city;
    document.getElementById('aboutWorkYears').textContent = `${userInfo.workYears}年`;
    document.getElementById('aboutEmail').textContent = userInfo.email;
    document.getElementById('aboutPhone').textContent = userInfo.phone;
    document.getElementById('aboutEducation').textContent = userInfo.education;
    document.getElementById('careerOverview').textContent = userInfo.careerOverview;
}

// 渲染项目经历
function renderProjects(projects) {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = projects.map(project => `
        <div class="project-card" data-id="${project.id}">
            <div class="project-header" onclick="toggleProject(this)">
                <div>
                    <h3 class="project-title">${project.name}</h3>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <i class="fas fa-chevron-down project-toggle"></i>
            </div>
            <div class="project-content">
                <div class="project-body">
                    <div class="project-section">
                        <h4><i class="fas fa-info-circle"></i> 项目简介</h4>
                        <p>${project.intro}</p>
                    </div>
                    <div class="project-section">
                        <h4><i class="fas fa-tasks"></i> 测试职责</h4>
                        <p>${project.duty}</p>
                    </div>
                    <div class="project-section">
                        <h4><i class="fas fa-tools"></i> 工具和技术</h4>
                        <ul>
                            ${project.technology.map(tech => `<li>${tech}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="project-section">
                        <h4><i class="fas fa-trophy"></i> 测试成果</h4>
                        <p>${project.achievement}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 切换项目展开/折叠
function toggleProject(header) {
    const card = header.parentElement;
    card.classList.toggle('active');
}

// 渲染技术栈
function renderTechnologies(technologies) {
    const container = document.getElementById('skillsContainer');
    const categoryIcons = {
        '数据库相关': 'fas fa-database',
        'Linux相关': 'fas fa-terminal',
        'Python相关': 'fab fa-python',
        '接口相关': 'fas fa-exchange-alt',
        '性能相关': 'fas fa-tachometer-alt',
        'AI相关': 'fas fa-robot'
    };
    
    container.innerHTML = technologies.map(category => `
        <div class="skill-category">
            <h3 class="skill-category-title">
                <i class="${categoryIcons[category.category] || 'fas fa-cog'}"></i>
                ${category.category}
            </h3>
            ${category.items.map(item => `
                <div class="skill-item">
                    <div class="skill-name">${item.name}</div>
                    <div class="skill-desc">${item.description}</div>
                </div>
            `).join('')}
        </div>
    `).join('');
}

// 渲染测试流程
function renderProcess(processes) {
    const container = document.getElementById('processContainer');
    container.innerHTML = processes
        .sort((a, b) => a.sort - b.sort)
        .map(process => `
            <div class="process-step">
                <div class="step-number">${process.sort}</div>
                <h4 class="step-title">${process.step}</h4>
                <p class="step-desc">${process.description}</p>
            </div>
        `).join('');
}

// 渲染联系方式
function renderContact(userInfo) {
    document.getElementById('contactEmail').textContent = userInfo.email;
    document.getElementById('contactPhone').textContent = userInfo.phone;
    document.getElementById('contactCity').textContent = userInfo.city;
}

// 初始化导航
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // 汉堡菜单点击事件
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // 导航链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // 更新活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 滚动时更新导航状态
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// 初始化滚动效果
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    document.querySelectorAll('.about-card, .project-card, .skill-category, .process-step').forEach(el => {
        observer.observe(el);
    });
}

// 初始化回到顶部按钮
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
