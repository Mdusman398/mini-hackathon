

     // DOM Elements
        const createPostBtn = document.getElementById('createPostBtn');
        const createPostForm = document.getElementById('createPostForm');
        const cancelPostBtn = document.getElementById('cancelPostBtn');
        const savePostBtn = document.getElementById('savePostBtn');
        const postsContainer = document.getElementById('postsContainer');
        const searchInput = document.getElementById('searchInput');
        const editModal = document.getElementById('editModal');
        const closeEditModal = document.getElementById('closeEditModal');
        const cancelEditBtn = document.getElementById('cancelEditBtn');
        const saveEditBtn = document.getElementById('saveEditBtn');
        const logoutBtn = document.getElementById('logoutBtn');

        // Form inputs
        const postTitleInput = document.getElementById('postTitle');
        const postDescriptionInput = document.getElementById('postDescription');
        const postImageInput = document.getElementById('postImage');
        const editPostTitleInput = document.getElementById('editPostTitle');
        const editPostDescriptionInput = document.getElementById('editPostDescription');
        const editPostImageInput = document.getElementById('editPostImage');

        // State variables
        let posts = [];
        let currentEditId = null;

        // Sample posts data
        // const samplePosts = [
        //     {
        //         id: '1',
        //         title: 'Beautiful Sunset',
        //         description: 'Captured this amazing sunset during my evening walk. Nature never fails to amaze me!',
        //         imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 24,
        //         isLiked: false
        //     },
        //     {
        //         id: '2',
        //         title: 'Coffee Time',
        //         description: 'Nothing better than starting the day with a perfect cup of coffee.',
        //         imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 18,
        //         isLiked: true
        //     },
        //     {
        //         id: '3',
        //         title: 'Mountain Adventure',
        //         description: 'Hiked to the top of this mountain last weekend. The view was absolutely worth it!',
        //         imageUrl: 'https://images.unsplash.com/photo-1464822759849-e30de63b6c16?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 32,
        //         isLiked: false
        //     },
        //     {
        //         id: '4',
        //         title: 'Book Recommendations',
        //         description: 'Just finished reading this amazing book. Highly recommend it to all fiction lovers!',
        //         imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 15,
        //         isLiked: false
        //     },
        //     {
        //         id: '5',
        //         title: 'City Lights',
        //         description: 'The city looks magical at night with all the lights shining bright.',
        //         imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 29,
        //         isLiked: true
        //     },
        //     {
        //         id: '6',
        //         title: 'Homemade Pizza',
        //         description: 'Tried making pizza from scratch today. Turned out better than expected!',
        //         imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
        //         likes: 21,
        //         isLiked: false
        //     }
        // ];

        // Initialize the app
        function initializeApp() {
            loadPostsFromStorage();
            
            // If no posts in storage, load sample posts
            // if (posts.length === 0) {
            //     posts = [...samplePosts];
            //     savePostsToStorage();
            // }
            
            renderPosts();
            setupEventListeners();
        }

        // Set up event listeners
        function setupEventListeners() {
            createPostBtn.addEventListener('click', toggleCreatePostForm);
            cancelPostBtn.addEventListener('click', toggleCreatePostForm);
            savePostBtn.addEventListener('click', savePost);
            searchInput.addEventListener('input', filterPosts);
            closeEditModal.addEventListener('click', closeEditPostModal);
            cancelEditBtn.addEventListener('click', closeEditPostModal);
            saveEditBtn.addEventListener('click', saveEditedPost);
            logoutBtn.addEventListener('click', handleLogout);
        }

        // Toggle create post form visibility
        function toggleCreatePostForm() {
            const isVisible = createPostForm.style.display === 'block';
            createPostForm.style.display = isVisible ? 'none' : 'block';
            
            if (!isVisible) {
                // Clear form when showing
                postTitleInput.value = '';
                postDescriptionInput.value = '';
                postImageInput.value = '';
            }
        }

        // Save new post
        function savePost() {
            const title = postTitleInput.value.trim();
            const description = postDescriptionInput.value.trim();
            const imageUrl = postImageInput.value.trim();

            if (!title || !description) {
                alert('Please fill in at least title and description');
                return;
            }

            const newPost = {
                id: Date.now().toString(),
                title,
                description,
                imageUrl: imageUrl || 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                likes: 0,
                isLiked: false
            };

            posts.unshift(newPost); // Add to beginning of array
            savePostsToStorage();
            renderPosts();
            toggleCreatePostForm();
        }

        // Render posts to the DOM
        function renderPosts(postsToRender = posts) {
            if (postsToRender.length === 0) {
                postsContainer.innerHTML = `
                    <div class="empty-state">
                        <h3>No posts found</h3>
                        <p>Create your first post to get started!</p>
                    </div>
                `;
                return;
            }

            postsContainer.innerHTML = postsToRender.map(post => `
                <div class="post-card" data-id="${post.id}">
                    <img src="${post.imageUrl}" alt="${post.title}" class="post-image">
                    <div class="post-content">
                        <h3 class="post-title">${post.title}</h3>
                        <p class="post-description">${post.description}</p>
                        <div class="post-actions">
                            <button class="like-btn ${post.isLiked ? 'liked' : ''}" data-id="${post.id}">
                                <span>${post.isLiked ? '❤️' : '🤍'}</span>
                                <span class="like-count">${post.likes}</span>
                            </button>
                            <div class="action-buttons">
                                <button class="btn-edit" data-id="${post.id}">Edit</button>
                                <button class="btn-delete" data-id="${post.id}">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');

            // Add event listeners to like, edit, and delete buttons
            document.querySelectorAll('.like-btn').forEach(btn => {
                btn.addEventListener('click', handleLike);
            });

            document.querySelectorAll('.btn-edit').forEach(btn => {
                btn.addEventListener('click', openEditPostModal);
            });

            document.querySelectorAll('.btn-delete').forEach(btn => {
                btn.addEventListener('click', deletePost);
            });
        }

        // Handle like/unlike functionality
        function handleLike(event) {
            const postId = event.currentTarget.getAttribute('data-id');
            const postIndex = posts.findIndex(post => post.id === postId);
            
            if (postIndex !== -1) {
                const post = posts[postIndex];
                
                if (post.isLiked) {
                    // Unlike
                    post.likes--;
                    post.isLiked = false;
                } else {
                    // Like
                    post.likes++;
                    post.isLiked = true;
                }
                
                savePostsToStorage();
                renderPosts();
            }
        }

        // Open edit post modal
        function openEditPostModal(event) {
            const postId = event.currentTarget.getAttribute('data-id');
            const post = posts.find(post => post.id === postId);
            
            if (post) {
                currentEditId = postId;
                editPostTitleInput.value = post.title;
                editPostDescriptionInput.value = post.description;
                editPostImageInput.value = post.imageUrl;
                editModal.style.display = 'flex';
            }
        }

        // Close edit post modal
        function closeEditPostModal() {
            editModal.style.display = 'none';
            currentEditId = null;
        }

        // Save edited post
        function saveEditedPost() {
            if (!currentEditId) return;
            
            const title = editPostTitleInput.value.trim();
            const description = editPostDescriptionInput.value.trim();
            const imageUrl = editPostImageInput.value.trim();

            if (!title || !description) {
                alert('Please fill in at least title and description');
                return;
            }

            const postIndex = posts.findIndex(post => post.id === currentEditId);
            
            if (postIndex !== -1) {
                posts[postIndex].title = title;
                posts[postIndex].description = description;
                posts[postIndex].imageUrl = imageUrl || 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';
                
                savePostsToStorage();
                renderPosts();
                closeEditPostModal();
            }
        }

        // Delete post
        function deletePost(event) {
            const postId = event.currentTarget.getAttribute('data-id');
            
            if (confirm('Are you sure you want to delete this post?')) {
                posts = posts.filter(post => post.id !== postId);
                savePostsToStorage();
                renderPosts();
            }
        }

        // Filter posts based on search input
        function filterPosts() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            if (!searchTerm) {
                renderPosts();
                return;
            }
            
            const filteredPosts = posts.filter(post => 
                post.title.toLowerCase().includes(searchTerm)
            );
            
            renderPosts(filteredPosts);
        }

        // Handle logout
        function handleLogout() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
                // In a real app, you would redirect to login page
                // window.location.href = 'login.html';
            }
        }

        // Save posts to localStorage
        function savePostsToStorage() {
            localStorage.setItem('socialFeedPosts', JSON.stringify(posts));
        }

        // Load posts from localStorage
        function loadPostsFromStorage() {
            const storedPosts = localStorage.getItem('socialFeedPosts');
            if (storedPosts) {
                posts = JSON.parse(storedPosts);
            }
        }

        // Initialize the application when DOM is loaded
        document.addEventListener('DOMContentLoaded', initializeApp);