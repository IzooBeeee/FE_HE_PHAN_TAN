<template>
    <div class="food-menu-container">
        <!-- Header Section -->
        <div class="menu-header" style="border-radius: 50px;">
            <div class="container-fluid" >
                <div class="header-content" >
                    <div class="header-left">
                        <div class="section-icon">
                            <i class="fa-solid fa-utensils"></i>
                        </div>
                        <div class="header-text">
                            <h1 class="page-title text-white">Danh Sách Các Món Ăn</h1>
                            <p class="page-subtitle">Khám phá hàng ngàn món ăn ngon từ các nhà hàng uy tín</p>
                        </div>
                    </div>
                    <div class="header-right">
                        <div class="sort-controls">
                            <span class="sort-label">Sắp xếp theo giá:</span>
                            <div class="btn-group shadow-sm">
                                <button v-on:click="sapXepTangDan()" class="btn btn-sort active">
                                    <i class="fas fa-sort-amount-up me-1"></i>
                                    Tăng dần
                                </button>
                                <button v-on:click="sapXepGiamDan()" class="btn btn-sort">
                                    <i class="fas fa-sort-amount-down me-1"></i>
                                    Giảm dần
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Food Grid Section -->
        <div class="food-grid-section">
            <div class="container-fluid">
                <div class="row g-4">
                    <template v-for="(value, index) in list_mon_an" :key="index">
                        <div class="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
                            <div class="food-card">
                                <router-link :to="'/khach-hang/quan-an/' + value.id_quan_an" class="food-link">
                                    <div class="food-image-wrapper">
                                        <img v-bind:src="value.hinh_anh" class="food-image" :alt="value.ten_mon_an">
                                        <div class="sale-badge" v-if="value.gia_khuyen_mai < value.gia_ban">
                                            <span>Sale</span>
                                        </div>
                                        <div class="hover-overlay">
                                            <i class="fa-solid fa-eye"></i>
                                        </div>
                                    </div>
                                    <div class="food-info">
                                        <h3 class="food-name">{{ value.ten_mon_an }}</h3>
                                        <p class="restaurant-name">
                                            <i class="fa-solid fa-store me-1"></i>
                                            {{ value.ten_quan_an }}
                                        </p>
                                        <div class="price-section">
                                            <div class="price-wrapper">
                                                <span class="original-price" v-if="value.gia_khuyen_mai < value.gia_ban">
                                                    {{ formatVND(value.gia_ban) }}
                                                </span>
                                                <span class="current-price">
                                                    {{ formatVND(value.gia_khuyen_mai) }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </router-link>
                            </div>
                        </div>
                    </template>
                </div>
                
                <!-- No Data Message -->
                <div v-if="!list_mon_an || list_mon_an.length === 0" class="no-data-section">
                    <div class="no-data-content">
                        <i class="fa-solid fa-bowl-food"></i>
                        <h3>Không có món ăn nào</h3>
                        <p>Hiện tại chưa có món ăn nào được tìm thấy</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import './monan.css';   
import axios from 'axios'
export default {
    data() {
        return {
            list_mon_an: []
        }
    },
    mounted() {
        this.loadMonAn()
    },
    methods: {
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number,)
        },
        loadMonAn() {
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/data-mon-an', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    this.list_mon_an = res.data.data;
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        sapXepTangDan() {
            this.list_mon_an = this.list_mon_an.slice().sort((a, b) => {
                const giaA = (a.gia_khuyen_mai && a.gia_khuyen_mai > 0) ? a.gia_khuyen_mai : a.gia_ban;
                const giaB = (b.gia_khuyen_mai && b.gia_khuyen_mai > 0) ? b.gia_khuyen_mai : b.gia_ban;
                return giaA - giaB;
            });
        },
        sapXepGiamDan() {
            this.list_mon_an = this.list_mon_an.slice().sort((a, b) => {
                const giaA = (a.gia_khuyen_mai && a.gia_khuyen_mai > 0) ? a.gia_khuyen_mai : a.gia_ban;
                const giaB = (b.gia_khuyen_mai && b.gia_khuyen_mai > 0) ? b.gia_khuyen_mai : b.gia_ban;
                return giaB - giaA;
            });
        }
    }
}
</script>

<style scoped>

</style>