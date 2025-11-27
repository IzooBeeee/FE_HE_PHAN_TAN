<template>
  <div class="container-fluid py-3 bg-light min-vh-100">
    <!-- Thanh bộ lọc nhanh (mock UI) -->
    <div class="row g-2 align-items-center mb-3">
      <div class="col">
        <div class="d-flex align-items-center">
          <i class="bi bi-speedometer2 text-primary me-2"></i>
          <h5 class="mb-0">Tổng quan</h5>
        </div>
      </div>
      <div class="col-auto ms-auto">
        <button class="btn btn-sm btn-primary" @click="loadData" :disabled="isLoading">
          <i class="bi bi-arrow-clockwise me-1" :class="{ 'fa-spin': isLoading }"></i>
          {{ isLoading ? 'Đang tải...' : 'Làm mới' }}
        </button>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-warning">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Số lượng quán ăn</div>
                <div class="display-6 fw-bold">{{ formatNumber(tongQuan.tong_quan_an) }}</div>
              </div>
              <span class="badge bg-warning-subtle text-warning rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-shop"></i></span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-info">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Số lượng món ăn</div>
                <div class="display-6 fw-bold">{{ formatNumber(tongQuan.tong_mon_an) }}</div>
              </div>
              <span class="badge bg-info-subtle text-info rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-egg-fried"></i></span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-success">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Tổng khách hàng</div>
                <div class="display-6 fw-bold">{{ formatNumber(tongQuan.tong_khach_hang) }}</div>
              </div>
              <span class="badge bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-people"></i></span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-6 col-xl-3">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-primary">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Tổng doanh thu</div>
                <div class="h2 fw-bold">{{ formatVND(tongQuan.tong_doanh_thu) }}</div>
              </div>
              <span class="badge bg-primary-subtle text-primary rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-cash-coin"></i></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Doanh thu theo thời gian -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-md-4">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-success">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Doanh thu hôm nay</div>
                <div class="h2 fw-bold">{{ formatVND(tongQuan.doanh_thu_hom_nay) }}</div>
              </div>
              <span class="badge bg-success-subtle text-success rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-calendar-day"></i></span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-info">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Doanh thu tuần này</div>
                <div class="h2 fw-bold">{{ formatVND(tongQuan.doanh_thu_tuan_nay) }}</div>
              </div>
              <span class="badge bg-info-subtle text-info rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-calendar-week"></i></span>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card shadow-sm border-0 h-100 border-top border-3 border-warning">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <div>
                <div class="text-muted small">Doanh thu tháng này</div>
                <div class="h2 fw-bold">{{ formatVND(tongQuan.doanh_thu_thang_nay) }}</div>
              </div>
              <span class="badge bg-warning-subtle text-warning rounded-circle d-inline-flex align-items-center justify-content-center" style="width: 42px; height: 42px;"><i class="bi bi-calendar-month"></i></span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hàng 2: Thống kê đơn hàng & danh sách gần đây -->
    <div class="row g-3 mb-3">
      <!-- Khối thống kê đơn hàng theo trạng thái -->
      <div class="col-12 col-xl-8">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0">
            <div class="d-flex align-items-center justify-content-between">
              <h6 class="mb-0">Thống kê đơn hàng</h6>
            </div>
          </div>
          <div class="card-body">
            <div class="row g-2">
              <div class="col-12 col-md-6 col-lg-4" v-for="b in orderSummary" :key="b.key">
                <div class="border rounded-3 p-3 h-100">
                  <div class="d-flex align-items-center justify-content-between mb-1">
                    <div class="fw-bold small">{{ b.title }}</div>
                    <span class="badge" :class="'bg-' + b.color + '-subtle text-' + b.color">{{ b.percent }}%</span>
                  </div>
                  <div class="d-flex align-items-end justify-content-between mb-2">
                    <div class="h4 fw-bold mb-0">{{ formatNumber(b.count) }}</div>
                    <span class="small text-muted">đơn</span>
                  </div>
                  <div class="progress" style="height: 4px;">
                    <div class="progress-bar" :class="'bg-' + b.color" role="progressbar" :style="{ width: b.percent + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Khối tổng tiền theo trạng thái -->
      <div class="col-12 col-xl-4">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h6 class="mb-0">Tổng tiền theo trạng thái</h6>
            <span class="badge bg-light text-muted">VNĐ</span>
          </div>
          <div class="card-body p-0">
            <div v-if="listTrangThaiWithPercent.length === 0" class="text-center py-4 text-muted">
              <i class="bi bi-graph-up fs-1"></i>
              <div class="mt-2">Không có dữ liệu</div>
            </div>
            <ul v-else class="list-group list-group-flush">
              <li class="list-group-item" v-for="s in listTrangThaiWithPercent" :key="s.trang_thai">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <span class="badge me-2" :class="'bg-' + s.color + '-subtle text-' + s.color">{{ s.ten_trang_thai }}</span>
                    <small class="text-muted">{{ formatNumber(s.so_luong) }} đơn</small>
                  </div>
                  <div class="fw-bold text-end">
                    <div class="h6 mb-0">{{ formatVND(s.tong_tien) }}</div>
                    <small class="text-muted">{{ s.percentAmount }}%</small>
                  </div>
                </div>
                <div class="progress" style="height: 6px;">
                  <div class="progress-bar" :class="'bg-' + s.color" role="progressbar" :style="{ width: s.percentAmount + '%' }"></div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Hàng 3: Top quán ăn và Top món ăn -->
    <div class="row g-3 mb-3">
      <div class="col-12 col-xl-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0">
            <h6 class="mb-0">Top quán ăn theo doanh thu</h6>
          </div>
          <div class="card-body p-0">
            <div v-if="topQuanAn.length === 0" class="text-center py-4 text-muted">
              <i class="bi bi-shop fs-1"></i>
              <div class="mt-2">Không có dữ liệu</div>
            </div>
            <div v-else class="list-group list-group-flush">
              <div v-for="(quan, index) in topQuanAn" :key="quan.id" 
                   class="list-group-item d-flex align-items-center">
                <div class="me-3">
                  <span class="badge bg-primary rounded-circle d-inline-flex align-items-center justify-content-center" 
                        style="width: 32px; height: 32px;">{{ index + 1 }}</span>
                </div>
                <img :src="quan.hinh_anh" 
                     class="rounded me-3" 
                     style="width: 50px; height: 50px; object-fit: cover;" 
                     :alt="quan.ten_quan_an">
                <div class="flex-grow-1">
                  <div class="fw-bold">{{ quan.ten_quan_an }}</div>
                  <div class="small text-muted">{{ quan.dia_chi }}</div>
                  <div class="small text-muted">{{ formatNumber(quan.tong_don_hang) }} đơn</div>
                </div>
                <div class="text-end">
                  <div class="fw-bold text-success">{{ formatVND(quan.tong_doanh_thu) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-xl-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0">
            <h6 class="mb-0">Top món ăn bán chạy</h6>
          </div>
          <div class="card-body p-0">
            <div v-if="topMonAn.length === 0" class="text-center py-4 text-muted">
              <i class="bi bi-egg-fried fs-1"></i>
              <div class="mt-2">Không có dữ liệu</div>
            </div>
            <div v-else class="list-group list-group-flush">
              <div v-for="(mon, index) in topMonAn" :key="index" 
                   class="list-group-item d-flex align-items-center">
                <div class="me-3">
                  <span class="badge bg-warning rounded-circle d-inline-flex align-items-center justify-content-center" 
                        style="width: 32px; height: 32px;">{{ index + 1 }}</span>
                </div>
                <img :src="mon.hinh_anh" 
                     class="rounded me-3" 
                     style="width: 50px; height: 50px; object-fit: cover;" 
                     :alt="mon.ten_mon_an">
                <div class="flex-grow-1">
                  <div class="fw-bold">{{ mon.ten_mon_an }}</div>
                  <div class="small text-muted">{{ formatNumber(mon.so_luong_ban) }} món đã bán</div>
                </div>
                <div class="text-end">
                  <div class="fw-bold text-primary">{{ formatVND(mon.tong_tien) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hàng 4: Bảng và biểu đồ -->
    <div class="row g-3">
      <div class="col-12 col-xl-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h6 class="mb-0">Giá trị đơn hàng theo trạng thái</h6>
            <span class="badge bg-light text-muted">VNĐ</span>
          </div>
          <div class="card-body" style="height: 320px;">
            <canvas ref="statusValueLineChart"></canvas>
          </div>
        </div>
      </div>
      <div class="col-12 col-xl-6">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-header bg-white border-0 d-flex justify-content-between align-items-center">
            <h6 class="mb-0">Doanh thu theo ngày</h6>
          </div>
          <div class="card-body" style="height: 320px;">
            <canvas ref="revenueChart"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import axios from 'axios'
import { Chart, registerables } from 'chart.js'
import { ref, reactive, computed, onMounted, toRefs } from 'vue'
Chart.register(...registerables)

export default {
  name: 'AdminDashboard',
  setup() {
    const revenueChart = ref(null)
    const revenueChartInstance = ref(null)
    const statusValueLineChart = ref(null)
    const statusValueLineChartInstance = ref(null)

    const state = reactive({
      tongQuan: {
        tong_quan_an: 0,
        tong_mon_an: 0,
        tong_khach_hang: 0,
        tong_don_hang: 0,
        tong_doanh_thu: 0,
        doanh_thu_hom_nay: 0,
        doanh_thu_tuan_nay: 0,
        doanh_thu_thang_nay: 0
      },
      donHangTheoTrangThai: [],
      doanhThuTheoNgay: {
        data: [],
        list_ngay: [],
        list_tong_tien_hang: [],
        list_so_don_hang: []
      },
      topQuanAn: [],
      topMonAn: [],
    })

    const isLoading = ref(false)

    const totalOrders = computed(() => state.donHangTheoTrangThai.reduce((a,b)=>a + (b.so_luong||0), 0))
    const totalAmount = computed(() => state.donHangTheoTrangThai.reduce((a,b)=>a + (b.tong_tien||0), 0))

    const mapColor = (status) => {
      switch (status) {
        case 0: return 'secondary' // chưa nhận
        case 1: return 'info'      // đã nhận
        case 2: return 'warning'   // quán đang làm
        case 3: return 'success'   // đã giao hàng
        case 4: return 'danger'    // đã hủy
        default: return 'secondary'
      }
    }

    const orderSummary = computed(() => {
      const items = [0,1,2,3,4].map(st => {
        const rec = state.donHangTheoTrangThai.find(x => x.trang_thai === st) || {}
        const count = rec.so_luong || 0
        const percent = totalOrders.value ? Math.round(count * 100 / totalOrders.value) : 0
        const titles = {
          0: 'Chưa nhận',
          1: 'Đã nhận', 
          2: 'Quán đang làm',
          3: 'Đã giao hàng',
          4: 'Đã hủy'
        }
        return {
          key: st,
          title: titles[st] || 'Không xác định',
          count, percent,
          color: mapColor(st),
        }
      })
      return items
    })

    const listTrangThaiWithPercent = computed(() => {
      return (state.donHangTheoTrangThai || []).map(s => {
        const percentAmount = totalAmount.value ? Math.round((s.tong_tien||0) * 100 / totalAmount.value) : 0
        return {
          ...s,
          color: mapColor(s.trang_thai),
          percentAmount,
        }
      })
    })

    const formatVND = (n) => new Intl.NumberFormat('vi-VN', { style:'currency', currency:'VND' }).format(n||0)
    const formatNumber = (n) => new Intl.NumberFormat('vi-VN').format(n||0)

    const drawRevenueChart = () => {
      if (!revenueChart.value) return
      const ctx = revenueChart.value.getContext('2d')
      if (revenueChartInstance.value) revenueChartInstance.value.destroy()
      revenueChartInstance.value = new Chart(ctx, {
        type: 'line',
        data: {
          labels: state.doanhThuTheoNgay.list_ngay,
          datasets: [{
            label: 'Doanh thu (VNĐ)',
            data: state.doanhThuTheoNgay.list_tong_tien_hang,
            backgroundColor: 'rgba(13,110,253,.15)',
            borderColor: '#0d6efd',
            borderWidth: 2,
            tension: 0.3,
            pointRadius: 4,
            fill: true,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { 
            legend: { display: false },
            tooltip: { 
              callbacks: { 
                label: (ctx) => `${ctx.dataset.label}: ${formatVND(ctx.raw)}` 
              } 
            } 
          },
          scales: { 
            y: { 
              beginAtZero: true, 
              ticks: { callback: (v)=>formatVND(v) } 
            } 
          }
        }
      })
    }

    const drawStatusValueLineChart = () => {
      if (!statusValueLineChart.value) return
      const ctx = statusValueLineChart.value.getContext('2d')
      if (statusValueLineChartInstance.value) statusValueLineChartInstance.value.destroy()

      const labels = (state.donHangTheoTrangThai || []).map(s => s.ten_trang_thai)
      const data = (state.donHangTheoTrangThai || []).map(s => s.tong_tien || 0)

      statusValueLineChartInstance.value = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Tổng tiền (VNĐ)',
            data,
            borderColor: '#0d6efd',
            backgroundColor: 'rgba(13,110,253,.15)',
            tension: 0.3,
            pointRadius: 3,
            fill: false,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${formatVND(ctx.raw)}` } } },
          scales: {
            y: { beginAtZero: true, ticks: { callback: (v) => formatVND(v) } },
          }
        }
      })
    }

    const loadData = async () => {
      if (isLoading.value) return
      isLoading.value = true
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/admin/thong-ke/dashboard`, {
          headers: { Authorization: 'Bearer ' + localStorage.getItem('nhan_vien_login') }
        })
        if (res.data?.status) {
          if (res.data.data.tong_quan) Object.assign(state.tongQuan, res.data.data.tong_quan)
          state.donHangTheoTrangThai = Array.isArray(res.data.data.don_hang_theo_trang_thai) ? res.data.data.don_hang_theo_trang_thai : []
          if (res.data.data.doanh_thu_theo_ngay) {
            state.doanhThuTheoNgay = res.data.data.doanh_thu_theo_ngay
          }
          state.topQuanAn = Array.isArray(res.data.data.top_quan_an) ? res.data.data.top_quan_an : []
          state.topMonAn = Array.isArray(res.data.data.top_mon_an) ? res.data.data.top_mon_an : []
          drawRevenueChart()
          drawStatusValueLineChart()
        }
      } finally { isLoading.value = false }
    }

    onMounted(loadData)

    return {
      revenueChart,
      statusValueLineChart,
      ...toRefs(state),
      orderSummary, totalOrders, totalAmount,
      listTrangThaiWithPercent,
      formatVND, formatNumber, loadData, isLoading,
    }
  }
}
</script>
<style>
</style>