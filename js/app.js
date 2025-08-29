    document.addEventListener('DOMContentLoaded', function() {
      const searchButton = document.getElementById('searchButton');
      const usernameInput = document.getElementById('usernameInput');
      const profileCard = document.getElementById('profileCard');
      const errorMessage = document.getElementById('errorMessage');
      
      // Fungsi untuk mencari profil GitHub
      function searchProfile() {
        const username = usernameInput.value.trim();
        
        if (username === '') {
          showError('Please enter a GitHub username');
          return;
        }
        
        // Sembunyikan profil dan error sebelumnya
        profileCard.style.display = 'none';
        errorMessage.style.display = 'none';
        
        // Fetch data dari GitHub API
        fetch(`https://api.github.com/users/${username}`)
          .then(response => {
            if (!response.ok) {
              throw new Error('Profile not found');
            }
            return response.json();
          })
          .then(data => {
            displayProfile(data);
            return fetch(data.repos_url);
          })
          .then(response => response.json())
          .then(repos => {
            displayRepos(repos);
          })
          .catch(error => {
            showError(error.message);
          });
      }
      
      // Fungsi untuk menampilkan profil
      function displayProfile(profile) {
        document.getElementById('avatar').src = profile.avatar_url;
        document.getElementById('name').textContent = profile.name || 'Name not available';
        document.getElementById('username').textContent = `@${profile.login}`;
        document.getElementById('bio').textContent = profile.bio || 'Bio not available';
        document.getElementById('repos').textContent = profile.public_repos;
        document.getElementById('followers').textContent = profile.followers;
        document.getElementById('following').textContent = profile.following;
        document.getElementById('location').textContent = profile.location || 'Not available';
        
        const blogLink = document.getElementById('blog');
        if (profile.blog) {
          blogLink.href = profile.blog;
          blogLink.textContent = 'Website';
        } else {
          blogLink.textContent = 'Not available';
        }
        
        document.getElementById('twitter').textContent = profile.twitter_username || 'Not available';
        document.getElementById('company').textContent = profile.company || 'Not available';
        
        profileCard.style.display = 'block';
      }
      
      // Fungsi untuk menampilkan repository
      function displayRepos(repos) {
        const reposGrid = document.getElementById('reposGrid');
        reposGrid.innerHTML = '';
        
        // Urutkan repo berdasarkan jumlah bintang dan ambil 6 teratas
        const topRepos = repos.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
        
        topRepos.forEach(repo => {
          const repoElement = document.createElement('div');
          repoElement.className = 'repo';
          repoElement.innerHTML = `
                        <h4>${repo.name}</h4>
                        <p>${repo.description || 'No description available'}</p>
                        <div class="repo-stats">
                            <span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>
                            <span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>
                            <span>${repo.language || 'N/A'}</span>
                        </div>
                    `;
          reposGrid.appendChild(repoElement);
        });
      }
      
      // Fungsi untuk menampilkan error
      function showError(message) {
        errorMessage.querySelector('p').textContent = message;
        errorMessage.style.display = 'block';
      }
      
      // Event listener untuk tombol search
      searchButton.addEventListener('click', searchProfile);
      
      // Event listener untuk menekan Enter di input
      usernameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          searchProfile();
        }
      });
      
      // Coba tampilkan profil GitHub saya secara default
      usernameInput.value = 'github';
      searchProfile();
    });
