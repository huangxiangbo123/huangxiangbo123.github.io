// 相册模块
document.addEventListener('DOMContentLoaded', function() {
    const albumGrid = document.getElementById('albumGrid');
    const albumEmpty = document.getElementById('albumEmpty');
    const uploadBtn = document.getElementById('uploadBtn');
    const uploadForm = document.getElementById('uploadForm');
    const cancelUpload = document.getElementById('cancelUpload');
    const submitPhoto = document.getElementById('submitPhoto');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const fileInputDisplay = document.getElementById('fileInputDisplay');
    const editModal = document.getElementById('editModal');
    const closeModal = document.getElementById('closeModal');
    const saveEdit = document.getElementById('saveEdit');
    const cancelEdit = document.getElementById('cancelEdit');
    const imageModal = document.getElementById('imageModal');
    const closeImageModal = document.getElementById('closeImageModal');
    
    // 从本地存储加载照片
    let photos = JSON.parse(localStorage.getItem('album_photos')) || [];
    let currentEditIndex = -1;
    
    // 初始化
    function init() {
        renderAlbum();
        setupEventListeners();
    }
    
    // 渲染相册
    function renderAlbum() {
        if (photos.length === 0) {
            albumGrid.style.display = 'none';
            albumEmpty.style.display = 'block';
        } else {
            albumGrid.style.display = 'grid';
            albumEmpty.style.display = 'none';
            
            albumGrid.innerHTML = photos.map((photo, index) => `
                <div class="album-item" data-index="${index}">
                    <div class="album-image-wrapper">
                        <img src="${photo.image}" alt="${photo.title}" class="album-image">
                        <div class="album-overlay">
                            <button class="album-view-btn" data-index="${index}">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                                </svg>
                            </button>
                            <button class="album-edit-btn" data-index="${index}">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                                </svg>
                            </button>
                            <button class="album-delete-btn" data-index="${index}">
                                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="album-info">
                        <h3 class="album-title">${photo.title || '未命名'}</h3>
                        <p class="album-story">${photo.story || '暂无故事'}</p>
                        ${photo.date ? `<span class="album-date">${photo.date}</span>` : ''}
                    </div>
                </div>
            `).join('');
        }
    }
    
    // 设置事件监听
    function setupEventListeners() {
        // 上传按钮
        uploadBtn.addEventListener('click', function() {
            uploadForm.style.display = uploadForm.style.display === 'none' ? 'block' : 'none';
        });
        
        // 取消上传
        cancelUpload.addEventListener('click', function() {
            uploadForm.style.display = 'none';
            resetForm();
        });
        
        // 文件选择
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                    imagePreview.style.display = 'block';
                    fileInputDisplay.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
        
        // 拖拽上传
        fileInputDisplay.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#1db954';
            this.style.background = 'rgba(29, 185, 84, 0.1)';
        });
        
        fileInputDisplay.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
        });
        
        fileInputDisplay.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
            
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                imageInput.files = e.dataTransfer.files;
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImg.src = e.target.result;
                    imagePreview.style.display = 'block';
                    fileInputDisplay.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
        
        // 提交照片
        submitPhoto.addEventListener('click', function() {
            const title = document.getElementById('photoTitle').value;
            const story = document.getElementById('photoStory').value;
            const date = document.getElementById('photoDate').value;
            const image = previewImg.src;
            
            if (!image) {
                alert('请选择一张图片');
                return;
            }
            
            photos.unshift({
                image,
                title,
                story,
                date,
                createdAt: new Date().toISOString()
            });
            
            savePhotos();
            renderAlbum();
            uploadForm.style.display = 'none';
            resetForm();
        });
        
        // 相册项目点击事件（使用事件委托）
        albumGrid.addEventListener('click', function(e) {
            const btn = e.target.closest('button');
            if (!btn) return;
            
            const index = parseInt(btn.dataset.index);
            
            if (btn.classList.contains('album-view-btn')) {
                openImageModal(index);
            } else if (btn.classList.contains('album-edit-btn')) {
                openEditModal(index);
            } else if (btn.classList.contains('album-delete-btn')) {
                deletePhoto(index);
            }
        });
        
        // 关闭编辑模态框
        closeModal.addEventListener('click', function() {
            editModal.style.display = 'none';
        });
        
        cancelEdit.addEventListener('click', function() {
            editModal.style.display = 'none';
        });
        
        // 保存编辑
        saveEdit.addEventListener('click', function() {
            if (currentEditIndex >= 0) {
                photos[currentEditIndex].title = document.getElementById('editTitle').value;
                photos[currentEditIndex].story = document.getElementById('editStory').value;
                photos[currentEditIndex].date = document.getElementById('editDate').value;
                
                savePhotos();
                renderAlbum();
                editModal.style.display = 'none';
            }
        });
        
        // 关闭图片查看模态框
        closeImageModal.addEventListener('click', function() {
            imageModal.style.display = 'none';
        });
        
        imageModal.addEventListener('click', function(e) {
            if (e.target === imageModal) {
                imageModal.style.display = 'none';
            }
        });
        
        // 点击模态框外部关闭
        editModal.addEventListener('click', function(e) {
            if (e.target === editModal) {
                editModal.style.display = 'none';
            }
        });
    }
    
    // 打开编辑模态框
    function openEditModal(index) {
        currentEditIndex = index;
        const photo = photos[index];
        
        document.getElementById('editTitle').value = photo.title || '';
        document.getElementById('editStory').value = photo.story || '';
        document.getElementById('editDate').value = photo.date || '';
        
        editModal.style.display = 'flex';
    }
    
    // 打开图片查看模态框
    function openImageModal(index) {
        const photo = photos[index];
        const fullImage = document.getElementById('fullImage');
        
        fullImage.src = photo.image;
        document.getElementById('modalTitle').textContent = photo.title || '未命名';
        document.getElementById('modalStory').textContent = photo.story || '暂无故事';
        document.getElementById('modalDate').textContent = photo.date || '';
        
        // 重置缩放和位置
        currentScale = 1;
        currentX = 0;
        currentY = 0;
        updateImageTransform();
        
        imageModal.style.display = 'flex';
        setupZoomControls();
    }
    
    // 缩放相关变量
    let currentScale = 1;
    let currentX = 0;
    let currentY = 0;
    let isDragging = false;
    let startX, startY;
    
    // 设置缩放控制
    function setupZoomControls() {
        const fullImage = document.getElementById('fullImage');
        const zoomIn = document.getElementById('zoomIn');
        const zoomOut = document.getElementById('zoomOut');
        const zoomReset = document.getElementById('zoomReset');
        const zoomLevel = document.getElementById('zoomLevel');
        
        // 更新缩放级别显示
        function updateZoomLevel() {
            zoomLevel.textContent = Math.round(currentScale * 100) + '%';
        }
        
        // 放大
        zoomIn.onclick = function() {
            currentScale = Math.min(currentScale + 0.25, 3);
            updateImageTransform();
            updateZoomLevel();
        };
        
        // 缩小
        zoomOut.onclick = function() {
            currentScale = Math.max(currentScale - 0.25, 0.25);
            updateImageTransform();
            updateZoomLevel();
        };
        
        // 重置
        zoomReset.onclick = function() {
            currentScale = 1;
            currentX = 0;
            currentY = 0;
            updateImageTransform();
            updateZoomLevel();
        };
        
        // 鼠标滚轮缩放
        fullImage.onwheel = function(e) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            currentScale = Math.min(Math.max(currentScale + delta, 0.25), 3);
            updateImageTransform();
            updateZoomLevel();
        };
        
        // 拖拽平移
        fullImage.onmousedown = function(e) {
            if (currentScale > 1) {
                isDragging = true;
                startX = e.clientX - currentX;
                startY = e.clientY - currentY;
                fullImage.style.cursor = 'grabbing';
            }
        };
        
        document.onmousemove = function(e) {
            if (isDragging) {
                currentX = e.clientX - startX;
                currentY = e.clientY - startY;
                updateImageTransform();
            }
        };
        
        document.onmouseup = function() {
            isDragging = false;
            if (fullImage) {
                fullImage.style.cursor = currentScale > 1 ? 'grab' : 'default';
            }
        };
        
        // 触摸手势缩放
        let initialDistance = 0;
        let initialScale = 1;
        
        fullImage.ontouchstart = function(e) {
            if (e.touches.length === 2) {
                initialDistance = getDistance(e.touches[0], e.touches[1]);
                initialScale = currentScale;
            } else if (e.touches.length === 1 && currentScale > 1) {
                isDragging = true;
                startX = e.touches[0].clientX - currentX;
                startY = e.touches[0].clientY - currentY;
            }
        };
        
        fullImage.ontouchmove = function(e) {
            e.preventDefault();
            if (e.touches.length === 2) {
                const distance = getDistance(e.touches[0], e.touches[1]);
                const scale = (distance / initialDistance) * initialScale;
                currentScale = Math.min(Math.max(scale, 0.25), 3);
                updateImageTransform();
                updateZoomLevel();
            } else if (isDragging && e.touches.length === 1) {
                currentX = e.touches[0].clientX - startX;
                currentY = e.touches[0].clientY - startY;
                updateImageTransform();
            }
        };
        
        fullImage.ontouchend = function() {
            isDragging = false;
            initialDistance = 0;
        };
        
        // 双击重置
        fullImage.ondblclick = function() {
            currentScale = 1;
            currentX = 0;
            currentY = 0;
            updateImageTransform();
            updateZoomLevel();
        };
    }
    
    // 获取两点间距离
    function getDistance(touch1, touch2) {
        const dx = touch1.clientX - touch2.clientX;
        const dy = touch1.clientY - touch2.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    // 更新图片变换
    function updateImageTransform() {
        const fullImage = document.getElementById('fullImage');
        fullImage.style.transform = `translate(${currentX}px, ${currentY}px) scale(${currentScale})`;
        fullImage.style.cursor = currentScale > 1 ? 'grab' : 'default';
    }
    
    // 删除照片
    function deletePhoto(index) {
        if (confirm('确定要删除这张照片吗？')) {
            photos.splice(index, 1);
            savePhotos();
            renderAlbum();
        }
    }
    
    // 重置表单
    function resetForm() {
        document.getElementById('photoTitle').value = '';
        document.getElementById('photoStory').value = '';
        document.getElementById('photoDate').value = '';
        imageInput.value = '';
        previewImg.src = '';
        imagePreview.style.display = 'none';
        fileInputDisplay.style.display = 'flex';
    }
    
    // 保存到本地存储
    function savePhotos() {
        localStorage.setItem('album_photos', JSON.stringify(photos));
    }
    
    // 初始化
    init();
});