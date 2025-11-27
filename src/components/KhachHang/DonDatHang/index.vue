<template>
    <div class="card shadow-sm mb-4">
        <div class="row g-0">
            <div class="col-md-4">
                <img :src="tt_quan_an.hinh_anh" style="width: 100%; height: 400px; object-fit: cover;"
                    class="img-fluid rounded-start" alt="Restaurant Image">
            </div>
            <div class="col-md-8">
                <div class="card-body">
                    <h4 class="card-title fw-bold">{{ tt_quan_an.ten_quan_an }}</h4>
                    <div class="text-muted">
                        <i class="fas fa-location-dot me-2 text-danger"></i>
                        {{ tt_quan_an.dia_chi }}
                    </div>
                    <div class="d-flex gap-3 py-3">
                        <div class="cursor-pointer">
                            <i class="bx bxs-star text-warning"></i>
                            <i class="bx bxs-star text-warning"></i>
                            <i class="bx bxs-star text-warning"></i>
                            <i class="bx bxs-star text-warning"></i>
                            <i class="bx bxs-star text-secondary"></i>
                        </div>
                        <div>999+ đánh giá</div>
                        <div class="text-success"><i class="fa-solid fa-circle fa-2xs"></i> Mở cửa</div>
                    </div>
                    <div class="mb-3">
                        <p>
                            <i class="fa-regular fa-clock"></i> {{ tt_quan_an.gio_mo_cua }} - {{ tt_quan_an.gio_dong_cua
                            }}
                        </p>
                        <p><i class="fa-solid fa-circle-dollar-to-slot"></i> 20.000 - 100.000</p>
                    </div>
                    <hr>
                    <div class="row row-cols-auto row-cols-1 row-cols-md-3 align-items-center">

                        <div class="col">
                            <div class="row">
                                <div class="col-lg-5">
                                    <h6 class="form-label">PHÍ DỊCH VỤ </h6>
                                    <h6 class="text-danger">0.0% Phí dịch Vụ</h6>
                                </div>
                                |
                                <div class="col-lg-5">
                                    <h6 class="form-label">DỊCH VỤ BỞI </h6>
                                    <h6 class="text-danger">FOODZONE</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal xác nhận đơn hàng -->
    <div v-if="showModal" class="modal fade show" tabindex="-1" style="display: block; background: rgba(0,0,0,0.5);">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title"><i class="fas fa-receipt me-2"></i>Chi tiết đơn hàng</h5>
                    <button type="button" class="btn-close" aria-label="Close" v-on:click="closeModal()"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <h6 class="mb-1">Quán ăn</h6>
                        <div class="text-muted">{{ tt_quan_an.ten_quan_an }} - {{ tt_quan_an.dia_chi }}</div>
                    </div>

                    <div class="table-responsive">
                        <table class="table table-bordered table-hover">
                            <thead>
                                <tr class="text-center table-secondary">
                                    <th class="align-middle">Tên món</th>
                                    <th class="align-middle" style="width: 100px;">SL</th>
                                    <th class="align-middle">Đơn giá</th>
                                    <th class="align-middle">Ghi chú</th>
                                    <th class="align-middle">Thành tiền</th>
                                </tr>
                            </thead>
                            <tbody>
                                <template v-for="(v, k) in list_gio_hang" :key="'md-' + k">
                                    <tr class="align-middle">
                                        <td>{{ v.ten_mon_an }}</td>
                                        <td class="text-center">{{ v.so_luong }}</td>
                                        <td class="text-end">{{ formatVND(v.don_gia) }}</td>
                                        <td>{{ v.ghi_chu }}</td>
                                        <td class="text-end">{{ formatVND(v.thanh_tien) }}</td>
                                    </tr>
                                </template>
                                <tr>
                                    <th colspan="4" class="text-end">Tạm tính</th>
                                    <td class="text-end">{{ formatVND(tong_tien) }}</td>
                                </tr>
                                <tr>
                                    <th colspan="4" class="text-end">Phí ship</th>
                                    <td class="text-end">{{ formatVND(phi_ship) }}</td>
                                </tr>
                                <tr>
                                    <th colspan="4" class="text-end">Tổng thanh toán</th>
                                    <td class="text-end text-danger fw-bold">{{ formatVND(tong_tien + phi_ship) }}</td>
                                </tr>
                                <tr>
                                    <td colspan="5">
                                        <div class="text-center p-3 border rounded-3 bg-light">
                                            <img :src="`https://img.vietqr.io/image/MBBank-0394425076-qr_only.png?amount=${tong_tien + phi_ship}&addInfo=DZ${id_don_hang}`"
                                                alt="QR Code" class="img-fluid mb-3"
                                                style="max-width: 200px; margin: 0 auto;" />
                                            <div class="small text-muted">Quét mã để thanh toán</div>
                                            <h5 class="text-primary mb-2">Mã Đơn Hàng: DZ{{ id_don_hang }}</h5>
                                            <h4 class="text-danger fw-bold">{{ formatVND(tong_tien + phi_ship) }}</h4>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="mt-3 p-3 border rounded bg-light">
                        <div class="fw-semibold mb-1">Địa chỉ nhận hàng</div>
                        <div v-if="dia_chi_modal">
                            <div>{{ dia_chi_modal.dia_chi }}</div>
                            <div class="text-muted">{{ dia_chi_modal.ten_nguoi_nhan }} - {{ dia_chi_modal.so_dien_thoai
                            }}</div>
                        </div>
                        <div v-else class="text-muted">Chưa chọn địa chỉ</div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-success" v-on:click="ThanhToan()"
                        data-bs-dismiss="modal">Hoàn
                        thành</button>
                </div>
            </div>
        </div>
    </div>

    <div class="container-fluid mt-4">
        <h3 class="mb-4"><i class="fas fa-utensils me-2"></i><b class="text-danger">THỰC ĐƠN</b></h3>
        <div class="row">
            <div class="col-md-6">
                <div class="card shadow-sm">
                    <div class="card-body">
                        <div class="alert alert-warning border-start border-warning border-4">
                            <div class="d-flex align-items-center">
                                <i class="fas fa-ticket-alt text-danger fa-2x"></i>
                                <div class="ms-3">
                                    <span class="fs-5 fw-semibold">HOME CREDIT giảm 50k cho đơn từ 100k</span>
                                </div>
                            </div>
                        </div>

                        <div class="position-relative mb-4">
                            <input type="text" class="form-control form-control-lg ps-5"
                                placeholder="Tìm kiếm món ăn...">
                            <i
                                class="fas fa-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        </div>

                        <h5 class="mb-3 fw-bold">Danh Sách Món Ăn</h5>
                        <template v-for="(v, k) in monAnData" :key="k">
                            <div class="card mb-3 hover-shadow">
                                <div class="d-flex align-items-center p-3">
                                    <img :src="v.hinh_anh" class="me-3 rounded"
                                        style="width: 120px; height: 90px; object-fit: cover;">
                                    <div class="flex-grow-1">
                                        <h5 class="mb-1 fw-bold">{{ v.ten_mon_an }}</h5>
                                        <p class="mb-0">
                                            <del class="text-muted">{{ v.gia_ban.toLocaleString() }}đ</del>
                                            <strong class="text-danger ms-2">{{ v.gia_khuyen_mai.toLocaleString()
                                            }}đ</strong>
                                        </p>
                                    </div>
                                    <button v-on:click="themGioHang(v.id)" class="btn btn-outline-primary">+</button>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>

            <div class="col-md-6">
                <div class="card shadow-sm">
                    <div class="card-header bg-success py-3">
                        <h5 class="mb-0 text-white">
                            <i class="fas fa-shopping-cart me-2"></i>Đơn Hàng Đang Đặt
                        </h5>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive">
                            <table class="table table-bordered table-hover">
                                <thead>
                                    <tr class="text-center table-secondary">
                                        <th class="align-middle">Tên món</th>
                                        <th class="align-middle">Số lượng</th>
                                        <th class="align-middle">Đơn giá</th>
                                        <th class="align-middle">Ghi chú</th>
                                        <th class="align-middle">Thành Tiền</th>
                                        <th class="align-middle">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <template v-for="(v, k) in list_gio_hang" :key="k">
                                        <tr class="align-middle">
                                            <td>{{ v.ten_mon_an }}</td>
                                            <td style="width: 100px;">
                                                <input v-on:blur="updateGioHang(v)" v-model="v.so_luong" type="number"
                                                    class="form-control text-center" placeholder="1">
                                            </td>
                                            <td class="text-end">{{ formatVND(v.don_gia) }}</td>
                                            <td>
                                                <input v-on:change="updateGioHang(v)" v-model="v.ghi_chu" type="text"
                                                    class="form-control" placeholder="Ghi chú">
                                            </td>
                                            <td class="text-end">{{ formatVND(v.thanh_tien) }}</td>
                                            <td class="align-middle text-center">
                                                <button v-on:click="xoaGioHang(v)" class="btn btn-danger">Hủy</button>
                                            </td>
                                        </tr>
                                    </template>
                                    <tr class="align-middle">
                                        <th>Chọn địa chỉ nhận hàng</th>
                                        <th colspan="3">
                                            <select v-model="dia_chi.id_dia_chi_khach" v-on:change="tinhPhiShip()"
                                                class="form-control">
                                                <template v-for="(value, index) in list_dia_chi" :key="index">
                                                    <option :value="value.id">{{ value.dia_chi }} - {{
                                                        value.ten_nguoi_nhan
                                                        }} - {{ value.so_dien_thoai }}</option>
                                                </template>
                                            </select>
                                        </th>
                                        <td v-if="phi_ship !== null" colspan="2">
                                            <span class="d-flex justify-content-between">
                                                <b>Phí Ship: </b>
                                                {{ formatVND(phi_ship) }}
                                            </span>
                                        </td>
                                    </tr>
                                    <tr class="align-middle bg-light">
                                        <th class="align-middle">
                                            <i class="fa-solid fa-credit-card text-primary me-2"></i>
                                            Phương thức thanh toán
                                        </th>
                                        <td colspan="5">
                                            <div class="d-flex gap-3 flex-wrap">
                                                <div class="payment-option">
                                                    <input class="form-check-input" type="radio"
                                                        v-model="phuong_thuc_thanh_toan" value="1" id="tien_mat">
                                                    <label class="payment-label" for="tien_mat">
                                                        <i class="fa-solid fa-money-bill-wave text-success"></i>
                                                        <span>Tiền mặt</span>
                                                        <small class="text-muted d-block">Thanh toán khi nhận
                                                            hàng</small>
                                                    </label>
                                                </div>
                                                <div class="payment-option">
                                                    <input class="form-check-input" type="radio"
                                                        v-model="phuong_thuc_thanh_toan" value="2" id="chuyen_khoan">
                                                    <label class="payment-label" for="chuyen_khoan">
                                                        <i class="fa-solid fa-qrcode text-primary"></i>
                                                        <span>Chuyển khoản</span>
                                                        <small class="text-muted d-block">Quét mã QR để thanh
                                                            toán</small>
                                                    </label>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <th colspan="4">Tổng tiền cần thanh toán:</th>
                                        <td colspan="2" class="text-end align-middle text-danger"><b>{{
                                            formatVND(tong_tien
                                                + phi_ship)
                                                }}</b>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <button v-if="phuong_thuc_thanh_toan == 1" disabled v-on:click="xacNhanTienMat()"
                                class="btn btn-danger w-100 mt-2">Đặt Món
                                Ăn</button>
                            <button v-on:click="xacNhanChuyenKhoan()" v-else class="btn btn-success w-100 mt-2">Đặt Món
                                Ăn</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


</template>
<script>
import axios from 'axios';

export default {
    props: ['id_quan'],
    data() {
        return {
            id_quan_an: this.$route.params.id_quan,
            tt_quan_an: {},
            monAnData: [],
            list_gio_hang: [],
            tong_tien: 0,
            trang_thai: 0,
            dia_chi: {
                id_quan_an: this.$route.params.id_quan,
                id_dia_chi_khach: 0,
            },
            phi_ship: 0,
            list_dia_chi: [],
            showModal: false,
            dia_chi_modal: null,
            id_don_hang: '',
            phuong_thuc_thanh_toan: '',
        }
    },
    mounted() {
        this.loadData();
    },
    methods: {
        xacNhanChuyenKhoan() {
            this.trang_thai = 0;
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/xac-nhan-dat-hang/' + this.id_quan_an + '/' + this.dia_chi.id_dia_chi_khach, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.trang_thai = 1;

                        // Lưu dữ liệu từ response
                        this.id_don_hang = res.data.id_don_hang;
                        this.dia_chi_modal = res.data.dia_chi_nhan;
                        this.list_gio_hang = res.data.chi_tiet_mon_an;
                        this.tong_tien = res.data.tien_hang;
                        this.phi_ship = res.data.phi_ship;
                        this.showModal = true;
                    } else {
                        this.$toast.error("Hệ thống bị lỗi, vui lòng thử lại sau!");
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        xacNhanTienMat() {
            this.trang_thai = 0;
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/xac-nhan-dat-hang-tien-mat/' + this.id_quan_an + '/' + this.dia_chi.id_dia_chi_khach, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.trang_thai = 1;

                        // Lưu dữ liệu từ response
                        this.id_don_hang = res.data.id_don_hang;
                        this.dia_chi_modal = res.data.dia_chi_nhan;
                        this.list_gio_hang = res.data.chi_tiet_mon_an;
                        this.tong_tien = res.data.tien_hang;
                        this.phi_ship = res.data.phi_ship;

                    } else {
                        this.$toast.error("Hệ thống bị lỗi, vui lòng thử lại sau!");
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        closeModal() {
            this.showModal = false;
        },
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number,)
        },
        loadData() {
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/don-dat-hang/' + this.id_quan_an, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.tt_quan_an = res.data.quan_an;
                        this.monAnData = res.data.mon_an;
                        this.list_gio_hang = res.data.gio_hang;
                        this.tong_tien = res.data.tong_tien;
                        this.list_dia_chi = res.data.dia_chi_khach;
                    } else {
                        this.$router.push('/khach-hang/quan-an');
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        themGioHang(id_mon_an) {
            var payload = {
                'id': id_mon_an,
            };
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/don-dat-hang/create", payload, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadData();
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        updateGioHang(value) {
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/don-dat-hang/update", value, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
            this.loadData();
        },
        xoaGioHang(value) {
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/don-dat-hang/delete", value, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadData();
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        tinhPhiShip() {
            this.trang_thai = 0;
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/don-dat-hang/phi-ship", this.dia_chi, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.phi_ship = res.data.phi_ship;
                        this.trang_thai = 1;
                    } else {
                        this.$toast.error("Hệ thống bị lỗi, vui lòng thử lại sau!");
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        ThanhToan() {
            axios
                .get('http://127.0.0.1:8000/api/transaction', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.$router.push('/khach-hang/don-hang');
                    } else {
                        this.$toast.error("Vui lòng thanh toán");
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },

    },
}
</script>

<style scoped>
/* Payment Options Styling */
.payment-option {
    position: relative;
    flex: 1;
    min-width: 200px;
}

.payment-option input[type="radio"] {
    position: absolute;
    opacity: 0;
    cursor: pointer;
}

.payment-label {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.2rem 1rem;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    background: white;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
}

.payment-label i {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.payment-label span {
    font-weight: 600;
    font-size: 1rem;
    margin-bottom: 0.25rem;
    color: #2d3748;
}

.payment-label small {
    font-size: 0.75rem;
    margin-top: 0.25rem;
}

.payment-option input[type="radio"]:checked+.payment-label {
    border-color: #28a745;
    background: #f0fff4;
    box-shadow: 0 4px 12px rgba(40, 167, 69, 0.2);
}

.payment-option input[type="radio"]:checked+.payment-label[for="chuyen_khoan"] {
    border-color: #007bff;
    background: #f0f8ff;
    box-shadow: 0 4px 12px rgba(0, 123, 255, 0.2);
}

.payment-label:hover {
    border-color: #cbd5e0;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

/* Responsive */
@media (max-width: 768px) {
    .payment-option {
        min-width: 100%;
    }

    .payment-label {
        padding: 1rem 0.75rem;
    }

    .payment-label i {
        font-size: 1.5rem;
    }
}
</style>