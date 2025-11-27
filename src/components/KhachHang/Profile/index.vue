<template>
    <div class="row">
        <div class="col-12">
            <div class="card border-0 shadow-sm">
                <div class="card-body p-4">
                    <ul class="nav nav-tabs nav-fill mb-4">
                        <li class="nav-item">
                            <a class="nav-link active" data-bs-toggle="tab" href="#profile">
                                <i class="fa-solid fa-user me-2"></i>Thông tin cá nhân
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" data-bs-toggle="tab" href="#address">
                                <i class="fa-solid fa-location-dot me-2"></i>Địa chỉ nhận hàng
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" data-bs-toggle="tab" href="#password">
                                <i class="fa-solid fa-lock me-2"></i>Đổi mật khẩu
                            </a>
                        </li>
                    </ul>
                    <div class="tab-content">
                        <div class="tab-pane fade show active" id="profile">
                            <div class="row g-4">
                                <div class="col-lg-4">
                                    <div class="card border-0 shadow-sm h-100">
                                        <div class="card-body text-center p-4">
                                            <div class="position-relative d-inline-block">
                                                <img :src="user.avatar"
                                                    class="rounded-circle border border-3 border-primary"
                                                    style="width: 120px; height: 120px; object-fit: cover;">
                                                <div class="position-absolute bottom-0 end-0">
                                                    <label for="inputAvatar"
                                                        class="btn btn-light rounded-circle p-2 shadow-sm mb-0">
                                                        <i class="bx bx-camera text-primary"></i>
                                                    </label>
                                                </div>
                                                <input id="inputAvatar" type="file" class="d-none" accept="image/*"
                                                    @change="loadAnhTuLocal($event); uploadAvatar()">
                                            </div>
                                            <h2 class="mb-1">{{ user.ho_va_ten }}</h2>
                                            <p class="text-muted mb-3">Khách hàng thân thiết</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-lg-8">
                                    <div class="card border-0 shadow-sm h-100">
                                        <div class="card-body p-4">
                                            <h3 class="card-title mb-4">Thông tin cá nhân</h3>
                                            <form>
                                                <div class="row g-3">
                                                    <div class="col-md-6">
                                                        <label class="form-label">Họ và tên</label>
                                                        <input v-model="user.ho_va_ten" type="text" class="form-control"
                                                            placeholder="Nhập họ và tên">
                                                    </div>
                                                    <div class="col-md-6">
                                                        <label class="form-label">Email</label>
                                                        <input v-model="user.email" disabled type="email"
                                                            class="form-control" placeholder="example@email.com">
                                                    </div>
                                                    <div class="col-md-6">
                                                        <label class="form-label">Số điện thoại</label>
                                                        <input v-model="user.so_dien_thoai" type="tel"
                                                            class="form-control" placeholder="0123 456 789">
                                                    </div>
                                                    <div class="col-md-6">
                                                        <label class="form-label">Ngày sinh</label>
                                                        <input v-model="user.ngay_sinh" type="date"
                                                            class="form-control">
                                                    </div>
                                                    <div class="col-12">
                                                        <label class="form-label">Ảnh đại diện</label>
                                                        <input v-model="user.avatar" type="text" class="form-control"
                                                            placeholder="Nhập vào link đường ảnh giao diện - ta sẽ upload file sau">
                                                    </div>
                                                </div>
                                                <div class="text-end mt-4">
                                                    <button type="button" class="btn btn-light me-2">Huỷ</button>
                                                    <button type="button" v-on:click="updateProfile()"
                                                        class="btn btn-primary px-4">Lưu thay
                                                        đổi</button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="address">
                            <div class="d-flex justify-content-between align-items-center mb-4">
                                <h5 class="mb-0 ms-4">Địa chỉ nhận hàng</h5>
                                <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addDiaChiModal">
                                    <i class="fa-solid fa-plus me-2"></i>Thêm địa chỉ
                                </button>
                            </div>
                            <template v-for="(value, index) in list_dia_chi" :key="index">
                                <div class="card border border-primary">
                                    <div class="card-body p-4">
                                        <div class="d-flex justify-content-between align-items-center">
                                            <div>
                                                <h6 class="mb-1">{{ value.ten_nguoi_nhan }}</h6>
                                                <p class="mb-1">{{ value.so_dien_thoai }}</p>
                                                <p class="mb-0 text-muted">{{ value.dia_chi }}, {{
                                                    value.ten_quan_huyen }}, {{ value.ten_tinh_thanh }}</p>
                                            </div>
                                            <div>
                                                <button v-on:click="Object.assign(detail_dia_chi, value)"
                                                    class="btn btn-outline-primary btn-2xl me-2" data-bs-toggle="modal"
                                                    data-bs-target="#updateDiaChiModal">
                                                    <i class="fa-solid fa-pen"></i>
                                                </button>
                                                <button v-on:click="Object.assign(detail_dia_chi, value)"
                                                    class="btn btn-outline-danger btn-2xl" data-bs-toggle="modal"
                                                    data-bs-target="#deleteDiaChiModal">
                                                    <i class="fa-solid fa-trash"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </div>
                        <div class="tab-pane fade" id="password">
                            <div class="row justify-content-center">
                                <div class="col-lg-8">
                                    <div class="card border-0 shadow-sm">
                                        <div class="card-body p-4">
                                            <h5 class="card-title mb-4">Đổi mật khẩu</h5>

                                            <div class="mb-3">
                                                <label class="form-label fw-semibold">Mật khẩu hiện tại</label>
                                                <input type="password" class="form-control"
                                                    v-model="doi_mat_khau.old_password"
                                                    placeholder="Nhập mật khẩu hiện tại">
                                            </div>
                                            <div class="mb-3">
                                                <label class="form-label fw-semibold">Mật khẩu mới</label>
                                                <input type="password" class="form-control"
                                                    v-model="doi_mat_khau.password" placeholder="Nhập mật khẩu mới">
                                            </div>
                                            <div class="mb-4">
                                                <label class="form-label fw-semibold">Xác nhận mật khẩu
                                                    mới</label>
                                                <input type="password" class="form-control"
                                                    v-model="doi_mat_khau.re_password"
                                                    placeholder="Nhập lại mật khẩu mới">
                                            </div>
                                            <button v-on:click="doiMatKhau()" type="submit"
                                                class="btn btn-primary px-4">Cập nhật mật
                                                khẩu</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Thêm Mới Địa Chỉ-->
    <div class="modal fade" id="addDiaChiModal" tabindex="-1" aria-labelledby="addDiaChiModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="addDiaChiModalLabel">Thêm Mới Địa Chỉ</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-lg-12">
                            <label class="">Họ và tên</label>
                            <input v-model="dia_chi.ten_nguoi_nhan" type="text" class="form-control mt-2 mb-3"
                                placeholder="Nhập địa chỉ">
                        </div>
                        <div class="col-lg-12">
                            <label class="">Số điện thoại</label>
                            <input v-model="dia_chi.so_dien_thoai" type="text" class="form-control mt-2 mb-3"
                                placeholder="Nhập số điện thoại">
                        </div>
                        <div class="col-lg-12">
                            <label class="">Địa chỉ</label>
                            <input v-model="dia_chi.dia_chi" type="text" class="form-control mt-2 mb-3"
                                placeholder="Nhập địa chỉ">
                        </div>
                        <div class="col-lg-12">
                            <label class="">Chọn Tỉnh Thành</label>
                            <select v-on:change="loadQuanHuyen(dia_chi.id_tinh_thanh)" v-model="dia_chi.id_tinh_thanh"
                                class="form-select mt-2 mb-3">
                                <template v-for="(value, index) in list_tinh_thanh" :key="index">
                                    <option v-bind:value="value.id">{{ value.ten_tinh_thanh }}</option>
                                </template>
                            </select>
                        </div>
                        <div class="col-lg-12" v-if="dia_chi.id_tinh_thanh">
                            <label class="">Quận Huyện</label>
                            <select v-model="dia_chi.id_quan_huyen" class="form-select mt-2 mb-3">
                                <template v-for="(value, index) in list_quan_huyen" :key="index">
                                    <option v-bind:value="value.id">{{ value.ten_quan_huyen }}</option>
                                </template>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button @click="addDiaChi()" type="button" class="btn btn-primary" data-bs-dismiss="modal">Thêm
                        Mới</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Cập Nhật Địa Chỉ-->
    <div class="modal fade" id="updateDiaChiModal" tabindex="-1" aria-labelledby="updateDiaChiModalLabel"
        aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="addDiaChiModalLabel"> Cập Nhật Địa Chỉ</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-2">
                        <label class="">Họ và tên</label>
                        <input v-model="detail_dia_chi.ten_nguoi_nhan" type="text" class="form-control mt-1"
                            placeholder="Nhập địa chỉ">
                    </div>
                    <div class="mb-2">
                        <label class="">Số điện thoại</label>
                        <input v-model="detail_dia_chi.so_dien_thoai" type="text" class="form-control mt-1"
                            placeholder="Nhập số điện thoại">
                    </div>
                    <div class="mb-2">
                        <label class="">Địa chỉ</label>
                        <input v-model="detail_dia_chi.dia_chi" type="text" class="form-control">
                    </div>
                    <div class="mb-2">
                        <label class="">Quận Huyện</label>
                        <select v-model="detail_dia_chi.id_quan_huyen" class="form-select mt-1">
                            <template v-for="(value, index) in list_quan_huyen" :key="index">
                                <option v-bind:value="value.id">{{ value.ten_quan_huyen }}</option>
                            </template>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button @click="updateDiaChi()" type="button" class="btn btn-primary" data-bs-dismiss="modal">Xác
                        Nhận</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Xóa Địa Chỉ-->
    <div class="modal fade" id="deleteDiaChiModal" tabindex="-1" aria-labelledby="deleteDiaChiModalLabel"
        aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="addDiaChiModalLabel"> Xóa Địa Chỉ</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="alert alert-warning" role="alert">
                        Bạn có chắc chắn muốn xóa địa chỉ <b>{{ detail_dia_chi.dia_chi }}, {{
                            detail_dia_chi.ten_quan_huyen
                        }}, {{ detail_dia_chi.ten_tinh_thanh }}</b> này không?
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button @click="deleteDiaChi()" type="button" class="btn btn-primary" data-bs-dismiss="modal">Xác
                        Nhận</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
export default {
    data() {
        return {
            file_anh: null,
            anh_tmp: '',
            list_dia_chi: [],
            dia_chi: {},
            list_quan_huyen: [],
            list_tinh_thanh: [],
            tinh_thanh: {},
            detail_dia_chi: {},
            user: {},
            doi_mat_khau: {
                old_password: '',
                password: '',
                re_password: ''
            }
        }
    },
    mounted() {
        this.loadDiaChi();
        this.layThongTinLogin();
        this.loadTinhThanh();
    },
    methods: {
        loadDiaChi() {
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/dia-chi/data', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    this.list_dia_chi = res.data.data;
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        addDiaChi() {
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/dia-chi/create', this.dia_chi, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.list_dia_chi = res.data.data;
                        this.loadDiaChi();
                        this.$toast.success(res.data.message);
                    }
                    else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        updateProfile() {
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/update-profile', this.user, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.layThongTinLogin();
                        this.$toast.success(res.data.message);
                    }
                    else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        updateDiaChi() {
            // console.log(this.detail_dia_chi);
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/dia-chi/update', this.detail_dia_chi, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.loadDiaChi();
                        this.$toast.success(res.data.message);
                    }
                    else {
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
        deleteDiaChi() {
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/dia-chi/delete', this.detail_dia_chi, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadDiaChi();
                    }
                    else {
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
        loadTinhThanh() {
            axios
                .get('http://127.0.0.1:8000/api/khach-hang/tinh-thanh/data', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    this.list_tinh_thanh = res.data.data;
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        loadQuanHuyen(id_tinh_thanh) {
            var payload = {
                'id_tinh_thanh': id_tinh_thanh
            }
            axios
                .post('http://127.0.0.1:8000/api/khach-hang/quan-huyen/data', payload, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    this.list_quan_huyen = res.data.data;
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        layThongTinLogin() {
            var token = localStorage.getItem("khach_hang_login");
            axios
                .get("http://127.0.0.1:8000/api/khach-hang/data-login", {
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        console.log(res.data.data);

                        this.user = res.data.data;
                    } else {
                        toaster.error(res.data.message);
                    }
                });
        },
        doiMatKhau() {
            axios
                .post("http://127.0.0.1:8000/api/khach-hang/update-password", this.doi_mat_khau, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    },
                })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.doi_mat_khau = {
                            mat_khau_cu: '',
                            mat_khau_moi: '',
                            xac_nhan_mat_khau_moi: ''
                        }
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        loadAnhTuLocal(event) {
            this.file_anh = event.target.files[0];
            this.anh_tmp = this.createImage(this.file_anh);
        },
        createImage(file) {
            let reader = new FileReader();
            let vm = this;
            reader.onload = (e) => {
                vm.anh_tmp = e.target.result;
            };
            reader.readAsDataURL(file);
        },
        uploadAvatar() {
            const formData = new FormData();
            formData.append('avatar', this.file_anh);
            axios.post('http://127.0.0.1:8000/api/khach-hang/update-avatar', formData, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("khach_hang_login"),
                    'Content-Type': 'multipart/form-data'
                }
            })
                .then((res) => {
                    if (res.data.status) {
                        this.$toast.success(res.data.message);
                        this.layThongTinLogin();
                    } else {
                        this.$toast.error(res.data.message);
                    }
                })
                .catch((err) => {
                    const listErr = err.response.data.errors;
                    Object.values(listErr).forEach((error) => {
                        this.$toast.error(error[0]);
                    });
                });
        },
    }
}
</script>

<style></style>