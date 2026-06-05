// 主题切换功能
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.querySelector('.theme-toggle');
    const mobileThemeToggle = document.querySelector('.nav-mobile-link:last-child');
    
    // 检查系统主题偏好
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // 初始化主题
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && prefersDark.matches)) {
            document.documentElement.classList.add('dark');
            updateThemeIcon(true);
        } else {
            updateThemeIcon(false);
        }
    }
    
    // 更新主题图标
    function updateThemeIcon(isDark) {
        if (themeToggle) {
            themeToggle.title = isDark ? '切换到浅色模式' : '切换到暗色模式';
        }
    }
    
    // 切换主题
    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateThemeIcon(isDark);
    }
    
    // 绑定事件
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (mobileThemeToggle) {
        mobileThemeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleTheme();
        });
    }
    
    // 监听系统主题变化
    prefersDark.addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.documentElement.classList.add('dark');
                updateThemeIcon(true);
            } else {
                document.documentElement.classList.remove('dark');
                updateThemeIcon(false);
            }
        }
    });
    
    initTheme();
    
    // 搜索功能
    const searchToggle = document.querySelector('.search-toggle');
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.querySelector('.search-input');
    
    if (searchToggle && searchBox && searchInput) {
        searchToggle.addEventListener('click', function() {
            searchBox.classList.toggle('expanded');
            if (searchBox.classList.contains('expanded')) {
                searchInput.focus();
            }
        });
        
        searchInput.addEventListener('blur', function() {
            setTimeout(() => {
                searchBox.classList.remove('expanded');
            }, 200);
        });
        
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    alert('搜索: ' + query);
                    this.value = '';
                    searchBox.classList.remove('expanded');
                }
            }
        });
    }
    
    // 移动端菜单
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.nav-mobile');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const bar = this.querySelector('.bar');
            bar.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });
        
        // 点击移动端菜单项后关闭菜单
        const mobileLinks = mobileMenu.querySelectorAll('.nav-mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                const bar = mobileMenuBtn.querySelector('.bar');
                bar.classList.remove('open');
                mobileMenu.classList.remove('open');
            });
        });
    }
    
    // 回到顶部按钮
    const backToTop = document.querySelector('.back-to-top');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                backToTop.style.display = 'flex';
            } else {
                backToTop.style.display = 'none';
            }
        }, { passive: true });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // 头部滚动效果
    const header = document.querySelector('.site-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 60) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }
    
    // 文章卡片点击效果
    const articleCards = document.querySelectorAll('.article-card');
    
    articleCards.forEach(card => {
        card.addEventListener('click', function() {
            // 这里可以添加跳转到文章详情的逻辑
            console.log('点击文章卡片');
        });
    });
    
    // 归档项目点击效果
    const archiveItems = document.querySelectorAll('.archive-item');
    
    archiveItems.forEach(item => {
        item.addEventListener('click', function() {
            // 这里可以添加跳转到文章详情的逻辑
            console.log('点击归档项目');
        });
    });
    
    // 表单提交
    const submitBtn = document.querySelector('.form-submit-btn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const nickname = document.querySelector('.form-input[placeholder="请输入昵称"]');
            const email = document.querySelector('.form-input[placeholder="请输入邮箱"]');
            const content = document.querySelector('.form-textarea');
            
            if (nickname && email && content) {
                if (!nickname.value.trim() || !email.value.trim() || !content.value.trim()) {
                    alert('请填写所有字段');
                    return;
                }
                
                // 这里可以添加表单提交逻辑
                alert('留言提交成功！');
                nickname.value = '';
                email.value = '';
                content.value = '';
            }
        });
    }
    
    // 点赞功能
    const likeButtons = document.querySelectorAll('.message-meta-item:first-child');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const text = this.textContent.trim();
            const match = text.match(/(\d+)/);
            if (match) {
                const count = parseInt(match[1]) + 1;
                this.innerHTML = `<i class="iconfont icon-dianzan"></i> ${count}`;
            }
        });
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 图片懒加载
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // 降级处理
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
    
    // 音乐播放器功能
    const musicToggle = document.getElementById('musicToggle');
    const musicPanel = document.getElementById('musicPanel');
    let musicItems = document.querySelectorAll('.music-item');
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressBar = document.getElementById('progressBar');
    const progress = document.getElementById('progress');
    const progressHandle = document.getElementById('progressHandle');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const nowPlayingName = document.getElementById('nowPlayingName');
    const nowPlayingArtist = document.getElementById('nowPlayingArtist');
    const volumeBtn = document.getElementById('volumeBtn');
    const volumeBar = document.getElementById('volumeBar');
    const volumeProgress = document.getElementById('volumeProgress');
    const volumeHandle = document.getElementById('volumeHandle');
    
    let audio = null;
    let currentIndex = 0;
    let isPlaying = false;
    let isMuted = false;
    let volume = 0.7;
    
    // 默认歌曲列表
    const defaultPlaylist = [
        { name: '七里香', artist: '周杰伦', audio: '' },
        { name: '童话', artist: '光良', audio: '' },
        { name: '红豆', artist: '王菲', audio: '' },
        { name: '老男孩', artist: '筷子兄弟', audio: '' },
        { name: '说好的幸福呢', artist: '周杰伦', audio: '' },
        { name: '晴天', artist: '周杰伦', audio: '' },
        { name: '第五十七次取消发送', artist: '林叡', audio: '' },
        { name: '勇气', artist: '梁静茹', audio: '' },
        { name: '盛夏的果实', artist: '莫文蔚', audio: '' },
        { name: '爱情转移', artist: '陈奕迅', audio: '' },
        { name: '不在联系', artist: '程响', audio: '' }
    ];
    
    // IndexedDB数据库
    const DB_NAME = 'MusicDB';
    const DB_VERSION = 1;
    const STORE_NAME = 'music';
    
    // 打开数据库
    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);
            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
            request.onupgradeneeded = function(event) {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            };
        });
    }
    
    // 从IndexedDB获取所有音乐
    async function getAllMusicFromDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);
            
            request.onerror = () => {
                console.error('打开数据库失败:', request.error);
                reject(request.error);
            };
            
            request.onsuccess = function() {
                const db = request.result;
                const transaction = db.transaction([STORE_NAME], 'readonly');
                const store = transaction.objectStore(STORE_NAME);
                const getAllRequest = store.getAll();
                
                getAllRequest.onsuccess = () => {
                    console.log('从IndexedDB读取到', getAllRequest.result.length, '首歌曲');
                    resolve(getAllRequest.result);
                };
                getAllRequest.onerror = () => {
                    console.error('读取数据失败:', getAllRequest.error);
                    reject(getAllRequest.error);
                };
            };
            
            request.onupgradeneeded = function(event) {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME, { keyPath: 'id' });
                }
            };
        });
    }
    
    // 从IndexedDB获取歌曲列表
    async function getPlaylist() {
        try {
            const savedMusic = await getAllMusicFromDB();
            // 如果IndexedDB中有数据（不管多少），就使用它
            if (savedMusic !== null && savedMusic !== undefined) {
                return savedMusic.length > 0 ? savedMusic : [];
            }
        } catch (error) {
            console.error('从IndexedDB读取失败，使用默认列表:', error);
        }
        // 只有在IndexedDB没有数据（从未初始化）时才使用默认列表
        return defaultPlaylist;
    }
    
    // 播放列表（先使用默认，然后异步加载）
    let playlist = defaultPlaylist;
    
    // 动态生成播放列表HTML
    function renderMusicList() {
        const musicListEl = document.getElementById('musicList');
        if (!musicListEl) return;
        
        if (playlist.length === 0) {
            musicListEl.innerHTML = `
                <li class="music-empty-tip">
                    <span>暂无音乐，请在后台添加</span>
                </li>
            `;
            musicItems = [];
            return;
        }
        
        musicListEl.innerHTML = playlist.map((song, index) => `
            <li class="music-item ${index === 0 ? 'active' : ''}" data-index="${index}">
                <span class="music-num">${String(index + 1).padStart(2, '0')}</span>
                <div class="music-info">
                    <span class="music-name">${song.name}</span>
                    <span class="music-artist">${song.artist}</span>
                </div>
            </li>
        `).join('');
        
        // 更新musicItems引用
        musicItems = musicListEl.querySelectorAll('.music-item');
        
        // 重新绑定点击事件
        musicItems.forEach((item, index) => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                playSong(index);
            });
        });
    }
    
    // 异步加载IndexedDB中的音乐并渲染
    async function initPlaylist() {
        try {
            // 先从IndexedDB加载
            const savedPlaylist = await getPlaylist();
            playlist = savedPlaylist;
            console.log('从IndexedDB加载了', playlist.length, '首歌曲');
        } catch (error) {
            console.error('加载播放列表失败，使用默认列表:', error);
        }
        
        // 渲染播放列表
        renderMusicList();
        
        // 更新音乐数量显示
        const musicCountEl = document.getElementById('musicCount');
        if (musicCountEl) {
            musicCountEl.textContent = playlist.length + ' 首';
        }
    }
    
    initPlaylist();
    
    // 初始化音频
    function initAudio() {
        if (!audio) {
            audio = new Audio();
            audio.volume = volume;
            
            // 音频事件
            audio.addEventListener('timeupdate', updateProgress);
            audio.addEventListener('loadedmetadata', function() {
                totalTimeEl.textContent = formatTime(audio.duration);
            });
            audio.addEventListener('ended', function() {
                nextSong();
            });
            audio.addEventListener('error', function() {
                console.log('音频加载失败，使用演示模式');
                simulatePlayback();
            });
        }
    }
    
    // 模拟播放（当没有真实音频时）
    let simulateInterval = null;
    let simulateTime = 0;
    let simulateDuration = 210; // 3分30秒
    
    function simulatePlayback() {
        if (simulateInterval) {
            clearInterval(simulateInterval);
            simulateInterval = null;
        }
        
        if (isPlaying) {
            simulateTime = 0;
            totalTimeEl.textContent = formatTime(simulateDuration);
            
            simulateInterval = setInterval(function() {
                simulateTime += 1;
                if (simulateTime >= simulateDuration) {
                    clearInterval(simulateInterval);
                    nextSong();
                    return;
                }
                
                const percent = (simulateTime / simulateDuration) * 100;
                progress.style.width = percent + '%';
                progressHandle.style.left = percent + '%';
                currentTimeEl.textContent = formatTime(simulateTime);
            }, 1000);
        }
    }
    
    // 格式化时间
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ':' + (secs < 10 ? '0' : '') + secs;
    }
    
    // 更新进度条
    function updateProgress() {
        if (audio && audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progress.style.width = percent + '%';
            progressHandle.style.left = percent + '%';
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    }
    
    // 播放歌曲
    function playSong(index) {
        initAudio();
        currentIndex = index;
        const song = playlist[index];
        
        // 更新UI
        musicItems.forEach(i => i.classList.remove('active'));
        if (musicItems[index]) {
            musicItems[index].classList.add('active');
        }
        nowPlayingName.textContent = song.name;
        nowPlayingArtist.textContent = song.artist;
        
        // 播放音频
        if (song.audio && song.audio.startsWith('data:')) {
            // 使用保存的音频数据
            audio.src = song.audio;
            audio.play().catch(function() {
                simulatePlayback();
            });
        } else if (song.url) {
            // 使用URL
            audio.src = song.url;
            audio.play().catch(function() {
                simulatePlayback();
            });
        } else {
            // 模拟播放
            simulatePlayback();
        }
        
        isPlaying = true;
        updatePlayButton();
        musicToggle.classList.add('playing');
    }
    
    // 暂停/继续
    function togglePlay() {
        if (isPlaying) {
            if (audio && audio.src) {
                audio.pause();
            }
            if (simulateInterval) {
                clearInterval(simulateInterval);
                simulateInterval = null;
            }
            isPlaying = false;
            musicToggle.classList.remove('playing');
        } else {
            if (audio && audio.src) {
                audio.play().catch(function() {
                    simulatePlayback();
                });
            } else {
                simulatePlayback();
            }
            isPlaying = true;
            musicToggle.classList.add('playing');
        }
        updatePlayButton();
    }
    
    // 更新播放按钮
    function updatePlayButton() {
        const playIcon = playBtn.querySelector('.play-icon');
        const pauseIcon = playBtn.querySelector('.pause-icon');
        
        if (isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
        } else {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    }
    
    // 上一首
    function prevSong() {
        currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
        playSong(currentIndex);
    }
    
    // 下一首
    function nextSong() {
        currentIndex = (currentIndex + 1) % playlist.length;
        playSong(currentIndex);
    }
    
    // 更新音量
    function updateVolume(vol) {
        volume = vol;
        if (audio) {
            audio.volume = volume;
        }
        volumeProgress.style.width = (volume * 100) + '%';
        volumeHandle.style.left = (volume * 100) + '%';
        
        // 更新音量图标
        const volumeOn = volumeBtn.querySelector('.volume-on');
        const volumeOff = volumeBtn.querySelector('.volume-off');
        
        if (volume === 0 || isMuted) {
            volumeOn.style.display = 'none';
            volumeOff.style.display = 'block';
        } else {
            volumeOn.style.display = 'block';
            volumeOff.style.display = 'none';
        }
    }
    
    if (musicToggle && musicPanel) {
        // 切换音乐面板显示
        musicToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            musicPanel.classList.toggle('show');
            this.classList.toggle('active');
        });
        
        // 点击其他地方关闭面板
        document.addEventListener('click', function(e) {
            if (!musicToggle.contains(e.target) && !musicPanel.contains(e.target)) {
                musicPanel.classList.remove('show');
                musicToggle.classList.remove('active');
            }
        });
        
        // 播放/暂停按钮
        if (playBtn) {
            playBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (!isPlaying && !audio) {
                    playSong(currentIndex);
                } else {
                    togglePlay();
                }
            });
        }
        
        // 上一首
        if (prevBtn) {
            prevBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                prevSong();
            });
        }
        
        // 下一首
        if (nextBtn) {
            nextBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                nextSong();
            });
        }
        
        // 进度条点击
        if (progressBar) {
            progressBar.addEventListener('click', function(e) {
                e.stopPropagation();
                const rect = progressBar.getBoundingClientRect();
                const percent = (e.clientX - rect.left) / rect.width;
                
                if (audio && audio.duration) {
                    audio.currentTime = percent * audio.duration;
                } else {
                    simulateTime = Math.floor(percent * simulateDuration);
                }
            });
        }
        
        // 音量按钮
        if (volumeBtn) {
            volumeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                isMuted = !isMuted;
                if (isMuted) {
                    updateVolume(0);
                } else {
                    updateVolume(0.7);
                }
            });
        }
        
        // 音量条点击
        if (volumeBar) {
            volumeBar.addEventListener('click', function(e) {
                e.stopPropagation();
                const rect = volumeBar.getBoundingClientRect();
                const vol = (e.clientX - rect.left) / rect.width;
                updateVolume(Math.max(0, Math.min(1, vol)));
                isMuted = false;
            });
        }
        
        // 点击歌曲项
        musicItems.forEach((item, index) => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                playSong(index);
            });
        });
        
        // 初始化音量
        updateVolume(volume);
    }
    
    console.log('博客初始化完成');
});