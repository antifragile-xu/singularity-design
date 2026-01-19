/**
 * 奇点设计所 - 网站交互脚本
 */

// DOM元素引用
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initBackToTop();
    initContactForm();
    initSmoothScroll();
    initScrollAnimations();
});

/**
 * 导航栏滚动效果
 */
function initNavbar() {
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // 添加滚动阴影效果
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * 移动端菜单切换
 */
function initMobileMenu() {
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // 阻止背景滚动
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // 点击导航链接后关闭菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // 点击菜单外部关闭菜单
    document.addEventListener('click', function(e) {
        if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * 回到顶部按钮
 */
function initBackToTop() {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 联系表单处理
 */
function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // 获取表单数据
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            type: document.getElementById('type').value,
            budget: document.getElementById('budget').value,
            message: document.getElementById('message').value
        };

        // 验证表单
        if (!validateForm(formData)) {
            return;
        }

        // 模拟提交（实际使用时需要连接后端API或邮箱服务）
        showFormMessage('正在提交...', 'info');

        setTimeout(function() {
            // 成功提示
            showFormMessage('提交成功！我会尽快通过邮件回复您，也欢迎直接前往淘宝店铺咨询~', 'success');
            contactForm.reset();

            // 5秒后清除消息
            setTimeout(function() {
                clearFormMessage();
            }, 5000);
        }, 1000);
    });
}

/**
 * 表单验证
 */
function validateForm(data) {
    if (!data.name || data.name.trim().length < 2) {
        showFormMessage('请输入有效的称呼', 'error');
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFormMessage('请输入有效的邮箱地址', 'error');
        return false;
    }

    if (!data.type) {
        showFormMessage('请选择需求类型', 'error');
        return false;
    }

    if (!data.message || data.message.trim().length < 10) {
        showFormMessage('请详细描述您的需求（至少10个字）', 'error');
        return false;
    }

    return true;
}

/**
 * 显示表单消息
 */
function showFormMessage(message, type) {
    clearFormMessage();

    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;

    const formNote = contactForm.querySelector('.form-note');
    formNote.parentNode.insertBefore(messageDiv, formNote);

    // 添加样式
    if (!document.querySelector('#form-message-styles')) {
        const style = document.createElement('style');
        style.id = 'form-message-styles';
        style.textContent = `
            .form-message {
                padding: 12px 16px;
                border-radius: 8px;
                margin-bottom: 16px;
                font-size: 14px;
                text-align: center;
            }
            .form-message-success {
                background: #d4edda;
                color: #155724;
                border: 1px solid #c3e6cb;
            }
            .form-message-error {
                background: #f8d7da;
                color: #721c24;
                border: 1px solid #f5c6cb;
            }
            .form-message-info {
                background: #d1ecf1;
                color: #0c5460;
                border: 1px solid #bee5eb;
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * 清除表单消息
 */
function clearFormMessage() {
    const existingMessage = contactForm.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
}

/**
 * 平滑滚动
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // 忽略空链接
            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 60; // 导航栏高度偏移

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 滚动动画
 */
function initScrollAnimations() {
    // 创建观察器
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // 只触发一次动画
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animateElements = document.querySelectorAll(
        '.service-card, .portfolio-item, .pricing-card, .review-card'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * 作品案例悬停效果
 */
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.querySelector('.portfolio-number').style.transform = 'scale(1.1)';
        this.querySelector('.portfolio-number').style.transition = 'transform 0.3s ease';
    });

    item.addEventListener('mouseleave', function() {
        this.querySelector('.portfolio-number').style.transform = 'scale(1)';
    });
});

/**
 * 添加页面加载动画
 */
window.addEventListener('load', function() {
    document.body.classList.add('loaded');

    const loader = document.createElement('style');
    loader.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(loader);
});

/**
 * 防抖函数（用于性能优化）
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 节流函数（用于性能优化）
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 控制台欢迎信息
console.log(
    '%c✨ 欢迎来到奇点设计所 ✨',
    'color: #FF8C69; font-size: 20px; font-weight: bold;'
);
console.log(
    '%c用心做好每一个网站 | 淘宝诚信经营',
    'color: #7A7A7A; font-size: 14px;'
);
console.log(
    '%c如需合作，请通过页面上的联系方式咨询~',
    'color: #7A7A7A; font-size: 12px;'
);
