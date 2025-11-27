<template>
    <div class="row">
        <div class="col-lg-12 col-md-12">
            <div class="card">
                <div class="card-header border-0 pb-0">
                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                        <h5 class="mt-2 mb-0">Đơn hàng của bạn</h5>
                        <div class="d-flex flex-wrap gap-2">
                            <ul class="nav nav-pills small">
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '' }" v-on:click="activeTab = ''">Tất cả</button>
                                </li>
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '0' }" v-on:click="activeTab = '0'">Chờ</button>
                                </li>
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '1' }" v-on:click="activeTab = '1'">Đã nhận</button>
                                </li>
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '2' }" v-on:click="activeTab = '2'">Đang giao</button>
                                </li>
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '3' }" v-on:click="activeTab = '3'">Hoàn tất</button>
                                </li>
                                <li class="nav-item">
                                    <button class="nav-link" :class="{ active: activeTab === '4' }" v-on:click="activeTab = '4'">Đã hủy</button>
                                </li>
                            </ul>
                            <div class="input-group">
                                <span class="input-group-text bg-light"><i class="bx bx-search"></i></span>
                                <input v-model.trim="searchQuery" type="text" class="form-control" placeholder="Tìm mã đơn, quán, shipper...">
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card-body pt-3">
                    <div v-if="isLoading" class="py-5 text-center text-muted">
                        <div class="spinner-border text-primary mb-2" role="status"></div>
                        <div>Đang tải đơn hàng...</div>
                    </div>
                    <div v-else>
                        <div v-if="filteredOrders.length === 0" class="py-5 text-center text-muted border rounded-3">
                            <i class="bx bx-package"></i>
                            Không có đơn hàng nào phù hợp.
                        </div>
                        <div v-else class="row g-3">
                            <div class="col-12 col-md-6 col-lg-4" v-for="(value, index) in filteredOrders" :key="index">
                                <div class="border rounded-3 h-100 p-3 d-flex flex-column">
                                    <div class="d-flex justify-content-between align-items-start mb-3">
                                        <div>
                                            <div class="small text-muted">MÃ ĐƠN</div>
                                            <div class="fw-bold">#{{ value.ma_don_hang }}</div>
                                        </div>
                                        <span v-if="value.tinh_trang == 0" class="badge rounded-pill bg-warning">Đang chờ</span>
                                        <span v-else-if="value.tinh_trang == 1" class="badge rounded-pill bg-primary">Đã nhận</span>
                                        <span v-else-if="value.tinh_trang == 2" class="badge rounded-pill bg-info">Đang giao</span>
                                        <span v-else-if="value.tinh_trang == 3" class="badge rounded-pill bg-success">Hoàn tất</span>
                                        <span v-else class="badge rounded-pill bg-danger">Đã hủy</span>
                                    </div>
                                    
                                    <!-- Hình ảnh món ăn và thông tin quán -->
                                    <div class="d-flex gap-3 mb-3">
                                        <img v-if="value.hinh_anh_mon_an" 
                                             :src="value.hinh_anh_quan" 
                                             class="rounded" 
                                             style="width: 70px; height: 70px; object-fit: cover;" 
                                             :alt="value.ten_quan_an">
                                        <div v-else 
                                             class="rounded d-flex align-items-center justify-content-center bg-secondary bg-opacity-25" 
                                             style="width: 70px; height: 70px; min-width: 70px;">
                                            <i class="bx bx-dish fs-3 text-muted"></i>
                                        </div>
                                        <div class="flex-grow-1">
                                            <div class="fw-medium mb-1">{{ value.ten_quan_an }}</div>
                                            <div class="small text-muted mb-1">
                                                <i class="bx bx-package me-1"></i>{{ value.so_mon }} món
                                            </div>
                                            <div class="small text-muted">{{ formatDateTime(value.created_at) }}</div>
                                        </div>
                                    </div>
                                    
                                    <div class="mt-auto">
                                        <div class="d-flex justify-content-between small mb-1">
                                            <span>Tiền hàng</span>
                                            <span class="fw-medium">{{ formatVND(value.tien_hang) }}</span>
                                        </div>
                                        <div class="d-flex justify-content-between small mb-1">
                                            <span>Phí ship</span>
                                            <span class="fw-medium">{{ formatVND(value.phi_ship) }}</span>
                                        </div>
                                        <div class="d-flex justify-content-between border-top pt-2">
                                            <span class="fw-medium">Tổng tiền</span>
                                            <span class="fw-bold text-danger">{{ formatVND(value.tong_tien) }}</span>
                                        </div>
                                    </div>
                                    <div class="mt-3 d-flex flex-wrap gap-2">
                                        <button v-on:click="xemChiTiet(value)" class="btn btn-outline-primary btn-sm" type="button" data-bs-toggle="modal" data-bs-target="#orderDetailsModal">
                                            <i class="bx bx-detail me-1"></i> Chi tiết
                                                </button>
                                        <button v-if="value.is_thanh_toan == 0" v-on:click="xemChiTiet(value)" type="button" class="btn btn-danger btn-sm" data-bs-toggle="modal" data-bs-target="#thanhToanModal">
                                            <i class="fa-solid fa-money-bill-transfer me-1"></i> Thanh toán
                                                </button>
                                        <button v-else type="button" class="btn btn-success btn-sm">
                                            <i class="fa-solid fa-money-bill-transfer me-1"></i> Đã thanh toán
                                                </button>
                                            </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal Chi Tiết Đơn Hàng -->
    <div class="modal fade" id="orderDetailsModal" tabindex="-1" aria-labelledby="orderDetailsModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content border-0 shadow-lg">
                <!-- Header -->
                <div class="modal-header border-0" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
                    <div>
                        <h5 class="modal-title fw-bold mb-1 text-white" id="orderDetailsModalLabel">
                            <i class="bx bx-receipt me-2"></i>Chi tiết đơn hàng
                    </h5>
                        <div class="small opacity-75">Mã đơn: <span class="fw-bold">#{{ chi_tiet.ma_don_hang }}</span></div>
                    </div>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                
                <!-- Body -->
                <div class="modal-body p-0" style="background: #f8f9fa;">
                    <!-- Trạng thái đơn hàng -->
                    <div class="p-4 bg-white border-bottom">
                        <div class="d-flex align-items-center justify-content-between mb-3">
                            <h6 class="mb-0 fw-bold text-dark">
                                <i class="bx bx-time-five me-2 text-primary"></i>Trạng thái đơn hàng
                            </h6>
                            <span v-if="chi_tiet.tinh_trang == 0" class="badge rounded-pill px-3 py-2" style="background: #ffc107; color: #000;">
                                <i class="bx bx-hourglass me-1"></i>Đang chờ
                            </span>
                            <span v-else-if="chi_tiet.tinh_trang == 1" class="badge rounded-pill px-3 py-2" style="background: #0d6efd;">
                                <i class="bx bx-check me-1"></i>Đã nhận
                            </span>
                            <span v-else-if="chi_tiet.tinh_trang == 2" class="badge rounded-pill px-3 py-2" style="background: #0dcaf0;">
                                <i class="bx bx-cycling me-1"></i>Đang giao
                            </span>
                            <span v-else-if="chi_tiet.tinh_trang == 3" class="badge rounded-pill px-3 py-2" style="background: #198754;">
                                <i class="bx bx-check-circle me-1"></i>Hoàn tất
                            </span>
                            <span v-else class="badge rounded-pill px-3 py-2" style="background: #dc3545;">
                                <i class="bx bx-x-circle me-1"></i>Đã hủy
                            </span>
                        </div>
                        <div class="small text-muted">
                            <i class="bx bx-calendar me-1"></i>{{ formatDateTime(chi_tiet.created_at) }}
                        </div>
                    </div>

                    <div class="row g-0">
                        <!-- Cột trái: Thông tin -->
                        <div class="col-md-6 p-4 bg-white border-end">
                            <!-- Thông tin quán ăn -->
                            <div class="mb-4">
                                <div class="d-flex align-items-start gap-3">
                                    <img :src="chi_tiet.hinh_anh_quan" 
                                         class="rounded-circle" 
                                         style="width: 50px; height: 50px; object-fit: cover;" 
                                         alt="Hình ảnh quán ăn">
                                    <div class="flex-grow-1">
                                        <div class="small text-uppercase text-muted mb-1" style="letter-spacing: 0.5px; font-size: 0.7rem;">Quán ăn</div>
                                        <div class="fw-bold text-dark mb-2">{{ chi_tiet.ten_quan_an }}</div>
                                        <div v-if="chi_tiet.sdt_quan" class="d-flex align-items-center mb-1">
                                            <i class="bx bx-phone text-success me-2"></i>
                                            <span class="small">{{ chi_tiet.sdt_quan }}</span>
                                        </div>
                                        <div v-if="chi_tiet.dia_chi_quan" class="d-flex align-items-start">
                                            <i class="bx bx-map text-danger me-2 mt-1"></i>
                                            <span class="small">{{ chi_tiet.dia_chi_quan }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Thông tin người nhận -->
                            <div class="mb-4">
                                <div class="d-flex align-items-start gap-3">
                                    <img :src="chi_tiet.avatar" 
                                         class="rounded-circle" 
                                         style="width: 50px; height: 50px; object-fit: cover;" 
                                         alt="Hình ảnh người nhận">
                                    <div class="flex-grow-1">
                                        <div class="small text-uppercase text-muted mb-1" style="letter-spacing: 0.5px; font-size: 0.7rem;">Người nhận</div>
                                        <div class="fw-bold text-dark mb-2">{{ chi_tiet.ten_nguoi_nhan }}</div>
                                        <div class="d-flex align-items-center mb-1">
                                            <i class="bx bx-phone text-success me-2"></i>
                                            <span class="small">{{ chi_tiet.sdt_nguoi_nhan }}</span>
                                        </div>
                                        <div class="d-flex align-items-start">
                                            <i class="bx bx-map text-danger me-2 mt-1"></i>
                                            <span class="small">{{ chi_tiet.dia_chi }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Thông tin shipper -->
                            <div v-if="chi_tiet.ho_va_ten_shipper">
                                <div class="d-flex align-items-start gap-3">
                                    <img :src="chi_tiet.hinh_anh_shipper" 
                                         class="rounded-circle" 
                                         style="width: 50px; height: 50px; object-fit: cover;" 
                                         alt="Shipper Avatar">
                                    <div class="flex-grow-1">
                                        <div class="small text-uppercase text-muted mb-1" style="letter-spacing: 0.5px; font-size: 0.7rem;">Shipper</div>
                                        <div class="fw-bold text-dark mb-2">{{ chi_tiet.ho_va_ten_shipper }}</div>
                                        <div v-if="chi_tiet.sdt_shipper" class="d-flex align-items-center">
                                            <i class="bx bx-phone text-success me-2"></i>
                                            <span class="small">{{ chi_tiet.sdt_shipper }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-else class="text-center py-3">
                                <div class="text-muted small">
                                    <i class="bx bx-info-circle me-1"></i>Chưa có shipper nhận đơn
                                </div>
                            </div>
                        </div>

                        <!-- Cột phải: Món ăn & Tổng tiền -->
                        <div class="col-md-6 p-4 bg-white">
                            <!-- Danh sách món ăn -->
                            <h6 class="fw-bold mb-3 text-dark">
                                <i class="bx bx-food-menu me-2 text-warning"></i>Món đã đặt ({{ list_chi_tiet.length }})
                            </h6>
                            <div v-if="list_chi_tiet.length === 0" class="text-center py-4 text-muted">
                                <i class="bx bx-dish fs-1"></i>
                                <div class="mt-2">Không có món ăn</div>
                            </div>
                            <div v-else class="order-items mb-4" style="max-height: 300px; overflow-y: auto;">
                                <div v-for="(value, index) in list_chi_tiet" :key="index" 
                                     class="order-item mb-3 p-3 rounded-3" 
                                     style="background: #f8f9fa; border-left: 4px solid #667eea;">
                                    <div class="d-flex gap-3 mb-2">
                                        <img v-if="value.hinh_anh" 
                                             :src="value.hinh_anh" 
                                             class="rounded" 
                                             style="width: 60px; height: 60px; object-fit: cover;" 
                                             :alt="value.ten_mon_an">
                                        <div v-else 
                                             class="rounded d-flex align-items-center justify-content-center bg-secondary bg-opacity-25" 
                                             style="width: 60px; height: 60px; min-width: 60px;">
                                            <i class="bx bx-dish fs-4 text-muted"></i>
                                        </div>
                                        <div class="flex-grow-1">
                                            <div class="fw-bold text-dark mb-1">{{ value.ten_mon_an }}</div>
                                            <div class="small text-muted">
                                                <span class="badge bg-light text-dark">{{ formatVND(value.don_gia) }}</span>
                                                <span class="mx-2">×</span>
                                                <span class="badge bg-primary">{{ value.so_luong }}</span>
                                            </div>
                                            <div v-if="value.ghi_chu" class="small mt-2 p-2 rounded" style="background: #fff3cd;">
                                                <i class="bx bx-note me-1 text-warning"></i>
                                                <span class="text-dark">{{ value.ghi_chu }}</span>
                                            </div>
                                        </div>
                                        <div class="fw-bold text-primary align-self-start">{{ formatVND(value.thanh_tien) }}</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Tổng tiền -->
                            <div class="border-top pt-3">
                                <div class="d-flex justify-content-between mb-2">
                                    <span class="text-muted">Tiền hàng</span>
                                    <span class="fw-medium text-dark">{{ formatVND(chi_tiet.tien_hang) }}</span>
                                </div>
                                <div class="d-flex justify-content-between mb-2">
                                    <span class="text-muted">Phí vận chuyển</span>
                                    <span class="fw-medium text-dark">{{ formatVND(chi_tiet.phi_ship) }}</span>
                                </div>
                                <div v-if="chi_tiet.ma_voucher" class="d-flex justify-content-between mb-3 pb-3 border-bottom">
                                    <span class="text-success">
                                        <i class="bx bx-purchase-tag me-1"></i>Voucher ({{ chi_tiet.ma_voucher }})
                                    </span>
                                    <span class="fw-medium text-success">-{{ chi_tiet.phan_tram_giam }}%</span>
                                </div>
                                <div v-else class="mb-3 pb-3 border-bottom"></div>
                                <div class="d-flex justify-content-between align-items-center mb-3 p-3 rounded-3" 
                                     style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                                    <span class="fw-bold text-white">Tổng cộng</span>
                                    <span class="fw-bold text-white fs-5">{{ formatVND(chi_tiet.tong_tien) }}</span>
                                </div>
                                <div v-if="chi_tiet.is_thanh_toan == 1" 
                                     class="alert mb-0 d-flex align-items-center rounded-3" 
                                     style="background: #d1e7dd; border: 1px solid #a3cfbb; color: #0a3622;">
                                    <i class="bx bx-check-circle fs-5 me-2"></i>
                                    <span class="fw-medium">Đã thanh toán</span>
                                </div>
                                <div v-else 
                                     class="alert mb-0 d-flex align-items-center rounded-3" 
                                     style="background: #fff3cd; border: 1px solid #ffc107; color: #664d03;">
                                    <i class="bx bx-info-circle fs-5 me-2"></i>
                                    <span class="fw-medium">Chưa thanh toán</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade" id="thanhToanModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header border-0 pb-0">
                    <div class="d-flex align-items-center gap-2">
                        <span class="badge bg-success rounded-pill">QR</span>
                        <h5 class="modal-title mb-0" id="exampleModalLabel">Thanh toán đơn #{{ chi_tiet.ma_don_hang }}</h5>
                    </div>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4 pt-3">
                    <div class="alert alert-info mb-4" role="alert">
                        <i class="fas fa-info-circle me-2"></i>
                        Quý khách vui lòng quét mã QR để thanh toán. Đơn hàng sẽ được xác nhận sau khi thanh toán thành công!
                    </div>
                    
                    <div class="row g-4">
                        <div class="col-lg-5">
                            <div class="text-center p-3 border rounded-3 bg-light h-100 d-flex flex-column justify-content-center">
                                <img src="https://img.vietqr.io/image/MB-0394425076-qr_only.png" alt="QR Code"
                                    class="img-fluid mb-3" style="max-width: 200px; margin: 0 auto;" />
                                <h5 class="text-primary mb-2">Mã Đơn Hàng: {{ chi_tiet.ma_don_hang }}</h5>
                                <h4 class="text-danger fw-bold">{{ formatVND(chi_tiet.tong_tien) }}</h4>
                            </div>
                        </div>
                        
                        <div class="col-lg-7">
                            <div class="card border-0 bg-light h-100">
                                <div class="card-body">
                                    <div class="mb-4">
                                        <h6 class="text-primary mb-3">
                                            <i class="fas fa-user-circle me-2"></i>Thông Tin Người Nhận
                                        </h6>
                                        <div class="ps-4">
                                            <div class="row mb-2">
                                                <div class="col-4 text-secondary">Họ và tên:</div>
                                                <div class="col-8 fw-medium">{{ chi_tiet.ten_nguoi_nhan }}</div>
                                            </div>
                                            <div class="row mb-2">
                                                <div class="col-4 text-secondary">Điện thoại:</div>
                                                <div class="col-8 fw-medium">{{ chi_tiet.sdt_nguoi_nhan }}</div>
                                            </div>
                                            <div class="row">
                                                <div class="col-4 text-secondary">Địa chỉ:</div>
                                                <div class="col-8 fw-medium">{{ chi_tiet.dia_chi }}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h6 class="text-primary mb-3">
                                            <i class="fas fa-money-bill-wave me-2"></i>Chi Tiết Thanh Toán
                                        </h6>
                                        <div class="ps-4">
                                            <div class="d-flex justify-content-between mb-2">
                                                <span class="text-secondary">Tiền hàng:</span>
                                                <span class="fw-medium">{{ formatVND(chi_tiet.tien_hang) }}</span>
                                            </div>
                                            <div class="d-flex justify-content-between mb-2">
                                                <span class="text-secondary">Phí ship:</span>
                                                <span class="fw-medium">{{ formatVND(chi_tiet.phi_ship) }}</span>
                                            </div>
                                            <hr class="my-2">
                                            <div class="d-flex justify-content-between">
                                                <span class="fw-medium">Tổng thanh toán:</span>
                                                <span class="h5 mb-0 text-danger fw-bold">{{ formatVND(chi_tiet.tong_tien) }}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Đóng</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    data() {
        return {
            list_don_hang   : [],
            chi_tiet        : {},
            list_chi_tiet   : [],
            searchQuery     : "",
            activeTab       : "",
            isLoading       : true,
            id_khach_hang   : null,
        }
    },
    mounted() {
        this.loadData();
        this.setupRealtime();
    },
    beforeUnmount() {
        // Unsubscribe khi component bị destroy
        if (this.id_khach_hang) {
            this.$echo.leave(`khach-hang.${this.id_khach_hang}`);
        }
    },
    computed: {
        filteredOrders() {
            const query = (this.searchQuery || "").toLowerCase();
            const tab = this.activeTab;
            return (this.list_don_hang || []).filter((order) => {
                const matchesQuery = !query
                    || String(order.ma_don_hang || "").toLowerCase().includes(query)
                    || String(order.ten_quan_an || "").toLowerCase().includes(query)
                    || String(order.ho_va_ten_shipper || "").toLowerCase().includes(query)
                    || String(order.ten_nguoi_nhan || "").toLowerCase().includes(query)
                    || String(order.so_dien_thoai || "").toLowerCase().includes(query)
                    || String(order.dia_chi || "").toLowerCase().includes(query);
                const matchesTab = tab === "" || Number(order.tinh_trang) === Number(tab);
                return matchesQuery && matchesTab;
            });
        }
    },
    methods: {
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number,)
        },
        formatDateTime(input) {
            try {
                const date = new Date(input);
                if (Number.isNaN(date.getTime())) return '';
                const two = (n) => String(n).padStart(2, '0');
                const d = two(date.getDate());
                const m = two(date.getMonth() + 1);
                const y = date.getFullYear();
                const hh = two(date.getHours());
                const mm = two(date.getMinutes());
                return `${d}/${m}/${y} ${hh}:${mm}`;
            } catch (e) {
                return '';
            }
        },
        loadData() {
            this.isLoading = true;
            axios
                .get("http://127.0.0.1:8000/api/khach-hang/don-hang/data", {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    this.list_don_hang = res.data.data;
                    // Lấy id_khach_hang từ response nếu có
                    if (res.data.id_khach_hang) {
                        this.id_khach_hang = res.data.id_khach_hang;
                        this.setupRealtime();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
                .finally(() => {
                    this.isLoading = false;
                })
        },
        setupRealtime() {
            // Lấy id_khach_hang từ API nếu chưa có
            if (!this.id_khach_hang) {
                axios
                    .get("http://127.0.0.1:8000/api/khach-hang/data-login", {
                        headers: {
                            Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                        },
                    })
                    .then((res) => {
                        if (res.data.status && res.data.data && res.data.data.id) {
                            this.id_khach_hang = res.data.data.id;
                            this.subscribeToChannel();
                        }
                    })
                    .catch(() => {
                        console.error('Không thể lấy id_khach_hang');
                    });
            } else {
                this.subscribeToChannel();
            }
        },
        subscribeToChannel() {
            if (!this.id_khach_hang) return;
            
            console.log(`✅ [KHACH-HANG] Subscribing to khach-hang.${this.id_khach_hang}...`);
            
            // Subscribe vào channel của khách hàng để nhận cập nhật đơn hàng
            this.$echo.private(`khach-hang.${this.id_khach_hang}`)
                .subscribed(() => {
                    console.log(`✅ [KHACH-HANG] Subscribed to khach-hang.${this.id_khach_hang}`);
                })
                // Shipper đã nhận đơn
                .listen('.don-hang.da-nhan', (data) => {
                    console.log('✅ [KHACH-HANG] Shipper đã nhận đơn:', data);
                    
                    const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
                    this.$toast.info(`🚚 Shipper đã nhận đơn hàng #${maDonHang} của bạn!`);
                    
                    // Cập nhật trạng thái đơn hàng
                    const orderId = data.don_hang?.id || data.id;
                    if (orderId) {
                        const index = this.list_don_hang.findIndex(dh => dh.id === orderId);
                        if (index !== -1) {
                            this.list_don_hang[index].tinh_trang = 1;
                            // Cập nhật thông tin shipper nếu có
                            if (data.don_hang?.ho_va_ten_shipper || data.ho_va_ten_shipper) {
                                this.list_don_hang[index].ho_va_ten_shipper = data.don_hang?.ho_va_ten_shipper || data.ho_va_ten_shipper;
                            }
                            if (data.don_hang?.id_shipper || data.id_shipper) {
                                this.list_don_hang[index].id_shipper = data.don_hang?.id_shipper || data.id_shipper;
                            }
                        }
                        
                        // Reload lại danh sách sau 500ms để đảm bảo có đầy đủ thông tin
                        setTimeout(() => {
                            this.loadData();
                        }, 500);
                    } else {
                        this.loadData();
                    }
                })
                // Quán đã làm xong
                .listen('.don-hang.da-xong', (data) => {
                    console.log('✅ [KHACH-HANG] Quán đã làm xong:', data);
                    
                    const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
                    this.$toast.success(`✅ Quán đã làm xong đơn hàng #${maDonHang} của bạn!`);
                    
                    // Cập nhật trạng thái đơn hàng
                    const orderId = data.don_hang?.id || data.id;
                    if (orderId) {
                        const index = this.list_don_hang.findIndex(dh => dh.id === orderId);
                        if (index !== -1) {
                            this.list_don_hang[index].tinh_trang = 2;
                        }
                        
                        // Reload lại danh sách sau 500ms
                        setTimeout(() => {
                            this.loadData();
                        }, 500);
                    } else {
                        this.loadData();
                    }
                })
                // Đã giao thành công
                .listen('.don-hang.hoan-thanh', (data) => {
                    console.log('✅ [KHACH-HANG] Đã giao thành công:', data);
                    
                    const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
                    this.$toast.success(`✅ Đơn hàng #${maDonHang} đã được giao thành công!`);
                    
                    // Cập nhật trạng thái đơn hàng
                    const orderId = data.don_hang?.id || data.id;
                    if (orderId) {
                        // Tìm đơn hàng trong danh sách hiện tại
                        const index = this.list_don_hang.findIndex(dh => dh.id === orderId);
                        if (index !== -1) {
                            // Cập nhật trạng thái ngay lập tức
                            this.list_don_hang[index].tinh_trang = 3;
                        }
                        
                        // Reload lại danh sách sau 500ms để đảm bảo có đầy đủ thông tin từ server
                        setTimeout(() => {
                            this.loadData();
                        }, 500);
                    } else {
                        // Nếu không có orderId, reload ngay
                        this.loadData();
                    }
                })
                .error((error) => {
                    console.error('❌ [KHACH-HANG] Lỗi khi subscribe channel:', error);
                    
                    // Kiểm tra lỗi 403
                    if (error && (error.status === 403 || error.type === 'AuthError')) {
                        console.error('🔴 [KHACH-HANG] Lỗi 403: Backend từ chối quyền truy cập');
                        console.error('💡 BACKEND CẦN FIX routes/channels.php - channel khach-hang.{id}');
                        this.$toast.error('⚠️ Lỗi kết nối realtime (403). Vui lòng liên hệ admin để fix Backend.');
                    }
                });
        },
        updateDonHangStatus(donHangId, status) {
            // Cập nhật trạng thái đơn hàng trong danh sách
            const index = this.list_don_hang.findIndex(dh => dh.id === donHangId);
            if (index !== -1) {
                this.list_don_hang[index].tinh_trang = status;
            } else {
                // Nếu không tìm thấy, reload lại danh sách
                this.loadData();
            }
        },
        xemChiTiet(payload) {
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/don-hang/data-chi-tiet", payload, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.chi_tiet = res.data.don_hang;
                        this.list_chi_tiet = res.data.chi_tiet_mon_an;
                    } else {
                        this.$toast.error(res.data.message || 'Không thể tải chi tiết đơn hàng');
                    }
                })
                .catch((res) => {
                    if (res.response && res.response.data) {
                        if (res.response.data.message) {
                            this.$toast.error(res.response.data.message);
                        } else if (res.response.data.errors) {
                            const list = Object.values(res.response.data.errors);
                            list.forEach((v, i) => {
                                this.$toast.error(v[0]);
                            });
                        }
                    } else {
                        this.$toast.error('Đã xảy ra lỗi khi tải chi tiết đơn hàng');
                    }
                })
        }
    },
}
</script>

<style>
.nav-pills .nav-link {
    border-radius: 20px;
}
.nav-pills .nav-link.active {
    background-color: #80a1df;
}
</style>