<template>
    <div class="row">
        <div class="col-lg-12">
            <div class="card radius-10 border-top border-0 border-3 border-info">
                <div class="card-header d-flex justify-content-between">
                    <h4 class="mt-2"><b>DANH SÁCH MÓN ĂN</b></h4>
                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addModal">Thêm Món Ăn</button>
                </div>
                <div class="card-body table-responsive">
                    <table class="table table-bordered table-hover">
                        <thead>
                            <tr class="bg-primary text-light">
                                <th class="text-center">#</th>
                                <th class="text-center">Tên Món Ăn</th>
                                <th class="text-center">Slug</th>
                                <th class="text-center">Hình Ảnh</th>
                                <th class="text-center">Giá Bán</th>
                                <th class="text-center">Giá Khuyến Mãi</th>
                                <th class="text-center">ID Quán Ăn</th>
                                <th class="text-center">ID Danh Mục</th>
                                <th class="text-center">Tình Trạng</th>
                                <th class="text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <template v-for="(value, index) in list_mon_an" :key="index">
                                <tr>
                                    <th class="text-center align-middle">{{ index + 1 }}</th>
                                    <td class="align-middle">{{ value.ten_mon_an }}</td>
                                    <td class="align-middle">{{ value.slug_mon_an }}</td>
                                    <td class="align-middle text-center">
                                        <div style="width: 90px; height: 90px; display: flex; align-items: center; justify-content: center; margin: 0 auto;">
                                            <img :src="value.hinh_anh" alt="" style="max-width: 100%; max-height: 100%; object-fit: cover; border-radius: 12px;">
                                        </div>
                                    </td>
                                    <td class="align-middle text-end">{{ formatVND(value.gia_ban) }}</td>
                                    <td class="align-middle text-end">
                                        <template v-if="value.gia_khuyen_mai > 0">
                                            {{ formatVND(value.gia_khuyen_mai) }}
                                        </template>
                                        <template v-else>
                                            -
                                        </template>
                                    </td>
                                    <td class="align-middle text-center">{{ value.ten_quan_an }}</td>
                                    <td class="align-middle text-center">{{ value.ten_danh_muc }}</td>
                                    <td class="align-middle text-center">
                                        <button v-if="value.tinh_trang == 1" class="btn btn-success w-100"
                                            v-on:click="changeStatus(value)">
                                            Hiển thị
                                        </button>
                                        <button v-else class="btn btn-warning w-100" style="color: white;"
                                            v-on:click="changeStatus(value)">
                                            Tạm tắt
                                        </button>
                                    </td>
                                    <td class="align-middle text-center">
                                        <button v-on:click="Object.assign(edit_mon_an, value)"
                                            class="btn btn-primary me-2" data-bs-toggle="modal"
                                            data-bs-target="#updateModal" style="color: white;">
                                            Cập nhật
                                        </button>
                                        <button v-on:click="del_mon_an = value" class="btn btn-danger"
                                            data-bs-toggle="modal" data-bs-target="#delModal">
                                            Xóa
                                        </button>
                                    </td>
                                </tr>
                            </template>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Thêm Món Ăn -->
    <div class="modal fade" id="addModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Thêm Món Ăn</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="mb-2 col-6">
                            <label>Tên Món Ăn</label>
                            <input type="text" class="form-control mt-2" v-model="them_mon_an.ten_mon_an">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Slug Món Ăn</label>
                            <input type="text" class="form-control mt-2" v-model="them_mon_an.slug_mon_an">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Giá Bán</label>
                            <input type="number" class="form-control mt-2" v-model="them_mon_an.gia_ban">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Giá Khuyến Mãi</label>
                            <input type="number" class="form-control mt-2" v-model="them_mon_an.gia_khuyen_mai">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Quán Ăn</label>
                            <select class="form-select mt-2" v-model="them_mon_an.id_quan_an">
                                <option value="">-- Chọn quán ăn --</option>
                                <option v-for="quan in list_quan_an" :key="quan.id" :value="quan.id">
                                    {{ quan.ten_quan_an }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-2 col-6">
                            <label>Danh Mục</label>
                            <select class="form-select mt-2" v-model="them_mon_an.id_danh_muc">
                                <option value="">-- Chọn danh mục --</option>
                                <option v-for="dm in list_danh_muc" :key="dm.id" :value="dm.id">
                                    {{ dm.ten_danh_muc }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-2 col-6">
                            <label>Hình Ảnh</label>
                            <input type="text" class="form-control mt-2" v-model="them_mon_an.hinh_anh">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Tình trạng</label>
                            <select class="form-select mt-2" v-model="them_mon_an.tinh_trang">
                                <option value="1">Hiển Thị</option>
                                <option value="0">Tạm Tắt</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button type="button" class="btn btn-primary" v-on:click="themMoiMonAn()"
                        data-bs-dismiss="modal">Thêm
                        Mới</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Cập Nhật Món Ăn -->
    <div class="modal fade" id="updateModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Cập Nhật Món Ăn</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="mb-2 col-6">
                            <label>Tên Món Ăn</label>
                            <input v-model="edit_mon_an.ten_mon_an" type="text" class="form-control mt-2">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Slug Món Ăn</label>
                            <input v-model="edit_mon_an.slug_mon_an" type="text" class="form-control mt-2">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Giá Bán</label>
                            <input v-model="edit_mon_an.gia_ban" type="number" class="form-control mt-2">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Giá Khuyến Mãi</label>
                            <input v-model="edit_mon_an.gia_khuyen_mai" type="number" class="form-control mt-2">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Quán Ăn</label>
                            <select v-model="edit_mon_an.id_quan_an" class="form-select mt-2">
                                <option value="">-- Chọn quán ăn --</option>
                                <option v-for="quan in list_quan_an" :key="quan.id" :value="quan.id">
                                    {{ quan.ten_quan_an }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-2 col-6">
                            <label>Danh Mục</label>
                            <select v-model="edit_mon_an.id_danh_muc" class="form-select mt-2">
                                <option value="">-- Chọn danh mục --</option>
                                <option v-for="danhmuc in list_danh_muc" :key="danhmuc.id" :value="danhmuc.id">
                                    {{ danhmuc.ten_danh_muc }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-2 col-6">
                            <label>Hình Ảnh</label>
                            <input v-model="edit_mon_an.hinh_anh" type="text" class="form-control mt-2">
                        </div>
                        <div class="mb-2 col-6">
                            <label>Tình trạng</label>
                            <select v-model="edit_mon_an.tinh_trang" class="form-select mt-2">
                                <option value="1">Hiển Thị</option>
                                <option value="0">Tạm Tắt</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button type="button" class="btn btn-primary" v-on:click="capNhatMonAn()"
                        data-bs-dismiss="modal">Cập
                        nhật</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Xóa Món Ăn -->
    <div class="modal fade" id="delModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h1 class="modal-title fs-5" id="exampleModalLabel">Xóa Món Ăn</h1>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="alert alert-danger" role="alert">
                        Bạn có chắc muốn xóa <b class="text-danger">{{ del_mon_an.ten_mon_an }}</b> này không?
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
                    <button type="button" class="btn btn-primary" v-on:click="xoaMonAn()" data-bs-dismiss="modal">Xác
                        nhận</button>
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
            list_mon_an: [],
            them_mon_an: {
                'ten_mon_an': '',
                'slug_mon_an': '',
                'gia_ban': 0,
                'gia_khuyen_mai': 0,
                'id_quan_an': '',
                'tinh_trang': 1,
                'hinh_anh': '',
                'id_danh_muc': ''
            },
            edit_mon_an: {
                'id': '',
                'ten_mon_an': '',
                'slug_mon_an': '',
                'gia_ban': '',
                'gia_khuyen_mai': '',
                'id_quan_an': '',
                'tinh_trang': '',
                'hinh_anh': '',
                'id_danh_muc': ''
            },
            del_mon_an: {},
            list_quan_an: [],
            list_danh_muc: [],
        }
    },
    mounted() {
        this.loadData();
        this.loadDataQuanAn();
        this.loadDataDanhMuc();
    },
    methods: {
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number)
        },
        loadDataQuanAn() {
            axios
                .get('http://127.0.0.1:8000/api/admin/quan-an/data', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    this.list_quan_an = res.data.data;
                });
        },
        loadDataDanhMuc() {
            axios
                .get('http://127.0.0.1:8000/api/admin/danh-muc/data', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    this.list_danh_muc = res.data.data;
                });
        },
        loadData() {
            axios
                .get('http://127.0.0.1:8000/api/admin/mon-an/data', {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    this.list_mon_an = res.data.data;
                    this.list_quan_an = res.data.quan_an;
                    this.list_danh_muc = res.data.danh_muc;
                });
        },
        themMoiMonAn() {
            axios
                .post('http://127.0.0.1:8000/api/admin/mon-an/create', this.them_mon_an, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    if (res.data.message) {
                        this.$toast.success(res.data.message);
                        this.them_mon_an = {
                            'ten_mon_an': '',
                            'slug_mon_an': '',
                            'gia_ban': 0,
                            'gia_khuyen_mai': 0,
                            'id_quan_an': '',
                            'tinh_trang': 1,
                            'hinh_anh': '',
                            'id_danh_muc': ''
                        };
                        this.loadData();
                    } else {
                        this.$toast.error('Có lỗi xảy ra');
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        capNhatMonAn() {
            axios
                .post('http://127.0.0.1:8000/api/admin/mon-an/update', this.edit_mon_an, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    if (res.data.message) {
                        this.$toast.success(res.data.message);
                        this.loadData();
                    } else {
                        this.$toast.error('Có lỗi xảy ra');
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        xoaMonAn() {
            axios
                .post('http://127.0.0.1:8000/api/admin/mon-an/delete', this.del_mon_an, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    if (res.data.message) {
                        this.$toast.success(res.data.message);
                        this.loadData();
                    } else {
                        this.$toast.error('Có lỗi xảy ra');
                    }
                })
                .catch(res => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                });
        },
        changeStatus(value) {
            axios
                .post("http://127.0.0.1:8000/api/admin/mon-an/change-status", value, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("nhan_vien_login"),
                    },
                })
                .then((res) => {
                    if (res.data.message) {
                        this.loadData();
                        this.$toast.success(res.data.message);
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
    },
}
</script>

<style></style>