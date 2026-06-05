// 后台管理脚本
document.addEventListener('DOMContentLoaded', function() {
    // 检查登录状态
    if (localStorage.getItem('admin_logged_in') !== 'true') {
        window.location.href = 'admin.html';
        return;
    }

    // 页面切换
    const navItems = document.querySelectorAll('.nav-item[data-page]');
    const pages = document.querySelectorAll('.page');
    const pageTitle = document.getElementById('pageTitle');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.admin-sidebar');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.dataset.page;
            
            // 更新导航状态
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // 更新页面显示
            pages.forEach(p => p.classList.remove('active'));
            document.getElementById(`page-${page}`).classList.add('active');
            
            // 更新标题
            pageTitle.textContent = this.textContent.trim();
            
            // 移动端关闭侧边栏
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    // 移动端菜单切换
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }

    // 退出登录
    document.getElementById('logoutBtn').addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('admin_logged_in');
        localStorage.removeItem('admin_username');
        window.location.href = 'admin.html';
    });

    // 首页管理表单
    const homeForm = document.getElementById('homeForm');
    if (homeForm) {
        // 加载当前设置
        const siteTitle = localStorage.getItem('site_title') || 'H.博';
        const siteDesc = localStorage.getItem('site_desc') || '随便坐坐，看看我写的字 —— 些许技术、心得、生活日常和胡思乱想。';
        
        document.getElementById('siteTitle').value = siteTitle;
        document.getElementById('siteDesc').value = siteDesc;
        
        // 加载保存的头像
        const savedAvatar = localStorage.getItem('site_avatar');
        if (savedAvatar) {
            document.getElementById('currentAvatar').src = savedAvatar;
        }
        
        // 加载保存的背景
        const savedBg = localStorage.getItem('site_bg');
        if (savedBg) {
            document.getElementById('currentBg').src = savedBg;
        }

        homeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('siteTitle').value;
            const desc = document.getElementById('siteDesc').value;
            
            localStorage.setItem('site_title', title);
            localStorage.setItem('site_desc', desc);
            
            showToast('首页内容已保存', 'success');
        });

        // 头像上传
        document.getElementById('avatarInput').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // 压缩图片
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const img = new Image();
                
                img.onload = function() {
                    // 设置最大尺寸
                    const maxSize = 400;
                    let width = img.width;
                    let height = img.height;
                    
                    if (width > maxSize || height > maxSize) {
                        const ratio = Math.min(maxSize / width, maxSize / height);
                        width *= ratio;
                        height *= ratio;
                    }
                    
                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);
                    
                    // 压缩为JPEG格式，质量0.8
                    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
                    
                    try {
                        localStorage.setItem('site_avatar', compressedDataUrl);
                        document.getElementById('currentAvatar').src = compressedDataUrl;
                        showToast('头像已更新', 'success');
                    } catch (err) {
                        showToast('图片太大，请选择更小的图片', 'error');
                        console.error('保存失败:', err);
                    }
                };
                
                img.src = URL.createObjectURL(file);
            }
        });

        // 背景上传
        document.getElementById('bgInput').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // 压缩图片
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const img = new Image();
                
                img.onload = function() {
                    // 设置最大尺寸
                    const maxWidth = 1920;
                    const maxHeight = 1080;
                    let width = img.width;
                    let height = img.height;
                    
                    if (width > maxWidth || height > maxHeight) {
                        const ratio = Math.min(maxWidth / width, maxHeight / height);
                        width *= ratio;
                        height *= ratio;
                    }
                    
                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);
                    
                    // 压缩为JPEG格式，质量0.7
                    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
                    
                    try {
                        localStorage.setItem('site_bg', compressedDataUrl);
                        document.getElementById('currentBg').src = compressedDataUrl;
                        showToast('背景已更新', 'success');
                    } catch (err) {
                        showToast('图片太大，请选择更小的图片', 'error');
                        console.error('保存失败:', err);
                    }
                };
                
                img.src = URL.createObjectURL(file);
            }
        });
    }

    // 相册管理
    loadPhotos();
    
    // 添加照片按钮
    const addPhotoBtn = document.getElementById('addPhotoBtn');
    if (addPhotoBtn) {
        addPhotoBtn.addEventListener('click', function() {
            // 跳转到相册页面
            window.open('album.html', '_blank');
        });
    }

    // 留言管理
    loadMessages();
    
    // 音乐管理
    loadMusicList();
    
    // 添加音乐按钮
    const addMusicBtn = document.getElementById('addMusicBtn');
    const addMusicForm = document.getElementById('addMusicForm');
    const cancelMusicBtn = document.getElementById('cancelMusic');
    const saveMusicBtn = document.getElementById('saveMusic');
    
    if (addMusicBtn && addMusicForm) {
        addMusicBtn.addEventListener('click', function() {
            addMusicForm.style.display = addMusicForm.style.display === 'none' ? 'block' : 'none';
        });
        
        cancelMusicBtn.addEventListener('click', function() {
            addMusicForm.style.display = 'none';
            clearMusicForm();
        });
        
        saveMusicBtn.addEventListener('click', async function() {
            const name = document.getElementById('musicName').value.trim();
            const artist = document.getElementById('musicArtist').value.trim();
            const fileInput = document.getElementById('musicFile');
            
            if (!name) {
                showToast('请输入歌曲名称', 'error');
                return;
            }
            
            if (!artist) {
                showToast('请输入歌手名称', 'error');
                return;
            }
            
            // 禁用按钮防止重复点击
            saveMusicBtn.disabled = true;
            saveMusicBtn.textContent = '保存中...';
            
            try {
                if (fileInput.files.length > 0) {
                    const file = fileInput.files[0];
                    const audioData = await readFileAsDataURL(file);
                    await saveMusic(name, artist, audioData);
                } else {
                    await saveMusic(name, artist, '');
                }
                
                showToast('音乐添加成功', 'success');
                addMusicForm.style.display = 'none';
                clearMusicForm();
                loadMusicList();
            } catch (err) {
                showToast('保存失败: ' + err.message, 'error');
            } finally {
                saveMusicBtn.disabled = false;
                saveMusicBtn.textContent = '保存';
            }
        });
    }

    // 系统设置表单
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // 验证当前密码
            if (currentPassword && currentPassword !== 'admin123') {
                showToast('当前密码错误', 'error');
                return;
            }
            
            // 验证新密码
            if (newPassword && newPassword !== confirmPassword) {
                showToast('两次输入的密码不一致', 'error');
                return;
            }
            
            // 保存设置
            if (newPassword) {
                localStorage.setItem('admin_password', newPassword);
                showToast('密码已更新', 'success');
            } else {
                showToast('设置已保存', 'success');
            }
        });
    }

    // 归档管理
    loadArchiveList();
    
    // 添加归档按钮
    const addArchiveBtn = document.getElementById('addArchiveBtn');
    const addArchiveForm = document.getElementById('addArchiveForm');
    const cancelArchiveBtn = document.getElementById('cancelArchive');
    const saveArchiveBtn = document.getElementById('saveArchive');
    
    if (addArchiveBtn && addArchiveForm) {
        // 设置默认日期为今天
        document.getElementById('archiveDate').valueAsDate = new Date();
        
        addArchiveBtn.addEventListener('click', function() {
            addArchiveForm.style.display = addArchiveForm.style.display === 'none' ? 'block' : 'none';
        });
        
        cancelArchiveBtn.addEventListener('click', function() {
            addArchiveForm.style.display = 'none';
            clearArchiveForm();
        });
        
        saveArchiveBtn.addEventListener('click', function() {
            const title = document.getElementById('archiveTitle').value.trim();
            const date = document.getElementById('archiveDate').value;
            const link = document.getElementById('archiveLink').value.trim();
            
            if (!title) {
                showToast('请输入文章标题', 'error');
                return;
            }
            
            if (!date) {
                showToast('请选择发布日期', 'error');
                return;
            }
            
            saveArchive(title, date, link);
            showToast('归档添加成功', 'success');
            addArchiveForm.style.display = 'none';
            clearArchiveForm();
            loadArchiveList();
        });
    }
    
    // 导出数据
    document.getElementById('exportData').addEventListener('click', function() {
        const data = {
            photos: JSON.parse(localStorage.getItem('album_photos') || '[]'),
            settings: {
                title: localStorage.getItem('site_title'),
                desc: localStorage.getItem('site_desc')
            }
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'blog-data.json';
        a.click();
        URL.revokeObjectURL(url);
        
        showToast('数据已导出', 'success');
    });

    // 清除数据
    document.getElementById('clearData').addEventListener('click', function() {
        if (confirm('确定要清除所有数据吗？此操作不可恢复！')) {
            localStorage.clear();
            showToast('数据已清除', 'success');
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    });

    // 更新统计数据
    updateStats();
});

// 加载照片
function loadPhotos() {
    const photos = JSON.parse(localStorage.getItem('album_photos') || '[]');
    const photoGrid = document.getElementById('photoGrid');
    const photoEmpty = document.getElementById('photoEmpty');
    
    if (photos.length === 0) {
        photoGrid.style.display = 'none';
        photoEmpty.style.display = 'block';
    } else {
        photoGrid.style.display = 'grid';
        photoEmpty.style.display = 'none';
        
        photoGrid.innerHTML = photos.map((photo, index) => `
            <div class="photo-item">
                <img src="${photo.image}" alt="${photo.title}">
                <div class="photo-item-info">
                    <div class="photo-item-title">${photo.title || '未命名'}</div>
                    <div class="photo-item-actions">
                        <button class="btn btn-secondary" onclick="editPhoto(${index})">编辑</button>
                        <button class="btn btn-danger" onclick="deletePhoto(${index})">删除</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// 编辑照片
function editPhoto(index) {
    window.open('album.html', '_blank');
}

// 删除照片
function deletePhoto(index) {
    if (confirm('确定要删除这张照片吗？')) {
        const photos = JSON.parse(localStorage.getItem('album_photos') || '[]');
        photos.splice(index, 1);
        localStorage.setItem('album_photos', JSON.stringify(photos));
        loadPhotos();
        updateStats();
        showToast('照片已删除', 'success');
    }
}

// 加载留言
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('guestbook_messages') || '[]');
    const messageList = document.getElementById('messageList');
    const messageEmpty = document.getElementById('messageEmpty');
    
    if (messages.length === 0) {
        messageList.style.display = 'none';
        messageEmpty.style.display = 'block';
    } else {
        messageList.style.display = 'flex';
        messageEmpty.style.display = 'none';
        
        messageList.innerHTML = messages.map((msg, index) => `
            <div class="message-item">
                <div class="message-header">
                    <span class="message-user">${msg.name || '匿名用户'}</span>
                    <span class="message-time">${msg.time || ''}</span>
                </div>
                <div class="message-content">${msg.content}</div>
                <div class="message-actions">
                    <button class="btn btn-danger" onclick="deleteMessage(${index})">删除</button>
                </div>
            </div>
        `).join('');
    }
}

// 删除留言
function deleteMessage(index) {
    if (confirm('确定要删除这条留言吗？')) {
        const messages = JSON.parse(localStorage.getItem('guestbook_messages') || '[]');
        messages.splice(index, 1);
        localStorage.setItem('guestbook_messages', JSON.stringify(messages));
        loadMessages();
        updateStats();
        showToast('留言已删除', 'success');
    }
}

// 更新统计数据
function updateStats() {
    const photos = JSON.parse(localStorage.getItem('album_photos') || '[]');
    const messages = JSON.parse(localStorage.getItem('guestbook_messages') || '[]');
    const music = JSON.parse(localStorage.getItem('music_list') || '[]');
    
    document.getElementById('totalPhotos').textContent = photos.length;
    document.getElementById('totalMessages').textContent = messages.length;
}

// IndexedDB 数据库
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

// 保存音乐到IndexedDB
async function saveMusic(name, artist, audioData) {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    
    const musicItem = {
        id: Date.now(),
        name: name,
        artist: artist,
        audio: audioData,
        duration: '0:00'
    };
    
    return new Promise((resolve, reject) => {
        const request = store.add(musicItem);
        request.onsuccess = () => {
            // 同时更新localStorage中的列表（不含音频数据）
            updateMusicListInStorage();
            resolve();
        };
        request.onerror = () => reject(request.error);
    });
}

// 更新localStorage中的音乐列表（不含音频数据）
async function updateMusicListInStorage() {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    
    request.onsuccess = function() {
        const musicList = request.result.map(m => ({
            id: m.id,
            name: m.name,
            artist: m.artist,
            hasAudio: !!m.audio
        }));
        localStorage.setItem('music_list_index', JSON.stringify(musicList));
    };
}

// 从IndexedDB获取所有音乐
async function getAllMusicFromDB() {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// 从IndexedDB获取单首音乐
async function getMusicFromDB(id) {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(id);
    
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// 从IndexedDB删除音乐
async function deleteMusicFromDB(id) {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    
    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            updateMusicListInStorage();
            resolve();
        };
        request.onerror = () => reject(request.error);
    });
}

// 更新IndexedDB中的音乐
async function updateMusicInDB(id, updates) {
    const db = await openDB();
    const transaction = db.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(id);
    
    return new Promise((resolve, reject) => {
        request.onsuccess = function() {
            const music = request.result;
            if (!music) {
                reject(new Error('音乐不存在'));
                return;
            }
            
            // 更新字段
            Object.assign(music, updates);
            
            const updateRequest = store.put(music);
            updateRequest.onsuccess = () => {
                updateMusicListInStorage();
                resolve();
            };
            updateRequest.onerror = () => reject(updateRequest.error);
        };
        request.onerror = () => reject(request.error);
    });
}

// 加载音乐列表
async function loadMusicList() {
    const musicListAdmin = document.getElementById('musicListAdmin');
    const musicEmpty = document.getElementById('musicEmpty');
    
    try {
        const musicList = await getAllMusicFromDB();
        
        if (musicList.length === 0) {
            musicListAdmin.style.display = 'none';
            musicEmpty.style.display = 'block';
        } else {
            musicListAdmin.style.display = 'flex';
            musicEmpty.style.display = 'none';
            
            musicListAdmin.innerHTML = musicList.map((music) => `
                <div class="music-item-admin" data-id="${music.id}">
                    <div class="music-item-icon">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                        </svg>
                    </div>
                    <div class="music-item-info">
                        <div class="music-item-name">${music.name}</div>
                        <div class="music-item-artist">${music.artist}</div>
                        ${music.audio ? '<div class="music-item-duration">已上传音频</div>' : '<div class="music-item-duration">无音频文件</div>'}
                    </div>
                    <div class="music-item-actions">
                        <button class="btn btn-secondary" onclick="editMusic(${music.id})">编辑</button>
                        <button class="btn btn-danger" onclick="deleteMusic(${music.id})">删除</button>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('加载音乐列表失败:', error);
        musicListAdmin.style.display = 'none';
        musicEmpty.style.display = 'block';
    }
}

// 删除音乐
async function deleteMusic(id) {
    if (confirm('确定要删除这首歌曲吗？')) {
        try {
            await deleteMusicFromDB(id);
            loadMusicList();
            showToast('音乐已删除', 'success');
        } catch (error) {
            showToast('删除失败', 'error');
        }
    }
}

// 编辑音乐
async function editMusic(id) {
    try {
        const music = await getMusicFromDB(id);
        if (!music) {
            showToast('音乐不存在', 'error');
            return;
        }
        
        // 创建编辑模态框
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h3>编辑音乐</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>歌曲名称</label>
                        <input type="text" id="editMusicName" value="${music.name}" class="form-input">
                    </div>
                    <div class="form-group">
                        <label>歌手</label>
                        <input type="text" id="editMusicArtist" value="${music.artist}" class="form-input">
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="saveEditMusic(${id})">保存</button>
                    <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">取消</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    } catch (error) {
        showToast('获取音乐信息失败', 'error');
    }
}

// 保存编辑的音乐
async function saveEditMusic(id) {
    const name = document.getElementById('editMusicName').value.trim();
    const artist = document.getElementById('editMusicArtist').value.trim();
    
    if (!name) {
        showToast('请输入歌曲名称', 'error');
        return;
    }
    
    if (!artist) {
        showToast('请输入歌手名称', 'error');
        return;
    }
    
    try {
        await updateMusicInDB(id, { name, artist });
        
        // 关闭模态框
        document.querySelector('.modal-overlay').remove();
        
        // 重新加载列表
        loadMusicList();
        showToast('音乐信息已更新', 'success');
    } catch (error) {
        showToast('更新失败', 'error');
    }
}

// 清空音乐表单
function clearMusicForm() {
    document.getElementById('musicName').value = '';
    document.getElementById('musicArtist').value = '';
    document.getElementById('musicFile').value = '';
}

// 读取文件为DataURL
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

// 保存归档
function saveArchive(title, date, link) {
    const archiveList = JSON.parse(localStorage.getItem('archive_list') || '[]');
    archiveList.push({
        id: Date.now(),
        title: title,
        date: date,
        link: link || ''
    });
    // 按日期排序，最新的在前
    archiveList.sort((a, b) => new Date(b.date) - new Date(a.date));
    localStorage.setItem('archive_list', JSON.stringify(archiveList));
}

// 加载归档列表
function loadArchiveList() {
    const archiveList = JSON.parse(localStorage.getItem('archive_list') || '[]');
    const archiveListAdmin = document.getElementById('archiveListAdmin');
    const archiveEmpty = document.getElementById('archiveEmpty');
    
    if (archiveList.length === 0) {
        archiveListAdmin.style.display = 'none';
        archiveEmpty.style.display = 'block';
    } else {
        archiveListAdmin.style.display = 'flex';
        archiveEmpty.style.display = 'none';
        
        archiveListAdmin.innerHTML = archiveList.map((archive) => `
            <div class="archive-item-admin" data-id="${archive.id}">
                <div class="archive-item-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z"/>
                    </svg>
                </div>
                <div class="archive-item-info">
                    <div class="archive-item-title">${archive.title}</div>
                    <div class="archive-item-date">${archive.date}</div>
                    ${archive.link ? `<div class="archive-item-link">${archive.link}</div>` : ''}
                </div>
                <div class="archive-item-actions">
                    <button class="btn btn-danger" onclick="deleteArchive(${archive.id})">删除</button>
                </div>
            </div>
        `).join('');
    }
}

// 删除归档
function deleteArchive(id) {
    if (confirm('确定要删除这条归档吗？')) {
        let archiveList = JSON.parse(localStorage.getItem('archive_list') || '[]');
        archiveList = archiveList.filter(item => item.id !== id);
        localStorage.setItem('archive_list', JSON.stringify(archiveList));
        loadArchiveList();
        showToast('归档已删除', 'success');
    }
}

// 清空归档表单
function clearArchiveForm() {
    document.getElementById('archiveTitle').value = '';
    document.getElementById('archiveDate').valueAsDate = new Date();
    document.getElementById('archiveLink').value = '';
}

// 显示提示消息
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== 题库管理 ====================
// 默认题库（与index.html中保持一致）
var defaultQuizBank = [
    { question: "自我介绍？", answer: "面试官您好，我叫黄向博，来自河南濮阳，之前从事软件测试工作有3年了在这三年工作里我熟练掌握功能测试，接口测试，性能测试和自动化测试，熟悉sql语句，能够用liunx命令进行bug筛选和日志查询，熟悉多种测试工具的使用。在这三年内我一共做过三个项目，分别是微信的支付模块，抖音的评论点赞模块，和淘宝的购物车模块。我最近做的是一个tpshop项目。是bs架构，主要包含，登录注册模块，购物车模块，抢购模块，优惠券模块和支付模块。除此之外我个人学习能力很强，能够很快速接受新事物。并有很强的解决问题的能力。" },
    { question: "目前离职还是在职？", answer: "离职" },
    { question: "什么原因离职的？", answer: "合同到期，离家远" },
    { question: "为什么来上海？", answer: "因为我有亲戚和女朋友在这，所以想在这里稳定发展" },
    { question: "你的学历学信网可查吗？是统招的吗？", answer: "并不是，当时参加的统招，考了四百多分，并没考上理想大学，但是录取通知书寄过来了，就去学校报道了，但是毕业的时候发的是民教网的，当时较小也不懂" },
    { question: "实际年龄和身份证年龄一致吗？为什么？", answer: "年龄比身份证大两岁，因为当时赶上计划生育" },
    { question: "你的缺点是什么？", answer: "我的缺点是有时候会过于追求细节，前期思考偏多，导致进度稍微慢一点。后来我意识到这个问题，现在会先定优先级，先把核心功能做完，再优化细节" },
    { question: "你有自学的经历吗？", answer: "有的，我平时习惯主动学习、提前准备。而且我很清楚，测试行业技术更新快，持续自学本来就是必须具备的能力，我已经养成了习惯" },
    { question: "别人对你的评价是怎样的？", answer: "别人对我的评价，主要是踏实、细心、有责任心。平时不管是学习还是做事，我都习惯把细节做到位，不敷衍、不急躁" },
    { question: "结婚了吗？最近两年有要小孩的打算吗？", answer: "近两年暂时没有生育计划，会先以工作为重，把精力放在岗位上，稳定发展，不会因为个人事情影响工作。" },
    { question: "期望薪资多少？", answer: "11-12k吧看上海的消费挺高的工资整体的话也应该不会太低" },
    { question: "什么时候能到岗？", answer: "随时" },
    { question: "能接受外包吗？", answer: "可以" },
    { question: "未来职业规划是怎么样的？", answer: "整体来说我想要长期稳定发展，和公司一起成长，目前的想法是，软件测试的高级部分虽说现在能够独立完成，但还有待完善，还是先把自己高级技术这方面再完善一下。" },
    { question: "你们公司的人员状况？", answer: "开发15人，测试5人，运维3人，产品经理3人。" },
    { question: "能接受加班吗？谈谈你对加班的看法？996可以接受吗？", answer: "我可以接受为了项目进度、为了解决问题的合理加班，也会积极配合团队安排。但我更希望高效工作，尽量避免长期无意义的加班。" },
    { question: "你怎么看待员工频繁跳槽？", answer: "我不太认可频繁跳槽，因为这既不利于公司稳定，也不利于个人积累经验。我希望自己能长期稳定在一家公司发展，沉下心把工作做好、做深。" },
    { question: "作为软件测试工程师你觉得需要具备什么样的素质？请结合自身情况说下？", answer: "细心严谨、沟通良好、学习能力强、有耐心责任心。我本身性格就比较细致、踏实，做事认真，沟通也比较顺畅，而且我有很强的自学能力，遇到问题会主动解决，能沉下心把测试工作做好。" },
    { question: "说下测试工作流程？", answer: "1、项目经理先立项，编写好相关需求文档之后下发到技术部；2、开发经理和测试经理将相应工作分配给前端开发，后端开发，测试人员；3、分配好召集所有的技术人员开需求分析会议，会议上有需求和疑问及时提出，讨论好疑问点，将需求定稿，确定好提测时间和上线时间；4、会议结束后开发写代码、测试写测试用例、用例写完之后进行用例评审，我们主导邀请对应开发、产品、测试经理参与；5、我这边对我的用例进行讲解，有提出疑问的地方我会做好记录，然后进一步优化；6、用例评审完之后，进行一轮冒烟测试，测试通过的话就根据用例进行全面测试；7、如果有BUG，就通过禅道提交给对应开发；8、开发确定好并修复完之后，再次进行复测，没有问题就关闭BUG，进行下面的测试，直到版本全面测试结束；9、上线前，我们测试组会整体的做一遍回归测试，确保老功能没啥问题；10、没有问题之后，我们上UAT进行再次回归验证，没有问题了之后再上生产环境，通知产品验收；11、最后我们一起对一些新上的功能和老核心功能进行回归验证，没有问题之后，我们会输出相应的测试报告，最后监控和跟进线上的问题情况。" },
    { question: "说下你负责项目的业务流程？", answer: "我测试过购物车模块，主要流程是：用户浏览商品，加入购物车，可以添加商品、删除商品、结算下单。我主要测购物车添加是否正常、删除和结算流程是否通畅，数据是否一致。" },
    { question: "你负责的项目都包括哪些模块？", answer: "注册模块，登陆模块，首页页面，导航栏模块，购物车模块。" },
    { question: "你负责的模块业务逻辑说下？", answer: "我负责的是电商项目的购物车模块，从用户浏览商品，点击添加购物车未登录状态下，会弹出登录窗口，用户已登录的话点击添加购物车，系统会校验库存是否充足，是否限购，校验通过的话会出现添加购物成功，重复加购则会合并数量，购物车内添加的商品最少不能小于1最高不能大于库存，购物车内商品实时更新最新价格，活动价，下架的商品和库存不足的商品会被标记为失效商品，购物车内支持单选、全选、批量删除、移入收藏等操作，勾选商品自动计算总金额，点击下单支付，商品信息会流转到支付模块。我主要验证数据准确性和流程的完整性。" },
    { question: "你们公司用的什么模型？", answer: "改良后的瀑布模型：需求分析-->设计-->编码-->实现-->软件测试-->完成-->维护。瀑布模型各阶段清晰，但容易把前期风险遗留到后期，我们在关键阶段融入迭代思想规避该问题。" },
    { question: "你们公司采用的什么测试模型？", answer: "主要用V模型，开发与测试阶段一一对应：需求分析、概要设计、详细设计、编码、单元测试、集成测试、系统测试、验收测试。V模型容易将前期风险延后，项目中结合迭代思想优化。" },
    { question: "你们公司有几套环境？", answer: "三套：开发环境（开发自测联调）、测试环境（测试执行用例、提交bug）、线上环境（正式对外使用）。" },
    { question: "你们公司服务器在哪？什么配置？什么系统？什么版本？", answer: "服务器放在机房，浪潮服务器，8核16G、整机64G内存、10T硬盘；操作系统Centos7。" },
    { question: "你们公司用什么管理项目的？怎么使用的？", answer: "使用禅道管理项目，测试主要用来管理测试用例和缺陷。" },
    { question: "你们公司用什么管理资料的？怎么用的？版本冲突怎么解决的？", answer: "用SVN管理资料；checkout检出、add新增、commit提交、update更新；出现冲突：1.revert撤销本地修改，2.update拉取最新代码，3.在新版本上修改后重新提交。" },
    { question: "没有需求文档你怎么开展测试工作？", answer: "查找公司遗留文档、参加项目讨论会、参考同类竞品，自行梳理测试需求点，评审后设计测试用例开展测试。" },
    { question: "需求不明确你怎么办？", answer: "整理疑问点，主动和产品经理沟通确认，需求完善更新后再开展测试。" },
    { question: "测试过程中，发现需求有问题怎么办？", answer: "需求前期经过评审，极少出现该问题；若出现，立刻上报组织开会讨论处理。" },
    { question: "测试过程中，发现测试点有遗漏怎么办？", answer: "用例经过评审，一般无遗漏，发现遗漏及时补充测试点与用例。" },
    { question: "测试过程中，发现Bug比较多怎么办？", answer: "先核对测试环境，同步上级，建议开发提测前自行做冒烟测试。" },
    { question: "开发未按时提测怎么办？", answer: "先沟通开发确认延期时间与原因，同步项目经理评估风险，调整测试计划，优先保障核心功能测试。" },
    { question: "如果时间紧迫，没有时间写测试用例，你是如何开展测试工作？", answer: "先用思维导图梳理测试点开展测试，空闲时间补齐测试用例。" },
    { question: "你们公司验收测试怎么做的？", answer: "甲方到公司现场进行验收测试。" },
    { question: "你们公司产品上线的标准是什么？", answer: "全部用例执行完毕，bug修复率96%以上，无致命重大bug，测试报告签字确认。" },
    { question: "你们公司的发布策略是什么？", answer: "采用灰度发布、分阶段发布，小范围放量收集反馈，没问题再全量上线。" },
    { question: "你们公司软件一般什么时候上线？", answer: "大多凌晨2点，用户访问低谷时段上线。" },
    { question: "项目快上线了，偶性BUG还未解决，你会怎么办？", answer: "优先催促开发修复；无法修复则正常上线，标注问题重点跟进，线上出现故障即时处理。" },
    { question: "上线产品发生重大BUG你们公司怎么处理的？", answer: "没实际遇到过，公司制度：紧急抢修，修复无效则回滚版本，启用备用包。" },
    { question: "你们公司产品多久迭代一次？回归测试多久？", answer: "小版本两三周迭代，大版本三四个月；简单项目回归2-3天，大型项目7天左右。" },
    { question: "你觉得你工作中遇到比较困难的事情是什么？", answer: "日常工作基本顺利，bug提交后开发按时修复，我配合协助定位问题。" },
    { question: "如果你在我们公司工作一段时间发现胜任不了这份工作，你怎么办？", answer: "能通过面试说明适配岗位，我会主动学习跟上节奏；实在无法胜任就友好协商离职。" },
    { question: "这次面试你对我打多少分？", answer: "面试官专业优秀，满分10分打9分。" },
    { question: "软件的生命周期？", answer: "从需求→设计→开发→测试→上线→维护->报废的全过程，就是软件生命周期。" },
    { question: "软件测试的生命周期？", answer: "从领取测试任务到本轮测试结束为一个生命周期。软件测试生命周期分为：需求分析、测试计划、测试环境搭建、测试执行、测试报告与总结六个阶段，从提出需求到上线维护的整个过程。" },
    { question: "B/S与C/S架构区别？", answer: "C/S架构:客户端与服务器; B/S架构:浏览器与服务器。C/S架构比B/S架构:效率高，更安全;但是B/S架构成本低，升级也更便捷。" },
    { question: "什么是软件测试？测试的对象是什么？", answer: "通过手工或者测试工具按照测试方案和流程对被测对象进行功能或性能的检测，从而验证实际结果与预期结果之间是否存在差异。可以将软件分为三个部分组成：功能集合 + 使用说明书 ＋ 配置数据。" },
    { question: "软件测试的目的？", answer: "降低企业风险，提高用户体验" },
    { question: "软件测试的原则？", answer: "1、测试只能证明软件存在问题，不能证明不存在问题；2、测试工作要尽早的介入，降低修复成本；3、不能进行穷尽测试，应分类别测试；4、缺陷存在集群现象，通常大部分BUG发生在一小部分核心模块中；5、杀虫剂现象，尽量多些测试手段以便发现更多BUG；6、测试依赖环境，对软件开展测试前应先准备好测试的环境；7、不存在缺陷是谬论。" },
    { question: "软件的质量标准？", answer: "功能、性能、安全、易用、兼容、可靠、可移植、可维护。" },
    { question: "软件测试的分类？", answer: "按软件产生阶段划分：单元测试，集成测试，系统测试，验收测试。按代码可见度划分：黑盒测试，灰盒测试，白盒测试。其他测试：冒烟测试，回归测试。" },
    { question: "简述一下软件测试的各个阶段？", answer: "首先先分析需求找测试点，再做计划定好范围和时间，然后写测试用例，开发提测后就执行测试、提交bug，最后汇总结果评估能不能上线。" },
    { question: "黑盒测试与白盒测试的区别是什么？", answer: "黑盒测试:测试软件的功能以及性能是否满足需求?白盒测试:测试代码以及逻辑是否正确?" },
    { question: "什么是冒烟测试？用例哪来的？不通过怎么办？", answer: "全部按照正确的流程和数据对软件进行整体的功能测试就是冒烟测试。用例是从我所写的测试用例中提取出来的主要功能的正向用例,大概占所有用例的5%左右。不通过的话提交给开发，并上报给产品经理" },
    { question: "测试用例的要素有哪些？", answer: "用例编号、用例标题、测试模块、优先级、前置条件、测试步骤、测试数据、预期结果。" },
    { question: "你一天能写多少条测试用例？方法有哪些？", answer: "我一天可以写一百多条用例，遇到逻辑复杂的情况下可能会少一些大概七八十条吧。遇到业务流程的我会先用场景法找出基本流和备选流，若是碰到输入框的地方我会使用划分等价类法把可能输入的数据做个分类，以此来确定有效等价类与无效等价类。若是对输入的内容有长度限制，我会用划分边界值法区分下有效边界值和无效边界值；如果有多个条件组合时我会用判定表法把每种组合情况都罗列出来。最后我还会根据错误推断法看看是否还有遗漏的测试点或者容易出错的地方来完善测试用例。" },
    { question: "用例评审几轮？通过的标准是什么？你怎么保证能达到这个标准？", answer: "1轮（产品经理，测试，开发，运维）。测试点100%覆盖需求，用例覆盖率达到96%以上。为保证达标，我会先深入分析需求并充分沟通，再运用划分等价类、边界值、场景法等设计用例，同时进行风险评估。识别出软件中可能存在风险较高的区域，通过以上一系列的措施和方法，我有信心能够保证测试用例的覆盖率达到较高的标准，从而有效地保障软件的质量。" },
    { question: "测试用例的覆盖率怎么算的？", answer: "我写的用例除以需求中提到的功能点乘以百分百" },
    { question: "什么是一个缺陷？你发现bug后，怎么确认它是一个bug的？", answer: "软件未能满足用户需求。（多功能，少功能，隐形功能未能实现，不宜使用）。看需求→复现→排环境→凭常识判断。先核对需求文档，看是否符合预期；再多次操作复现问题，排除偶然情况；然后检查环境、数据是否正常，排除环境导致的异常；最后确认是程序本身问题，就判定为Bug。" },
    { question: "缺陷的要素有哪些？", answer: "缺陷标题，前置条件，复现步骤，严重程度，优先级，预期结果，实际结果，附件。" },
    { question: "描述下缺陷的处理流程？", answer: "测试人员提交一个BUG，对应的开发人员首先判断这个BUG是否重复？如果是重复提交的缺陷则会将其关闭；如果不是重复提交的，则会复现BUG，以确认测试人员提交的是不是一个BUG？如果不是BUG则会拒绝修改；如果是一个BUG，会再次判断是否推迟处理？如果不能推迟处理，则立即修复；对于推迟处理的缺陷，需开会研讨，会议结果如果认为可推迟则确认推迟处理的日期和版本。如果会议结果表示不能推迟，则必须修复。开发人员将缺陷修复之后，测试人员对其进行复测；如果复测通过则关闭BUG；如果复测没有修复，则重新将这个BUG提交给对应的开发人员进行重新修复。" },
    { question: "缺陷的严重程度/优先级怎么划分的？", answer: "缺陷的严重程度：（从高到低）1（P0）致命（软件无法运行（死机，闪退...）；2（P1）严重（核心功能无法使用（未实现，错误）；3（P2）一般（非核心功能无法使用（未实现，错误...）；4（P3）轻微(格式错误，界面混乱，文字描述)。修复缺陷的优先级：（从高到低）1（P0）立即（我们公司要求2天内要修复）；2（P1）高（我们公司要求一周内要修复)；3（P2）中（我们公司要求上线前要修复)；4（P3）低（我们公司要求可考虑推迟修复，前提：不影响使用）" },
    { question: "你提交的bug开发不认可怎么办？", answer: "首先我会看下开发是在什么情况下认为它不是个BUG？其次我会跟开发核对下需求文档，看是否理解有异；若开发还是不认可，我会再次把BUG的重现步骤以及相关的截图以及运行日志一并发给开发验证；实在解决不了我会向经理报风险，通常会在周五下午的周总结会上提出，并解决；若比较紧急，会立即开会解决。" },
    { question: "如何提交一条高质量的bug？", answer: "工作中，我发现一个bug之后先自己确认一下它是不是一个bug，如果确认是一个bug，我在通过禅道，提交给相应的开发人员，在提交这个bug的时候，我会标注上这个bug影响那个版本，发生在那个模块，包括这个bug的标题，前置条件，复现步骤，严重程度，优先级，预期结果，实际结果。便于开发按照我的描述复现出来，如果条件允许我还会提供这个bug的相关资料，比如说截图，运行日志，或者是视频，一并给开发，让开发能快速的定位到这个bug，最后我再提这个bug的时候，尽量一个bug一个单，便于我后期跟踪管理，语言尽量简洁明了，不让开发对我的描述产生歧义，工作中我一般就是这样提交bug的，这样开发退回来的几率就很小了。" },
    { question: "你们测试几轮？一天能测多少条用例？", answer: "我们项目一般会进行2～3轮测试：第一轮功能全面测试，第二轮回归验证bug，第三轮再做整体回归和验收。至于用例数量，根据复杂度不同，简单功能会多一些，复杂业务场景就会少一点。" },
    { question: "你一天能找几个BUG？都发现过哪些BUG？", answer: "因为测试不是分为三轮嘛，所以第一轮测试的bug会比较多一点，到第二轮可能就少一点一两周才出现一个，到第三轮几乎就找不到了，功能、界面" },
    { question: "Web端与App端测试的区别是什么？", answer: "首先是架构不同，Web是B/S架构，浏览器打开即用，不用安装；App是C/S架构，需要下载安装才能用。两者核心相同，比如登录、下单这类核心业务功能，测试思路基本一致。两者差异的是，Web主要测浏览器兼容（不同浏览器和版本）App还要测手机品牌、型号、屏幕、网络，外加安装卸载、升级、推送、切换后台等专属测试。" },
    { question: "写过测计划吗？都有什么内容？", answer: "写过，当时我们经理出差，把这个任务交给了我，测试计划内容：主要有项目概述、参考文档、测试标准、测试范围、测试环境、测试策略、任务安排、风险控制、质量标准。" },
    { question: "写过测策略吗？都有什么内容？", answer: "写过，大概就是明确测试范围、搭建测试环境、确定测试类型、然后告诉团队测什么、怎么测、测到合格为止。都有测试目标，测试范围，测试方法与技术，测试环境，测试资源规划，缺陷管理策略，交付物标准等" },
    { question: "写过测报告吗？都有什么内容？", answer: "写过，测试报告大致包含了对报告的一个简介，都有对测试环境的说明，测试方法，测试人员、测试概况、Bug统计、风险评估，对软件的分析和建议，以及测试的总结。" },
    { question: "你们公司用的什么数据库？什么版本？", answer: "MySQL数据库，5.7版本" },
    { question: "MySQL与Oracle什么区别？", answer: "Oracle是大型数据库,mysql是中小型数据库；Oracle是收费的,mysql是开源的,免费使用" },
    { question: "你用什么工具连你们公司的数据库？", answer: "SQLyog" },
    { question: "工作中你都使用数据库做什么？", answer: "定位bug，校验数据" },
    { question: "你们公司都有哪些表？（每个表都有哪些字段？）", answer: "账户表，用户id、用户金额、订单编号；广告表，广告id、广告类型、广告名称" },
    { question: "常用的数据库命令有哪些？多个条件筛选时，and与or的区别是什么？", answer: "and并且的意思，多条件同时满足；Or或者的意思，只要有其中一个条件满足即可；1.满足条件的因素不同；2.优先级不同，and 的优先级高于or；" },
    { question: "where与having的区别是什么？", answer: "语法不同where在分组前，having在分组后，where是分组前筛选，having是分组后筛选。WHERE 后面不能跟聚合函数" },
    { question: "limit后那2个数字分别代表什么？", answer: "第一个数字是代表偏移量，第二个数字是返回的行数" },
    { question: "聚合函数有哪些？count(*)与count(字段)什么区别？", answer: "count（*）统计表中行数，不过滤某列中的null值，count（字段）统计该字段不为空的行数，会过滤null值。" },
    { question: "连表会吗？内连与外连什么区别？", answer: "会；内连接只取两张表匹配得上的数据，外连接会保留某一张表的全部数据" },
    { question: "左外连接与右外连接什么区别？", answer: "Left join 左外联是主表在左，从表在右，right join 右外连是主表在右从表在左" },
    { question: "子查询有哪几类？怎么用的？", answer: "标量子查询，列子查询，行子查询，表子查询；select 后面：把子查询的结果当成查询内容使用；from 后面：把子查询的结果当成数据源使用；where / having 后面：把子查询的结果当成筛选条件使用。" },
    { question: "如何查看20--25岁男生信息？", answer: "Select * from 学生表 where 年龄 between 20 and 25 and 性别=男；" },
    { question: "如何统计姓张的女生人数？", answer: "Select count（*）from 学生表 where 姓名like='张%' 性别='女'；" },
    { question: "如何统计男生与女生的人数？", answer: "Select 性别 ,count(*) from 学生表 group by 性别；" },
    { question: "如何查看王小明的分数？", answer: "Select 姓名、分数 from 学生表 where 姓名='王小明'；SELECT 学生表.`姓名`,分数表.`分数` FROM 学生表 JOIN分数表 ON 学生表.`分数表id`=分数表.`id` WHERE 学生表.`name`='王小明';" },
    { question: "如何查看没有参加考试的学生信息？", answer: "Select * from students where 分数表 IS NULL" },
    { question: "怎么把王小明的分数修改一下？", answer: "Updeat students set 分数=100 where='王小明'" },
    { question: "如何往学生表中添加一条数据？", answer: "Insert into 学生表 （列1，列2)values (xxx，男）" },
    { question: "如何删除王小明的信息？", answer: "Delete from students where name=王小明" },
    { question: "如何备份一个表？", answer: "CREATE TABLE 学生表_备份 SELECT * FROM 学生表" },
    { question: "修改表都有哪些操作？", answer: "rename修改表名。change修改表内字段名。modify修改表内字段的数据类型、约束、注释。add给表添加字段。drop删除表内字段。" },
    { question: "delete、truncate、drop什么区别？", answer: "Drop是删除表结构，delete 会标记数据按行删除，不释放空间，truncate会直接释放表占用的空间" },
    { question: "数据类型都有哪些？", answer: "数值型：int（整型） double（浮点型），字符型 char（定长字符） varchar（变长字符），日期型 datetime" },
    { question: "char和varchar的区别？", answer: "varchar必须定义长度，否则会报错；cahr不设置长度不会报错，但默认长度可能不满足需求。" },
    { question: "约束都有哪些？作用是什么？", answer: "主键、外键、唯一键、非空、默认、检查、保证数据的有效性、完整性、一致性" },
    { question: "主键,外键,唯一键的区别？", answer: "主键是一张表只能有一个，唯一且非空，外键是关联另一张表的主键，保证表数据间的一致性，唯一键是保证列表值不能重复。" },
    { question: "视图的作用是什么？（view）", answer: "安全，将可以公开的内容查询出来封装为视图；高效，将复杂的查询语句封装为视图" },
    { question: "存储过程是什么？", answer: "将客户端复杂的sql语句存储到服务端，方便今后调用，减少传送时间" },
    { question: "事务的特性是什么？", answer: "原子性、一致性、隔离性、持久性" },
    { question: "索引的作用是什么？你知道哪些类型的索引？", answer: "唯一索引、btree索引、主键索引、索引核心作用是提升查询效率" },
    { question: "索引失效是什么原因导致的？", answer: "字段上使用了函数运算，破坏了索引有序性；LIKE 以 % 开头 ，OR 条件使用不当" },
    { question: "工作中使用Linux做什么？", answer: "定位bug 部署环境" },
    { question: "用的什么工具连Linux系统？", answer: "用xshell连接liunx系统，用xftp上传文件等" },
    { question: "如何查看目录内容？隐藏文件如何展示？", answer: "Ls   ls -a" },
    { question: "如何查看最新文档？（实时查看日志？）", answer: "tail -f  文件名" },
    { question: "如何查看前100行文档内容？", answer: "head -n 100 文件名" },
    { question: "如何查看后100行文档内容？", answer: "tail -n 100 文件名" },
    { question: "如何查看后100行文档最新内容？", answer: "tail -n 100 -f 文件名" },
    { question: "如何查看报错的前后10行内容？", answer: "cat 文件名| grep -i -10 error" },
    { question: "如何查看某段时间日志内容？", answer: "sed -n '/开始时间/，/结束时间/p' 文件名" },
    { question: "查找文件你用什么命令？", answer: "通常用find -name 文件名 ，在当前目录下通过文件名查找。locate 文件名 是从资料库中查找，但是可能出现当日新创建的文件使用locate查找不到；刚删除的文件使用locate又查找到了。需要手动更新。find从磁盘空间查找，可以使用路径指定目录查找；locate从资料库中查找，路径不起作用。虽然locate效率比find更高；但是在使用locate之前，要先执行updatedb命令，将资料库与磁盘的数据同步，若不进行更新可能出现新创建的文件找不到，而今天删除的文件（更新资料库之前的文件）又找到了。" },
    { question: "压缩/解压文件用什么命令？", answer: "tar-zcvf自定义压缩文件名.tar.gz被压缩的文件 压缩文件；zip自定义压缩文件名，被压缩的文件，压缩文件；tar-zxvf压缩文件名.tar.gz解压文件（默认加压到当前目录)；unzip压缩包名.zip，解压文件" },
    { question: "创建文件和目录分别用什么命令？", answer: "Touch 文件名；Mkdir 目录名" },
    { question: "查看进程用什么命令？有什么区别？", answer: "ps 命令：显示进程静态信息；top 命令：显示进程动态信息；ps -aux 查看进程的详细信息；ps -ef 查看进程的pid号以及父进程的pid号" },
    { question: "如何查看Java进程？", answer: "这要看您查这个进程是想要做什么？如果想要查看Java进程占用的电脑资源以及状态，我会用ps –aux|grep java查看。如果是要查看Java进程的PID号以及父进程PPID号，我会用ps –ef|grep java查看。如果要杀死Java进程，我会用kill或者kill -9命令后跟对应的Java进程PID号，就可以杀死Java进程。" },
    { question: "如何杀死进程？", answer: "如果要杀死Java进程，我会用kill或者kill -9命令后跟对应的Java进程PID号，就可以杀死Java进程。" },
    { question: "如何查看磁盘空间？", answer: "df - h" },
    { question: "如何查看CPU和内存？", answer: "Ps -aux --sort=-%cpu | head -n 11；Ps -aux --sort=-%mem | head -n 11" },
    { question: "如何查看文件大小？怎么找出最大的那个文件？", answer: "du -h * |sort -n |tail -n 1" },
    { question: "如何查看8080端口？", answer: "netstat -anp | grep 8080" },
    { question: "修改文件权限用什么命令？652什么意思？", answer: "chmod 652 文件名；用户可读可写，组可读可执行，其他人可写" },
    { question: "python学的怎么样？对python了解多少？", answer: "python是近几年比较热门的编程语言，它有着简单易学，有丰富的第三方库可使用等优点。我熟悉python基础语法格式，基础数据类型 熟悉顺序，分支和循环语句，分支if,if else,if elif 语句，循环语句while循环和for循环，会字符串常用操作，比如格式化字符串操作，+号连接字符串，split拆分字符串。熟悉列表和字典的增加，删除，修改，查找等操作：列表是通过索引进行操作，字典是通过键进行操作。会定义和使用函数，定义类和生成对象。我熟悉pycharm开发环境，会使用python标准库和一些常用的第三方库比如：xlrd库，pymysql库，selenium库，requests库，pytest库等。可以结合这些库来写一些自动化相关的代码，比如：结合pytest+selenium写网页自动化测试代码，结合pytest+requests写接口自动化测试代码。" },
    { question: "截取字符串里面部分字符怎么做？怎么分割字符串？", answer: "可以用切片的方式截取；利用字符串的中的内置函数 split，传入参数字符来进行分割" },
    { question: "你们使用python的哪个版本？用什么软件来编写代码的？", answer: "我们使用的python版本为3.10 使用pycharm来编写python代码的" },
    { question: "列举5个python自带的库", answer: "Math数学库、Os系统库、sys命令行参数库、datetime日期库、time时间操作库、Random随机库" },
    { question: "Python(自动化中）如何去读取excel表数据？", answer: "xls格式需要用到xlrd库，第一步：导入xlrd库；第二步：创建文件对象book=xlrd.open_woekbook(文件路径)；第三步：根据文件对象获取表对象table=book.sheet_by_name(表名)；第四步：用表可以读取行、单元格数据。" },
    { question: "Python（自动化中）如何去操作数据库？", answer: "需要用到pymysql库，第一步：import pymysql；第二步：创建连接connect=pymysql.connect(ip，账号，密码，数据库名，端口号)；第三步：cursor = connect.cursor()；第四步：cursor.excute(sql)，查询用fetchall/fetchone，增删改需要commit()；第五步：关闭游标、关闭连接。" },
    { question: "元素定位的方式有哪些？你常用的元素定位方式有哪些？", answer: "8种：id、 name、 class_name、 tag_name、 link_text、Partial_link_text、 xpath、 css；日常常用id、xpath、css。" },
    { question: "selenium是做什么用的，工作原理，怎么使用的？", answer: "Selenium是web自动化工具，模拟鼠标键盘操作；原理：代码→浏览器驱动→浏览器；使用：1创建驱动 2get打开网址 3元素定位操作 4quit关闭驱动。" },
    { question: "如何去定位内嵌frame内的元素？", answer: "先用switch_to.frame()切入框架，操作完用switch_to.default_content()退出。" },
    { question: "如何在不同的网页窗口之间切换？", answer: "获取窗口标识，使用switch_to.window(窗口参数)切换。" },
    { question: "元素等待的方式有哪几种？怎么使用的？", answer: "强制等待time.sleep；隐式等待全局生效；显示等待针对单个元素。" },
    { question: "显示等待与隐式等待的区别？", answer: "隐式一次全局生效，显示单次单个元素；异常类型不同，显示等待效率更高。" },
    { question: "如何处理弹出框？", answer: "switch_to.alert切换弹窗，accept确定、dismiss取消、text获取文字。" },
    { question: "如何模拟鼠标键盘等操作？", answer: "键盘send_keys；鼠标导入ActionChains，实例化对象，调用点击等方法后perform执行。" },
    { question: "对pytest框架了解多少？Pytest都有哪些功能？", answer: "Pytest是基于unittest开发的测试框架，使用简单、插件丰富；支持失败重跑、重复执行、生成测试报告。命名规范：文件/方法test开头、类Test开头；掌握命令行/主函数运行，参数化、跳过、用例排序装饰器，类与函数夹具。" },
    { question: "什么是po模式？", answer: "PO即PageObject页面设计模式，每个页面封装成一个类，存放元素定位与操作；页面变动仅改对应类，不用全量修改脚本。" },
    { question: "Ui（web）自动化中，你是怎么做断言的？", answer: "1.校验url、标题；2.校验页面文本内容；3.校验元素属性、元素是否可见，使用assert做判断。" },
    { question: "定位不到元素，你碰到过哪些，怎么解决？", answer: "1.元素加载慢：加三种等待；2.嵌套frame：切入frame；3.多页面：切换窗口；4.动态id：改用xpath/css、层级定位。" },
    { question: "Ui（web）自动化怎么做的", answer: "选用适合自动化的业务，基于python+selenium+pytest；搭环境装依赖→新建用例文件→编写操作+断言→最后生成测试报告。" },
    { question: "UI(web)自动化测试是怎么做的？用什么做的", answer: "首先我们做自动化的可行性分析，找出适合做UI自动化的部分。然后我们是用python+selenium+pytest框架来写UI自动化脚本的。具体流程是：先搭建测试环境，把需要用的一些库安装好，在pycharm开发环境下，通过pycharm设置安装或者pipinstall命令装好selenium，pytest，xlrd等库。做好前面的准备工作后，我开始搭建pytest框架，首先配置pytest.ini文件，在里面配置一些参数，比如：默认执行参数，执行路径，执行文件规则等。准备的测试数据可以放到代码脚本中使用，也可以放到excel表中，通过数据驱动(ddt)的方式进行使用。做完准备工作后，就开始创建测试文件，测试类，测试方法。测试方法的内容主要是调用selenium库中的函数来实现的，就是根据功能测试用例的操作步骤，用代码来实现相对应的操作。在相应的代码位置加上assert断言，来检查实际结果与预期结果是否一致。最后我们用allure库生成自动化测试报告，然后对测试报告进行分析。" },
    { question: "如何去操作滚动条？（滚动条怎么处理）", answer: "1、selenium提供了一个操作js的方法，可以直接执行js的滚动语句进行操作。2、还可以让滚动条自动滚动到元素所在位置，实现是使用js中滚动到元素位置的语句进行操作。" },
    { question: "对于不可见的元素，你如何定位，如何处理？", answer: "不可见的隐藏元素是可以正常定位的，只是不能操作。如果你想对其操作，我们可以通过js修改display的值，来实现修改元素为显示，然后进行操作。用selenium执行js语句，语句中修改display值为block。" },
    { question: "Xpath定位方法（定位策略），css定位方法（定位策略）", answer: "Xpath定位方法：路径定位、属性定位、属性和逻辑结合定位、属性和层级结合定位。Css定位方法：Id选择器定位、Class选择器定位、元素选择器定位、属性选择器定位、层级选择器定位。" },
    { question: "UI(web)自动化中，怎么生成测试报告的？", answer: "报告这一块，我们当时是用allure库去生成的。安装allure-pytest库，配置allure文件目录到环境变量中，调用生成allure报告的代码，就可以生成测试报告了。先调用代码，生成json格式的文件，然后调用代码，根据json格式的文件生成html文件。配置步骤：安装java环境、安装allure-pytest库、配置allure文件目录到环境变量中、在项目总执行生成allure报告的代码、对测试报告进行分析：测试报告主要有通过，失败，跳过几种情况，首先关注运行结果，看有多少用例通过了，有多少执行失败，有多少执行错误。我们主要看失败的用例，对于失败的用例一般在报告上都会有详细细节说明，到底哪里执行没有通过。一般来说，我都会先检查自己写的脚本是否有问题，如果发现有问题的话则需要修改自己的脚本，如果脚本没有问题就可以提Bug了。" },
    { question: "接口的本质是什么？接口测试是什么？", answer: "接口的本质是传输数据。接口测试就是发请求看响应。" },
    { question: "http和https的区别？", answer: "1、http是超文本传输协议，https是通过ssl/tls加密传输的。2、http是免费的，https需要CA证书，可能收费。3、http默认端口号是80，https默认端口号是443。" },
    { question: "get请求和post请求有什么区别？", answer: "1、传参位置不同。get请求的入参拼接在url之后，用?连接url和入参列表，参数和参数之间用&连接，形式是key=value；post请求的入参隐藏在请求体中。2、get请求是明文传输，不安全，post请求隐藏在请求体中，相对安全。3、get请求的入参有最长长度限制。4、get请求一般用于获取数据，post请求一般用于提交数据。" },
    { question: "url的拆解？", answer: "协议://域名(web服务器ip:端口号)/项目路径" },
    { question: "已经做了功能测试，为什么还要进行接口测试？", answer: "为了绕过前端，直接校验后端代码是否实现了某些业务逻辑限制。" },
    { question: "用postman进行接口测试时，get请求和post请求有什么区别？", answer: "传参位置不同。get请求的入参，拼接在url之后，或者填写在参数列表中；post请求的入参填写在body中，选择正确的请求数据格式即可。" },
    { question: "一个完整的http请求的过程？", answer: "DNS域名解析、tcp三次握手、网络传输请求数据、服务器处理、网络传输响应数据、tcp四次挥手。" },
    { question: "三次握手和四次挥手分别描述的什么过程？", answer: "三次握手描述的是tcp连接创建的过程。四次挥手描述的是tcp连接断开的过程。" },
    { question: "你们的接口文档包含哪些内容？", answer: "接口名称、接口地址、请求方式、请求数据格式、入参说明、errcode码说明。" },
    { question: "postman如何做断言？", answer: "在请求的tests中调用断言函数添加断言，我常用的断言函数有关键字断言和json断言。" },
    { question: "postman如何进行参数化？", answer: "我用过全局变量、集合变量、环境变量和读取本地文件这几种参数化方式，以读取本地文件为例，先创建一个参数化文件，然后到相应请求处进行参数替换，替换格式是{{变量名}}，然后run集合时选择参数化文件即可。" },
    { question: "关联的实质？", answer: "当前请求的某个入参来自前面某个请求的响应。" },
    { question: "解决关联问题的步骤？", answer: "1、到产生动态值的请求处提取动态值，并保存为一个变量。2、到使用动态值的请求处调用这个变量即可。" },
    { question: "给你一份api文档，你如何设计接口测试用例？", answer: "首先阅读api文档，如果有不明确的地方，就找开发确认；然后重点关注入参说明和errcode码说明，测试入参的数据类型、长度、必填性和业务逻辑限制，还有errcode码当中的场景；如果接口和接口之间有业务关联，还需要测试它们的相互调用；还有一些接口需要进行幂等性测试和性能测试。" },
    { question: "postman如何进行关联？", answer: "关联的实质是当前请求的某个入参来自前面某个请求的响应，我到前面请求的tests中用jsonpath或者正则表达式提取动态值并保存为一个变量，然后到当前请求处调用这个变量。" },
    { question: "cookie与session的区别", answer: "1.cookie：服务器产生的，数据保存在客户端上（一般设置保存两个星期，保存时间长）。session：服务端创建的，保存在服务器（默认保存半个小时，保存时间短）。2.安全上session比cookie更加安全（cookie数据保存在本地，病毒会盗取）。3.session会在一定时间内保存到服务器上；当访问增多时，会占用服务器资源；所以要减轻服务器性能负担的话，应当使用cookie。4.大小限制：单个cookie在客户端的限制在3K左右。" },
    { question: "fiddler工作原理？", answer: "代理服务器原理。启动fiddler，会自动打开电脑上的代理服务器设置，fiddler就相当于一台代理服务器介于客户端和服务器之间，转发二者之间的消息往来，从而抓到了请求数据和响应数据。" },
    { question: "fiddler如何抓取https的包？", answer: "1、打开允许抓取https的开关。2、安装fiddler证书。" },
    { question: "fiddler都能抓到哪些内容？", answer: "请求数据：请求方式、url、协议、请求数据格式、鉴权字段、入参。响应数据：响应体、响应头。" },
    { question: "如果你们有一个服务或接口暂时调不通，你们是怎么处理的？fiddler如何mock数据？", answer: "如果一个服务器暂时调不通，我们一般用fiddler的自动回复器来mock一个响应。mock方式有四种：1、mock一个http状态码。2、自由编辑响应。3、读取本地文件。4、跳转到另一个url（mock是用本地数据，模拟服务端响应）。" },
    { question: "fiddler如何打断点？你在工作中什么情况下打了断点？", answer: "打断点是为了修改数据。我用f11打请求之前断点，可以修改请求数据；比如我们的抢购活动有限购，1人只能购买1件，我需要测试2件能否购买，由于前端页面有限制，无法输入2件，我就对抢购操作打请求之前断点，将前端输入的1件改为2件，看能否购买。我用alt+f11打响应之后断点，一般用来mock数据。" },
    { question: "fiddler如何抓取移动端的包？", answer: "1、确保手机和电脑可以网络互通。2、手机端开代理，代理服务器指向电脑的fiddler。3、fiddler允许远程设备连接。4、手机端安装fiddler证书。" },
    { question: "fiddler如何进行弱网测试？", answer: "我们一般对移动端进行弱网测试：1、确保手机和电脑可以网络互通。2、手机端开代理，代理服务器指向电脑的fiddler。3、fiddler允许远程设备连接。4、手机端安装fiddler证书。5、fiddler配置上行延迟和下行延迟。6、fiddler开启弱网模式。" },
    { question: "如何快速找到你想要的那个请求？", answer: "根据域名、url、入参和响应快速锁定。" },
    { question: "什么是埋点？", answer: "埋点就是在项目代码中一些关键数据操作节点上添加数据采集的代码，对操作节点上的用户行为或事件进行捕获、处理，比如用户某个icon点击次数、观看某个视频的时长等，用来作为数据采集的依据。" },
    { question: "埋点测试怎么做？", answer: "我们公司的开发和产品会给我们出具埋点文档，文档中有详细的请求和响应的说明，本着不可不报、不可多报、不可少报的原则，我们依据埋点文档触发一些请求，然后到响应结果中查询是否出现了某些用户的id，经常会使用抓包工具抓包，到抓到的响应数据中搜索关键字。" },
    { question: "charles跟fiddler的区别？", answer: "1、抓包的不同：fiddler抓到的请求展开显示，charles抓到的请求可以按照域名分组显示。2、设置断点不同：fiddler的断点要么设置请求之前断点，要么设置响应之后断点；charles请求之前和响应之后断点可以同时生效。3、弱网的不同：charles的弱网规则中可配置的参数更多，可选的预设方案更多。mock数据方面fiddler的mock方式更多。" },
    { question: "fiddler抓不到请求，有哪些原因", answer: "1.杀毒软件，防火墙没有关闭。2.网络原因。3.过滤没有关闭。4.抓取https请求的时候，证书损坏（未安装）。5.抓手机端的包时，手机跟电脑不在同一个局域网内或者手机端没有安装证书。6.自动回复器未关闭。" },
    { question: "如何去判断和定位前后端问题", answer: "1.可以通过工作经验（看页面和状态码）。如果跟ui、界面和兼容性有关一般都是前台bug；如果跟逻辑、性能和安全性有关一般都是后台bug。2.查看数据库确认数据的正确性。3.查看报错日志，通过日志分析问题。4.抓包。以抓包为例，比如测试过程发生了一个bug，我就对相关操作进行抓包，首先查看请求数据是否和输入的一致，如果不一致说明前端识别输入出了问题，如果一致再查看响应数据，响应数据如果不符合预期，说明后端处理出了问题，如果响应数据符合预期，说明是前端展示的问题。" },
    { question: "内部接口和外部接口在测试时有什么区别？", answer: "1、协同。2、网络。响应时间。" },
    { question: "接口测试流程？", answer: "开发提测接口时附带接口(api)文档，如果接口文档中不明确的地方就去找开发确认，然后我们根据接口文档编写测试用例(主要关注接口地址、请求方式、入参以及errcode码等)，然后对用例进行一个简单的评审，然后选用接口测试工具(jmeter/postman)执行用例，如果发现bug就用禅道提交给开发，开发修复后进行复测，复测后没问题就关闭bug，否则就一直追踪，直至bug被解决则关闭bug，最后输出一个测试报告。" },
    { question: "api文档不全面，你会怎么办", answer: "1.首先让开发给一份最新的给我。2.如果没有最新的，根据api文档六要素，缺什么让他们补充什么。3.再不给的话，自己抓包去补充。" },
    { question: "鉴权方式？登录态？多接口？(都是token)", answer: "都是token。" },
    { question: "用jmeter进行接口测试时，get请求和post请求有什么区别？", answer: "传参位置不同。get请求的入参拼接在url之后或者填写在参数列表中；post请求，如果入参数据格式是表单，入参填写在参数列表中，如果入参数据格式是json，入参填写在消息体数据中，如果是上传本地文件相关请求，入参填写在文件上传中。如果脚本中包含登录过程，添加一个空的cookie管理器即可。如果脚本中不包含登录过程，需要手动添加cookie。" },
    { question: "接口测试用例包含哪些内容？", answer: "" },
    { question: "jmeter怎么做关联?", answer: "常用正则表达式提取器或边界提取器来提取动态值。当前请求的一个入参来自前面某个请求的响应，那么我在前面这个请求之下添加一个正则表达式提取器来提取该请求的响应数据中的动态值，正则表达式提取器中需要设置变量名、正则表达式和左右边界、引用模板、匹配数字缺省值等将提取到的动态值保存到一个变量中，然后在当前请求的入参处进行参数替换，替换格式是${变量名}。" },
    { question: "jmeter跨线程组关联怎么做？", answer: "先在产生动态值的那个线程组添加一个bean shell取样器，调用setproperty函数将提取到的动态值设置为一个jmeter属性（全局变量），再到使用动态值的线程组的请求处调用property函数引用这个全局变量即可。" },
    { question: "参数化的作用及怎么用jmeter做参数化", answer: "作用：为了更加真实的模拟用户的操作场景。第一种：前置处理器中的用户参数，一般用作全局变量参数化，比如ip地址端口号等。第二种：调用jmeter内置函数，常用的函数有csvread、random等。第三种：采用配置元件csv数据文件设置，有需要参数化的请求时，首先新建一个txt文件作为参数化文件来管理可用参数化数据，添加csv数据文件设置，输入参数化文件的全路径、文件编码格式、变量名称、取值策略等，然后将需要参数化的入参进行参数替换，替换格式为${变量名}，最后在察看结果树中察看请求确认参数化取值是否正确。第四种：如果只有一个变量需要参数化，且参数化取值有规律的情况下，我会采用计数器这个配置元件进行参数化。添加一个计数器，设置合适的起始值、最大值和数字格式，定义一个引用名称，到入参处进行参数替换。" },
    { question: "jmeter怎么录制脚本（抓包）", answer: "在jmeter中添加非测试元件http代理服务器，设置目标控制器为一个空的线程组，然后开启本机的代理服务器设置(代理服务器指向jmeter的http代理服务器,配置为127.0.0.1:8888)，然后启动http代理服务器组件，到浏览器中正常操作即可抓包成功，抓到请求后，精简脚本，调试脚本，优化脚本（断言、参数化、关联等）。" },
    { question: "用jmeter进行接口测试时，get请求和post请求有什么区别？", answer: "如果是get请求，入参拼接在url之后或者填写在参数列表中；如果是post请求，还要看请求数据格式，请求数据格式是表单(form-data/x-www-form-urlencoded)形式，入参填写在参数列表中，请求数据格式是json，入参填写在消息体数据中，如果是上传本地文件相关的请求，入参要填写在文件上传中。" },
    { question: "你怎么判断你的响应结果是正确的", answer: "1.通过与api文档对比。2.添加响应断言。3、校验数据库落库情况。" },
    { question: "关联的作用及实质", answer: "作用：解决接口与接口之间的业务逻辑和业务依赖。实质：当前请求的某个入参来自前面某个请求的响应。" },
    { question: "正则表达式中（.+？）各代表什么意思", answer: "()：括起来的部分是要提取的，不包含边界。.：匹配任意单个字符。+：匹配一次或多次。？：在找到第一个匹配项后停止。" },
    { question: "cookie管理器的作用", answer: "如果在请求中出现了cookie信息校验，需要添加一个cookie管理器，不传cookie值，页面将会跳转其他页面或者提示操作不成功，传cookie值，他将跳自己的页面。管理请求过程中可能会用到的cookie，注意添加正确的域和路径管理cookie的作用域，如果cookie添加不正确，请求无法正确执行。" },
    { question: "jmeter里面你都用过哪些内置函数", answer: "CSVRead循环读取参数，做参数化使用。Random生成随机数。Counter记录每个用户的次数，也可以记录全局的次数。RandomDate生成随机时间。RandomString生成随机字符串。Time显示系统当前时间。" },
    { question: "jmeter怎么做多接口测试", answer: "有关联的用正则表达式提取器和边界提取器。无关联的会用到逻辑控制器，比如说：随机顺序控制器，如果有上下顺序关系，会用到交替控制器。" },
    { question: "jmeter跟postman的区别", answer: "1.接口集不一样，postman需要自己创建，jmeter中用线程组表示。2.postman里面请求地址是全的，请求格式可以直接选择；jmeter需要做拆分，json格式需要添加http信息头管理器。3.执行结果：postman直接发送请求就能获取响应结果；jmeter需要添加察看结果树。4.postman可以curl代码（可以把接口里面的相应的信息转化成相应的语言格式），jmeter不行。5.断言的方式：postman使用js语言在test里面进行断言；jmeter需要添加响应断言，里面放预期值。" },
    { question: "tps和qps的区别？", answer: "tps是每秒钟通过的事务数，站在客户端角度描述性能。qps是每秒钟处理的请求数，站在服务端角度描述性能。qps是tps的n倍。" },
    { question: "如何预估性能指标(并发数)？", answer: "如果有线上监控系统的话可以根据线上监控到的pv进行预估，如果没有，一般会找开发和产品进行协商，根据线上用户在线情况进行预估(c=nL/T)。" },
    { question: "如何提取性能测试点？", answer: "一般根据以下几个原则进行提取，高访问量的模块，项目的核心业务，逻辑复杂的功能点，还有敏感数据比如和钱相关的功能点。" },
    { question: "如何监控服务器资源占用情况？如何定位性能瓶颈？", answer: "在压测过程中，我一般用linux命令来监控服务器资源的占用情况，比如top，vmstat，iostat等，我用top命令查看系统的cpu使用情况、负载等，可以查看某个进程占用cpu和内存是否过高，用vmstat监控内存的整体使用情况，iostat来查看服务器的io是否正常。比如top命令看到负载长期大于cpu个数的2.8倍，或者us+sy高于运维给出的指标，或者vmstat中的r列长期大于cpu个数，这些都说明cpu不够用。内存方面我会先看top命令虚拟内存的占用值是否过高，然后结合vmstat命令的si和so，如果si和so长期不为0，说明系统内存不足。磁盘我会结合vmstat命令中的bi+bo值和iostat命令中的util%值进行判断，如果bi+bo长期大于1000，或者util%值接近于100%，说明磁盘过于忙碌。" },
    { question: "有没有手动部署过项目(tomcat部署项目？(搭建环境))?", answer: "有在tomcat中手动部署过项目，步骤是：1、下载jdk安装包，上传至linux，解压。2、配置jdk环境变量(/etc/profile中配置，然后source /etc/profile)。3、下载tomcat安装包，上传至linux，解压。4、将代码包放至tomcat的webapps路径下，解压。5、修改项目中的数据库连接配置，连接测试库。6、查看tomcat端口号，启动tomcat服务(conf/server.xml查看端口号，bin/startup.sh启动服务)。7、访问项目首页。" },
    { question: "发现过什么样的性能问题，最后怎么解决的？", answer: "我发现过线程死锁的问题。在某次压测过程中，我设置了一个并发数压测，压测过程中jmeter聚合报告中的样本数不再上升，tps持续下降，服务器cpu占用几乎降为0，重启服务降并发压测问题没有再出现，我用jconsle远程连接JVM，压测过程中检测死锁，发现了线程死锁问题，我将jsconsle中的死锁日志发给开发，开发找到了发生线程死锁的类，修改的锁的排序和释放规则，解决了这个死锁问题。" },
    { question: "稳定性压测时如何监控服务器资源？（nmon）", answer: "稳定性压测由于压测时间长，无法实时监控资源，所以我一般采用nmon工具对服务器资源占用情况进行收集，一般每隔5秒钟收集一次，然后压测过程中持续收集，最后生成一个.nmon的文件（nmon -fT -s 5 -c 180 每隔5秒钟收集一次，共收集180次），我再用nmon的分析器进行分析，定位瓶颈所在。" },
    { question: "压测场景如何设计？", answer: "对于比较简单的或者比较成熟的功能，我一般采用瞬间启动并发策略，设计一定量的并发持续压测15分钟后停止。对于没有那么稳定的或者比较复杂的功能，我一般采用慢增长策略进行加压，对服务器有一定的缓冲，并发增长到目标并发数后持续加压15分钟后停止。" },
    { question: "如何确定最大并发数和最佳并发数？", answer: "设置一个非常大的目标并发数，比如（5000），采用慢增长策略加压，压测过程中TPS曲线峰值对应的那个并发数就是最佳并发数，失败的TPS曲线开始的那一瞬间对应的并发数就是最大并发数。" },
    { question: "请你说一下抢购这个模块你是怎么做的压测？", answer: "我首先是使用jmeter（http代理服务器）录制从登录到抢购下单的脚本，录制完成之后精简脚本。抢购这个场景其实是瞬间大并发的场景，所以我会添加同步定时器来进行模拟，由于有限购，每个用户只能购买一单，所以我在开始测试之前，需要准备足够数量的用户，来对登录请求进行唯一取值参数化，每个用户只能使用一次，还要给参与抢购的商品准备足够数量的库存，保证我压测过程中每个请求都能成功，我们抢购请求需要鉴权，我们用的是token，token我是用正则表达式提取器在登录请求处提取的，提取到之后在抢购请求处调用，做好这些准备工作之后，我设置压测场景开始跑压测，压测过程中监控服务器资源占用情况，如果发现问题我会进一步定位，然后提出自己的优化建议。" },
    { question: "Jmeter分布式如何实现？", answer: "1、主控机和从控机安装相同版本的jdk、jmeter。2、关闭杀毒软件、安全管家、关闭防火墙。3、禁用虚拟网络适配器(如果有的话)。4、主控机和从控机在同一个网络内，可以相互ping通。5、将jmeter属性配置文件中的ssl功能关闭，添加远程主机地址。6、负载机启动jmeter-server.bat。7、主控机重启jmeter，远程启动所有，执行脚本，察看结果树中执行次数应翻倍。" },
    { question: "性能测试流程（可结合项目询问）", answer: "我们的流程是这样的：某个接口或功能需要测试性能，需要在它的功能测试通过以后，开发发出提测邮件，提测邮件中一般会包含要求的并发数、响应时间，如果性能指标没有给出，我会自己进行预估，我们按照提测邮件去测试，服务器各项资源指标由运维给出。我使用Jmeter编写测试脚本，准备测试数据，然后跑场景进行压测，压测过程中监控服务器各项资源使用情况，最终给出压测结论和压测报告。在这个过程中，如果发现系统瓶颈，我会记录发现过程并给出我的调优建议，与开发和运维沟通，在测试环境做出相应调优策略，再反复测试，最终满足性能压测指标，允许项目性能压测通过，否则不通过。" },
    { question: "你们压测环境的服务器配置是什么样的？", answer: "我们是依据线上等比缩小的，比如线上环境是16核32G，我们压测环境缩小为8核16G，这样测试环境测出来的tps乘以两倍来对线上性能进行预估。" },
    { question: "性能测试中,TPS(qps)比较低,可能是什么原因？", answer: "1.压力机本身性能瓶颈。2.网络io瓶颈（上传与下载速度）。3.中间件（tomcat/nginx）连接数限制。4.Java线程的阻塞、等待。5.本系统资源的瓶颈（cpu、内存、磁盘、网络等）。6.其他外部系统响应时间过长，造成本系统的time-wait。" },
    { question: "悲观锁和乐观锁的区别？", answer: "悲观锁是假设会发生并发冲突，并发操作时加锁，第一个线程请求完毕，再处理第二个线程，适用于写多读少的场景，如支付、库存扣减等。乐观锁是假设不会发生并发冲突，不加锁，在提交操作时检查数据完整性，适用于读多写少的场景，如商品详情页、个人中心配置等。" }
];

// 题库管理变量
var quizBankData = [];
var quizCurrentPage = 1;
var quizPageSize = 10;
var quizEditingIndex = -1;
var quizFilteredData = [];

// 初始化题库管理
function initQuizBank() {
    // 从localStorage加载题库数据，如果没有则使用默认题库
    var saved = localStorage.getItem('quiz_bank_data');
    if (saved) {
        try {
            quizBankData = JSON.parse(saved);
        } catch(e) {
            quizBankData = defaultQuizBank.slice();
        }
    } else {
        quizBankData = defaultQuizBank.slice();
        saveQuizBankData();
    }
    quizFilteredData = quizBankData.slice();
    renderQuizTable();
    
    // 搜索功能
    var searchInput = document.getElementById('quizSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            var keyword = this.value.trim().toLowerCase();
            if (keyword) {
                quizFilteredData = quizBankData.filter(function(item) {
                    return item.question.toLowerCase().indexOf(keyword) !== -1 || 
                           item.answer.toLowerCase().indexOf(keyword) !== -1;
                });
            } else {
                quizFilteredData = quizBankData.slice();
            }
            quizCurrentPage = 1;
            renderQuizTable();
        });
    }
    
    // 添加考题按钮
    var addQuizBtn = document.getElementById('addQuizBtn');
    if (addQuizBtn) {
        addQuizBtn.addEventListener('click', function() {
            quizEditingIndex = -1;
            document.getElementById('quizModalTitle').textContent = '添加考题';
            document.getElementById('quizModalQuestion').value = '';
            document.getElementById('quizModalAnswer').value = '';
            document.getElementById('quizModal').style.display = 'flex';
        });
    }
    
    // 弹窗关闭
    var quizModalClose = document.getElementById('quizModalClose');
    if (quizModalClose) {
        quizModalClose.addEventListener('click', function() {
            document.getElementById('quizModal').style.display = 'none';
        });
    }
    
    var quizModalCancel = document.getElementById('quizModalCancel');
    if (quizModalCancel) {
        quizModalCancel.addEventListener('click', function() {
            document.getElementById('quizModal').style.display = 'none';
        });
    }
    
    // 弹窗保存
    var quizModalSave = document.getElementById('quizModalSave');
    if (quizModalSave) {
        quizModalSave.addEventListener('click', function() {
            var question = document.getElementById('quizModalQuestion').value.trim();
            var answer = document.getElementById('quizModalAnswer').value.trim();
            
            if (!question) {
                showToast('请输入题目', 'error');
                return;
            }
            if (!answer) {
                showToast('请输入答案', 'error');
                return;
            }
            
            if (quizEditingIndex === -1) {
                // 新增
                quizBankData.push({ question: question, answer: answer });
                showToast('考题添加成功', 'success');
            } else {
                // 编辑
                quizBankData[quizEditingIndex] = { question: question, answer: answer };
                showToast('考题修改成功', 'success');
            }
            
            saveQuizBankData();
            quizFilteredData = quizBankData.slice();
            document.getElementById('quizSearchInput').value = '';
            renderQuizTable();
            document.getElementById('quizModal').style.display = 'none';
        });
    }
    
    // 点击遮罩关闭弹窗
    var quizModal = document.getElementById('quizModal');
    if (quizModal) {
        quizModal.addEventListener('click', function(e) {
            if (e.target === quizModal) {
                quizModal.style.display = 'none';
            }
        });
    }
}

// 保存题库到localStorage
function saveQuizBankData() {
    localStorage.setItem('quiz_bank_data', JSON.stringify(quizBankData));
}

// 渲染题库表格
function renderQuizTable() {
    var tbody = document.getElementById('quizTableBody');
    var emptyState = document.getElementById('quizEmpty');
    var pagination = document.getElementById('quizPagination');
    
    if (!tbody) return;
    
    if (quizFilteredData.length === 0) {
        tbody.innerHTML = '';
        emptyState.style.display = 'block';
        pagination.innerHTML = '';
        return;
    }
    
    emptyState.style.display = 'none';
    
    var totalPages = Math.ceil(quizFilteredData.length / quizPageSize);
    if (quizCurrentPage > totalPages) quizCurrentPage = totalPages;
    
    var start = (quizCurrentPage - 1) * quizPageSize;
    var end = Math.min(start + quizPageSize, quizFilteredData.length);
    var pageData = quizFilteredData.slice(start, end);
    
    var html = '';
    for (var i = 0; i < pageData.length; i++) {
        var item = pageData[i];
        var globalIndex = quizBankData.indexOf(item);
        html += '<tr>' +
            '<td>' + (start + i + 1) + '</td>' +
            '<td class="quiz-question-cell">' + escapeHtml(item.question) + '</td>' +
            '<td class="quiz-answer-cell">' +
                '<div class="quiz-answer-content" id="quizAnswer_' + i + '">' + escapeHtml(item.answer) + '</div>' +
                '<button class="quiz-toggle-answer" onclick="toggleQuizAnswer(' + i + ')">展开/收起</button>' +
            '</td>' +
            '<td class="quiz-actions">' +
                '<button class="btn btn-secondary" onclick="editQuizItem(' + globalIndex + ')">编辑</button>' +
                '<button class="btn btn-danger" onclick="deleteQuizItem(' + globalIndex + ')">删除</button>' +
            '</td>' +
        '</tr>';
    }
    tbody.innerHTML = html;
    
    // 渲染分页
    renderQuizPagination(totalPages);
}

// 渲染分页
function renderQuizPagination(totalPages) {
    var pagination = document.getElementById('quizPagination');
    if (!pagination) return;
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    var html = '<button ' + (quizCurrentPage <= 1 ? 'disabled' : '') + ' onclick="goQuizPage(' + (quizCurrentPage - 1) + ')">上一页</button>';
    
    for (var i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= quizCurrentPage - 2 && i <= quizCurrentPage + 2)) {
            html += '<button class="' + (i === quizCurrentPage ? 'active' : '') + '" onclick="goQuizPage(' + i + ')">' + i + '</button>';
        } else if (i === quizCurrentPage - 3 || i === quizCurrentPage + 3) {
            html += '<span class="page-info">...</span>';
        }
    }
    
    html += '<button ' + (quizCurrentPage >= totalPages ? 'disabled' : '') + ' onclick="goQuizPage(' + (quizCurrentPage + 1) + ')">下一页</button>';
    html += '<span class="page-info">共 ' + quizFilteredData.length + ' 条</span>';
    
    pagination.innerHTML = html;
}

// 跳转页码
function goQuizPage(page) {
    quizCurrentPage = page;
    renderQuizTable();
}

// 展开/收起答案
function toggleQuizAnswer(index) {
    var el = document.getElementById('quizAnswer_' + index);
    if (el) {
        el.classList.toggle('expanded');
    }
}

// 编辑考题
function editQuizItem(index) {
    quizEditingIndex = index;
    var item = quizBankData[index];
    document.getElementById('quizModalTitle').textContent = '编辑考题';
    document.getElementById('quizModalQuestion').value = item.question;
    document.getElementById('quizModalAnswer').value = item.answer;
    document.getElementById('quizModal').style.display = 'flex';
}

// 删除考题
function deleteQuizItem(index) {
    if (confirm('确定要删除这道题目吗？')) {
        quizBankData.splice(index, 1);
        saveQuizBankData();
        quizFilteredData = quizBankData.slice();
        renderQuizTable();
        showToast('考题已删除', 'success');
    }
}

// HTML转义
function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 页面加载完成后初始化题库管理和关于管理
document.addEventListener('DOMContentLoaded', function() {
    initQuizBank();
    initAboutManage();
});

// ==================== 关于管理 ====================
// 默认关于数据
var defaultAboutData = {
    avatar: 'avatar.jpg',
    nickname: 'H.博',
    tags: '前端开发,Vue.js,TypeScript,摄影爱好者',
    intro: '你好！我是 FeiTwnd，一个热爱技术、喜欢记录生活的开发者。这个博客是我分享技术心得、生活感悟和一些胡思乱想的地方。\n我喜欢探索新技术，也喜欢用文字记录下自己的思考和成长。希望在这里能找到一些共鸣，也希望能帮助到有需要的人。',
    techFrontend: 'Vue.js, React, TypeScript, JavaScript',
    techBackend: 'Node.js, Python, Go',
    techTools: 'Git, Docker, VS Code',
    email: 'email@example.com',
    github: 'feitwnd'
};

// 初始化关于管理
function initAboutManage() {
    var form = document.getElementById('aboutManageForm');
    if (!form) return;

    // 加载数据
    loadAboutData();

    // 头像上传预览
    var avatarFile = document.getElementById('aboutAvatarFile');
    if (avatarFile) {
        avatarFile.addEventListener('change', function(e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function(ev) {
                    document.getElementById('aboutAvatar').value = ev.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // 表单提交
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveAboutData();
        showToast('关于页面已更新', 'success');
    });
}

// 加载关于数据
function loadAboutData() {
    var saved = localStorage.getItem('about_page_data');
    var data;
    if (saved) {
        try {
            data = JSON.parse(saved);
        } catch(e) {
            data = defaultAboutData;
        }
    } else {
        data = defaultAboutData;
    }

    document.getElementById('aboutAvatar').value = data.avatar || '';
    document.getElementById('aboutNickname').value = data.nickname || '';
    document.getElementById('aboutTags').value = data.tags || '';
    document.getElementById('aboutIntro').value = data.intro || '';
    document.getElementById('aboutTechFrontend').value = data.techFrontend || '';
    document.getElementById('aboutTechBackend').value = data.techBackend || '';
    document.getElementById('aboutTechTools').value = data.techTools || '';
    document.getElementById('aboutEmail').value = data.email || '';
    document.getElementById('aboutGithub').value = data.github || '';
}

// 保存关于数据
function saveAboutData() {
    var data = {
        avatar: document.getElementById('aboutAvatar').value.trim(),
        nickname: document.getElementById('aboutNickname').value.trim(),
        tags: document.getElementById('aboutTags').value.trim(),
        intro: document.getElementById('aboutIntro').value.trim(),
        techFrontend: document.getElementById('aboutTechFrontend').value.trim(),
        techBackend: document.getElementById('aboutTechBackend').value.trim(),
        techTools: document.getElementById('aboutTechTools').value.trim(),
        email: document.getElementById('aboutEmail').value.trim(),
        github: document.getElementById('aboutGithub').value.trim()
    };
    localStorage.setItem('about_page_data', JSON.stringify(data));
}