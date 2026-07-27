// 平滑滚动（排除 onclick 的链接）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// 导航栏滚动效果
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// 项目卡片淡入动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-card, .prompt-category, .badcase-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== 事件监听：查看详情按钮 =====
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.project-link[data-project]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var projectId = this.getAttribute('data-project');
            openModal(projectId);
        });
    });
});

// ===== 项目详情弹窗 =====
const projectData = {
    'fastgpt': {
        icon: '🤖',
        title: '企业智能问答 Agent',
        tags: ['Python', 'Streamlit', 'TF-IDF', 'DeepSeek API', '引用溯源'],
        metrics: [
            { num: '300+', label: 'QA 对' },
            { num: '85%', label: '准确率' },
            { num: '4轮', label: '迭代' },
            { num: '<3s', label: '响应' }
        ],
        sections: [
            {
                title: '📌 项目背景',
                content: '针对企业内部知识检索效率低、通用客服机器人答非所问、用户不信任 AI 回答来源的问题，设计基于 FastGPT 架构的智能问答 Agent。区别于传统关键词匹配客服，由 Agent 主动完成意图识别、知识检索、多轮澄清到引用溯源的完整闭环。'
            },
            {
                title: '🔍 产品调研',
                items: [
                    '访谈 5 位教务老师，发现超七成问题存在"同一意图多种问法"的表述差异',
                    '据此将产品定位从"关键词匹配自动回复"调整为"基于语义理解的智能问答 Agent"',
                    '对比传统 FAQ 客服与 Coze 等竞品，定位"零代码可视化编排 + 引用溯源"切入非技术用户市场空白'
                ]
            },
            {
                title: '🛠 技术方案',
                items: [
                    'TF-IDF 向量化 + 余弦相似度语义检索，支持中英文混合文档',
                    '文档分块（chunk）策略：按段落 + 重叠窗口，平衡召回率与精度',
                    '引用溯源：每个回答标注来源文档和段落，解决用户信任问题',
                    '工作流可视化：Streamlit 展示"上传→向量化→检索→生成→溯源"全链路',
                    'DeepSeek API 可选接入，无 API Key 时降级为演示模式'
                ]
            },
            {
                title: '🔄 Badcase 迭代',
                items: [
                    '第 1 轮：定位知识库召回遗漏问题，增加同义词扩展 + query 改写',
                    '第 2 轮：定位意图识别混淆（如"价格"vs"价值"），增加意图分类模块',
                    '第 3 轮：定位多轮上下文丢失，注入最近 3 轮对话历史',
                    '第 4 轮：优化引用溯源展示，增加置信度分数',
                    '准确率从 68% 提升至 85%，多轮准确率从 45% 提升至 72%'
                ]
            }
        ],
        links: [
            { label: '🔗 GitHub 源码', url: 'https://github.com/yixin4021/fastgpt-agent', primary: true },
            { label: '🚀 在线体验', url: 'http://localhost:8501', primary: false }
        ]
    },
    'promptforge': {
        icon: '⚡',
        title: 'PromptForge AI PM 工作台',
        tags: ['Python', 'Streamlit', 'Multi-LLM', 'Prompt 工程', 'PRD 生成'],
        metrics: [
            { num: '6类', label: 'PM 模板' },
            { num: '5个', label: '模型对比' },
            { num: '4h→1h', label: 'PRD 耗时' },
            { num: '4类', label: 'Prompt 分类' }
        ],
        sections: [
            {
                title: '📌 项目背景',
                content: '针对产品经理日常工作中 PRD 撰写耗时长、竞品分析无标准化流程、用户研究缺乏 AI 辅助的问题，设计 AI PM 专属工作台。区别于通用聊天工具的一次性对话模式，按 PM 工作流拆分 6 类场景化模板，支持多模型对比择优。'
            },
            {
                title: '🛠 核心功能',
                items: [
                    'PRD 生成器：输入一句话需求，输出结构化 PRD（背景/用户画像/功能清单/验收标准）',
                    '竞品分析：多维度对比矩阵，自动识别差异化机会点',
                    '用户研究：访谈提纲 / 问卷 / 用户画像 AI 辅助生成',
                    '多模型对比：同一 Prompt 跨模型测试，对比输出质量',
                    'Prompt 库：Planner / Storm / Clear / Checker 四类模板',
                    '演示模式：无 API Key 时使用预置模板生成结构化内容'
                ]
            },
            {
                title: '🔄 Badcase 迭代',
                items: [
                    '定位 JSON 截断问题：max_tokens 从 2048 提升至 4096，成功率 40%→90%',
                    '定位字段漂移问题：用 JSON Schema 约束字段名，匹配率 30%→85%',
                    '定位跨模型效果不一致：据此增加多模型对比功能，择优选用'
                ]
            }
        ],
        links: [
            { label: '🔗 GitHub 源码', url: 'https://github.com/yixin4021/promptforge-pm', primary: true },
            { label: '🚀 在线体验', url: 'http://localhost:8502', primary: false }
        ]
    }
};

function openModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    const modalBody = document.getElementById('modalBody');

    let html = '';

    // Header
    html += '<div class="modal-header">';
    html += `<div class="modal-icon">${data.icon}</div>`;
    html += `<h2>${data.title}</h2>`;
    html += '<div class="modal-tag-line">';
    data.tags.forEach(tag => {
        html += `<span>${tag}</span>`;
    });
    html += '</div></div>';

    // Metrics
    html += '<div class="modal-body">';
    html += '<div class="modal-metrics">';
    data.metrics.forEach(m => {
        html += `<div class="modal-metric"><strong>${m.num}</strong><small>${m.label}</small></div>`;
    });
    html += '</div>';

    // Sections
    data.sections.forEach(section => {
        html += '<div class="modal-section">';
        html += `<h3>${section.title}</h3>`;
        if (section.content) {
            html += `<p>${section.content}</p>`;
        }
        if (section.items) {
            html += '<ul>';
            section.items.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += '</ul>';
        }
        html += '</div>';
    });

    html += '</div>'; // modal-body

    // Footer links
    if (data.links && data.links.length > 0) {
        html += '<div class="modal-footer">';
        data.links.forEach(link => {
            const cls = link.primary ? 'modal-btn-primary' : 'modal-btn-secondary';
            html += `<a href="${link.url}" target="_blank" class="${cls}">${link.label}</a>`;
        });
        html += '</div>';
    }

    modalBody.innerHTML = html;

    // Show modal
    const modal = document.getElementById('projectModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(event) {
    if (event && event.target.closest('.modal-content')) return;
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ESC 关闭弹窗
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
