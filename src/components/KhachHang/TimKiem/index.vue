<template>
    <!-- Search Header -->
    <div class="search-result-header">
        <div class="w-100 px-4 py-4">
            <div class="card modern-card">
                <div class="card-body">
                    <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
                        <div class="search-info">
                            <h3 class="mb-1">
                                <i class="fa-solid fa-magnifying-glass me-2 text-primary"></i>
                                Kết quả tìm kiếm: <span class="text-gradient">"{{ thong_tin }}"</span>
                            </h3>
                            <p class="text-muted mb-0">
                                Tìm thấy {{ list_mon_an.length }} món ăn và {{ list_quan_an.length }} quán ăn
                            </p>
                        </div>
                        <button class="btn btn-outline-primary" @click="$router.push('/')">
                            <i class="fa-solid fa-arrow-left me-2"></i>Quay lại trang chủ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Food Results Section -->
    <section class="search-results-section py-4 bg-light" v-if="list_mon_an.length > 0">
        <div class="w-100 px-4">
            <div class="card modern-card">
                <div class="card-header border-0 bg-transparent">
                    <div class="d-flex align-items-center">
                        <div class="section-icon me-3">
                            <i class="fa-solid fa-bowl-food"></i>
                        </div>
                        <div>
                            <h3 class="mb-1 text-gradient">Món Ăn</h3>
                            <p class="mb-0 text-muted">{{ list_mon_an.length }} món ăn phù hợp</p>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row g-4">
                        <template v-for="(value, index) in list_mon_an" :key="index">
                            <div class="col-6 col-sm-4 col-md-3 col-lg-2">
                                <div class="food-card">
                                    <div class="food-image">
                                        <router-link :to="'/khach-hang/quan-an/' + value.id_quan_an">
                                            <img :src="value.hinh_anh" class="img-fluid" :alt="value.ten_mon_an" loading="lazy" />
                                        </router-link>
                                        <div class="food-overlay">
                                            <button class="btn-add-to-cart" @click.stop="$router.push('/khach-hang/quan-an/' + value.id_quan_an)">
                                                <i class="fa-solid fa-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <router-link :to="'/khach-hang/quan-an/' + value.id_quan_an" class="food-link">
                                        <div class="food-info">
                                            <h6 class="food-name">{{ value.ten_mon_an }}</h6>
                                            <p class="restaurant-name">{{ value.ten_quan_an }}</p>
                                            <div class="price-section">
                                                <span class="old-price">{{ formatVND(value.gia_ban) }}</span>
                                                <span class="new-price">{{ formatVND(value.gia_khuyen_mai) }}</span>
                                            </div>
                                            <div class="discount-badge">
                                                <i class="fa-solid fa-tag me-1"></i>Sale
                                            </div>
                                        </div>
                                    </router-link>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Restaurant Results Section -->
    <section class="search-results-section py-4" v-if="list_quan_an.length > 0">
        <div class="w-100 px-4">
            <div class="card modern-card">
                <div class="card-header border-0 bg-transparent">
                    <div class="d-flex align-items-center">
                        <div class="section-icon me-3">
                            <i class="fa-solid fa-store"></i>
                        </div>
                        <div>
                            <h3 class="mb-1 text-gradient">Quán Ăn</h3>
                            <p class="mb-0 text-muted">{{ list_quan_an.length }} quán ăn phù hợp</p>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row g-4">
                        <template v-for="(value, index) in list_quan_an" :key="index">
                            <div class="col-xl-4 col-lg-6 col-md-6">
                                <div class="restaurant-card">
                                    <router-link :to="'/khach-hang/quan-an/' + value.id" class="restaurant-link">
                                        <div class="restaurant-image">
                                            <img :src="value.hinh_anh" class="img-fluid" alt="Restaurant" loading="lazy">
                                            <div class="restaurant-overlay">
                                                <div class="rating-badge">
                                                    <i class="fa-solid fa-star"></i>
                                                    <span>4.8</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="restaurant-info">
                                            <h5 class="restaurant-name">{{ value.ten_quan_an }}</h5>
                                            <p class="restaurant-address">
                                                <i class="fa-solid fa-location-dot me-2"></i>{{ value.dia_chi }}
                                            </p>
                                            <div class="restaurant-details">
                                                <div class="detail-item">
                                                    <i class="fa-solid fa-clock me-1"></i>
                                                    <span>30-45 phút</span>
                                                </div>
                                                <div class="detail-item">
                                                    <i class="fa-solid fa-motorcycle me-1"></i>
                                                    <span>Miễn phí ship</span>
                                                </div>
                                            </div>
                                            <div class="restaurant-meta">
                                                <span class="min-order">Tối thiểu {{ value.toi_thieu }}</span>
                                                <span class="discount-text">{{ value.giam_gia }}</span>
                                            </div>
                                        </div>
                                    </router-link>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- No Results -->
    <section class="no-results-section py-5" v-if="list_mon_an.length === 0 && list_quan_an.length === 0">
        <div class="w-100 px-4">
            <div class="card modern-card">
                <div class="card-body text-center py-5">
                    <i class="fa-solid fa-search" style="font-size: 4rem; color: #cbd5e0;"></i>
                    <h4 class="mt-4 text-muted">Không tìm thấy kết quả nào</h4>
                    <p class="text-muted">Vui lòng thử lại với từ khóa khác</p>
                    <button class="btn btn-primary mt-3" @click="$router.push('/')">
                        <i class="fa-solid fa-home me-2"></i>Về trang chủ
                    </button>
                </div>
            </div>
        </div>
    </section>

</template>
<script>
import axios from 'axios';

export default {
    props: ['thong_tin'],
    beforeRouteUpdate(to, from, next) {
        this.thong_tin = to.params.thong_tin;
        this.loadDataMonAn();
        next();
    },
    data() {
        return {
            thong_tin: this.$route.params.thong_tin,
            list_mon_an: [],
            list_quan_an: [],
        }
    },
    mounted() {
        this.loadDataMonAn();
    },
    methods: {
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number);
        },
        loadDataMonAn() {
            var payload = {
                'noi_dung_tim': this.thong_tin
            };
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/mon-an/tim-kiem", payload)
                .then((res) => {
                    this.list_mon_an = res.data.mon_an;
                    this.list_quan_an = res.data.quan_an;
                });
        },
    },
}
</script>
<style scoped>
@import '../TrangChu/homepage.css';

.text-gradient {
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.search-result-header {
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.modern-card {
    border: none;
    border-radius: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: all 0.3s ease;
}

.section-icon {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.5rem;
}
</style>