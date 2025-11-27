<template>
    <!-- Header Navigation -->
    <header class="main-header">
        <nav class="navbar navbar-expand-lg navbar-dark">
            <div class="container-fluid">
                <!-- Logo -->
                <div class="navbar-brand-wrapper">
                    <router-link to="/" class="navbar-brand">
                        <img src="../../../assets/images/logoFood.png" class="text-center" width="70" alt="" />
                    </router-link>
                </div>

                <!-- Mobile Toggle -->
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <!-- Navigation Menu -->
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto">
                        <!-- <li>
                            <router-link to="/">
                                <a class="dropdown-item" href="/">
                                    <i class="fa-solid fa-home me-2"></i><span>Trang chủ</span>
                                </a>
                            </router-link>
                        </li> -->
                        <li>
                            <router-link to="/khach-hang/mon-an">
                                <a class="dropdown-item" href="/khach-hang/mon-an">
                                    <i class="fa-solid fa-utensils me-2"></i><span>Món ăn</span>
                                </a>
                            </router-link>
                        </li>
                        <li>
                            <router-link to="/khach-hang/list-quan-an">
                                <a class="dropdown-item" href="/khach-hang/list-quan-an">
                                    <i class="fa-solid fa-shop me-2"></i><span>Quán ăn</span>
                                </a>
                            </router-link>
                        </li>
                        <li>
                            <router-link to="/khach-hang/don-hang">
                                <a class="dropdown-item" href="/khach-hang/don-hang">
                                    <i class="fa-solid fa-file-invoice me-2"></i><span>Đơn hàng</span>
                                </a>
                            </router-link>
                        </li>
                    </ul>

                    <!-- Search Bar -->
                    <div class="search-wrapper me-3">
                        <div class="input-group position-relative">
                            <input 
                                type="text" 
                                class="form-control search-input" 
                                placeholder="Tìm kiếm món ăn, quán ăn..." 
                                v-model="noi_dung_tim" 
                                @input="onSearchInput"
                                @keyup.enter="timKiem"
                                @focus="showSuggestions = true"
                                @blur="hideSuggestionsDelayed">
                            <button class="btn btn-search" type="button" @click="timKiem">
                                <i class="fa-solid fa-search"></i>
                            </button>
                            
                            <!-- Dropdown gợi ý -->
                            <div v-if="showSuggestions && (suggestedFoods.length > 0 || suggestedRestaurants.length > 0)" class="search-suggestions">
                                <!-- Gợi ý món ăn -->
                                <div v-if="suggestedFoods.length > 0" class="suggestion-section">
                                    <div class="suggestion-header">
                                        <i class="fa-solid fa-utensils me-2"></i>Món ăn
                                    </div>
                                    <div 
                                        v-for="(food, index) in suggestedFoods" 
                                        :key="'food-' + index" 
                                        class="suggestion-item"
                                        @mousedown="selectFood(food)">
                                        <img :src="food.hinh_anh" :alt="food.ten_mon_an" class="suggestion-image">
                                        <div class="suggestion-info">
                                            <div class="suggestion-name">{{ food.ten_mon_an }}</div>
                                            <div class="suggestion-meta">
                                                <span class="suggestion-restaurant">{{ food.ten_quan_an }}</span>
                                                <span class="suggestion-price">{{ formatVND(food.gia_khuyen_mai) }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Gợi ý quán ăn -->
                                <div v-if="suggestedRestaurants.length > 0" class="suggestion-section">
                                    <div class="suggestion-header">
                                        <i class="fa-solid fa-store me-2"></i>Quán ăn
                                    </div>
                                    <div 
                                        v-for="(restaurant, index) in suggestedRestaurants" 
                                        :key="'restaurant-' + index" 
                                        class="suggestion-item"
                                        @mousedown="selectRestaurant(restaurant)">
                                        <img :src="restaurant.hinh_anh" :alt="restaurant.ten_quan_an" class="suggestion-image">
                                        <div class="suggestion-info">
                                            <div class="suggestion-name">{{ restaurant.ten_quan_an }}</div>
                                            <div class="suggestion-meta">
                                                <span class="suggestion-address">
                                                    <i class="fa-solid fa-location-dot me-1"></i>{{ restaurant.dia_chi }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Không có kết quả -->
                                <div v-if="noi_dung_tim && suggestedFoods.length === 0 && suggestedRestaurants.length === 0" class="no-suggestions">
                                    <i class="fa-solid fa-search me-2"></i>Không tìm thấy kết quả phù hợp
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- User Actions -->
                    <div class="user-actions">
                        <!-- Chưa đăng nhập - hiển thị nút đăng nhập/đăng ký -->
                        <div v-if="!isLoggedIn" class="auth-buttons">
                            <button class="btn btn-outline-light me-2" @click="$router.push('/khach-hang/dang-nhap')">
                                <i class="fa-solid fa-sign-in-alt me-2"></i>Đăng nhập
                            </button>
                            <button class="btn btn-primary-custom" @click="$router.push('/khach-hang/dang-ky')">
                                <i class="fa-solid fa-user-plus me-2"></i>Đăng ký
                            </button>
                        </div>
                        
                        <!-- Đã đăng nhập - hiển thị giao diện khách hàng -->
                        <div v-else class="user-profile">
                            <div class="dropdown">
                                <button class="btn btn-profile dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img :src="avatarSrc" alt="Avatar" class="user-avatar">
                                    <span class="user-name">{{ user.ho_va_ten }}</span>
                                </button>
                                <ul class="dropdown-menu dropdown-menu-end">
                                    <li>
                                        <router-link to="/khach-hang/profile" class="dropdown-item">
                                            <i class="fa-solid fa-user me-2"></i>Thông tin cá nhân
                                        </router-link>
                                    </li>
                                    <li>
                                        <router-link to="/khach-hang/don-hang" class="dropdown-item">
                                            <i class="fa-solid fa-file-invoice me-2"></i>Đơn hàng của tôi
                                        </router-link>
                                    </li>
                                    <li><hr class="dropdown-divider"></li>
                                    <li>
                                        <a class="dropdown-item" href="#" @click.prevent="logout">
                                            <i class="fa-solid fa-sign-out-alt me-2"></i>Đăng xuất
                                        </a>
                                    </li>
                                    <li>
                                        <a class="dropdown-item" href="#" @click.prevent="logoutAll">
                                            <i class="fa-solid fa-power-off me-2"></i>Đăng xuất tất cả
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </header>
</template>
<script>
import axios from 'axios';
const DEFAULT_AVATAR = 'https://cdn.iconscout.com/icon/free/png-256/free-avatar-icon-download-in-svg-png-gif-file-formats--user-boy-avatars-flat-icons-pack-people-456322.png'
export default {
	data() {
		return {
			ho_ten: '',
			avatar: '',
			noi_dung_tim: '',
			defaultAvatar: DEFAULT_AVATAR,
            user : {},
			showSuggestions: false,
			suggestedFoods: [],
			suggestedRestaurants: [],
			searchTimeout: null,
		}
	},
	computed: {
		isLoggedIn() {
			try {
				return !!(typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('khach_hang_login'));
			} catch (e) {
				return false;
			}
		},
		avatarSrc() {
			const a = (this.user.avatar || '').toString().trim();
			if (!a || a === 'null' || a === 'undefined') return this.defaultAvatar;
			return a;
		}
	},
	mounted() {
		try {
			const ls = typeof window !== 'undefined' ? window.localStorage : null;
			const name = ls ? ls.getItem('ho_ten_khach_hang') : '';
			const av = ls ? ls.getItem('avatar') : '';
			this.ho_ten = name && name !== 'null' && name !== 'undefined' ? name : '';
			this.avatar = av && av !== 'null' && av !== 'undefined' ? av : '';
		} catch (e) {
			this.ho_ten = '';
			this.avatar = '';
		}
        this.loadDataClient();
	},
	methods: {
		formatVND(number) {
			return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number);
		},
		timKiem() {
            this.$router.push({
                name: 'name_tim_kiem',
                params: {
                    thong_tin: this.noi_dung_tim,
                }
            });
			this.showSuggestions = false;
			// Xóa danh sách gợi ý sau khi tìm kiếm
			this.suggestedFoods = [];
			this.suggestedRestaurants = [];
        },
		onSearchInput() {
			clearTimeout(this.searchTimeout);
			
			if (!this.noi_dung_tim || this.noi_dung_tim.trim().length < 2) {
				this.suggestedFoods = [];
				this.suggestedRestaurants = [];
				return;
			}
			
			this.searchTimeout = setTimeout(() => {
				this.fetchSuggestions();
			}, 300);
		},
		fetchSuggestions() {
			axios.get('http://127.0.0.1:8000/api/khach-hang/tim-kiem-goi-y', {
				params: {
					keyword: this.noi_dung_tim
				}
			})
			.then(res => {
				if (res.data.status) {
					this.suggestedFoods = (res.data.mon_an || []).slice(0, 5);
					this.suggestedRestaurants = (res.data.quan_an || []).slice(0, 5);
					this.showSuggestions = true;
				}
			})
			.catch(err => {
				console.error('Lỗi tìm kiếm gợi ý:', err);
			});
		},
		selectFood(food) {
			this.$router.push('/khach-hang/quan-an/' + food.id_quan_an);
			this.showSuggestions = false;
			this.noi_dung_tim = '';
			// Xóa danh sách gợi ý
			this.suggestedFoods = [];
			this.suggestedRestaurants = [];
		},
		selectRestaurant(restaurant) {
			this.$router.push('/khach-hang/quan-an/' + restaurant.id);
			this.showSuggestions = false;
			this.noi_dung_tim = '';
			// Xóa danh sách gợi ý
			this.suggestedFoods = [];
			this.suggestedRestaurants = [];
		},
		hideSuggestionsDelayed() {
			setTimeout(() => {
				this.showSuggestions = false;
			}, 200);
		},
        loadDataClient() {
            axios.get('http://127.0.0.1:8000/api/khach-hang/data-login', {
                headers: {
                    Authorization: "Bearer " + (window?.localStorage?.getItem("khach_hang_login") || ''),
                },
            })
            .then(res => {
                if (res.data.status) {
                    this.user = res.data.data;
                } else {
                    this.$toast.error(res.data.message);
                }
            })
            .catch(err => {
                const list = Object.values(err?.response?.data?.errors || {});
                list.forEach((v) => {
                    this.$toast.error(v[0]);
                });
            });
        },
		logout() {
			axios.get('http://127.0.0.1:8000/api/khach-hang/dang-xuat', {
				headers: {
					Authorization: "Bearer " + (window?.localStorage?.getItem("khach_hang_login") || ''),
				},
			})
				.then(res => {
					if (res.data.status) {
						this.$toast.success(res.data.message);
						window?.localStorage?.removeItem('khach_hang_login');
						window?.localStorage?.removeItem('ho_ten_khach_hang');
						window?.localStorage?.removeItem('avatar');
						this.$router.push('/khach-hang/dang-nhap');
					} else {
						this.$toast.error(res.data.message);
					}
				})
				.catch(err => {
					const list = Object.values(err?.response?.data?.errors || {});
					list.forEach((v) => {
						this.$toast.error(v[0]);
					});
				});
		},
		logoutAll() {
			axios.get('http://127.0.0.1:8000/api/khach-hang/dang-xuat-tat-ca', {
				headers: {
					Authorization: "Bearer " + (window?.localStorage?.getItem("khach_hang_login") || ''),
				},
			})
				.then(res => {
					if (res.data.status) {
						this.$toast.success(res.data.message);
						window?.localStorage?.removeItem('khach_hang_login');
						window?.localStorage?.removeItem('ho_ten_khach_hang');
						window?.localStorage?.removeItem('avatar');
						this.$router.push('/khach-hang/dang-nhap');
					} else {
						this.$toast.error(res.data.message);
					}
				})
				.catch(err => {
					const list = Object.values(err?.response?.data?.errors || {});
					list.forEach((v) => {
						this.$toast.error(v[0]);
					});
				});
		},
	}
}
</script>
<style scoped>
/* Header Styles */
.main-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.main-header .navbar {
    padding: 1rem 0;
    background: transparent;
}

.navbar-brand-wrapper {
    display: flex;
    align-items: center;
}

.navbar-brand {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: inherit;
}

.navbar-brand:hover {
    color: inherit;
    text-decoration: none;
}

/* Logo Container */
.logo-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
}

.logo-icon {
    position: relative;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Cloche (Dome cover) */
.cloche {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 24px;
    height: 15px;
    background: #00bcd4;
    border-radius: 50% 50% 0 0;
    border: 2px solid #00bcd4;
}

.cloche::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 16px;
    height: 8px;
    background: #00bcd4;
    border-radius: 50% 50% 0 0;
}

/* Fork */
.fork {
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 12px;
    background: #00bcd4;
    border-radius: 1px;
}

.fork::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: -5px;
    width: 1.5px;
    height: 5px;
    background: #00bcd4;
    border-radius: 1px;
}

.fork::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: -5px;
    width: 1.5px;
    height: 5px;
    background: #00bcd4;
    border-radius: 1px;
}

/* Letter Z */
.letter-z {
    position: absolute;
    right: 2px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 16px;
    font-weight: 900;
    color: #ff6b35;
    font-family: Arial, sans-serif;
    z-index: 2;
}

/* Logo Text */
.logo-text {
    display: flex;
    align-items: center;
    gap: 0;
}

.logo-food {
    font-size: 1rem;
    font-weight: 800;
    color: #00bcd4;
    letter-spacing: 1px;
    font-family: Arial, sans-serif;
}

.logo-zone {
    font-size: 1rem;
    font-weight: 800;
    color: #ff6b35;
    letter-spacing: 1px;
    font-family: Arial, sans-serif;
}

/* Hover Effect */
.navbar-brand:hover .logo-icon {
    transform: scale(1.1);
    transition: transform 0.3s ease;
}

.navbar-brand:hover .logo-food,
.navbar-brand:hover .logo-zone {
    transform: scale(1.05);
    transition: transform 0.3s ease;
}

.navbar-nav .nav-link {
    color: #2d3748 !important;
    font-weight: 500;
    font-size: 1rem;
    padding: 0.5rem 1rem !important;
    border-radius: 10px;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
}

.navbar-nav .nav-link:hover,
.navbar-nav .nav-link.active {
    background: rgba(255, 107, 53, 0.1);
    color: #ff6b35 !important;
    transform: translateY(-2px);
}

.search-wrapper {
    max-width: 400px;
    width: 100%;
    position: relative;
}

.search-input {
    border: 2px solid #e2e8f0;
    border-radius: 25px 0 0 25px;
    padding: 12px 20px;
    font-size: 0.95rem;
    border-right: none;
    background: #f8f9fa;
    transition: all 0.3s ease;
}

.search-input:focus {
    border-color: #ff6b35;
    box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.1);
    background: white;
}

/* Search Suggestions */
.search-suggestions {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    margin-top: 8px;
    max-height: 500px;
    overflow-y: auto;
    z-index: 1050;
    animation: slideDown 0.2s ease;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.suggestion-section {
    border-bottom: 1px solid #e2e8f0;
}

.suggestion-section:last-child {
    border-bottom: none;
}

.suggestion-header {
    padding: 12px 16px;
    font-weight: 600;
    color: #2d3748;
    background: #f7fafc;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.suggestion-item {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    cursor: pointer;
    transition: all 0.2s ease;
    border-bottom: 1px solid #f1f3f5;
}

.suggestion-item:last-child {
    border-bottom: none;
}

.suggestion-item:hover {
    background: #fff5f0;
    padding-left: 20px;
}

.suggestion-image {
    width: 50px;
    height: 50px;
    object-fit: cover;
    border-radius: 8px;
    margin-right: 12px;
    border: 2px solid #e2e8f0;
}

.suggestion-info {
    flex: 1;
}

.suggestion-name {
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 4px;
    font-size: 0.95rem;
}

.suggestion-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 0.85rem;
}

.suggestion-restaurant {
    color: #718096;
}

.suggestion-price {
    color: #ff6b35;
    font-weight: 600;
}

.suggestion-address {
    color: #718096;
}

.no-suggestions {
    padding: 24px 16px;
    text-align: center;
    color: #a0aec0;
    font-size: 0.9rem;
}

.btn-search {
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border: 2px solid #ff6b35;
    border-radius: 0 25px 25px 0;
    color: white;
    padding: 12px 20px;
    border-left: none;
    transition: all 0.3s ease;
}

.btn-search:hover {
    background: linear-gradient(135deg, #f7931e, #ff6b35);
    transform: translateY(-1px);
    box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
}

.auth-buttons .btn {
    border-radius: 25px;
    padding: 10px 20px;
    font-weight: 500;
    transition: all 0.3s ease;
}

.btn-outline-light {
    border: 2px solid #e2e8f0;
    color: #2d3748;
    background: transparent;
}

.btn-outline-light:hover {
    background: #f8f9fa;
    border-color: #ff6b35;
    color: #ff6b35;
    transform: translateY(-2px);
}

.btn-primary-custom {
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border: none;
    color: white;
    box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

.btn-primary-custom:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 107, 53, 0.4);
}

.navbar-toggler {
    border: none;
    padding: 0.25rem 0.5rem;
}

.navbar-toggler:focus {
    box-shadow: none;
}

/* User Profile Styles */
.user-profile {
    display: flex;
    align-items: center;
}

.btn-profile {
    display: flex;
    align-items: center;
    background: transparent;
    border: 2px solid #e2e8f0;
    border-radius: 25px;
    padding: 8px 16px;
    color: #2d3748;
    font-weight: 500;
    transition: all 0.3s ease;
    text-decoration: none;
}

.btn-profile:hover {
    background: #f8f9fa;
    border-color: #ff6b35;
    color: #ff6b35;
    transform: translateY(-2px);
}

.btn-profile:focus {
    box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.1);
}

.user-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    margin-right: 8px;
    border: 2px solid #e2e8f0;
}

.user-name {
    font-weight: 500;
    color: #2d3748;
}

.dropdown-menu {
    border: none;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border-radius: 15px;
    padding: 8px 0;
    margin-top: 8px;
    min-width: 200px;
}

.dropdown-item {
    padding: 12px 20px;
    font-size: 0.9rem;
    color: #2d3748;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
}

.dropdown-item:hover {
    background: rgba(255, 107, 53, 0.1);
    color: #ff6b35;
}

.dropdown-item i {
    width: 16px;
    text-align: center;
}

.dropdown-divider {
    margin: 8px 0;
    border-color: #e2e8f0;
}

/* Mobile Responsive */
@media (max-width: 768px) {
    .main-header {
        position: relative;
    }
    
    .search-wrapper {
        max-width: 100%;
        margin: 1rem 0;
    }
    
    .auth-buttons {
        flex-direction: column;
        gap: 0.5rem;
        width: 100%;
    }
    
    .auth-buttons .btn {
        width: 100%;
    }
    
    .user-profile {
        width: 100%;
        justify-content: center;
    }
    
    .btn-profile {
        width: 100%;
        justify-content: center;
    }
    
    /* Mobile Logo */
    .logo-container {
        gap: 3px;
    }
    
    .logo-icon {
        width: 25px;
        height: 25px;
    }
    
    .cloche {
        width: 20px;
        height: 12px;
    }
    
    .cloche::before {
        width: 15px;
        height: 6px;
    }
    
    .fork {
        width: 1.5px;
        height: 10px;
    }
    
    .fork::before,
    .fork::after {
        width: 1px;
        height: 4px;
    }
    
    .letter-z {
        font-size: 12px;
        right: 1px;
    }
    
    .logo-food,
    .logo-zone {
        font-size: 0.8rem;
    }
}

@media (max-width: 480px) {
    .logo-container {
        gap: 2px;
    }
    
    .logo-icon {
        width: 20px;
        height: 20px;
    }
    
    .cloche {
        width: 16px;
        height: 10px;
    }
    
    .cloche::before {
        width: 12px;
        height: 5px;
    }
    
    .fork {
        width: 1px;
        height: 8px;
    }
    
    .fork::before,
    .fork::after {
        width: 0.8px;
        height: 3px;
    }
    
    .letter-z {
        font-size: 10px;
        right: 1px;
    }
    
    .logo-food,
    .logo-zone {
        font-size: 0.7rem;
    }
}

</style>