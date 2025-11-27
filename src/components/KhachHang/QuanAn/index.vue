<template>
    <div class="restaurant-list-container" style="border-radius: 80px;">
        <!-- Header Section -->
        <div class="menu-header" style="border-radius: 50px;">
            <div class="container-fluid">
                <div class="header-content">
                    <div class="header-left">
                        <div class="section-icon">
                            <i class="fa-solid fa-store"></i>
                        </div>
                        <div class="header-text">
                            <h1 class="page-title text-white">Danh Sách Quán Ăn</h1>
                            <p class="page-subtitle">Khám phá các quán ăn uy tín và chất lượng gần bạn</p>
                        </div>
                    </div>
                    <div class="header-right">
                        <div class="search-controls">
                            <div class="search-wrapper">
                                <input type="text" class="form-control search-input" placeholder="Tìm kiếm quán ăn...">
                                <i class="fa-solid fa-search search-icon"></i>
                            </div>
                            <div class="result-count">
                                <span class="count-label">{{ list_quan_an.length }} kết quả</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Restaurant Grid Section -->
        <div class="restaurant-grid-section">
            <div class="container-fluid">
                <div class="row g-4">
                    <template v-for="(v, k) in list_quan_an" :key="k">
                        <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12">
                            <div class="restaurant-card">
                                <router-link :to="'/khach-hang/quan-an/' + v.id" class="restaurant-link">
                                    <div class="restaurant-image-wrapper">
                                        <img v-bind:src="getImageSrc(v.hinh_anh)" 
                                             class="restaurant-image" 
                                             alt="Hình ảnh quán ăn"
                                             @error="$event.target.src='https://via.placeholder.com/300x200?text=No+Image'">
                                        <div class="discount-badge" v-if="v.giam_gia && v.giam_gia !== '0%'">
                                            <i class="fa-solid fa-tag"></i>
                                            {{ v.giam_gia }}
                                        </div>
                                    </div>
                                    <div class="restaurant-info">
                                        <h3 class="restaurant-name">{{ v.ten_quan_an || 'Chưa có tên' }}</h3>
                                        <p class="restaurant-address">
                                            <i class="fa-solid fa-location-dot me-1"></i>
                                            {{ v.dia_chi || 'Chưa có địa chỉ' }}
                                        </p>
                                        <div class="price-section">
                                            <div class="price-range">
                                                <div class="price-item">
                                                    <span class="price-label">Từ:</span>
                                                    <span class="min-price">{{ formatVND(v.gia_min) || '0₫' }}</span>
                                                </div>
                                                <div class="price-item">
                                                    <span class="price-label">Đến:</span>
                                                    <span class="max-price">{{ formatVND(v.gia_max) || '0₫' }}</span>
                                                </div>
                                            </div>
                                            <div class="rating-section">
                                                <div class="stars">
                                                    <i class="fa-solid fa-star"></i>
                                                    <i class="fa-solid fa-star"></i>
                                                    <i class="fa-solid fa-star"></i>
                                                    <i class="fa-solid fa-star"></i>
                                                    <i class="fa-solid fa-star"></i>
                                                </div>
                                                <span class="rating-text">4.8</span>
                                            </div>
                                        </div>
                                    </div>
                                </router-link>
                            </div>
                        </div>
                    </template>
                </div>
                
                <!-- No Data Message -->
                <div v-if="!list_quan_an || list_quan_an.length === 0" class="no-data-section">
                    <div class="no-data-content">
                        <i class="fa-solid fa-store"></i>
                        <h3>Không có quán ăn nào</h3>
                        <p>Hiện tại chưa có quán ăn nào được tìm thấy</p>
                        <button class="btn btn-primary reload-btn" @click="loadData()">
                            <i class="fa-solid fa-refresh me-2"></i>Tải lại
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import axios from 'axios';
import './quanan.css';   

export default {
    data() {
        return {
            list_quan_an: [],
        }
    },
    mounted() {
        this.loadData();
    },
    methods: {
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number,)
        },
        loadData() {
            const token = localStorage.getItem("khach_hang_login");
            
            if (!token) {
                this.$toast.error("Vui lòng đăng nhập để xem danh sách quán ăn");
                this.$router.push('/khach-hang/dang-nhap');
                return;
            }
            
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/quan-an/data', {
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                })
                .then((res) => {
                    // Xử lý response từ API
                    if (res.data && res.data.quan_an_yeu_thich) {
                        this.list_quan_an = res.data.quan_an_yeu_thich;
                    } else if (res.data && res.data.data) {
                        this.list_quan_an = res.data.data;
                    } else if (res.data && Array.isArray(res.data)) {
                        this.list_quan_an = res.data;
                    } else {
                        this.list_quan_an = [];
                    }
                })
                .catch((error) => {
                    if (error.response) {
                        if (error.response.status === 403) {
                            localStorage.removeItem("khach_hang_login");
                            this.$router.push('/khach-hang/dang-nhap');
                        } else if (error.response.status === 401) {
                            localStorage.removeItem("khach_hang_login");
                            this.$router.push('/khach-hang/dang-nhap');
                        } else if (error.response.data && error.response.data.errors) {
                            const list = Object.values(error.response.data.errors);
                            list.forEach((v, i) => {
                                this.$toast.error(v[0]);
                            });
                        } else {
                            this.$toast.error("Có lỗi xảy ra khi tải dữ liệu");
                        }
                    } else {
                        this.$toast.error("Không thể kết nối đến server");
                    }
                })
        },
        
        // Xử lý hình ảnh
        getImageSrc(imageUrl) {
            if (!imageUrl) {
                return 'https://via.placeholder.com/300x200?text=No+Image';
            }
            
            // Nếu là URL Facebook, dùng placeholder thay thế để tránh lỗi 403
            if (imageUrl.includes('facebook.com') || imageUrl.includes('fbcdn.net')) {
                return 'https://via.placeholder.com/300x200?text=Restaurant+Image';
            }
            
            return imageUrl;
        },
    },
}
</script>
