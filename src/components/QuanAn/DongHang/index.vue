<template>
    <div class="row">
        <div class="col-12">
            <div class="card">
                <div class="card-header mt-2">
                    <h5>DANH SÁCH ĐƠN HÀNG</h5>
                </div>
                <div class="card-body">
                    <div class="table-responsive">
                        <table class="table table-bordered table-hover">
                            <thead class="table-primary align-middle text-center">
                                <tr>
                                    <th>#</th>
                                    <th>Thời Gian Nhận Đơn</th>
                                    <th>Mã Đơn Hàng</th>
                                    <th>Tên Khách Hàng</th>
                                    <th>Tên Shipper</th>
                                    <th>Tiền Hàng</th>
                                    <th>DS Món Ăn</th>
                                    <th>Tình Trạng</th>
                                </tr>
                            </thead>
                            <tbody>
                                <template v-for="(value, key) in list_don_hang" :key="key">
                                    <tr class="align-middle">
                                        <td class="text-center">{{ key + 1 }}</td>
                                        <td class="text-center">{{ formatDateTime(value.created_at) }}</td>
                                        <td class="text-center">{{ value.ma_don_hang }}</td>
                                        <td>{{ value.ten_nguoi_nhan }}</td>
                                            <td>{{ value.ho_va_ten_shipper }}</td>
                                        <td class="text-end">{{ formatVND(value.tien_hang) }}</td>
                                        <td class="text-center">
                                            <button v-on:click="loadChiTiet(value)" data-bs-toggle="modal" data-bs-target="#exampleModal" class="btn btn-primary">Chi Tiết</button>
                                        </td>
                                        <td>
                                            <button v-on:click="daXong(value)" v-if="value.tinh_trang == 1"
                                                class="btn btn-warning btn-sm w-100">Đang làm</button>
                                            <button v-if="value.tinh_trang == 2 || value.tinh_trang == 3" class="btn btn-success btn-sm w-100">Đã xong</button>
                                        </td>
                                    </tr>
                                </template>
                            </tbody>
                        </table>
                    </div>
                    
                </div>
            </div>
        </div>
        <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
			<div class="modal-dialog modal-lg">
				<div class="modal-content">
					<div class="modal-header">
						<h1 class="modal-title fs-5" id="exampleModalLabel">DANH SÁCH MẶT HÀNG</h1>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<table class="table table-bordered table-hover">
                            <thead>
                                <tr>
                                    <th class="text-center">#</th>
                                    <th class="text-center">Tên Mặt Hàng</th>
                                    <th class="text-center">Số Lượng</th>
                                    <th class="text-center">Ghi Chú</th>
                                </tr>
                            </thead>
                            <tbody>
                                <template v-for="(value, key) in list_chi_tiet" :key="key">
                                    <tr class="align-middle">
                                        <td class="text-center">{{ key + 1 }}</td>
                                        <td>{{ value.ten_mon_an }}</td>
                                        <td class="text-center">{{ value.so_luong }}</td>
                                        <td>{{ value.ghi_chu }}</td>
                                    </tr>
                                </template>
                            </tbody>
                        </table>
					</div>
					<div class="modal-footer">
						<button type="button" class="btn btn-primary" data-bs-dismiss="modal">Đóng</button>
					</div>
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
            list_don_hang: [],
            list_chi_tiet: [],
            id_quan_an: null,
        }
    },
    mounted() {
        this.loadData();
        this.setupRealtime();
    },
    beforeUnmount() {
        // Unsubscribe khi component bị destroy
        if (this.id_quan_an) {
            this.$echo.leave(`quan-an.${this.id_quan_an}`);
        }
    },
    methods: {
        // Kiểm tra user type
        getUserType() {
            // Ưu tiên check token trong localStorage
            if (localStorage.getItem('quan_an_login')) {
                return 'quan_an';
            }
            if (localStorage.getItem('shipper_login')) {
                return 'shipper';
            }
            if (localStorage.getItem('khach_hang_login')) {
                return 'khach_hang';
            }
            return null;
        },
        // Xử lý hình ảnh với fallback
        getImageSrc(imageUrl) {
            if (!imageUrl || imageUrl === 'null' || imageUrl === 'undefined' || imageUrl.trim() === '') {
                return 'https://via.placeholder.com/80x60?text=Restaurant';
            }
            // Nếu là URL Facebook, dùng placeholder thay thế để tránh lỗi 403
            if (imageUrl.includes('facebook.com') || imageUrl.includes('fbcdn.net')) {
                return 'https://via.placeholder.com/80x60?text=Restaurant';
            }
            return imageUrl;
        },
        getAvatarSrc(avatarUrl) {
            if (!avatarUrl || avatarUrl === 'null' || avatarUrl === 'undefined' || avatarUrl.trim() === '') {
                return 'https://cdn-icons-png.flaticon.com/512/4140/4140037.png';
            }
            // Nếu là URL Facebook, dùng placeholder thay thế
            if (avatarUrl.includes('facebook.com') || avatarUrl.includes('fbcdn.net')) {
                return 'https://cdn-icons-png.flaticon.com/512/4140/4140037.png';
            }
            return avatarUrl;
        },
        handleImageError(event) {
            // Khi hình ảnh lỗi, thay thế bằng placeholder
            if (event.target.src && !event.target.src.includes('placeholder') && !event.target.src.includes('flaticon')) {
                if (event.target.style.borderRadius === '50%' || event.target.classList.contains('rounded-circle')) {
                    // Avatar
                    event.target.src = 'https://cdn-icons-png.flaticon.com/512/4140/4140037.png';
                } else {
                    // Hình ảnh quán ăn
                    event.target.src = 'https://via.placeholder.com/80x60?text=Restaurant';
                }
            }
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
        loadChiTiet(payload) {
            axios
                .post("http://127.0.0.1:8000/api/quan-an/don-hang/chi-tiet", payload, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("quan_an_login"),
                    },
                })
                .then((res) => {
                    if(res.data.status) {
                        this.list_chi_tiet = res.data.data;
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
        daXong(payload) {
            axios
                .post("http://127.0.0.1:8000/api/quan-an/don-hang/da-xong", payload, {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("quan_an_login"),
                    },
                })
                .then((res) => {
                    if(res.data.status) {
                        this.$toast.success(res.data.message);
                        this.loadData();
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
        formatVND(number) {
            return new Intl.NumberFormat('vi-VI', { style: 'currency', currency: 'VND' }).format(number,)
        },
        loadData() {
            axios
                .get("http://127.0.0.1:8000/api/quan-an/don-hang/data", {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("quan_an_login"),
                    },
                })
                .then((res) => {
                    this.list_don_hang = res.data.data;
                    // Lấy id_quan_an từ response nếu có
                    if (res.data.id_quan_an) {
                        this.id_quan_an = res.data.id_quan_an;
                        this.setupRealtime();
                    }
                })
                .catch((res) => {
                    const list = Object.values(res.response.data.errors);
                    list.forEach((v, i) => {
                        this.$toast.error(v[0]);
                    });
                })
        },
        setupRealtime() {
            // Lấy id_quan_an từ API hoặc từ localStorage nếu đã lưu
            if (!this.id_quan_an) {
                // Thử lấy từ API profile
                axios
                    .get("http://127.0.0.1:8000/api/quan-an/data-login", {
                        headers: {
                            Authorization: "Bearer " + localStorage.getItem("quan_an_login"),
                        },
                    })
                    .then((res) => {
                        if (res.data.status && res.data.data && res.data.data.id) {
                            this.id_quan_an = res.data.data.id;
                            this.subscribeToChannel();
                        }
                    })
                    .catch(() => {
                        console.error('Không thể lấy id_quan_an');
                    });
            } else {
                this.subscribeToChannel();
            }
        },
        subscribeToChannel() {
            if (!this.id_quan_an) return;
            
            // QUAN TRỌNG: Kiểm tra user type trước khi subscribe
            const userType = this.getUserType();
            if (userType !== 'quan_an' && userType !== 'quanan') {
                console.warn('⚠️ [QUAN-AN] User không phải quán ăn, không subscribe channel');
                return;
            }
            
            console.log(`✅ [QUAN-AN] Subscribing to quan-an.${this.id_quan_an}...`);
            console.log('✅ [QUAN-AN] CHỈ subscribe quan-an.{id}, KHÔNG subscribe all-shippers');
            
            // Subscribe vào channel của quán ăn để nhận đơn hàng mới
            // QUAN TRỌNG: Chỉ subscribe quan-an.{id}, KHÔNG subscribe all-shippers
            this.$echo.private(`quan-an.${this.id_quan_an}`)
                // Có đơn hàng mới
                .listen('.don-hang.moi', (data) => {
                    console.log('✅✅✅ [QUAN-AN] Nhận được đơn hàng mới:', data);
                    console.log('📦 Data structure:', JSON.stringify(data, null, 2));
                    
                    const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
                    
                    // Hiển thị thông báo
                    this.$toast.success('🎉 Có đơn hàng mới! Mã đơn: ' + maDonHang);
                    
                    // Thêm đơn hàng mới vào đầu danh sách
                    let donHangMoi = null;
                    
                    if (data.don_hang) {
                        donHangMoi = data.don_hang;
                    } else if (data.id) {
                        // Nếu data là đơn hàng trực tiếp
                        donHangMoi = data;
                    }
                    
                    if (donHangMoi) {
                        // Kiểm tra data có đầy đủ không (có các trường cần thiết)
                        const hasRequiredFields = donHangMoi.id && 
                            donHangMoi.ma_don_hang && 
                            donHangMoi.ten_nguoi_nhan;
                        
                        if (!hasRequiredFields) {
                            console.log('⚠️ Data đơn hàng không đầy đủ, reload lại danh sách...');
                            this.loadData();
                            return;
                        }
                        
                        // Kiểm tra xem đơn hàng đã có trong danh sách chưa
                        const existingIndex = this.list_don_hang.findIndex(dh => dh.id === donHangMoi.id);
                        if (existingIndex === -1) {
                            // Đảm bảo có fallback cho hình ảnh (nếu có trong data)
                            if (donHangMoi.hinh_anh && (donHangMoi.hinh_anh === 'null' || donHangMoi.hinh_anh === 'undefined')) {
                                donHangMoi.hinh_anh = '';
                            }
                            if (donHangMoi.avatar && (donHangMoi.avatar === 'null' || donHangMoi.avatar === 'undefined')) {
                                donHangMoi.avatar = '';
                            }
                            
                            this.list_don_hang.unshift(donHangMoi);
                            console.log('✅ Đã thêm đơn hàng mới vào danh sách:', donHangMoi);
                        } else {
                            console.log('⚠️ Đơn hàng đã có trong danh sách, cập nhật lại...');
                            this.list_don_hang[existingIndex] = donHangMoi;
                        }
                    } else {
                        // Nếu không có data, reload lại danh sách
                        console.log('⚠️ Không có data đơn hàng, reload lại danh sách...');
                        this.loadData();
                    }
                    
                    // Phát âm thanh thông báo
                    this.playNotificationSound();
                })
                // Shipper đã nhận đơn
                .listen('.don-hang.da-nhan', (data) => {
                    console.log('✅✅✅ [QUAN-AN] Shipper đã nhận đơn:', data);
                    console.log('📦 Data structure:', JSON.stringify(data, null, 2));
                    
                    const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
                    const orderId = data.don_hang?.id || data.id;
                    
                    // Hiển thị thông báo
                    this.$toast.info('🚚 Đơn #' + maDonHang + ' đã có shipper nhận');
                    
                    // Phát âm thanh thông báo
                    this.playNotificationSound();
                    
                    // Reload lại danh sách để đảm bảo có đầy đủ thông tin (tên shipper, etc.)
                    if (orderId) {
                        // Tìm đơn hàng trong danh sách hiện tại
                        const index = this.list_don_hang.findIndex(dh => dh.id === orderId);
                        if (index !== -1) {
                            // Cập nhật trạng thái ngay lập tức
                            this.list_don_hang[index].tinh_trang = 1;
                            
                            // Cập nhật thông tin shipper nếu có
                            if (data.don_hang?.ho_va_ten_shipper || data.ho_va_ten_shipper) {
                                this.list_don_hang[index].ho_va_ten_shipper = data.don_hang?.ho_va_ten_shipper || data.ho_va_ten_shipper;
                            }
                            if (data.don_hang?.id_shipper || data.id_shipper) {
                                this.list_don_hang[index].id_shipper = data.don_hang?.id_shipper || data.id_shipper;
                            }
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
                // Đã giao thành công
                .listen('.don-hang.hoan-thanh', (data) => {
                    console.log('✅ Đã giao thành công:', data);
                    
                    this.$toast.success('✅ Đơn #' + (data.don_hang?.ma_don_hang || data.ma_don_hang || 'N/A') + ' đã giao thành công');
                    
                    // Cập nhật trạng thái đơn hàng
                    this.updateOrderStatus(data.don_hang?.id || data.id, 3);
                })
                .error((error) => {
                    console.error('❌ Lỗi khi subscribe channel:', error);
                    
                    // Kiểm tra lỗi 403
                    if (error && (error.status === 403 || error.type === 'AuthError')) {
                        console.error('🔴 Lỗi 403: Backend từ chối quyền truy cập');
                        console.error('💡 BACKEND CẦN FIX:');
                        console.error('   1. Kiểm tra routes/api.php - route /broadcasting/auth');
                        console.error('   2. Kiểm tra routes/channels.php - channel quan-an.{id}');
                        console.error('   3. Đảm bảo channel authorization return true cho quán ăn');
                        this.$toast.error('⚠️ Lỗi kết nối realtime (403). Vui lòng liên hệ admin để fix Backend.');
                    }
                });
        },
        updateOrderStatus(orderId, newStatus) {
            // Cập nhật trạng thái đơn hàng trong danh sách
            const index = this.list_don_hang.findIndex(dh => dh.id === orderId);
            if (index !== -1) {
                this.list_don_hang[index].tinh_trang = newStatus;
            } else {
                // Nếu không tìm thấy, reload lại danh sách
                this.loadData();
            }
        },
        playNotificationSound() {
            // Tạo âm thanh thông báo đơn giản
            try {
                const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OSdTgwOUKfk8LZjHAY4kdfyzHksBSR3x/DdkEAKFF606euoVRQKRp/g8r5sIQUrgc7y2Yk2CBtpvfDknU4MDlCn5PC2YxwGOJHX8sx5LAUkd8fw3ZBAC');
                audio.volume = 0.3;
                audio.play().catch(() => {
                    // Ignore nếu không thể phát âm thanh
                });
            } catch (e) {
                // Ignore lỗi
            }
        },
    },
}
</script>
<style></style>