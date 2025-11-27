<template>
	<div class="row">
		<div class="col-12">
			<div class="card border-0 shadow bg-primary">
				<div class="card-body ">
					<div class="d-flex justify-content-between align-items-center flex-wrap">
						<div class="d-flex align-items-center">
							<div>
								<h2 class="h3 text-white mb-1">Quản lý đơn hàng</h2>
							</div>
						</div>
						<div class="d-flex align-items-center gap-3 mt-md-0">
							<div class="text-end">
								<h3 class="mb-0 mt-1 text-white">Nguyễn Văn A</h3>
							</div>
							<div
								class="rounded-circle bg-white bg-opacity-25 d-flex align-items-center justify-content-center">
								<img style="width: 60px; height: 60px; object-fit: cover; border-radius: 50%;"
									class="img-fluid" src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
									alt="">
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="card">
		<div class="card-body">
			<ul class="nav nav-tabs mb-3" id="orderTabs">
				<li class="nav-item">
					<a class="nav-link active" id="available-tab" data-bs-toggle="tab" href="#available">
						<i class="bi bi-list-ul me-1"></i> Đơn có thể nhận
						<span class="badge bg-primary ms-1">{{ list_don_hang_co_the_nhan ? list_don_hang_co_the_nhan.length : 0 }}</span>
					</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" id="accepted-tab" data-bs-toggle="tab" href="#accepted">
						<i class="bi bi-check-circle me-1"></i> Đơn đã nhận
						<span class="badge bg-success ms-1">{{ list_don_dang_giao ? list_don_dang_giao.length : 0 }}</span>
					</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" id="completed-tab" data-bs-toggle="tab" href="#completed">
						<i class="bi bi-archive me-1"></i> Đơn đã hoàn thành
						<span class="badge bg-secondary ms-1">{{ list_don_da_giao ? list_don_da_giao.length : 0 }}</span>
					</a>
				</li>
			</ul>
			<div class="tab-content">
				<div class="tab-pane fade show active" id="available">
					<div class="row d-flex">
						<template v-for="(value, index) in list_don_hang_co_the_nhan" :key="index">
							<div class="col-xl-4 col-lg-6 col-md-6 col-12 d-flex">
								<div class="card w-100">
									<div
										class="card-header bg-warning d-flex justify-content-between align-items-center">
										<span class="fw-bold text-white">#{{ value.ma_don_hang }}</span>
							<span class="text-light small">
								<b v-if="value.created_at">{{ formatDateTime(value.created_at) }}</b>
								<b v-else>{{ value.gio_tao_don }}</b>
							</span>
									</div>
									<div class="card-body">
										<div class="row mb-3">
											<div class="col-lg-6 col-md-12 d-flex">
												<div class="d-flex">
													<div class="me-3" style="align-content: center;">
														<img style="width: 80px; height: 60px; object-fit: cover;" class="img-fluid"
															:src="getImageSrc(value.hinh_anh)" 
															@error="handleImageError"
															alt="Quán ăn">
													</div>
													<div>
														<h6>{{ value.ten_quan_an }}</h6>
														<p class="text-muted mb-0 small">{{ value.dia_chi_quan }}, {{
															value.ten_quan_huyen_quan }}</p>
														<div class="small text-success">2.5km từ vị trí của bạn</div>
													</div>
												</div>
											</div>
											<div class="col-lg-6 col-md-12 d-flex">
												<div class="d-flex">
													<div class="me-3" style="align-content: center;">
														<img style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover;"
															class="img-fluid" 
															:src="getAvatarSrc(value.avatar)"
															@error="handleImageError"
															alt="Khách hàng">
													</div>
													<div>
														<h6>{{ value.ten_nguoi_nhan }}</h6>
														<p class="text-muted mb-0 small">{{ value.dia_chi_khach }}, {{
															value.ten_quan_huyen_khach }}</p>
														<div class="small text-muted">5.2km • ~15 phút</div>
													</div>
												</div>
											</div>
										</div>
										<div class="d-flex justify-content-between border-top pt-3">
											<div>
												<span class="d-block">Giá trị đơn hàng:</span>
												<span class="fw-bold text-success">{{ formatVND(value.tong_tien)
												}}</span>
											</div>
											<div>
												<span class="d-block">Phí vận chuyển:</span>
												<span class="fw-bold text-primary">{{ formatVND(value.phi_ship)
												}}</span>
											</div>
											<div>
												<span class="d-block">Thanh toán:</span>
												<span class="fw-bold">COD</span>
											</div>
										</div>
									</div>
									<div class="card-footer">
										<button v-on:click="Object.assign(don_hang, value)" data-bs-toggle="modal"
											data-bs-target="#exampleModal" class="btn btn-success w-100">Nhận
											đơn</button>
									</div>
								</div>
							</div>
						</template>
					</div>
				</div>
				<div class="tab-pane fade" id="accepted">
					<div class="row g-3">
						<template v-for="(value, index) in list_don_dang_giao" :key="index">
							<div class="col-xl-4 col-lg-6 col-md-6 col-12 d-flex">
								<div class="card border-warning w-100">
									<div
										class="card-header bg-warning d-flex justify-content-between align-items-center">
										<span class="fw-bold text-white">#{{ value.ma_don_hang }}</span>
										<span class="badge bg-secondary text-white p-2">
											{{ value.tinh_trang == 0 ?
												"Chưa nhận đơn" : value.tinh_trang == 1 ?
													"Đang đến quán" : value.tinh_trang == 2 ?
														"Đang giao hàng" : "Đã giao hàng" }}
										</span>
									</div>
									<div class="card-body">
										<div class="d-flex mb-3">
											<div class="me-3">
												<img style="width: 100px; height: 100px; object-fit: cover; border-radius: 50%;"
													class="img-fluid" 
													:src="getImageSrc(value.hinh_anh)" 
													@error="handleImageError"
													alt="Quán ăn">
											</div>
											<div>
												<h6 class="mt-3">{{ value.ten_quan_an }}</h6>
												<p class="text-muted mb-0 small">{{ value.dia_chi_quan }}</p>
											</div>
										</div>
										<div class="d-flex mb-3">
											<div class="me-3">
												<img style="width: 100px; height: 100px; object-fit: cover; border-radius: 50%;"
													class="img-fluid" 
													:src="getAvatarSrc(value.avatar)" 
													@error="handleImageError"
													alt="Khách hàng">
											</div>
											<div>
												<h6 class="mt-3">{{ value.ten_nguoi_nhan }}</h6>
												<p class="text-muted mb-0 small">{{ value.dia_chi_khach }}</p>
											</div>
										</div>
										<div class="progress mb-3" style="height: 8px;">
											<div class="progress-bar bg-success" role="progressbar"
												:style="'width: ' + (value.tinh_trang * 30) + '%;'" aria-valuemin="0"
												aria-valuemax="100"></div>
										</div>
										<div class="d-flex justify-content-between mb-3">
											<div class="text-center">
												<div class="small text-success">Nhận đơn</div>
											</div>
											<div class="text-center">
												<div v-if="value.tinh_trang > 1" class="small text-success">Lấy hàng
												</div>
												<div v-else class="small">Lấy hàng</div>
											</div>
											<div class="text-center">
												<div v-if="value.tinh_trang > 2" class="small text-success">Giao hàng
												</div>
												<div v-else class="small">Giao hàng</div>
											</div>
											<div class="text-center">
												<div v-if="value.tinh_trang > 2" class="small text-success">Hoàn thành
												</div>
												<div v-else class="small">Hoàn thành</div>
											</div>
										</div>

										<div class="d-flex justify-content-between border-top pt-3">
											<div>
												<span class="d-block">Giá trị đơn hàng:</span>
												<span class="fw-bold text-success">{{ formatVND(value.tong_tien)
													}}</span>
											</div>
											<div>
												<span class="d-block">Phí vận chuyển:</span>
												<span class="fw-bold text-primary">{{ formatVND(value.phi_ship)
													}}</span>
											</div>
											<div>
												<span class="d-block">Thanh toán:</span>
												<span class="fw-bold">Đã thanh toán</span>
											</div>
										</div>
									</div>
									<div class="card-footer bg-white">
										<div class="">
											<div>
												<button v-if="value.tinh_trang == 1" disabled
													class="btn btn-warning w-100">Quán đang chế biến</button>
												<button v-else v-on:click="daGiao(value)"
													class="btn btn-success w-100">Giao Hàng</button>
											</div>
										</div>
									</div>
								</div>
							</div>
						</template>
					</div>
				</div>
				<div class="tab-pane fade" id="completed">
					<div class="row g-4">
						<template v-for="(value, index) in list_don_da_giao" :key="index">
							<div class="col-xl-4 col-lg-6 col-md-6 col-12 d-flex">
								<div class="card w-100">
									<div class="card-header bg-warning border-bottom-0">
										<div class="d-flex justify-content-between align-items-center">
											<div class="d-flex align-items-center gap-2">
												<i class="bi bi-check-circle-fill text-success fs-5"></i>
												<span class="fw-bold text-white">#{{ value.ma_don_hang }}</span>
											</div>

										</div>
									</div>
									<div class="card-body">
										<div class="restaurant-info d-flex align-items-center mb-4">
											<div class="restaurant-image me-3">
												<img :src="getImageSrc(value.hinh_anh)" 
													class="rounded-3 shadow-sm"
													style="width: 100px; height: 100px; object-fit: cover;" 
													@error="handleImageError"
													alt="Quán ăn">
											</div>
											<div class="restaurant-details">
												<h5 class="mb-2">{{ value.ten_quan_an }}</h5>
												<p class="text-muted mb-1">
													<i class="bi bi-geo-alt me-1"></i>
													{{ value.dia_chi_quan }}
												</p>
												<div class="d-flex align-items-center gap-3">
													<span class="text-muted small">
									<i class="bi bi-clock-history me-1"></i>
									<span v-if="value.created_at">{{ formatDateTime(value.created_at) }}</span>
													</span>
												</div>
											</div>
										</div>
										<div class="delivery-info bg-light rounded-4 p-3 mb-4">
											<div class="d-flex align-items-center">
												<div class="customer-avatar me-3">
													<img :src="getAvatarSrc(value.avatar)" 
														class="rounded-circle shadow-sm"
														style="width: 50px; height: 50px; object-fit: cover;" 
														@error="handleImageError"
														alt="Khách hàng">
												</div>
												<div class="customer-info">
													<h6 class="mb-1">{{ value.ten_nguoi_nhan }}</h6>
													<p class="text-muted mb-0 small">
														<i class="bi bi-geo-alt me-1"></i>
														{{ value.dia_chi_khach }}
													</p>
												</div>
											</div>
										</div>

										<div class="delivery-timeline mb-4">
											<div class="progress" style="height: 3px;">
												<div class="progress-bar bg-success" role="progressbar"
													style="width: 100%">
												</div>
											</div>
											<div class="d-flex justify-content-between mt-3">
												<div class="timeline-point completed">
													<div class="point-icon">
														<i class="bi bi-check-circle-fill"></i>
													</div>
													<div class="point-label">Nhận đơn</div>
												</div>
												<div class="timeline-point completed">
													<div class="point-icon">
														<i class="bi bi-check-circle-fill"></i>
													</div>
													<div class="point-label">Lấy hàng</div>
												</div>
												<div class="timeline-point completed">
													<div class="point-icon">
														<i class="bi bi-check-circle-fill"></i>
													</div>
													<div class="point-label">Giao hàng</div>
												</div>
												<div class="timeline-point completed">
													<div class="point-icon">
														<i class="bi bi-check-circle-fill"></i>
													</div>
													<div class="point-label">Hoàn thành</div>
												</div>
											</div>
										</div>
										<div class="order-summary bg-light rounded-4 p-3">
											<div class="row g-3">
												<div class="col-4">
													<div class="text-center">
														<div class="text-muted small mb-1">Giá trị đơn hàng</div>
														<div class="fw-bold text-success">{{ formatVND(value.tong_tien) }}</div>
													</div>
												</div>
												<div class="col-4">
													<div class="text-center">
														<div class="text-muted small mb-1">Phí ship</div>
														<div class="fw-bold text-primary">{{ formatVND(value.phi_ship) }}</div>
													</div>
												</div>
												<div class="col-4">
													<div class="text-center">
														<div class="text-muted small mb-1">Thanh toán</div>
														<div class="fw-bold">{{ value.is_thanh_toan == 1 ? 'Đã thanh toán' : 'Chưa thanh toán' }}</div>
													</div>
												</div>
											</div>
										</div>
									</div>
									<div class="card-footer bg-white border-top-0 p-3">
										<button v-on:click="xemChiTietDonHang(value)" class="btn btn-outline-primary w-100" data-bs-toggle="modal" data-bs-target="#chiTietDonHangModal">
											<i class="bi bi-eye me-2"></i>
											Xem chi tiết đơn hàng
										</button>
									</div>
								</div>
							</div>
						</template>
					</div>
				</div>
			</div>
		</div>
		<!-- Modal Nhận Đơn -->
		<div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
			<div class="modal-dialog">
				<div class="modal-content">
					<div class="modal-header">
						<h1 class="modal-title fs-5" id="exampleModalLabel">Nhận Đơn Hàng</h1>
						<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div class="modal-body">
						<div class="alert alert-primary border-0 bg-primary alert-dismissible fade show py-2 mb-0">
							<div class="d-flex align-items-center">
								<div class="font-35 text-light"><i class="bx bx-info-circle"></i>
								</div>
								<div class="ms-3">
									<h6 class="mb-0 text-light">Cảnh Báo</h6>
									<div class="text-light">Bạn Có chắn chắc muốn nhận đơn hàng này không?</div>
								</div>
							</div>
						</div>
					</div>
					<div class="modal-footer">
						<button type="button" class="btn btn-danger" data-bs-dismiss="modal">Hủy</button>
						<button v-on:click="nhanDon()" type="button" data-bs-dismiss="modal" class="btn btn-primary">Xác
							Nhận</button>
					</div>
				</div>
			</div>
		</div>

		<!-- Modal Chi Tiết Đơn Hàng -->
		<div class="modal fade" id="chiTietDonHangModal" tabindex="-1" aria-labelledby="chiTietDonHangModalLabel" aria-hidden="true">
			<div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
				<div class="modal-content border-0 shadow-lg">
					<!-- Header -->
					<div class="modal-header border-0" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
						<div>
							<h5 class="modal-title fw-bold mb-1 text-white" id="chiTietDonHangModalLabel">
								<i class="bi bi-receipt me-2"></i>Chi tiết đơn hàng
							</h5>
							<div class="small opacity-75">Mã đơn: <span class="fw-bold">#{{ chi_tiet_don_hang.ma_don_hang }}</span></div>
						</div>
						<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					
					<!-- Body -->
					<div class="modal-body p-0" style="background: #f8f9fa;">
						<!-- Trạng thái đơn hàng -->
						<div class="p-4 bg-white border-bottom">
							<div class="d-flex align-items-center justify-content-between mb-3">
								<h6 class="mb-0 fw-bold text-dark">
									<i class="bi bi-clock-history me-2 text-primary"></i>Trạng thái đơn hàng
								</h6>
								<span v-if="chi_tiet_don_hang.tinh_trang == 1" class="badge rounded-pill px-3 py-2" style="background: #ffc107; color: #000;">
									<i class="bi bi-hourglass me-1"></i>Đang đến quán
								</span>
								<span v-else-if="chi_tiet_don_hang.tinh_trang == 2" class="badge rounded-pill px-3 py-2" style="background: #0dcaf0;">
									<i class="bi bi-truck me-1"></i>Đang giao hàng
								</span>
								<span v-else-if="chi_tiet_don_hang.tinh_trang == 3" class="badge rounded-pill px-3 py-2" style="background: #198754;">
									<i class="bi bi-check-circle me-1"></i>Đã hoàn thành
								</span>
								<span v-else class="badge rounded-pill px-3 py-2" style="background: #6c757d;">
									<i class="bi bi-question-circle me-1"></i>Không xác định
								</span>
							</div>
							<div class="small text-muted">
								<i class="bi bi-calendar me-1"></i>{{ formatDateTime(chi_tiet_don_hang.created_at) }}
							</div>
						</div>

						<div class="row g-0">
							<!-- Cột trái: Thông tin quán và khách hàng -->
							<div class="col-md-6 p-4 bg-white border-end">
								<!-- Thông tin quán ăn -->
								<div class="mb-4">
									<div class="d-flex align-items-start gap-3">
										<img :src="getImageSrc(chi_tiet_don_hang.hinh_anh)" 
											 class="rounded-circle" 
											 style="width: 50px; height: 50px; object-fit: cover;" 
											 @error="handleImageError"
											 alt="Hình ảnh quán ăn">
										<div class="flex-grow-1">
											<div class="small text-uppercase text-muted mb-1" style="letter-spacing: 0.5px; font-size: 0.7rem;">Quán ăn</div>
											<div class="fw-bold text-dark mb-2">{{ chi_tiet_don_hang.ten_quan_an }}</div>
											<div class="d-flex align-items-start">
												<i class="bi bi-geo-alt text-danger me-2 mt-1"></i>
												<span class="small">{{ chi_tiet_don_hang.dia_chi_quan }}</span>
											</div>
										</div>
									</div>
								</div>

								<!-- Thông tin khách hàng -->
								<div class="mb-4">
									<div class="d-flex align-items-start gap-3">
										<img :src="getAvatarSrc(chi_tiet_don_hang.avatar)" 
											 class="rounded-circle" 
											 style="width: 50px; height: 50px; object-fit: cover;" 
											 @error="handleImageError"
											 alt="Hình ảnh khách hàng">
										<div class="flex-grow-1">
											<div class="small text-uppercase text-muted mb-1" style="letter-spacing: 0.5px; font-size: 0.7rem;">Khách hàng</div>
											<div class="fw-bold text-dark mb-2">{{ chi_tiet_don_hang.ten_nguoi_nhan }}</div>
											<div class="d-flex align-items-start">
												<i class="bi bi-geo-alt text-danger me-2 mt-1"></i>
												<span class="small">{{ chi_tiet_don_hang.dia_chi_khach }}</span>
											</div>
										</div>
									</div>
								</div>
							</div>

							<!-- Cột phải: Món ăn & Tổng tiền -->
							<div class="col-md-6 p-4 bg-white">
								<!-- Danh sách món ăn -->
								<h6 class="fw-bold mb-3 text-dark">
									<i class="bi bi-egg-fried me-2 text-warning"></i>Món đã đặt ({{ list_chi_tiet_mon_an ? list_chi_tiet_mon_an.length : 0 }})
								</h6>
								<div v-if="!list_chi_tiet_mon_an || list_chi_tiet_mon_an.length === 0" class="text-center py-4 text-muted">
									<i class="bi bi-egg-fried fs-1"></i>
									<div class="mt-2">Không có món ăn</div>
								</div>
								<div v-else class="order-items mb-4" style="max-height: 300px; overflow-y: auto;">
									<div v-for="(value, index) in list_chi_tiet_mon_an" :key="index" 
										 class="order-item mb-3 p-3 rounded-3" 
										 style="background: #f8f9fa; border-left: 4px solid #667eea;">
										<div class="d-flex gap-3 mb-2">
											<img v-if="value.hinh_anh" 
												 :src="getImageSrc(value.hinh_anh)" 
												 class="rounded" 
												 style="width: 60px; height: 60px; object-fit: cover;" 
												 @error="handleImageError"
												 :alt="value.ten_mon_an">
											<div v-else 
												 class="rounded d-flex align-items-center justify-content-center bg-secondary bg-opacity-25" 
												 style="width: 60px; height: 60px; min-width: 60px;">
												<i class="bi bi-egg-fried fs-4 text-muted"></i>
											</div>
											<div class="flex-grow-1">
												<div class="fw-bold text-dark mb-1">{{ value.ten_mon_an }}</div>
												<div class="small text-muted">
													<span class="badge bg-light text-dark">{{ formatVND(value.don_gia) }}</span>
													<span class="mx-2">×</span>
													<span class="badge bg-primary">{{ value.so_luong }}</span>
												</div>
												<div v-if="value.ghi_chu" class="small mt-2 p-2 rounded" style="background: #fff3cd;">
													<i class="bi bi-chat-dots me-1 text-warning"></i>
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
										<span class="fw-medium text-dark">{{ formatVND(chi_tiet_don_hang.tong_tien - chi_tiet_don_hang.phi_ship) }}</span>
									</div>
									<div class="d-flex justify-content-between mb-2">
										<span class="text-muted">Phí vận chuyển</span>
										<span class="fw-medium text-dark">{{ formatVND(chi_tiet_don_hang.phi_ship) }}</span>
									</div>
									<div class="d-flex justify-content-between align-items-center mb-3 p-3 rounded-3" 
										 style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
										<span class="fw-bold text-white">Tổng cộng</span>
										<span class="fw-bold text-white fs-5">{{ formatVND(chi_tiet_don_hang.tong_tien) }}</span>
									</div>
									<div v-if="chi_tiet_don_hang.is_thanh_toan == 1" 
										 class="alert mb-0 d-flex align-items-center rounded-3" 
										 style="background: #d1e7dd; border: 1px solid #a3cfbb; color: #0a3622;">
										<i class="bi bi-check-circle fs-5 me-2"></i>
										<span class="fw-medium">Đã thanh toán</span>
									</div>
									<div v-else 
										 class="alert mb-0 d-flex align-items-center rounded-3" 
										 style="background: #fff3cd; border: 1px solid #ffc107; color: #664d03;">
										<i class="bi bi-info-circle fs-5 me-2"></i>
										<span class="fw-medium">Chưa thanh toán</span>
									</div>
								</div>
							</div>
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
		data() {
		return {
			list_don_hang_co_the_nhan: [],
			list_don_dang_giao: [],
			list_don_da_giao: [],
			don_hang: {},
			chi_tiet_don_hang: {},
			list_chi_tiet_mon_an: [],
			id_shipper: null,
			allShippersChannel: null,
			shipperChannel: null,
		}
	},
	mounted() {
		this.loadData();
		this.loadDonDangGiao();
		// Subscribe all-shippers ngay lập tức (không cần đợi id)
		this.subscribeToAllShippers();
		// Setup realtime cho shipper cá nhân (cần đợi id)
		this.setupRealtime();
	},
	beforeUnmount() {
		// Unsubscribe khi component bị destroy
		if (this.allShippersChannel) {
			this.$echo.leave('all-shippers');
		}
		if (this.id_shipper && this.shipperChannel) {
			this.$echo.leave(`shipper.${this.id_shipper}`);
		}
	},
	methods: {
		// Kiểm tra user type
		getUserType() {
			// Ưu tiên check token trong localStorage
			if (localStorage.getItem('shipper_login')) {
				return 'shipper';
			}
			if (localStorage.getItem('quan_an_login')) {
				return 'quan_an';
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
		loadDonDangGiao() {
			axios
				.get("http://127.0.0.1:8000/api/shipper/don-hang/data-dang-giao", {
					headers: {
						Authorization: "Bearer " + localStorage.getItem("shipper_login"),
					},
				})
				.then((res) => {
					this.list_don_dang_giao = res.data.data;
					this.list_don_da_giao = res.data.list_don_hang_hoan_thanh;
				})
				.catch((res) => {
					const list = Object.values(res.response.data.errors);
					list.forEach((v, i) => {
						this.$toast.error(v[0]);
					});
				})
		},
		loadData() {
			axios
				.get("http://127.0.0.1:8000/api/shipper/don-hang/data", {
					headers: {
						Authorization: "Bearer " + localStorage.getItem("shipper_login"),
					},
				})
				.then((res) => {
					this.list_don_hang_co_the_nhan = res.data.list_don_hang_co_the_nhan || [];
					
					// Lấy id_shipper từ response nếu có
					if (res.data.id_shipper) {
						this.id_shipper = res.data.id_shipper;
						// Nếu chưa subscribe shipper channel thì subscribe
						if (!this.shipperChannel) {
							this.subscribeToShipperChannel();
						}
					}
				})
				.catch((res) => {
					if (res.response && res.response.data && res.response.data.errors) {
						const list = Object.values(res.response.data.errors);
						list.forEach((v, i) => {
							this.$toast.error(v[0]);
						});
					} else {
						console.error('Lỗi khi load data:', res);
					}
				})
		},
		subscribeToAllShippers() {
			// QUAN TRỌNG: Kiểm tra user type trước khi subscribe
			const userType = this.getUserType();
			if (userType !== 'shipper') {
				console.warn('⚠️ [SHIPPER] User không phải shipper, không subscribe all-shippers');
				return;
			}
			
			// Subscribe vào channel tất cả shippers NGAY LẬP TỨC (không cần đợi id)
			console.log('🔔 [SHIPPER] Subscribing to all-shippers channel...');
			console.log('✅ [SHIPPER] CHỈ shipper mới subscribe all-shippers');
			
			try {
				this.allShippersChannel = this.$echo.private('all-shippers');
				
				// Đơn hàng mới có thể nhận (từ event DonHangMoiEvent)
				this.allShippersChannel
					.listen('.don-hang.moi', (data) => {
						console.log('✅✅✅ [ALL-SHIPPERS] Nhận được event .don-hang.moi:', data);
						console.log('📦 Data structure:', JSON.stringify(data, null, 2));
						
						// Hiển thị thông báo
						const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
						this.$toast.info('📦 Có đơn hàng mới có thể nhận! Mã đơn: ' + maDonHang);
						
						// Thêm đơn hàng mới vào danh sách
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
							donHangMoi.ten_quan_an && 
							donHangMoi.ten_nguoi_nhan;
						
						if (!hasRequiredFields) {
							console.log('⚠️ Data đơn hàng không đầy đủ, reload lại danh sách...');
							this.loadData();
							return;
						}
						
						// Kiểm tra xem đơn hàng đã có trong danh sách chưa
						const existingIndex = this.list_don_hang_co_the_nhan.findIndex(dh => dh.id === donHangMoi.id);
						if (existingIndex === -1) {
							// Đảm bảo có fallback cho hình ảnh
							if (!donHangMoi.hinh_anh || donHangMoi.hinh_anh === 'null' || donHangMoi.hinh_anh === 'undefined') {
								donHangMoi.hinh_anh = '';
							}
							if (!donHangMoi.avatar || donHangMoi.avatar === 'null' || donHangMoi.avatar === 'undefined') {
								donHangMoi.avatar = '';
							}
							this.list_don_hang_co_the_nhan.unshift(donHangMoi);
							console.log('✅ Đã thêm đơn hàng mới vào danh sách:', donHangMoi);
						} else {
							console.log('⚠️ Đơn hàng đã có trong danh sách, cập nhật lại...');
							this.list_don_hang_co_the_nhan[existingIndex] = donHangMoi;
						}
					} else {
						// Nếu không có data, reload lại danh sách
						console.log('⚠️ Không có data đơn hàng, reload lại danh sách...');
						this.loadData();
					}
						
						// Phát âm thanh thông báo
						this.playNotificationSound();
					})
					// Đơn hàng cho nhận (nếu backend dùng event này)
					.listen('.don-hang.cho-nhan', (data) => {
						console.log('✅ [ALL-SHIPPERS] Nhận được event .don-hang.cho-nhan:', data);
						
						const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
						this.$toast.info('📦 Có đơn hàng mới có thể nhận! Mã đơn: ' + maDonHang);
						
						let donHangMoi = null;
						if (data.don_hang) {
							donHangMoi = data.don_hang;
						} else if (data.id) {
							donHangMoi = data;
						}
						
						if (donHangMoi) {
							const existingIndex = this.list_don_hang_co_the_nhan.findIndex(dh => dh.id === donHangMoi.id);
							if (existingIndex === -1) {
								this.list_don_hang_co_the_nhan.unshift(donHangMoi);
							} else {
								this.list_don_hang_co_the_nhan[existingIndex] = donHangMoi;
							}
						} else {
							this.loadData();
						}
						
						this.playNotificationSound();
					})
				.error((error) => {
					console.error('❌ Lỗi khi subscribe all-shippers:', error);
					
					// Kiểm tra lỗi 403
					if (error && (error.status === 403 || error.type === 'AuthError')) {
						console.error('🔴 Lỗi 403: Backend từ chối quyền truy cập');
						console.error('💡 BACKEND CẦN FIX:');
						console.error('   1. Kiểm tra routes/api.php - route /broadcasting/auth');
						console.error('   2. Kiểm tra routes/channels.php - channel all-shippers');
						console.error('   3. Đảm bảo channel authorization return true cho shipper');
						this.$toast.error('⚠️ Lỗi kết nối realtime (403). Vui lòng liên hệ admin để fix Backend.');
					} else {
						this.$toast.error('Lỗi kết nối realtime! Vui lòng refresh trang.');
					}
				});
				
				console.log('✅ [SHIPPER] Đã subscribe vào all-shippers channel thành công!');
			} catch (error) {
				console.error('❌ [SHIPPER] Lỗi khi subscribe all-shippers:', error);
				this.$toast.error('Lỗi khi kết nối realtime!');
			}
		},
		setupRealtime() {
			// Lấy id_shipper từ API nếu chưa có
			if (!this.id_shipper) {
				axios
					.get("http://127.0.0.1:8000/api/shipper/data-login", {
						headers: {
							Authorization: "Bearer " + localStorage.getItem("shipper_login"),
						},
					})
					.then((res) => {
						if (res.data.status && res.data.data && res.data.data.id) {
							this.id_shipper = res.data.data.id;
							this.subscribeToShipperChannel();
						} else {
							console.warn('⚠️ Không tìm thấy id_shipper trong response');
						}
					})
					.catch((error) => {
						console.error('❌ Không thể lấy id_shipper:', error);
					});
			} else {
				this.subscribeToShipperChannel();
			}
		},
		subscribeToShipperChannel() {
			// Subscribe vào channel cá nhân của shipper (cần có id_shipper)
			if (!this.id_shipper) {
				console.warn('⚠️ Chưa có id_shipper, không thể subscribe shipper channel');
				return;
			}
			
			console.log(`🔔 Subscribing to shipper.${this.id_shipper}...`);
			
			this.shipperChannel = this.$echo.private(`shipper.${this.id_shipper}`);
			
			// Quán đã làm xong, sẵn sàng giao
			this.shipperChannel
				.listen('.don-hang.da-xong', (data) => {
					console.log('✅ [SHIPPER] Quán đã làm xong, sẵn sàng giao:', data);
					
					const maDonHang = data.don_hang?.ma_don_hang || data.ma_don_hang || data.id || 'N/A';
					this.$toast.success('✅ Đơn #' + maDonHang + ' đã sẵn sàng để giao');
					
					// Cập nhật trạng thái đơn hàng
					this.updateOrderStatus(data.don_hang?.id || data.id, 2);
				})
				// Đã giao thành công
				.listen('.don-hang.hoan-thanh', (data) => {
					console.log('✅ [SHIPPER] Đơn hàng đã được giao:', data);
					
					this.$toast.success('✅ Đơn hàng đã được giao thành công!');
					
					// Reload danh sách đơn đã giao
					this.loadDonDangGiao();
				})
				.error((error) => {
					console.error('❌ Lỗi khi subscribe shipper channel:', error);
					
					// Kiểm tra lỗi 403
					if (error && (error.status === 403 || error.type === 'AuthError')) {
						console.error('🔴 Lỗi 403: Backend từ chối quyền truy cập');
						console.error('💡 BACKEND CẦN FIX routes/channels.php - channel shipper.{id}');
					}
				});
			
			console.log(`✅ Đã subscribe vào shipper.${this.id_shipper} channel`);
		},
		updateOrderStatus(orderId, newStatus) {
			// Cập nhật trạng thái đơn hàng trong danh sách đang giao
			const index = this.list_don_dang_giao.findIndex(dh => dh.id === orderId);
			if (index !== -1) {
				this.list_don_dang_giao[index].tinh_trang = newStatus;
			} else {
				// Nếu không tìm thấy, reload lại danh sách
				this.loadDonDangGiao();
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
		daGiao(payload) {
			axios
				.post("http://127.0.0.1:8000/api/shipper/don-hang/hoan-thanh", payload, {
					headers: {
						Authorization: "Bearer " + localStorage.getItem("shipper_login"),
					},
				})
				.then((res) => {
					if (res.data.status) {
						this.$toast.success(res.data.message);
						this.loadDonDangGiao();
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
		nhanDon() {
			axios
				.post("http://127.0.0.1:8000/api/shipper/don-hang/nhan-don", this.don_hang, {
					headers: {
						Authorization: "Bearer " + localStorage.getItem("shipper_login"),
					},
				})
				.then((res) => {
					if (res.data.status) {
						this.$toast.success(res.data.message);
						this.loadData();
						this.loadDonDangGiao();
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
		xemChiTietDonHang(payload) {
			// Lưu thông tin đơn hàng để hiển thị
			this.chi_tiet_don_hang = payload;
			
			// Reset danh sách món ăn
			this.list_chi_tiet_mon_an = [];
			
			// Gọi API để lấy chi tiết món ăn
			axios
				.post("http://127.0.0.1:8000/api/shipper/don-hang/chi-tiet-mon-an", payload, {
					headers: {
						Authorization: "Bearer " + localStorage.getItem("shipper_login"),
					},
				})
				.then((res) => {
					if (res.data.status) {
						this.list_chi_tiet_mon_an = res.data.data || [];
					} else {
						this.$toast.error(res.data.message || 'Không thể tải chi tiết món ăn');
						this.list_chi_tiet_mon_an = [];
					}
				})
				.catch((res) => {
					console.log('Error loading chi tiết món ăn:', res);
					if (res.response && res.response.data && res.response.data.errors) {
						const list = Object.values(res.response.data.errors);
						list.forEach((v, i) => {
							this.$toast.error(v[0]);
						});
					} else {
						this.$toast.error('Không thể tải chi tiết món ăn');
					}
					this.list_chi_tiet_mon_an = [];
				})
		}
	},
}	
</script>
<style></style>
